// Card con immagine "viva" (ispirazione: progetti di lusion.co, richiesta LU3G 02/12).
// Ogni immagine viene ridisegnata in WebGL: al passaggio del mouse una lente morbida deforma l'immagine attorno
// al puntatore e la ingrandisce leggermente; durante lo scroll l'immagine si incurva in base alla velocità.
// Se WebGL non è disponibile (o con riduzione del movimento) resta l'immagine normale.
const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision mediump float;
varying vec2 v; uniform sampler2D t; uniform vec2 m; uniform float h; uniform float s; uniform vec2 r; uniform vec2 ir;
void main(){
  vec2 uv = vec2(v.x, 1.0 - v.y);
  // incurvatura da scroll: i bordi si piegano come un foglio
  uv.y += s * 0.06 * sin(uv.x * 3.14159);
  // lente attorno al puntatore
  vec2 d = uv - m; d.x *= r.x / r.y;
  float k = smoothstep(0.42, 0.0, length(d)) * h;
  uv -= (uv - m) * k * 0.22;
  // zoom leggero al passaggio
  uv = (uv - 0.5) * (1.0 - h * 0.06) + 0.5;
  // object-fit: cover
  float ra = r.x / r.y, ia = ir.x / ir.y;
  vec2 sc = ra > ia ? vec2(1.0, ia / ra) : vec2(ra / ia, 1.0);
  uv = (uv - 0.5) * sc + 0.5;
  vec3 c = texture2D(t, clamp(uv, 0.001, 0.999)).rgb;
  // piccola separazione cromatica nella lente
  c.r = mix(c.r, texture2D(t, clamp(uv + vec2(0.006 * k, 0.0), 0.001, 0.999)).r, k);
  c.b = mix(c.b, texture2D(t, clamp(uv - vec2(0.006 * k, 0.0), 0.001, 0.999)).b, k);
  gl_FragColor = vec4(c, 1.0);
}`;

export function initWarpCards() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...document.querySelectorAll<HTMLElement>('[data-warp]')];
  if (!items.length) return;
  let lastY = scrollY, vel = 0;
  const cards: { tick: (s: number) => void; on: boolean }[] = [];

  items.forEach((box) => {
    const img = box.querySelector<HTMLImageElement>('img');
    if (!img) return;
    const c = document.createElement('canvas');
    c.className = 'warp-canvas'; c.setAttribute('aria-hidden', 'true');
    const gl = c.getContext('webgl', { premultipliedAlpha: false, antialias: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(pr, n);
    const uM = U('m'), uH = U('h'), uS = U('s'), uR = U('r'), uIR = U('ir');
    const tex = gl.createTexture();
    let ready = false;
    const load = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.uniform2f(uIR, img.naturalWidth, img.naturalHeight);
      ready = true; box.classList.add('is-warp'); size(); draw();
    };
    const DPR = Math.min(devicePixelRatio || 1, 1.5);
    const size = () => { const r = box.getBoundingClientRect(); c.width = Math.max(1, Math.round(r.width * DPR)); c.height = Math.max(1, Math.round(r.height * DPR)); gl.viewport(0, 0, c.width, c.height); gl.uniform2f(uR, r.width, r.height); };
    const st = { mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, h: 0, th: 0, s: 0 };
    const draw = () => { if (!ready) return; gl.uniform2f(uM, st.mx, st.my); gl.uniform1f(uH, st.h); gl.uniform1f(uS, st.s); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    box.append(c);
    new ResizeObserver(() => { if (ready) { size(); draw(); } }).observe(box);
    const host = box.closest('a') ?? box;
    host.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); st.tx = (e.clientX - r.left) / r.width; st.ty = (e.clientY - r.top) / r.height; st.th = 1; });
    host.addEventListener('pointerleave', () => { st.th = 0; });
    const card = { on: false, tick: (s: number) => {
      st.mx += (st.tx - st.mx) * 0.12; st.my += (st.ty - st.my) * 0.12;
      st.h += (st.th - st.h) * 0.08; st.s += (s - st.s) * 0.15;
      draw();
    } };
    new IntersectionObserver(([en]) => { card.on = en.isIntersecting; }).observe(box);
    cards.push(card);
    if (img.complete && img.naturalWidth) load(); else img.addEventListener('load', load, { once: true });
  });

  const loop = () => {
    const y = scrollY; vel += ((y - lastY) - vel) * 0.2; lastY = y;
    const s = Math.max(-1, Math.min(1, vel / 60));
    for (const c of cards) if (c.on) c.tick(s);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
