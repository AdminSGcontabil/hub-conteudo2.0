// Texturas pintadas em canvas + peças de cenário. Unidade = metro.
import * as T from 'three';
import { desenhar, L, A, SOLA } from './personagens.js';
let sem = 7; export const acaso = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
export const semear = n => { sem = n; };

const rampa = new T.DataTexture(new Uint8Array([110, 110, 110, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1);
rampa.minFilter = rampa.magFilter = T.NearestFilter; rampa.needsUpdate = true;

export function tela(w, h, fn, rep) {
  const k = document.createElement('canvas'); k.width = w; k.height = h; fn(k.getContext('2d'), w, h);
  const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); } return t;
}
const mancha = (c, w, h, n, a) => { for (let i = 0; i < n; i++) { c.fillStyle = acaso() < .5 ? `rgba(0,0,0,${a * acaso()})` : `rgba(255,255,255,${a * acaso()})`; const s = 2 + acaso() * 14; c.fillRect(acaso() * w, acaso() * h, s * (1 + acaso() * 3), s * .5); } };
export const TEX = {
  liso: (cor, rep = [1, 1]) => tela(512, 512, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); mancha(c, w, h, 900, .07); }, rep),
  tijolo: (cor, junta = '#00000055', rep = [1, 1]) => tela(512, 512, (c, w, h) => {
    c.fillStyle = cor; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const X = x * 128 + (y % 2) * 64, Y = y * 64; c.fillStyle = `rgba(${acaso() < .5 ? '0,0,0' : '255,255,255'},${acaso() * .12})`; c.fillRect(X, Y, 128, 64); c.strokeStyle = junta; c.lineWidth = 5; c.strokeRect(X, Y, 128, 64); }
    mancha(c, w, h, 500, .08); }, rep),
  tabua: (cor, rep = [1, 1]) => tela(512, 512, (c, w, h) => {
    c.fillStyle = cor; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { const Y = i * h / 6; c.fillStyle = `rgba(0,0,0,${acaso() * .18})`; c.fillRect(0, Y, w, h / 6); c.fillStyle = '#0007'; c.fillRect(0, Y, w, 5); c.fillRect(acaso() * w, Y, 5, h / 6);
      for (let k = 0; k < 7; k++) { c.strokeStyle = `rgba(0,0,0,${.05 + acaso() * .12})`; c.lineWidth = 2; const y = Y + 8 + acaso() * 70; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(170, y + 8, 340, y - 8, w, y); c.stroke(); } } }, rep),
  xadrez: (a, b, rep = [1, 1]) => tela(256, 256, c => { c.fillStyle = a; c.fillRect(0, 0, 256, 256); c.fillStyle = b; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); mancha(c, 256, 256, 160, .06); }, rep),
  listras: (a, b, n) => tela(64, 512, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(0, i * h / n, w, h / n + 1); } mancha(c, w, h, 90, .08); }),
};
export const mat = (cor, o = {}) => new T.MeshToonMaterial({ color: typeof cor === 'string' ? cor : '#ffffff', map: cor?.isTexture ? cor : null, gradientMap: rampa, ...o });
// Brilhos e feixes: fora do passe de tinta
export function brilho(cor, tam, op = 1) {
  const t = tela(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#fffa'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, color: cor, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(tam); s.userData.semTinta = true; return s;
}
export function feixe(cor, comp, r, op = .3) {
  const t = tela(8, 128, c => { const g = c.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#fff'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, 8, 128); });
  const g = new T.ConeGeometry(r, comp, 40, 1, true); g.translate(0, -comp / 2, 0); g.rotateZ(Math.PI / 2);
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: cor, map: t, transparent: true, opacity: op, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.userData.semTinta = true; return m;
}
export function peca(geo, m, x = 0, y = 0, z = 0, pai) { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pai?.add(o); return o; }
export const caixa = (w, h, d, m, x, y, z, pai) => peca(new T.BoxGeometry(w, h, d), m, x, y, z, pai);
export const cilindro = (r1, r2, h, m, x, y, z, pai, n = 28) => peca(new T.CylinderGeometry(r1, r2, h, n), m, x, y, z, pai);
export function pedra(r, m, x, y, z, pai) { const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position, k = {}; for (let i = 0; i < p.count; i++) { const id = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(2)).join(); const s = k[id] ??= .8 + acaso() * .4; p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * .7, p.getZ(i) * s); } const f = g.toNonIndexed(); f.computeVertexNormals(); return peca(f, m, x, y, z, pai); }
export function arvore(x, z, pai, alt = 4, cor = '#3f7f3a') { const g = new T.Group(); cilindro(.12, .2, alt * .5, mat('#5a3a26'), 0, alt * .25, 0, g, 9); for (let i = 0; i < 5; i++) peca(new T.IcosahedronGeometry(alt * (.17 + acaso() * .08), 1), mat(cor), (acaso() - .5) * alt * .35, alt * (.55 + acaso() * .3), (acaso() - .5) * alt * .35, g); g.position.set(x, 0, z); pai?.add(g); return g; }
export function casa(x, z, pai, { w = 4, h = 3, d = 4, parede = '#e9d8b4', telhado = '#a8442f' } = {}) { const g = new T.Group(); caixa(w, h, d, mat(TEX.liso(parede)), 0, h / 2, 0, g); const t = peca(new T.CylinderGeometry(.01, w * .78, h * .6, 4, 1), mat(telhado), 0, h * 1.3, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = d / w; caixa(.9, 1.8, .1, mat('#5f3b25'), 0, .9, d / 2 + .04, g); g.position.set(x, 0, z); pai?.add(g); return g; }
// Sala vista por dentro: fundo em z=-d/2, lados, piso; sem parede da câmera
export function sala(pai, { w = 6, h = 3.4, d = 6, parede, piso, rodape = '#4a3020' }) { const g = new T.Group(); caixa(w, .2, d, piso, 0, -.1, 0, g); caixa(w, h, .2, parede, 0, h / 2, -d / 2, g); for (const s of [-1, 1]) { const p = caixa(.2, h, d, parede, s * w / 2, h / 2, 0, g); const r = caixa(.08, .2, d, mat(rodape), s * (w / 2 - .13), .1, 0, g); } caixa(w, .2, .08, mat(rodape), 0, .1, -d / 2 + .13, g); pai?.add(g); return g; }
export function ceu(topo, base, { estrelas = 0, nuvens = 0, corNuvem = '#ffffff' } = {}) {
  const t = tela(2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h * .56); g.addColorStop(0, topo); g.addColorStop(1, base); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < estrelas; i++) { c.fillStyle = `rgba(255,255,255,${.3 + acaso() * .7})`; const s = 1 + acaso() * 2.4; c.fillRect(acaso() * w, acaso() * h * .5, s, s); }
    c.fillStyle = corNuvem; for (let i = 0; i < nuvens; i++) { c.globalAlpha = .35 + acaso() * .5; c.beginPath(); c.ellipse(acaso() * w, h * (.12 + acaso() * .34), 60 + acaso() * 190, 5 + acaso() * 10, 0, 0, 7); c.fill(); } c.globalAlpha = 1; });
  const m = new T.Mesh(new T.SphereGeometry(400, 32, 20), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, depthWrite: false })); m.userData.semTinta = true; m.renderOrder = -10; return m;
}
// Recorte com transparência (cartões, plantas): material do passe de profundidade
export const geoRecorte = t => new T.ShaderMaterial({ uniforms: { map: { value: t } }, side: T.DoubleSide, vertexShader: 'varying vec2 u;varying float z;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform sampler2D map;varying vec2 u;varying float z;void main(){if(texture2D(map,u).a<.5)discard;gl_FragColor=vec4(0.,0.,0.,z);}' });
// Plateia: cartões fixos que dividem UMA textura (barato para multidões). cartaz(ficha, pose) devolve um criador (x,z,pai,escala)
export function cartaz(ficha, pose = {}) {
  const t = tela(L, A, c => desenhar(c, ficha, pose)), g = new T.PlaneGeometry(L * .0022, A * .0022); g.translate(0, (A / 2 - (A - SOLA)) * .0022, 0);
  const m = new T.MeshBasicMaterial({ map: t, alphaTest: .5, side: T.DoubleSide }), geo = geoRecorte(t);
  return Object.assign((x, z, pai, e = 1) => { const o = new T.Mesh(g, m); o.position.set(x, 0, z); o.scale.setScalar(e); o.castShadow = true; o.userData.geo = geo; pai?.add(o); return o; }, { material: m });
}
// Plantação em fileiras recortadas, de x0 a x1 e de z0 (frente) a z1 (fundo). Devolve as fileiras para balançar no animar
export function plantacao(x0, x1, z0, z1, pai, { cor = '#e0a92e', escura = '#a86f1c', alt = 1.05, passo = .75 } = {}) {
  const w = x1 - x0, t = tela(1024, 256, (c, W, H) => { for (let i = 0; i < 190; i++) { const x = acaso() * W, h = H * (.55 + acaso() * .38), dx = (acaso() - .5) * 26; for (const X of [x - W, x, x + W]) { c.strokeStyle = acaso() < .4 ? escura : cor; c.lineWidth = 5; c.beginPath(); c.moveTo(X, H); c.quadraticCurveTo(X, H - h * .6, X + dx, H - h); c.stroke(); c.fillStyle = i % 3 ? '#f4c95a' : cor; c.beginPath(); c.ellipse(X + dx, H - h + 12, 7, 23, dx * .012, 0, 7); c.fill(); } } });
  t.wrapS = T.RepeatWrapping; const m = mat(t, { alphaTest: .5, side: T.DoubleSide }), geo = geoRecorte(t), fs = [];
  for (let z = z0, i = 0; z > z1; z -= passo * (1 + i * .045), i++) { const g = new T.PlaneGeometry(w, alt); g.translate(0, alt / 2, 0); const u = g.attributes.uv, d = acaso(); for (let k = 0; k < u.count; k++) u.setX(k, u.getX(k) * w / 4 + d); const o = new T.Mesh(g, m); o.position.set((x0 + x1) / 2, 0, z); o.receiveShadow = true; o.userData.geo = geo; o.userData.x = o.position.x; pai.add(o); fs.push(o); }
  return fs;
}
