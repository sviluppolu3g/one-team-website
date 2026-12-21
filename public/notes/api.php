<?php
/**
 * Note sulle pagine di demo2026 (porting di LU3G Page Notes per il sito statico, LU3G 21/12/2026).
 *
 * API minima in un solo file, senza database: note e risposte stanno in data/notes.data.php (JSON preceduto da
 * una riga PHP che blocca la lettura diretta del file). Il caricamento FTP non cancella file sul server e non
 * carica mai la cartella data/ (solo il suo .htaccess), quindi le note sopravvivono ai rilasci.
 *
 * Accesso: codice d'accesso (config.php, solo hash) → token firmato con un segreto generato sul server al primo uso.
 * Ruoli: "team" (LU3G: modifica ed elimina tutto, prompt per Claude, esportazione) e "reviewer" (cliente).
 *
 * Rotte (parametro r): login · notes (GET ?url=, POST) · notes/all · notes/{id} (POST, DELETE)
 *                      · notes/{id}/replies (POST) · replies/{id} (DELETE)
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');

const MAX_TEXT = 5000;
const MAX_NAME = 60;
const TOKEN_DAYS = 60;

$DATA_DIR = __DIR__ . '/data';
$DATA_FILE = $DATA_DIR . '/notes.data.php';
$SECRET_FILE = $DATA_DIR . '/secret.data.php';
$GUARD = "<?php http_response_code(404); exit; ?>\n";

function out($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function fail(string $message, int $code = 400): void { out(['message' => $message], $code); }

function clean_text($text, int $max = MAX_TEXT): string {
    $text = str_replace(["\r\n", "\r"], "\n", (string) $text);
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
    $text = trim($text);
    return function_exists('mb_substr') ? mb_substr($text, 0, $max) : substr($text, 0, $max);
}

/** JSON annidato e limitato (zona, posizione, contesto): solo scalari, array e oggetti, al massimo 20 KB. */
function clean_json($value) {
    if (!is_array($value)) return null;
    $json = json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false || strlen($json) > 20000) return null;
    return json_decode($json, true);
}

function read_file_json(string $file, string $guard) {
    if (!is_file($file)) return null;
    $raw = (string) file_get_contents($file);
    if (strpos($raw, $guard) === 0) $raw = substr($raw, strlen($guard));
    $data = json_decode($raw, true);
    return is_array($data) ? $data : null;
}

/* ------------------------------------------------------------------ segreto e token */

function ensure_dir(string $dir): void {
    if (!is_dir($dir) && !@mkdir($dir, 0755, true)) fail('Impossibile creare la cartella dei dati sul server.', 500);
    $ht = $dir . '/.htaccess';
    if (!is_file($ht)) @file_put_contents($ht, "Require all denied\nDeny from all\n");
    $ix = $dir . '/index.html';
    if (!is_file($ix)) @file_put_contents($ix, '');
}

function secret(): string {
    global $DATA_DIR, $SECRET_FILE, $GUARD;
    ensure_dir($DATA_DIR);
    $data = read_file_json($SECRET_FILE, $GUARD);
    if (!$data || empty($data['secret'])) {
        $data = ['secret' => bin2hex(random_bytes(32))];
        if (@file_put_contents($SECRET_FILE, $GUARD . json_encode($data), LOCK_EX) === false) fail('Impossibile salvare sul server.', 500);
    }
    return (string) $data['secret'];
}

function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function b64u_dec(string $s): string { return (string) base64_decode(strtr($s, '-_', '+/')); }

function make_token(array $user): string {
    $payload = b64u(json_encode(['n' => $user['name'], 'r' => $user['role'], 'u' => $user['uid'], 'e' => time() + TOKEN_DAYS * 86400]));
    return $payload . '.' . b64u(hash_hmac('sha256', $payload, secret(), true));
}

function current_user(): ?array {
    $token = $_SERVER['HTTP_X_NOTES_TOKEN'] ?? '';
    if (!$token || strpos($token, '.') === false) return null;
    [$payload, $sig] = explode('.', $token, 2);
    if (!hash_equals(b64u(hash_hmac('sha256', $payload, secret(), true)), $sig)) return null;
    $d = json_decode(b64u_dec($payload), true);
    if (!is_array($d) || ($d['e'] ?? 0) < time()) return null;
    return ['name' => (string) $d['n'], 'role' => $d['r'] === 'team' ? 'team' : 'reviewer', 'uid' => (string) $d['u']];
}

/* ------------------------------------------------------------------ archivio */

/** Apre l'archivio con un lock: $write = true tiene il lock fino a save(). */
function load_store(bool $write, &$fh = null): array {
    global $DATA_DIR, $DATA_FILE, $GUARD;
    ensure_dir($DATA_DIR);
    $fh = @fopen($DATA_FILE, 'c+');
    if (!$fh) fail('Impossibile aprire l\'archivio delle note sul server.', 500);
    flock($fh, $write ? LOCK_EX : LOCK_SH);
    $raw = stream_get_contents($fh);
    if (strpos((string) $raw, $GUARD) === 0) $raw = substr($raw, strlen($GUARD));
    $data = json_decode((string) $raw, true);
    if (!is_array($data)) $data = ['next' => 1, 'notes' => []];
    if (!$write) { flock($fh, LOCK_UN); fclose($fh); }
    return $data;
}

function save_store($fh, array $data): void {
    global $GUARD;
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    ftruncate($fh, 0); rewind($fh);
    fwrite($fh, $GUARD . $json);
    fflush($fh); flock($fh, LOCK_UN); fclose($fh);
}

/** Pagina: percorso relativo alla cartella del sito (es. /demo2026), senza parametri di tracciamento. */
function page_key(string $url): string {
    $parts = parse_url($url);
    $path = rawurldecode((string) ($parts['path'] ?? '/'));
    $base = rtrim(str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/notes/api.php'))), '/');
    if ($base !== '' && strpos($path, $base . '/') === 0) $path = substr($path, strlen($base));
    elseif ($base !== '' && $path === $base) $path = '/';
    $key = trim(strtolower($path), '/');
    if (!empty($parts['query'])) {
        parse_str($parts['query'], $q);
        foreach (array_keys($q) as $k) if (preg_match('/^(utm_|lu3g[-_]note|note$|fbclid$|gclid$|msclkid$|_ga$|da$|richiesta$|p$)/i', (string) $k)) unset($q[$k]);
        if ($q) { ksort($q); $key .= '?' . http_build_query($q); }
    }
    return $key === '' ? '/' : $key;
}

function can_edit(array $item, array $user): bool {
    return $user['role'] === 'team' || ($item['author']['uid'] ?? '') === $user['uid'];
}

function format_note(array $n, array $user): array {
    $replies = [];
    foreach ($n['replies'] ?? [] as $r) {
        $replies[] = ['id' => $r['id'], 'text' => $r['text'], 'author' => ['name' => $r['author']['name'] ?? '', 'avatar' => ''], 'date' => $r['date'], 'can_edit' => can_edit($r, $user)];
    }
    return [
        'id' => $n['id'], 'text' => $n['text'], 'author' => ['name' => $n['author']['name'] ?? '', 'avatar' => ''],
        'date' => $n['date'], 'status' => $n['status'] === 'resolved' ? 'resolved' : 'open',
        'page' => $n['page'], 'url' => $n['url'], 'anchor' => $n['anchor'] ?? null, 'doc' => $n['doc'] ?? null,
        'context' => $n['context'] ?? null, 'replies' => $replies, 'can_edit' => can_edit($n, $user),
    ];
}

/* ------------------------------------------------------------------ richiesta */

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$route = trim((string) ($_GET['r'] ?? ''), '/');
$body = [];
if ($method === 'POST') {
    $raw = (string) file_get_contents('php://input');
    if (strlen($raw) > 100000) fail('Richiesta troppo grande.', 413);
    $body = json_decode($raw, true);
    if (!is_array($body)) $body = [];
}

if ($route === 'login' && $method === 'POST') {
    $config = @include __DIR__ . '/config.php';
    if (!is_array($config) || empty($config['codes'])) fail('Accesso non configurato.', 500);
    $code = trim((string) ($body['code'] ?? ''));
    $name = clean_text($body['name'] ?? '', MAX_NAME);
    if ($name === '') fail('Scrivi il tuo nome.');
    $role = null;
    foreach ($config['codes'] as $r => $hash) {
        if ($code !== '' && password_verify($code, (string) $hash)) { $role = $r === 'team' ? 'team' : 'reviewer'; break; }
    }
    if (!$role) { usleep(800000); fail('Codice non valido.', 403); }
    // stesso nome e stesso ruolo = stessa persona, anche da un altro dispositivo (può modificare le proprie note)
    $user = ['name' => $name, 'role' => $role, 'uid' => substr(hash('sha256', $role . '|' . (function_exists('mb_strtolower') ? mb_strtolower($name) : strtolower($name))), 0, 16)];
    out(['token' => make_token($user), 'name' => $name, 'role' => $role, 'uid' => $user['uid']]);
}

$user = current_user();
if (!$user) fail('Accesso scaduto: inserisci di nuovo il codice.', 401);

if ($route === 'notes' && $method === 'GET') {
    $key = page_key((string) ($_GET['url'] ?? '/'));
    $data = load_store(false);
    $list = [];
    foreach ($data['notes'] as $n) if ($n['page'] === $key) $list[] = format_note($n, $user);
    out(['page' => $key, 'notes' => $list]);
}

if ($route === 'notes/all' && $method === 'GET') {
    $data = load_store(false);
    $status = (string) ($_GET['status'] ?? 'all');
    $list = [];
    foreach ($data['notes'] as $n) if ($status === 'all' || $n['status'] === $status) $list[] = format_note($n, $user);
    out(['notes' => $list]);
}

if ($route === 'notes' && $method === 'POST') {
    $text = clean_text($body['text'] ?? '');
    $url = (string) ($body['url'] ?? '');
    if ($text === '') fail('Scrivi il testo della nota.');
    if ($url === '' || strlen($url) > 2000) fail('Indirizzo della pagina mancante.');
    $data = load_store(true, $fh);
    $note = [
        'id' => $data['next']++, 'text' => $text, 'author' => ['name' => $user['name'], 'uid' => $user['uid'], 'role' => $user['role']],
        'date' => gmdate('c'), 'status' => 'open', 'page' => page_key($url), 'url' => $url,
        'anchor' => clean_json($body['anchor'] ?? null), 'doc' => clean_json($body['doc'] ?? null), 'context' => clean_json($body['context'] ?? null),
        'replies' => [],
    ];
    $data['notes'][] = $note;
    save_store($fh, $data);
    out(format_note($note, $user), 201);
}

if (preg_match('#^notes/(\d+)(/replies)?$#', $route, $m)) {
    $id = (int) $m[1];
    $data = load_store(true, $fh);
    $i = null;
    foreach ($data['notes'] as $k => $n) if ($n['id'] === $id) { $i = $k; break; }
    if ($i === null) { flock($fh, LOCK_UN); fclose($fh); fail('Nota non trovata: forse è stata eliminata.', 404); }
    $note = &$data['notes'][$i];
    if (!empty($m[2]) && $method === 'POST') {
        $text = clean_text($body['text'] ?? '');
        if ($text === '') { flock($fh, LOCK_UN); fclose($fh); fail('Scrivi il testo della risposta.'); }
        $note['replies'][] = ['id' => $data['next']++, 'text' => $text, 'author' => ['name' => $user['name'], 'uid' => $user['uid'], 'role' => $user['role']], 'date' => gmdate('c')];
    } elseif (empty($m[2]) && $method === 'POST') {
        if (isset($body['status'])) $note['status'] = $body['status'] === 'resolved' ? 'resolved' : 'open';
        if (isset($body['text'])) {
            if (!can_edit($note, $user)) { flock($fh, LOCK_UN); fclose($fh); fail('Puoi modificare solo le tue note.', 403); }
            $text = clean_text($body['text']);
            if ($text === '') { flock($fh, LOCK_UN); fclose($fh); fail('Il testo non può essere vuoto.'); }
            $note['text'] = $text;
        }
    } elseif (empty($m[2]) && $method === 'DELETE') {
        if (!can_edit($note, $user)) { flock($fh, LOCK_UN); fclose($fh); fail('Puoi eliminare solo le tue note.', 403); }
        unset($note);
        array_splice($data['notes'], $i, 1);
        save_store($fh, $data);
        out(['deleted' => true]);
    } else { flock($fh, LOCK_UN); fclose($fh); fail('Richiesta non valida.', 405); }
    $result = $note;
    unset($note);
    save_store($fh, $data);
    out(format_note($result, $user));
}

if (preg_match('#^replies/(\d+)$#', $route, $m) && $method === 'DELETE') {
    $id = (int) $m[1];
    $data = load_store(true, $fh);
    foreach ($data['notes'] as $k => $n) {
        foreach ($n['replies'] as $j => $r) {
            if ($r['id'] === $id) {
                if (!can_edit($r, $user)) { flock($fh, LOCK_UN); fclose($fh); fail('Puoi eliminare solo le tue risposte.', 403); }
                array_splice($data['notes'][$k]['replies'], $j, 1);
                $result = $data['notes'][$k];
                save_store($fh, $data);
                out(format_note($result, $user));
            }
        }
    }
    flock($fh, LOCK_UN); fclose($fh);
    fail('Risposta non trovata.', 404);
}

fail('Richiesta non valida.', 404);
