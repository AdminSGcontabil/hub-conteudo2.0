// Personagem articulado do "nível 2": perna fina com joelho, túnica curta, mão com dedos, reação que troca a cada 0,3-0,6 s.
// Aceita os mesmos chapéus, véus, barbas e itens de chapado.js. Prancheta 600x1000, solas em 960.
import { SOLA, junta } from './personagens.js';
import { chapa, linha, rosto, PRETO, LUZ } from './chapado.js';
import { lim, mola } from './curvas.js';
const cheio = (c, cor, fn) => { c.beginPath(); fn(); c.fillStyle = cor; c.fill(); };
const nuvem = (c, x, y, rx, ry, cor, a) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, cor); g.addColorStop(.4, cor); g.addColorStop(1, cor + '00'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const preso = (o, m, max) => { const d = Math.hypot(...m); return d <= max ? [o[0] + m[0], o[1] + m[1]] : [o[0] + m[0] / d * max, o[1] + m[1] / d * max]; };
function membro(c, a, j, b, larg, cor) {
  const f = () => { c.moveTo(...a); c.quadraticCurveTo(j[0], j[1], ...b); }; linha(c, larg + 15, f); linha(c, larg, f, cor);
  c.save(); c.globalAlpha = .28; c.translate(LUZ.x > 0 ? -larg * .22 : larg * .22, larg * .1); linha(c, larg * .4, f, LUZ.sombra); c.restore();
}
function maoDedos(c, j, h, pele, fecha) {
  const an = Math.atan2(h[1] - j[1], h[0] - j[0]), dedos = fecha ? [] : [-.75, -.25, .25, .8], L = i => i === 3 || i === 0 ? 27 : 33;
  c.save(); c.translate(...h); c.rotate(an); const ds = () => dedos.forEach((a, i) => { c.moveTo(4, 0); c.lineTo(Math.cos(a) * L(i), Math.sin(a) * L(i)); });
  if (dedos.length) linha(c, 22, ds); cheio(c, PRETO, () => c.arc(2, 0, fecha ? 25 : 21, 0, 7)); if (dedos.length) linha(c, 9.5, ds, pele); cheio(c, pele, () => c.arc(2, 0, fecha ? 17 : 14, 0, 7)); c.restore();
}
// rosto extra por cima do básico: tonto, choro, grito, vergonha + tinta de cor na testa ou no rosto inteiro
function extra(c, p, fx, y, by) {
  const e = p.rosto, t = p.giro || 0;
  if (e === 'tonto') for (const k of [-1, 1]) { const x = fx + k * 47; cheio(c, '#fff', () => c.arc(x, y, 36, 0, 7)); linha(c, 8, () => c.arc(x, y, 36, 0, 7)); linha(c, 5.5, () => { for (let i = 0; i <= 40; i++) { const r = i * .72, a = i * .42 + t; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } }); }
  if (e === 'grito') { for (const k of [-1, 1]) { const x = fx + k * 47; cheio(c, '#fff', () => c.arc(x, y - 8, 34, 0, 7)); linha(c, 8, () => c.arc(x, y - 8, 34, 0, 7)); cheio(c, PRETO, () => c.arc(x + (p.olhar?.[0] || 0) * 10, y - 8 + (p.olhar?.[1] || 0) * 10, 9, 0, 7)); linha(c, 9, () => { c.moveTo(x - 20, y - 60 - k * 5); c.lineTo(x + 20, y - 60 + k * 5); }); } }
  if (e === 'grito' || e === 'choro') { const a = e === 'grito' ? 40 : 26 + Math.sin(t * 9) * 5; cheio(c, PRETO, () => c.ellipse(fx + 4, by + 8, 33, a, 0, 0, 7)); cheio(c, '#c94a3e', () => c.ellipse(fx + 4, by + 8 + a * .45, 20, a * .42, 0, 0, 7)); }
  if (e === 'choro') for (const k of [-1, 1]) { const x = fx + k * 47; linha(c, 9, () => c.arc(x, y + 4, 19, Math.PI + .3, -.3)); linha(c, 9, () => { c.moveTo(x - 20, y - 42 + k * -9); c.lineTo(x + 20, y - 42 + k * 9); }); for (const [w, cor] of [[24, PRETO], [13, '#6fc4f2']]) linha(c, w, () => { c.moveTo(x + k * 12, y + 20); c.quadraticCurveTo(x + k * 32, y + 60, x + k * 24, y + 98 + Math.sin(t * 11 + k) * 8); }, cor); }
  if (p.suor) for (const [x, yy] of [[-186, -92], [-206, -20]]) { const d = (t * 40 + x) % 30; cheio(c, PRETO, () => { c.moveTo(x, yy - 28 + d); c.quadraticCurveTo(x - 25, yy + 16 + d, x, yy + 19 + d); c.quadraticCurveTo(x + 25, yy + 16 + d, x, yy - 28 + d); }); cheio(c, '#8fd6f7', () => { c.moveTo(x, yy - 12 + d); c.quadraticCurveTo(x - 14, yy + 9 + d, x, yy + 11 + d); c.quadraticCurveTo(x + 14, yy + 9 + d, x, yy - 12 + d); }); }
}
const TINTAS = { azul: ['#5b62c8', -.55], verde: ['#74b83c', .35], vermelho: ['#e0402c', 0] };
export const BARBA = { curta: 150, media: 196, longa: 262 };
/* ficha: pele, corpo, manga, barra (y do fim da roupa: 700 curta, 790 média, 900 longa), perna, extra(c,h), chapeu, atras, barba:[cor], barbaTam, costas, gordo (0..90 px a mais de barriga)
   pose: rosto (+ tonto choro grito), tinta azul|verde|vermelho, suor, giro, olhar, fala, maoE/maoD [x,y] do ombro (alcance 200), fechaE/fechaD, itemE/itemD, anda, passo, cabeca, joelho, pes:[dx,dy] no ar, agacha 0..1 */
export const pessoa = f => ({ desenho(c, p) {
  const pele = f.pele || '#d99a5f', an = p.anda || 0, s = p.passo || 0, ag = (p.agacha || 0) * 90, bob = -Math.abs(Math.sin(s)) * 18 * an + ag, base = (f.barra || 790) + bob, quad = 660 + bob;
  for (const k of [-1, 1]) { const w = s + (k > 0 ? Math.PI : 0), pe = [300 + k * 40 + Math.sin(w) * 78 * an, SOLA - 16 - Math.max(0, Math.cos(w)) * 58 * an], q = [300 + k * 34, quad]; if (p.pes) { pe[0] += p.pes[0] + Math.sin(s * 2 + k) * 40; pe[1] += p.pes[1]; }
    const d = Math.hypot(pe[0] - q[0], pe[1] - q[1]), j = junta(q, pe, Math.max(ag ? 118 : 148, d / 2 + 1), ag ? k * -1 : -1), jj = [2 * j[0] - (q[0] + pe[0]) / 2, 2 * j[1] - (q[1] + pe[1]) / 2]; membro(c, q, an || ag || p.pes ? jj : [q[0] + k * 6, (q[1] + pe[1]) / 2], pe, 19, f.perna || pele);
    linha(c, 25, () => { c.moveTo(pe[0] - 7, pe[1] + 6); c.lineTo(pe[0] + 27, pe[1] + 7); }); linha(c, 10, () => { c.moveTo(pe[0] - 7, pe[1] + 6); c.lineTo(pe[0] + 25, pe[1] + 7); }, f.pe || '#6b4226'); }
  c.save(); c.translate(0, bob); const b0 = base - bob;
  const braco = (k, m, it, fecha) => { const o = [300 + k * 50, 424], h = preso(o, m, 196), j = junta(o, h, Math.max(102, Math.hypot(h[0] - o[0], h[1] - o[1]) / 2 + 2), m[1] < 20 ? k : -k), jj = [2 * j[0] - (o[0] + h[0]) / 2, 2 * j[1] - (o[1] + h[1]) / 2]; membro(c, o, jj, h, 21, f.manga || f.corpo); it?.(c, ...h); maoDedos(c, j, h, pele, fecha || !!it); };
  if (!p.frenteD) braco(1, p.maoD || [52, 150], p.itemD, p.fechaD);
  const go = f.gordo || 0, ba = Math.sin(s) * 14 * an, corpo = () => { c.moveTo(248, 372); c.bezierCurveTo(216 - go, 470, 206 - go * 1.3, 600, 196 - go * .7 + ba, b0 - 14); c.quadraticCurveTo(300 + ba, b0 + 16, 404 + go * .7 + ba, b0 - 14); c.bezierCurveTo(394 + go * 1.3, 600, 384 + go, 470, 352, 372); c.closePath(); };
  chapa(c, f.corpo, null, corpo, { larg: 13, raio: 74, dentro: () => { c.save(); c.translate(300 + ba * .5, 372); c.scale(.7 * (1 + go / 90), .92); f.extra?.(c, (b0 - 372) / .92); c.restore(); nuvem(c, 304, 384, 110, 52, '#1c0f22', .6); c.save(); c.globalAlpha = .17; for (const x of [238, 284, 332, 370]) linha(c, 7, () => { c.moveTo(x + ba, b0); c.quadraticCurveTo(x, b0 - 110, 300 + (x - 300) * .7, b0 - 190); }, LUZ.sombra); c.restore(); } });
  braco(-1, p.maoE || [-52, 150], p.itemE, p.fechaE); if (p.frenteD) braco(1, p.maoD || [52, 150], p.itemD, p.fechaD);
  c.translate(302, 262); c.rotate(p.cabeca || 0); c.scale(.8, .8); f.atras?.(c, p);
  const T = TINTAS[p.tinta]; chapa(c, pele, null, () => c.ellipse(0, 0, 156, 160, 0, 0, 7), { raio: 112, dentro: () => { if (!f.barba && !f.costas) for (const k of [-1, 1]) nuvem(c, 44 + k * 78, 44, 38, 22, '#f0603c', .4); if (T) nuvem(c, 10, T[1] * 150, 210, T[1] ? 110 : 210, T[0], .62); if (f.chapeu) nuvem(c, 20, -112, 190, 70, '#2a1420', .3); } });
  const fx = p.frente ? 6 : 42, y = f.barba ? -26 : -6, by = f.barba ? 84 : 62, B = BARBA[f.barbaTam || 'curta'];
  if (f.barba && !f.costas) chapa(c, f.barba[0], null, () => { c.moveTo(-138, -4); c.quadraticCurveTo(-74, 46, -20, 36); c.quadraticCurveTo(40, 22, 84, 36); c.quadraticCurveTo(136, 28, 153, -2); c.bezierCurveTo(166, 90, 118, B - 18, 30, B + 14); c.bezierCurveTo(-70, B - 8, -142, 100, -138, -4); c.closePath(); }, { raio: 90, dentro: () => { c.save(); c.globalAlpha = .3; for (let i = 0; i < 9; i++) { const x = -100 + i * 28; linha(c, 6, () => { c.moveTo(x, 62 + (i * 29) % 30); c.quadraticCurveTo(x + 4, 100, x + (24 - x) * .3, B - 26 + (i * 13) % 20); }, i % 2 ? '#2a1208' : '#ffd9a0'); } c.restore(); } });
  if (!f.costas) { const novo = ['tonto', 'grito', 'choro'].includes(p.rosto); if (!novo) rosto(c, p, { fx, y, bocaY: by - y }); f.chapeu?.(c, p); extra(c, p, fx, y, by); } else f.chapeu?.(c, p);
  c.restore();
} });
// Atuação por marcas: atuar(t, [[tempo, pose], ...]). Números vão de uma pose à outra com mola curta; o rosto troca na hora, com piscada.
const mis = (a, b, u) => typeof b === 'number' ? (typeof a === 'number' ? a : 0) + (b - (typeof a === 'number' ? a : 0)) * u : Array.isArray(b) ? b.map((v, i) => mis(a?.[i], v, u)) : b;
export function atuar(t, marcas, dura = .26) {
  let i = marcas.findLastIndex(m => m[0] <= t); if (i < 0) i = 0; const [t0, b] = marcas[i], a = marcas[i - 1]?.[1] || b, u = i ? mola(lim((t - t0) / dura) * 1.1) : 1, r = { ...b };
  for (const k in b) if (typeof b[k] !== 'string' && typeof b[k] !== 'function' && typeof b[k] !== 'boolean') r[k] = i && a[k] !== undefined ? mis(a[k], b[k], u) : b[k];
  if (i && a.rosto !== b.rosto && t - t0 < .07) r.piscar = true; else if (t < .4 || ['susto', 'grito', 'medo', 'raiva'].includes(b.rosto)) r.piscar = false; return r;
}

// braço de quem assiste entrando por baixo do quadro, com a mão aberta (pose.abre 0..1 estica os dedos)
export const bracoPov = ({ pele = '#d99a5f', manga = '#2f86d0' } = {}) => ({ desenho(c, p) { const f = () => { c.moveTo(330, 1100); c.lineTo(300, 520); }; membro(c, [330, 1100], [312, 800], [300, 470], 84, pele); membro(c, [340, 1160], [334, 1000], [322, 830], 124, manga); linha(c, 14, () => { c.moveTo(250, 838); c.quadraticCurveTo(320, 806, 392, 832); });
  const D = [[-104, -86, 30], [-58, -168, 32], [-6, -188, 33], [46, -166, 31], [88, -118, 27]], k = .72 + .28 * (p.abre ?? 1), ds = () => D.forEach(([x, y]) => { c.moveTo(300 + x * .45, 400); c.lineTo(300 + x * k, 396 + y * k); }); linha(c, 58, ds); c.beginPath(); c.ellipse(298, 424, 78, 76, 0, 0, 7); c.fillStyle = PRETO; c.fill(); linha(c, 33, ds, pele); c.beginPath(); c.ellipse(298, 424, 65, 63, 0, 0, 7); c.fillStyle = pele; c.fill();
  c.save(); c.globalAlpha = .3; for (const [x, y] of D) linha(c, 6, () => { c.moveTo(300 + x * k * .6 - 7, 396 + y * k * .62); c.lineTo(300 + x * k * .6 + 7, 396 + y * k * .62 - 3); }, '#5a2c14'); nuvem(c, 340, 450, 60, 60, LUZ.sombra, .5); c.restore(); } });
