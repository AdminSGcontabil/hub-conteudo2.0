// Peças do "nível 3" (trailer de suspense): criatura gigante que se revela no escuro, em 2D, com brilho.
import { lim, suave } from './curvas.js';
const g = (c, cor, r) => { c.shadowColor = cor; c.shadowBlur = r; }, sem = c => { c.shadowBlur = 0; };
// peixe de frente, centro (0,0), rosto com ~1000 de largura e o dorso (onde alguém pode correr) passando em (0,-330).
// o: { e, d: olhos 0..1 | boca: 0 fechada .. 1 aberta | mira: [x,y] | pupila | t | cor (contorno) | luz (olhos e dentes) | corpo }
export function monstro(c, { e = 1, d = 1, boca = 0, mira = [0, 0], pupila = 0, t = 0, cor = '#1446d8', luz = '#eafaff', halo = '#2f8cff', corpo = '#03041c' } = {}) {
  c.save(); c.lineJoin = c.lineCap = 'round'; const mb = boca * 190, dorso = () => { c.moveTo(-560, 60); c.bezierCurveTo(-500, -250, -240, -330, 0, -330); c.bezierCurveTo(240, -330, 500, -250, 560, 60); };
  for (const k of [-1, 1]) { c.save(); c.scale(k, 1); const w = Math.sin(t * 2.2 + k) * 24; c.beginPath(); c.moveTo(480, 40); c.lineTo(690, -330 + w); c.quadraticCurveTo(680, -210 + w, 770, -150 + w); c.quadraticCurveTo(690, -70 + w, 800, 40 + w); c.quadraticCurveTo(690, 90 + w, 760, 230 + w); c.quadraticCurveTo(640, 210, 490, 330); c.closePath(); c.fillStyle = corpo; c.fill(); c.lineWidth = 26; c.strokeStyle = cor; c.stroke(); c.restore(); }
  c.beginPath(); dorso(); c.bezierCurveTo(590, 420 + mb, 360, 690 + mb, 0, 700 + mb); c.bezierCurveTo(-360, 690 + mb, -590, 420 + mb, -560, 60); c.fillStyle = corpo; c.fill(); c.lineWidth = 20; c.strokeStyle = cor; c.stroke();
  c.save(); c.clip(); c.beginPath(); dorso(); c.lineWidth = 104; c.stroke(); c.globalAlpha = .35; c.lineWidth = 9; for (let i = 0; i < 22; i++) { const x = -520 + (i * 211) % 1040, y = -40 + (i * 137) % 640; if (Math.abs(x) < 360) continue; c.beginPath(); c.arc(x, y, 30, .5, 2.6); c.stroke(); } c.restore();
  // olhos: disco branco com riscos em volta
  for (const [k, a] of [[-1, e], [1, d]]) if (a > .01) { c.save(); c.translate(k * 222, -74); c.beginPath(); c.rect(-260, -170 * a, 520, 360 * a); c.clip(); const p = 1 + Math.sin(t * 9 + k) * .012; c.scale(p, p);
    g(c, halo, 60); c.fillStyle = luz; c.beginPath(); c.ellipse(0, 0, 106, 102, 0, 0, 7); c.fill(); g(c, halo, 24); c.strokeStyle = luz; for (const [r, w, a0, a1] of [[127, 9, .2, 2.5], [134, 7, 2.9, 4.4], [148, 5, 4.7, 6.1], [153, 6, 1.1, 2]]) { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, a0 + Math.sin(t * 3) * .1, a1 + Math.sin(t * 4) * .1); c.stroke(); } sem(c);
    if (pupila) { c.fillStyle = corpo; c.beginPath(); c.arc(mira[0] * 52, mira[1] * 46, 40 * pupila, 0, 7); c.fill(); } c.restore(); }
  // boca: presas finas de cima e de baixo, garganta com luz no fundo
  const lb = 350, y0 = 226, topo = x => y0 - (x / lb) ** 2 * 96 - boca * 30, base = x => y0 + 26 - (x / lb) ** 2 * 110 + boca * 330 * Math.sqrt(Math.max(0, 1 - (x / lb) ** 2)), arco = f => { for (let i = 0; i <= 24; i++) { const x = -lb + i * lb / 12; c.lineTo(x, f(x)); } };
  if (boca > .02) { c.beginPath(); arco(topo); for (let i = 24; i >= 0; i--) { const x = -lb + i * lb / 12; c.lineTo(x, base(x)); } c.closePath(); const q = c.createRadialGradient(0, y0 + 150 * boca, 10, 0, y0 + 150 * boca, 330); q.addColorStop(0, '#000008'); q.addColorStop(.5, '#04103c'); q.addColorStop(1, halo); c.fillStyle = q; c.fill(); }
  c.fillStyle = luz; g(c, halo, 34); for (let i = 0; i < 15; i++) { const x = -lb + 26 + i * (2 * lb - 52) / 14, h = (i % 2 ? 52 : 78) * (1 + boca * .75), w = 23; c.beginPath(); c.moveTo(x - w, topo(x - w)); c.lineTo(x + 3, topo(x) + h); c.lineTo(x + w, topo(x + w)); c.closePath(); c.fill();
    if (i % 14) { const u = x + 13, k = (i % 2 ? 72 : 46) * (.3 + boca); c.beginPath(); c.moveTo(u - w, base(u - w)); c.lineTo(u, base(u) - k); c.lineTo(u + w, base(u + w)); c.closePath(); c.fill(); } }
  sem(c); c.restore();
}
// altura do dorso num ponto x, para apoiar os pés
export const dorsoY = x => { x = Math.min(559, Math.abs(x)); let a = 0, b = 1; for (let i = 0; i < 24; i++) { const u = (a + b) / 2, v = 1 - u, q = 3 * v * v * u * 240 + 3 * v * u * u * 500 + u ** 3 * 560; q < x ? a = u : b = u; } const u = a, v = 1 - u; return -330 * v ** 3 - 990 * v * v * u - 750 * v * u * u + 60 * u ** 3; };
// chuva em riscos na tela inteira; vel>0 corre para a esquerda (quem corre vai para a direita)
export function riscos(c, W, H, t, { n = 60, cor = '#5f86ff', a = .35, vel = 1.2 } = {}) { c.save(); c.strokeStyle = cor; for (let i = 0; i < n; i++) { const k = .4 + (i * .37) % .6, x = (((i * .6180) % 1 - t * vel * k) % 1.2 + 1.2) % 1.2 - .1, y = ((i * .7548) % 1 + t * 1.5 * k) % 1.1 - .05; c.globalAlpha = a * k; c.lineWidth = W * .0022 * k; c.beginPath(); c.moveTo(x * W, y * H); c.lineTo((x + .025 * vel) * W, (y - .035) * H); c.stroke(); } c.restore(); }
export const penumbra = (c, W, H, a = .8, r = .75) => { const q = c.createRadialGradient(W / 2, H * .48, W * .3, W / 2, H * .5, H * r); q.addColorStop(0, '#00000a00'); q.addColorStop(1, '#00000a'); c.save(); c.globalAlpha = a; c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore(); };
export const veu2 = (c, W, H, cor, a) => { if (a > 0) { c.save(); c.globalAlpha = lim(a); c.fillStyle = cor; c.fillRect(0, 0, W, H); c.restore(); } };
// contraluz: fio de luz colorido no contorno, do lado de onde a luz vem. { cor, x, y } em pixels da prancheta (x>0 = luz da direita)
const tmp = document.createElement('canvas');
export function contraluz(c, { cor = '#8fa8ff', x = 13, y = -8, a = .95 } = {}) {
  const k = c.canvas; if (tmp.width !== k.width || tmp.height !== k.height) { tmp.width = k.width; tmp.height = k.height; } const q = tmp.getContext('2d');
  q.globalCompositeOperation = 'copy'; q.drawImage(k, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = cor; q.fillRect(0, 0, k.width, k.height); q.globalCompositeOperation = 'destination-out'; q.drawImage(k, -x * 1.5, -y * 1.5);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = a; c.drawImage(tmp, 0, 0); c.restore();
}
