// Objetos 3D realistas (sem contorno, material físico) para ficar em volta dos personagens chapados.
import * as T from 'three';
import { acaso, tela } from './cenario.js';
const soProfundidade = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float z;void main(){gl_FragColor=vec4(0.,0.,0.,z);}' });
export const real = o => { o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.userData.geo = m.isInstancedMesh ? null : soProfundidade; if (m.isInstancedMesh) m.userData.semTinta = true; } }); return o; };
const cinza = f => { const t = f(); t.colorSpace = T.NoColorSpace; return t; };
export function madeira(cor = '#9a7848', escura = '#3f2a14') {
  const veios = []; for (let i = 0; i < 150; i++) veios.push([acaso() * 512, 1 + acaso() * 5, acaso() * 6.3, 4 + acaso() * 12, acaso()]);
  const des = base => c => { c.fillStyle = base ? '#888' : cor; c.fillRect(0, 0, 512, 512); for (const [y, w, f, a, k] of veios) { c.globalAlpha = .12 + k * .4; c.strokeStyle = k > .8 ? (base ? '#ccc' : '#b07a48') : base ? '#111' : escura; c.lineWidth = w; c.beginPath(); for (let x = 0; x <= 512; x += 16) c.lineTo(x, y + Math.sin(x * .012 + f) * a + Math.sin(x * .05 + f * 3) * 2); c.stroke(); } c.globalAlpha = 1; };
  return new T.MeshStandardMaterial({ map: tela(512, 512, des(0)), bumpMap: cinza(() => tela(512, 512, des(1))), bumpScale: 1.1, roughness: .82 });
}
export function barro(cor = '#c56f42') { const p = []; for (let i = 0; i < 900; i++) p.push([acaso() * 512, acaso() * 512, 2 + acaso() * 16, acaso()]); const d = c => { c.fillStyle = cor; c.fillRect(0, 0, 512, 512); for (const [x, y, r, k] of p) { c.globalAlpha = .1; c.fillStyle = k > .5 ? '#3a160a' : '#e09a68'; c.beginPath(); c.ellipse(x, y, r * 2.4, r * .5, 0, 0, 7); c.fill(); } c.globalAlpha = 1; }; const t = tela(512, 512, d); return new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.2, roughness: .7, side: T.DoubleSide }); }
export function jarro(alt = 1, m = barro()) { const pts = [[.0, 0], [.2, 0], [.27, .08], [.36, .3], [.37, .48], [.29, .68], [.17, .8], [.15, .88], [.21, .97], [.19, 1], [.13, .9]].map(([r, y]) => new T.Vector2(r * alt, y * alt)); return real(new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(60), 48), m)); }
export function palha(n, w, d, alt, y = 0) { const g = new T.CylinderGeometry(.0045, .007, 1, 5), m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ roughness: .75 }), n), o = new T.Object3D(), c = new T.Color(); for (let i = 0; i < n; i++) { o.position.set((acaso() - .5) * w, y + acaso() * alt, (acaso() - .5) * d); o.rotation.set((acaso() - .5) * 1.1, acaso() * 6.3, Math.PI / 2 + (acaso() - .5) * 1.5); o.scale.set(1, .16 + acaso() * .22, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(['#d9a93f', '#b98328', '#efcf74', '#8f6420'][i % 4])); } m.frustumCulled = false; return real(m); }
// cocho de madeira com palha: tábuas inclinadas e pés cruzados. O menino é um cartão posto dentro.
export function cocho({ w = 1.35, h = .5, d = .62 } = {}) {
  const g = new T.Group(), m = madeira(), pinho = madeira('#ab8856'), tab = (a, b, e, x, y, z, rx = 0, rz = 0, mt = m) => { const o = new T.Mesh(new T.BoxGeometry(a, b, e), mt); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); g.add(o); };
  for (const s of [-1, 1]) { for (let i = 0; i < 2; i++) tab(w - .1 + i * .1, .135, .045, 0, h * .56 + i * .14, s * (d * .36 + i * .05), s * .34, (i - .5) * .012, i ? pinho : m); tab(.045, .27, d * .82, s * (w / 2 - .05), h * .7, 0, 0, s * -.16, pinho); for (const k of [-1, 1]) tab(.075, h * 1.3, .06, s * w * .36, h * .46, k * .04, k * .62, 0, m); }
  tab(w - .12, .04, d * .7, 0, h * .46, 0); g.add(palha(560, w * .8, d * .62, .1, h * .8)); return real(g);
}
