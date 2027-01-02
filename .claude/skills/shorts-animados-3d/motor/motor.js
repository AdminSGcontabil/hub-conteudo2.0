import * as T from 'three';
import { desenhar, L, A, SOLA } from './personagens.js';
import * as C from './cenario.js';
import { contraluz } from './trailer.js';

import { lim, suave, chega, mola, entre, chegada } from './curvas.js';
const mix = (a, b, u) => a + (b - a) * u, mix3 = (a, b, u) => a.map((v, i) => mix(v, b[i], u));

const q = new URLSearchParams(location.search), DEITADO = q.get('f') === '16x9', W = +(q.get('w') || 720), H = Math.round(DEITADO ? W * 9 / 16 : W * 16 / 9), BASE = Math.min(W, H), YL = DEITADO ? .88 : .705, FPS = 30;
const tempos = await (await fetch('/tempos.json')).json();
const { default: H0 } = await import('/historia.js');
const CURTA = H0.legenda?.modo === 'curta';
await document.fonts.load('60px Legenda', 'ÃÇabc'); if (H0.legenda?.modo === 'fragmentos') { const f = new FontFace('Baloo', 'url(/node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2)', { weight: '800' }); document.fonts.add(await f.load()); }

// ---------- tempo: tudo ancorado na fala ----------
const norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const tempo = {
  duracao: tempos.duracao, frases: tempos.frases,
  frase: n => { const f = tempos.frases[n - 1]; if (!f) throw Error(`frase ${n} não existe`); return f.ini; },
  fim: n => tempos.frases[n - 1].fim,
  palavra(n, p) { const w = tempos.palavras.find(w => w.frase === n && norm(w.p) === norm(p)); if (!w) throw Error(`"${p}" não está na frase ${n}`); return w.ini; },
};
const quando = e => typeof e === 'number' ? tempo.frase(e) : e.palavra ? tempo.palavra(e.frase, e.palavra) + (e.mais || 0) : tempo.frase(e.frase) + (e.mais || 0);

// ---------- cena ----------
const gl = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: false }); gl.setSize(W, H, false);
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.autoClear = false;
const cena = new T.Scene(), cam = new T.PerspectiveCamera(40, W / H, .1, 900);
const hemi = new T.HemisphereLight(), sol = new T.DirectionalLight(); cena.add(hemi, sol, sol.target);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03;
cena.fog = new T.Fog('#000', 10, 100);
const mundo = await H0.mundo({ T, cena, ...C }) || {};

// ---------- atores: cartões 2D ----------
const cartoes = {}, ESC = 2.2 / A;
const matSombra = new T.MeshBasicMaterial({ map: C.tela(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#0009'); g.addColorStop(1, '#0000'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
function cartao(chave) {
  if (cartoes[chave]) return cartoes[chave];
  const k = document.createElement('canvas'); k.width = L * 1.5; k.height = A * 1.5; const c = k.getContext('2d'); c.scale(1.5, 1.5);
  const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  const geo = new T.PlaneGeometry(L * ESC, A * ESC); geo.translate(0, (A / 2 - (A - SOLA)) * ESC, 0);
  const m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: t, alphaTest: .5, side: T.DoubleSide, fog: true })); m.castShadow = true;
  m.userData.geo = C.geoRecorte(t);
  const s = new T.Mesh(new T.PlaneGeometry(1, .7), matSombra); s.rotation.x = -Math.PI / 2; s.userData.semTinta = true;
  cena.add(m, s); return cartoes[chave] = { m, s, c, t, chave: '' };
}
const arred = v => typeof v === 'number' ? Math.round(v * 60) / 60 : Array.isArray(v) ? v.map(arred) : v;
function atores(lista, t, tom) {
  for (const k in cartoes) cartoes[k].m.visible = cartoes[k].s.visible = false;
  const vezes = {}; // o mesmo personagem repetido na cena ganha cópia sozinho
  lista.forEach((a, i) => {
    const ficha = H0.elenco[a.quem]; if (!ficha) throw Error(`"${a.quem}" não está no elenco`);
    const k = cartao(a.quem + '#' + (a.copia ?? (vezes[a.quem] = (vezes[a.quem] ?? -1) + 1))), fase = i * 1.7 + a.quem.length;
    const p = { piscar: ((t + fase) % 3.1) < .12, ...a.pose };
    // vida: respiração e balanço em todo quadro
    p.cabeca = (p.cabeca || 0) + Math.sin(t * 1.9 + fase) * .022; p.inclina = (p.inclina || 0) + Math.sin(t * 1.3 + fase) * .008;
    const id = JSON.stringify([p, a.contra], (_, v) => typeof v === 'function' ? v.toString() : arred(v));
    if (id !== k.chave) { desenhar(k.c, ficha, p); if (a.contra) contraluz(k.c, a.contra); k.t.needsUpdate = true; k.chave = id; }
    k.m.visible = true; k.m.position.set(...a.pos); const e = a.escala || 1; k.m.scale.set(e, e * (1 + Math.sin(t * 2.4 + fase) * .006), e);
    k.m.rotation.y = Math.atan2(cam.position.x - a.pos[0], cam.position.z - a.pos[2]);
    k.m.rotation.order = 'YXZ'; k.m.rotation.z = a.tomba || 0; // tomba: deitar ou cair (radianos), girando na sola
    k.m.material.color.set(a.tom || tom);
    k.s.visible = !a.semSombra; k.s.position.set(a.pos[0], a.pos[1] + .015, a.pos[2]); k.s.scale.setScalar(e);
  });
}

// ---------- passes: cor -> normal+profundidade -> tinta -> foco+cor final ----------
const alvo = (o = {}) => new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, ...o });
const rCor = alvo({ samples: 4 }), rGeo = alvo({ minFilter: T.NearestFilter, magFilter: T.NearestFilter }), rTinta = alvo();
const matGeo = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'varying vec3 n;varying float z;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n;varying float z;void main(){vec3 k=normalize(n);gl_FragColor=vec4(gl_FrontFacing?k:-k,z);}' });
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const px = new T.Vector2(1 / W, 1 / H), U = {
  a: { cor: { value: rCor.texture }, geo: { value: rGeo.texture }, px: { value: px }, r: { value: Math.max(1, BASE / 540) }, tinta: { value: new T.Color() }, forca: { value: 1 } },
  b: { cor: { value: rTinta.texture }, geo: { value: rGeo.texture }, px: { value: px }, foco: { value: 5 }, abre: { value: 0 }, max: { value: BASE / 72 }, sat: { value: 1.15 }, vin: { value: .35 }, clarao: { value: 0 }, t: { value: 0 }, chic: { value: 0 } },
};
const passe = (u, f) => { const s = new T.Scene(); s.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false }))); s.children[0].frustumCulled = false; return s; };
const Z = 'float iz(vec4 g){return g.a<.001?0.:1./g.a;}';
const cTinta = passe(U.a, `uniform sampler2D cor,geo;uniform vec2 px;uniform float r,forca;uniform vec3 tinta;varying vec2 u;${Z}
bool mundo(vec4 g){return g.a>.001&&dot(g.rgb,g.rgb)>.2;}
void main(){vec4 c=texture2D(geo,u);float e=0.;if(mundo(c)){float i=iz(c);
 for(int k=0;k<4;k++){vec2 d=(k==0?vec2(1,0):k==1?vec2(0,1):k==2?vec2(.7,.7):vec2(.7,-.7))*px*r;vec4 p=texture2D(geo,u+d),q=texture2D(geo,u-d);
  float s=(2.*i-iz(p)-iz(q))/i;e=max(e,smoothstep(.05,.12,s));
  if(mundo(p))e=max(e,smoothstep(.35,.6,1.-dot(c.rgb,p.rgb))*.85);if(mundo(q))e=max(e,smoothstep(.35,.6,1.-dot(c.rgb,q.rgb))*.85);}
 e*=1.-smoothstep(60.,220.,c.a);}
 gl_FragColor=vec4(mix(texture2D(cor,u).rgb,tinta,e*forca),1.);}`);
const cFim = passe(U.b, `uniform sampler2D cor,geo;uniform vec2 px;uniform float foco,abre,max,sat,vin,clarao,t,chic;varying vec2 u;${Z}
float coc(vec2 p){return min(max,abs(iz(texture2D(geo,p))-1./foco)*abre);}
void main(){vec3 s=texture2D(cor,u).rgb;float n=1.,c0=coc(u);
 if(chic>.002){for(int k=1;k<48;k++){float f=(float(k)/47.-.5)*chic;s+=texture2D(cor,vec2(1.-abs(1.-mod(abs(u.x+f),2.)),u.y)).rgb;n+=1.;}}
 else if(abre>0.)for(int k=1;k<40;k++){float f=float(k),d=sqrt(f/40.)*max,a=f*2.39996;vec2 p=u+vec2(cos(a),sin(a))*d*px;float c=min(coc(p),c0+2.);float w=smoothstep(d-1.,d+1.,c);s+=texture2D(cor,p).rgb*w;n+=w;}
 s/=n;float l=dot(s,vec3(.3,.6,.1));s=mix(vec3(l),s,sat);vec2 v=(u-.5)*vec2(.8,1.);s*=1.-vin*smoothstep(.1,.42,dot(v,v)*1.4);
 s+=(fract(sin(dot(u*991.+t,vec2(12.98,78.23)))*43758.5)-.5)*.004;s=mix(s,vec3(1.),clarao);
 gl_FragColor=linearToOutputTexel(vec4(clamp(s,0.,1.),1.));}`);
const orto = new T.OrthographicCamera();

function pintar() {
  gl.setRenderTarget(rCor); gl.setClearColor(cena.fog.color, 1); gl.clear(); gl.render(cena, cam);
  const volta = [];
  cena.traverse(o => { if (o.userData.semTinta && o.visible) { o.visible = false; volta.push(() => o.visible = true); } else if (o.isMesh) { const m = o.material; o.material = o.userData.geo || matGeo; volta.push(() => o.material = m); } });
  gl.shadowMap.enabled = false; const auto = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false;
  gl.setRenderTarget(rGeo); gl.setClearColor(0, 0); gl.clear(); gl.render(cena, cam);
  gl.shadowMap.enabled = true; gl.shadowMap.autoUpdate = auto; volta.forEach(f => f());
  gl.setRenderTarget(rTinta); gl.clear(); gl.render(cTinta, orto); gl.setRenderTarget(null); gl.clear(); gl.render(cFim, orto);
}

// ---------- planos ----------
const planos = H0.planos.map(p => ({ ...p, ini: quando(p.em) }));
planos.forEach((p, i) => { p.ini = i ? p.ini - 2 / FPS : 0; if (i && p.ini <= planos[i - 1].ini) throw Error(`plano ${i + 1} começa antes do anterior`); });
planos.forEach((p, i) => p.fim = planos[i + 1]?.ini ?? tempo.duracao);
const ruido = (t, s) => Math.sin(t * 1.1 + s) * .6 + Math.sin(t * 2.3 + s * 2) * .4;
function camera(p, t) {
  const u = entre(t, p.ini, p.fim), ks = typeof p.camera === 'function' ? [p.camera(u, t, tempo)] : p.camera;
  let k = ks[0]; for (let i = 1; i < ks.length; i++) { const a = ks[i - 1], b = ks[i], ua = a.u ?? 0, ub = b.u ?? 1; if (u >= ua) { const v = (b.curva || p.curva || suave)(entre(u, ua, ub)); k = { pos: mix3(a.pos, b.pos, v), alvo: mix3(a.alvo, b.alvo, v), fov: mix(a.fov || 40, b.fov || 40, v), giro: mix(a.giro || 0, b.giro || 0, v), foco: a.foco && b.foco ? mix(a.foco, b.foco, v) : b.foco || a.foco }; } }
  const d = Math.hypot(...k.pos.map((v, i) => v - k.alvo[i])), vivo = d * .004;
  const tr = (p.tremor || []).reduce((s, x) => { const dt = t - quando(x.em); return s + (dt >= 0 && dt < .5 ? (x.forca || 1) * Math.exp(-9 * dt) * Math.sin(dt * 75) : 0); }, 0) * d * .02;
  cam.position.set(k.pos[0] + ruido(t, 1) * vivo + tr, k.pos[1] + ruido(t, 4) * vivo + tr * .7, k.pos[2]); cam.fov = k.fov || 40; cam.updateProjectionMatrix();
  cam.lookAt(...k.alvo);
  // chicote: 5 quadros borrados saindo do plano anterior e 6 chegando neste. `entra: 'chicote'` (direita) ou 'chicote-esq'
  const px_ = planos[planos.indexOf(p) + 1], sai = px_?.entra ? lim(1 - (p.fim - t) * FPS / 5) : 0, vem = p.entra ? lim(1 - (t - p.ini) * FPS / 6) : 0, ch = Math.max(sai, vem);
  U.b.chic.value = ch ** 1.4 * .55; if (ch) cam.rotateY(((vem ? p.entra : px_.entra).endsWith('esq') ? 1 : -1) * (vem ? -vem * vem : sai * sai) * .3);
  cam.rotateZ((k.giro || 0) + tr * .05); cam.updateMatrixWorld();
  U.b.foco.value = k.foco || d; U.b.abre.value = (p.desfoque || 0) * BASE / 12;
}
function luz(nome, alvoCam) {
  const l = typeof nome === 'object' ? nome : H0.luzes[nome]; if (!l) throw Error(`luz "${nome}" não existe`);
  hemi.color.set(l.ceu); hemi.groundColor.set(l.chao); hemi.intensity = l.ambiente ?? 1.4; sol.color.set(l.sol); sol.intensity = l.forca ?? 2;
  const dir = new T.Vector3(...l.dir).normalize(), r = l.area || 14, s = sol.shadow.camera; sol.target.position.set(...alvoCam); sol.position.copy(sol.target.position).addScaledVector(dir, 60);
  Object.assign(s, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 140 }); s.updateProjectionMatrix();
  cena.fog.color.set(l.nevoa); cena.fog.near = l.perto ?? 20; cena.fog.far = l.longe ?? 160; U.a.tinta.value.set(l.tinta || '#1d1420'); U.b.sat.value = l.sat ?? 1.15; U.b.vin.value = l.vinheta ?? .35; return l;
}

const fora = document.createElement('canvas'); fora.width = W; fora.height = H; const c2 = fora.getContext('2d');
// ---------- legenda em fragmentos de 1 a 4 palavras (padrão historias-biblicas-qualidade) ----------
const grupos = []; for (const w of tempos.palavras) { const g = grupos.at(-1), u = g?.at(-1); if (!g || u.frase !== w.frase || /[.,:;?!]$/.test(u.p) || g.length >= (CURTA ? 3 : 4) || [...g, w].map(x => x.p).join(' ').length > (CURTA ? 13 : 17) || w.ini - u.fim > .35) grupos.push([w]); else g.push(w); }
function escrito(txt, y, s, cor, k = 1) { c2.font = `800 ${s}px Baloo`; const l = c2.measureText(txt).width; if (l > W * .88) s *= W * .88 / l; s *= k; c2.font = `800 ${s}px Baloo`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round'; c2.lineWidth = s * .24; c2.strokeStyle = '#0d0b10'; c2.strokeText(txt, W / 2, y + s * .04); c2.strokeText(txt, W / 2, y); c2.fillStyle = cor; c2.fillText(txt, W / 2, y); }
function fragmentos(t, o) {
  if (q.has('limpo')) return; const i = grupos.findLastIndex(g => g[0].ini <= t + .02), g = grupos[i], p = [...planos].reverse().find(p => t >= p.ini - 1e-6);
  if (p?.titulo) p.titulo.forEach(([txt, cor], n) => escrito(txt, H * (.13 + n * .075), H * .062, cor || '#fff', .8 + .2 * chega((t - p.ini - n * .08) / .15)));
  if (!g || p?.semLegenda || t > Math.min(g.at(-1).fim + .3, grupos[i + 1]?.[0].ini ?? 1e9)) return;
  escrito(g.map(w => w.p).join(' ').replace(/[.,:;]+$/, ''), H * (p?.legendaY || o.y || .8), H * .054, '#fff', .9 + .1 * chega((t - g[0].ini) / .08));
}

// ---------- palavras que saltam, carimbos, sinais e balões ----------
/* no plano: salta: [{ em, txt, cor, x, y, tam, giro, dura, carimbo }]  x,y em fração da tela (padrão .5,.18); dura em segundos (some nos últimos .2)
             sinais: [{ em, dura, pos:[x,y,z] do mundo, txt:'!' | balao:(c,s)=>{}, bola:true (número em círculo), pensa, cor, tam }]  txt pode ser função(d) para contador; ficam presos ao ponto do mundo */
function letra(txt, x, y, s, cor, borda = .26) { c2.font = `${s}px Legenda`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round'; c2.lineWidth = s * borda; c2.strokeStyle = '#141018'; c2.strokeText(txt, x, y + s * .05); c2.strokeText(txt, x, y); c2.fillStyle = cor; c2.fillText(txt, x, y); }
function salta(p, t) {
  if (q.has('limpo')) return;
  for (let e of [...(p.salta || []), ...(p.sinais || []).map(e => ({ ...e, sinal: true }))]) {
    const t0 = e.em == null ? p.ini : quando(e.em), d = t - t0, dura = e.dura || Math.max(.5, p.fim - t0); if (d < 0 || d > dura) continue;
    if (typeof e.txt === 'function') e = { ...e, txt: e.txt(d) }; // contador
    let x = (e.x ?? .5) * W, y = (e.y ?? .18) * H, s = (e.tam || .058) * H; const k = e.fixo ? 1 : mola(d / .42), some = lim((dura - d) / .18);
    if (e.sinal) { const v = new T.Vector3(...(typeof e.pos === 'function' ? e.pos(t) : e.pos)).project(cam); if (v.z > 1) continue; x = (v.x + 1) / 2 * W; y = (1 - v.y) / 2 * H; s = (e.tam || .075) * H; }
    c2.save(); c2.globalAlpha = some; c2.translate(x, y); c2.rotate((e.giro || 0) + (e.sinal ? Math.sin(d * 14) * .09 : e.fixo ? 0 : Math.sin(d * 9) * .018)); 
    if (e.bola) { c2.scale(Math.max(.01, k), Math.max(.01, k)); c2.beginPath(); c2.arc(0, 0, s, 0, 7); c2.lineWidth = s * .24; c2.strokeStyle = '#141018'; c2.stroke(); c2.fillStyle = e.cor || '#ffd23f'; c2.fill(); c2.font = `${s * 1.35}px Legenda`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = '#141018'; c2.fillText(e.txt, 0, s * .08); }
    else if (e.carimbo) { const z = 1 + 1.4 * (1 - chega(d / .16)); c2.scale(z, z); c2.font = `${s}px Legenda`; const l = c2.measureText(e.txt).width / 2 + s * .4; c2.lineJoin = 'round'; c2.fillStyle = '#fbf3e4'; c2.beginPath(); c2.roundRect(-l, -s * .78, 2 * l, s * 1.56, s * .16); c2.fill(); for (const [m, w] of [[0, .11], [s * .15, .045]]) { c2.strokeStyle = e.cor || '#c2202c'; c2.lineWidth = s * w; c2.beginPath(); c2.roundRect(-l + m, -s * .78 + m, 2 * (l - m), s * 1.56 - 2 * m, s * .1); c2.stroke(); } c2.fillStyle = e.cor || '#c2202c'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillText(e.txt, 0, s * .06); }
    else { c2.scale(Math.max(.01, k), Math.max(.01, k)); if (e.balao) { const r = s; c2.lineWidth = r * .11; c2.strokeStyle = '#141018'; c2.fillStyle = '#fff'; c2.lineJoin = 'round'; if (e.pensa) for (const [bx, by, br] of [[-r * .5, r * 1.12, r * .15], [-r * .72, r * 1.45, r * .09]]) { c2.beginPath(); c2.arc(bx, by, br, 0, 7); c2.stroke(); c2.fill(); } c2.beginPath(); c2.roundRect(-r * 1.1, -r * .9, r * 2.2, r * 1.8, r * .5); if (!e.pensa) { c2.moveTo(-r * .4, r * .85); c2.lineTo(-r * .55, r * 1.35); c2.lineTo(r * .05, r * .85); } c2.stroke(); c2.fill(); e.balao(c2, r); }
      else { c2.font = `${s}px Legenda`; const l = c2.measureText(e.txt).width; if (!e.sinal && l > W * .86) s *= W * .86 / l; letra(e.txt, 0, 0, s, e.cor || (e.sinal ? '#ff3b30' : '#ffd23f')); } }
    c2.restore();
  }
}
// legenda curta: 1 a 3 palavras, até 13 letras, com a pontuação da fala, a 70,5% da altura
function curta(t, o) {
  if (q.has('limpo')) return; const i = grupos.findLastIndex(g => g[0].ini <= t + .02), g = grupos[i], p = [...planos].reverse().find(p => t >= p.ini - 1e-6);
  if (!g || p?.semLegenda || t > Math.min(g.at(-1).fim + .9, grupos[i + 1]?.[0].ini ?? 1e9)) return;
  letra(g.map(w => w.p).join(' '), W / 2, H * (p?.legendaY || o.y || .705), H * (o.tam || .042) * (.84 + .16 * chega((t - g[0].ini) / .08)), '#fff', .24);
}

// ---------- legenda: uma palavra por vez ----------
function legenda(t) {
  if (CURTA) return curta(t, H0.legenda);
  if (H0.legenda?.modo === 'fragmentos') return fragmentos(t, H0.legenda);
  const o = H0.legenda || {}; if (o === false || q.has('limpo')) return; const ps = tempos.palavras; let i = -1; for (let k = 0; k < ps.length && ps[k].ini <= t; k++) i = k; if (i < 0) return;
  const w = ps[i], prox = ps[i + 1]; if (t > w.fim + .25 && (!prox || prox.ini - w.fim > .3)) return;
  const txt = w.p.toUpperCase(); let s = DEITADO ? H * .06 : H * .047; c2.font = `${s}px Legenda`; const larg = c2.measureText(txt).width; if (larg > W * .84) s *= W * .84 / larg;
  s *= .86 + .14 * chega((t - w.ini) / .09); c2.font = `${s}px Legenda`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round';
  c2.lineWidth = s * .2; c2.strokeStyle = '#140d18'; c2.strokeText(txt, W / 2, H * YL + s * .05); c2.strokeText(txt, W / 2, H * YL);
  c2.fillStyle = o.destaques?.[norm(w.p)] || o.falas?.[w.frase] || '#fff'; c2.fillText(txt, W / 2, H * YL);
}

window.quadro = f => {
  const t = f / FPS, p = [...planos].reverse().find(p => t >= p.ini - 1e-6), u = entre(t, p.ini, p.fim);
  const ctx = { t, u, dt: t - p.ini, tempo, mundo, plano: p, fala: n => { const w = tempos.palavras.find(w => t >= w.ini && t < w.fim && (n == null || w.frase === n)); return w ? .35 + .65 * Math.abs(Math.sin((t - w.ini) * 17)) : 0; } };
  camera(p, t); const l = luz(typeof p.luz === 'function' ? p.luz(ctx) : p.luz, (typeof p.camera === 'function' ? p.camera(u, t, tempo) : p.camera[0]).alvo);
  H0.animar?.(ctx); p.animar?.(ctx); atores(p.atores?.(ctx) || [], t, l.cartao || '#ffffff');
  U.b.clarao.value = p.clarao ? .85 * (1 - chega((t - p.ini) / .2)) : 0; U.b.t.value = f % 97;
  if (!p.so2d) { pintar(); c2.drawImage(gl.domElement, 0, 0); } if (p.tela2d) { c2.save(); p.tela2d(c2, W, H, ctx); c2.restore(); } salta(p, t); /* tela2d: camada desenhada por cima; so2d: sem cena 3D */ legenda(t); return fora;
};
window.jpg = f => window.quadro(f).toDataURL('image/jpeg', .94);
window.info = { quadros: Math.round(tempo.duracao * FPS), planos: planos.map(p => ({ nome: p.nome, ini: p.ini, fim: p.fim })), sons: (H0.sons?.({ tempo }) || []) };
document.body.append(fora); window.quadro(0); window.pronto = true;
