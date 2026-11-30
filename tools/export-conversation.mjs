// Converte la trascrizione esportata dall'app (transcript.jsonl) in una cronologia Markdown completa.
// - messaggi dell'utente e risposte dell'assistente integrali, in ordine cronologico
// - chiamate agli strumenti con input completo (comandi, file scritti, modifiche) e risultati (testo lungo troncato)
// - immagini contenute nei risultati salvate come file e collegate con percorsi relativi
// - widget visivi (show_widget) salvati come file HTML
// Esclusi: ragionamento interno del modello (thinking) e promemoria di sistema automatici (system-reminder).
// Uso: node tools/export-conversation.mjs <transcript.jsonl> <cartella-output>
import fs from 'node:fs';
import path from 'node:path';

const [, , input, outDir] = process.argv;
const L = fs.readFileSync(input, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const imgDir = path.join(outDir, 'assets', 'immagini-conversazione');
const widgetDir = path.join(outDir, 'assets', 'widget');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(widgetDir, { recursive: true });

const strip = (s) => s.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '').trim();
const fence = (body, lang = '') => {
  const ticks = body.includes('```') ? '````' : '```';
  return `${ticks}${lang}\n${body}\n${ticks}`;
};
const langOf = (p = '') => ({ '.mjs': 'js', '.js': 'js', '.ts': 'ts', '.astro': 'astro', '.css': 'css', '.md': 'markdown', '.json': 'json', '.html': 'html', '.csv': 'csv', '.sh': 'bash' }[path.extname(p)] || '');
const MAXRES = 2500;
let imgN = 0, widgetN = 0;
const toolNames = new Map(); // tool_use_id → nome
const toolInputs = new Map(); // tool_use_id → input
const imageMeta = [];

function saveImage(src, label) {
  if (!src || src.type !== 'base64') return null;
  const ext = src.media_type === 'image/png' ? 'png' : src.media_type === 'image/webp' ? 'webp' : 'jpg';
  imgN++;
  const name = `img-${String(imgN).padStart(3, '0')}.${ext}`;
  fs.writeFileSync(path.join(imgDir, name), Buffer.from(src.data, 'base64'));
  return `![${label}](assets/immagini-conversazione/${name})`;
}

function renderToolUse(b) {
  const i = b.input || {};
  toolNames.set(b.id, b.name);
  toolInputs.set(b.id, i);
  const out = [`**Strumento:** \`${b.name}\`${i.description ? ` — ${i.description}` : ''}`];
  switch (b.name) {
    case 'Bash': out.push(fence(i.command, 'bash')); break;
    case 'Write': out.push(`File: \`${i.file_path}\``, fence(i.content ?? '', langOf(i.file_path))); break;
    case 'Edit': out.push(`File: \`${i.file_path}\`${i.replace_all ? ' (tutte le occorrenze)' : ''}`, 'Testo sostituito:', fence(i.old_string ?? '', langOf(i.file_path)), 'Nuovo testo:', fence(i.new_string ?? '', langOf(i.file_path))); break;
    case 'Read': out.push(`File: \`${i.file_path}\`${i.pages ? ` (pagine ${i.pages})` : ''}${i.offset ? ` (dalla riga ${i.offset})` : ''}`); break;
    case 'Agent': out.push(`Agente: ${i.description ?? ''} (${i.subagent_type ?? 'default'})`, 'Istruzioni complete:', fence(i.prompt ?? '', 'text')); break;
    case 'AskUserQuestion': out.push(fence(JSON.stringify(i.questions, null, 2), 'json')); break;
    case 'mcp__visualize__show_widget': {
      widgetN++;
      const name = `widget-${String(widgetN).padStart(2, '0')}-${(i.title || 'visual').replace(/[^a-z0-9_-]/gi, '_')}.html`;
      fs.writeFileSync(path.join(widgetDir, name), `<!doctype html><meta charset="utf-8"><title>${i.title}</title>\n${i.widget_code}`);
      out.push(`Widget visivo mostrato in chat: [${name}](assets/widget/${name}) (codice completo nel file).`);
      break;
    }
    case 'mcp__ccd_turn__wrap_up': out.push(`Riepilogo mostrato nel riquadro: ${i.recap ?? ''}${i.ask ? `\n\nDomanda: ${i.ask}` : ''}${i.actions ? `\n\nPulsanti: ${i.actions.map((a) => a.label || a.action).join(' · ')}` : ''}`); break;
    default: out.push(fence(JSON.stringify(i, null, 2).slice(0, 6000), 'json'));
  }
  return out.join('\n\n');
}

function renderToolResult(b) {
  const name = toolNames.get(b.tool_use_id) || 'strumento';
  const parts = Array.isArray(b.content) ? b.content : [{ type: 'text', text: String(b.content ?? '') }];
  const out = [`**Risultato** (\`${name}\`)${b.is_error ? ' — errore' : ''}:`];
  for (const p of parts) {
    if (p.type === 'text') {
      const t = p.text ?? '';
      out.push(fence(t.length > MAXRES ? t.slice(0, MAXRES) + `\n… [troncato: ${t.length} caratteri in totale]` : t, 'text'));
    } else if (p.type === 'image') {
      const inp = toolInputs.get(b.tool_use_id) || {};
      const md = saveImage(p.source, `Immagine restituita da ${name}${inp.file_path ? ': ' + path.basename(inp.file_path) : ''}`);
      if (md) { out.push(md); imageMeta.push({ file: `img-${String(imgN).padStart(3, '0')}`, tool: name, source: inp.file_path || inp.url || inp.action || '', turn: turns.length }); }
    }
  }
  return out.join('\n\n');
}

// ---- costruzione della cronologia, raggruppata per turno dell'utente ----
const turns = [];
let cur = null;
const snip = (t) => { const x = t.replace(/<pasted_content[^>]*>/, '[testo incollato] ').replace(/\s+/g, ' ').trim(); return x.length > 70 ? x.slice(0, 67) + '…' : x; };
const newTurn = (title, body, text = '') => { cur = { title: text ? `${title}: «${snip(text)}»` : title, blocks: [body] }; turns.push(cur); };
const add = (s) => { if (!cur) newTurn('Avvio sessione', ''); cur.blocks.push(s); };
let userN = 0;

for (const e of L) {
  if (e.isSidechain) continue;
  if (e.type === 'attachment' && e.attachment?.type === 'queued_command') {
    const p = e.attachment.prompt || '';
    if (p.startsWith('<agent-message')) add(`#### Report di un subagente (testo integrale)\n\n${fence(p.replace(/<\/?agent-message[^>]*>/g, '').trim(), 'text')}`);
    else if (p.startsWith('<task-notification')) add(`*Notifica automatica di fine attività in background.*`);
    else { userN++; newTurn(`Utente ${userN} (durante il lavoro)`, `### 👤 Utente — messaggio ${userN} (inviato mentre l'assistente lavorava)\n\n${fence(strip(p), 'text')}`, strip(p)); }
    continue;
  }
  if (e.type === 'user') {
    const c = e.message?.content;
    if (typeof c === 'string') {
      const t = strip(c);
      if (!t || t.startsWith('[Image:') || t.startsWith('<task-notification')) continue;
      userN++;
      newTurn(`Utente ${userN}`, `### 👤 Utente — messaggio ${userN}\n\n${fence(t, 'text')}`, t);
      continue;
    }
    if (Array.isArray(c)) {
      const texts = c.filter((b) => b.type === 'text').map((b) => strip(b.text)).filter(Boolean)
        .filter((t) => !t.startsWith('[Image:') && t !== 'Tool loaded.' && !t.startsWith('[SYSTEM NOTIFICATION'));
      for (const t of texts) {
        if (t.startsWith('Base directory for this skill')) { add(`*Caricamento delle istruzioni della skill (testo di sistema, ${t.length} caratteri, non riportato).*`); continue; }
        userN++;
        newTurn(`Utente ${userN}`, `### 👤 Utente — messaggio ${userN}\n\n${fence(t, 'text')}`, t);
      }
      for (const b of c) {
        if (b.type === 'tool_result') add(renderToolResult(b));
        if (b.type === 'image') { const md = saveImage(b.source, 'Immagine allegata'); if (md) add(md); }
      }
    }
    continue;
  }
  if (e.type === 'assistant') {
    for (const b of e.message?.content || []) {
      if (b.type === 'text' && b.text.trim()) add(`### 🤖 Assistente\n\n${b.text.trim()}`);
      if (b.type === 'tool_use') add(renderToolUse(b));
    }
  }
}

// ---- scrittura in più parti (≈ 450 KB ciascuna) ----
const parts = [];
let buf = [], size = 0;
turns.forEach((t, i) => {
  const md = `\n\n---\n\n<a id="turno-${i + 1}"></a>\n## Turno ${i + 1} — ${t.title}\n\n${t.blocks.filter(Boolean).join('\n\n')}`;
  if (size + md.length > 450000 && buf.length) { parts.push(buf); buf = []; size = 0; }
  buf.push({ i: i + 1, title: t.title, md }); size += md.length;
});
if (buf.length) parts.push(buf);
const index = [];
parts.forEach((p, k) => {
  const file = `01-cronologia-parte-${String(k + 1).padStart(2, '0')}.md`;
  const head = `# Cronologia completa — parte ${k + 1} di ${parts.length}\n\n[← Torna al README](README.md)${k > 0 ? ` · [Parte precedente](01-cronologia-parte-${String(k).padStart(2, '0')}.md)` : ''}${k < parts.length - 1 ? ` · [Parte successiva](01-cronologia-parte-${String(k + 2).padStart(2, '0')}.md)` : ''}\n\nTurni ${p[0].i}–${p[p.length - 1].i}. Testi integrali; i risultati degli strumenti oltre ${MAXRES} caratteri sono troncati (indicato nel testo).\n`;
  fs.writeFileSync(path.join(outDir, file), head + p.map((t) => t.md).join(''));
  p.forEach((t) => index.push({ file, i: t.i, title: t.title }));
});
fs.writeFileSync(path.join(outDir, 'indice-cronologia.json'), JSON.stringify(index, null, 1));
fs.writeFileSync(path.join(outDir, 'indice-immagini.json'), JSON.stringify(imageMeta, null, 1));
console.log({ turni: turns.length, messaggiUtente: userN, parti: parts.length, immagini: imgN, widget: widgetN });
