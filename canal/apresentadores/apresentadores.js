// Três apresentadores do canal. Prancheta 600x1000, solas em y=960.
import { forma, traco, junta, TINTA_COR as TI } from '/motor/personagens.js';
export const lim = (v, a, b) => Math.max(a, Math.min(b, v)), E = p => p.rosto || 'neutro';
export const curva = (c, cor, larg, fn) => { c.beginPath(); fn(); c.lineCap = c.lineJoin = 'round'; c.lineWidth = larg; c.strokeStyle = cor; c.stroke(); };
export const membro = (c, pts, larg, cor) => { traco(c, pts, larg + 20); traco(c, pts, larg, cor); };
// olhos: lista de [x, y, r]; pálpebra e sobrancelha mudam com a emoção
export function olhos(c, L, p, { pele, sob = TI, grossa = 13, iris = TI }) {
  const e = E(p), o = p.olhar || [0, 0];
  L.forEach(([x, y, r], i) => { const s = i ? 1 : -1;
    if (e === 'rindo' || e === 'feliz' && p.piscar || p.piscar && e !== 'susto') { curva(c, TI, 12, () => e === 'rindo' ? c.arc(x, y + r * .4, r * .8, Math.PI * 1.1, Math.PI * 1.9) : c.arc(x, y - r * .3, r * .8, .15, Math.PI - .15)); }
    else { const R = e === 'susto' ? r * 1.18 : r; forma(c, '#fffdf6', 10, () => c.ellipse(x, y, R * .92, R, 0, 0, 7)); forma(c, iris, 0, () => c.arc(x + o[0] * r * .4, y + o[1] * r * .4, e === 'susto' ? r * .3 : r * .5, 0, 7)); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + o[0] * r * .4 + r * .16, y + o[1] * r * .4 - r * .18, r * .15, 0, 7); c.fill();
      const cai = { esperto: i ? .2 : .85, raiva: .55, triste: .4, tedio: .9 }[e] || 0; if (cai) { c.save(); c.beginPath(); c.ellipse(x, y, R * .92 + 5, R + 5, 0, 0, 7); c.clip(); c.translate(x, y - R + cai * R); c.rotate(e === 'raiva' ? -s * .4 : e === 'triste' ? s * .35 : 0); c.fillStyle = pele; c.fillRect(-R * 2, -R * 3, R * 4, R * 3); traco(c, [[-R * 1.6, 0], [R * 1.6, 0]], 10); c.restore(); } }
    const sobe = { susto: -26, esperto: i ? -24 : 4, feliz: -8, rindo: -12, raiva: 12, triste: -4 }[e] || 0, g = { raiva: s * 16, triste: -s * 15, esperto: i ? -6 : 5 }[e] || 0; curva(c, sob, grossa, () => { c.moveTo(x - r, y - r - 20 + sobe - g); c.quadraticCurveTo(x, y - r - 34 + sobe, x + r, y - r - 20 + sobe + g); }); });
}
export function boca(c, x, y, w, p) {
  const e = E(p), f = lim(p.fala || 0, 0, 1);
  if (f > .05 || e === 'susto' || e === 'rindo') { const h = e === 'susto' ? w * .5 : w * (.18 + .5 * Math.max(f, e === 'rindo' ? .7 : 0)), l = e === 'susto' ? w * .42 : w * .72; c.save(); forma(c, '#5b1626', 10, () => e === 'susto' ? c.ellipse(x, y + 4, l, h, 0, 0, 7) : (c.moveTo(x - l, y - 6), c.quadraticCurveTo(x, y + 4, x + l, y - 6), c.quadraticCurveTo(x + l * .7, y + h * 1.7, x, y + h * 1.7), c.quadraticCurveTo(x - l * .7, y + h * 1.7, x - l, y - 6))); c.clip(); c.fillStyle = '#e8737a'; c.beginPath(); c.ellipse(x, y + h * 1.7, l * .6, h * .7, 0, 0, 7); c.fill(); if (e !== 'susto') { c.fillStyle = '#fffdf6'; c.fillRect(x - l * .7, y - 12, l * 1.4, 16); } c.restore(); return; }
  const k = { feliz: 20, neutro: 7, esperto: 10, triste: -18, raiva: -12, tedio: 0 }[e] ?? 6; curva(c, TI, 11, () => { c.moveTo(x - w * .6, y + (e === 'esperto' ? 8 : 0)); c.quadraticCurveTo(x, y + k * 1.6, x + w * .6, y - (e === 'esperto' ? 14 : 0)); });
}
export const braco = (c, s, o, p, { manga, larg = 44, pele, osso = 118, punho }) => { const m = p[s < 0 ? 'maoE' : 'maoD'] || [s * 46, 190], d = Math.hypot(...m), k = Math.min(1, osso * 1.96 / d), h = [o[0] + m[0] * k, o[1] + m[1] * k], j = junta(o, h, osso, m[1] < 0 ? s : -s); membro(c, [o, j, h], larg, manga); if (punho) { const a = Math.atan2(h[1] - j[1], h[0] - j[0]); c.save(); c.translate(...h); c.rotate(a); forma(c, punho, 9, () => c.roundRect(-20, -larg * .72, 26, larg * 1.44, 8)); c.restore(); } return h; };
export const mao = (c, h, pele, dedo) => { forma(c, pele, 10, () => c.arc(...h, 27, 0, 7)); if (dedo) { traco(c, [h, [h[0], h[1] - 52]], 32); traco(c, [h, [h[0], h[1] - 52]], 15, pele); } };
export const pernas = (c, p, { q, y, abre, cor, larg, pe }) => { const a = p.anda || 0, t = p.passo || 0; for (const s of [-1, 1]) { const f = t + (s > 0 ? Math.PI : 0), P = [q + s * abre + Math.sin(f) * 46 * a, 936 - Math.max(0, Math.cos(f)) * 30 * a]; membro(c, [[q + s * abre, y], P], larg, cor); pe(c, P, s); } };

// ---------- 1. Seu Tinta: escriba velho, magro, manchado de tinta
export const tinta = { desenho(c, p) {
  const b = -Math.abs(Math.sin(p.passo || 0)) * 10 * (p.anda || 0), pele = '#b9794c', man = '#2f4a86', man2 = '#223665';
  pernas(c, p, { q: 300, y: 840, abre: 42, cor: pele, larg: 20, pe: (c, P, s) => forma(c, '#7a4a28', 9, () => c.roundRect(P[0] - 30 + s * 8, P[1] - 4, 62, 26, 12)) });
  c.translate(0, b);
  const hE = braco(c, -1, [214, 486], p, { manga: man2, larg: 46, punho: '#e8c56a' });
  const tun = () => { c.moveTo(236, 430); c.quadraticCurveTo(178, 470, 168, 640); c.quadraticCurveTo(150, 800, 132, 868); c.quadraticCurveTo(300, 906, 468, 868); c.quadraticCurveTo(450, 800, 432, 640); c.quadraticCurveTo(422, 470, 364, 430); c.closePath(); };
  forma(c, man, 0, tun); c.save(); c.beginPath(); tun(); c.clip(); c.fillStyle = man2; c.beginPath(); c.moveTo(340, 420); c.quadraticCurveTo(410, 640, 392, 910); c.lineTo(500, 910); c.lineTo(500, 420); c.fill(); c.fillStyle = '#e8c56a'; c.fillRect(100, 842, 400, 20); for (let i = 0; i < 9; i++) { c.fillStyle = '#c8452f'; c.beginPath(); c.arc(142 + i * 40, 824, 7, 0, 7); c.fill(); } c.fillStyle = '#141a2e'; for (const [x, y, r] of [[236, 700, 26], [262, 728, 13], [222, 742, 9], [372, 770, 20], [394, 744, 8], [250, 588, 11]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore(); c.beginPath(); tun(); c.lineWidth = 14; c.strokeStyle = TI; c.stroke();
  traco(c, [[174, 640], [426, 640]], 38); traco(c, [[176, 640], [424, 640]], 22, '#a5522f');
  // rolo preso no cinto
  c.save(); c.translate(392, 662); c.rotate(.25); forma(c, '#f1dfb0', 10, () => c.roundRect(-20, -58, 40, 112, 10)); traco(c, [[-20, -4], [20, -4]], 9, '#c8452f'); c.restore();
  c.save(); c.translate(300, 440); c.rotate(p.cabeca || 0); c.translate(-300, -440);
  // cabeça comprida
  forma(c, '#e9e4da', 12, () => { c.ellipse(204, 292, 34, 62, .15, 0, 7); }); forma(c, '#e9e4da', 12, () => c.ellipse(396, 292, 34, 62, -.15, 0, 7));
  for (const s of [-1, 1]) forma(c, pele, 11, () => c.ellipse(300 + s * 104, 296, 22, 34, 0, 0, 7));
  forma(c, pele, 14, () => { c.moveTo(208, 210); c.bezierCurveTo(196, 330, 226, 440, 300, 446); c.bezierCurveTo(374, 440, 404, 330, 392, 210); c.bezierCurveTo(386, 120, 214, 120, 208, 210); });
  const fala = (p.fala || 0) * 22; // barba em ponta, com a ponta suja de tinta
  const bar = () => { c.moveTo(212, 330); c.quadraticCurveTo(222, 470, 262, 520 + fala); c.quadraticCurveTo(290, 600 + fala, 322, 612 + fala); c.quadraticCurveTo(326, 560, 346, 516 + fala); c.quadraticCurveTo(380, 460, 388, 330); c.quadraticCurveTo(372, 366, 300, 366); c.quadraticCurveTo(228, 366, 212, 330); }; forma(c, '#f2eee6', 13, bar); c.save(); c.beginPath(); bar(); c.clip(); c.fillStyle = '#2b3a78'; c.beginPath(); c.moveTo(250, 566 + fala); c.quadraticCurveTo(300, 548 + fala, 360, 572 + fala); c.lineTo(360, 660); c.lineTo(250, 660); c.fill(); c.restore(); for (const x of [270, 304, 336]) curva(c, '#c9c2b6', 7, () => { c.moveTo(x, 430); c.quadraticCurveTo(x + 2, 470, x + 6, 500); });
  boca(c, 300, 392, 44, p);
  olhos(c, [[258, 270, 30], [342, 270, 30]], p, { pele: '#a5683e', sob: '#f2eee6', grossa: 24 });
  forma(c, '#cf8a5b', 11, () => c.ellipse(300, 326, 25, 21, 0, 0, 7)); for (const s of [-1, 1]) forma(c, '#f2eee6', 10, () => { c.moveTo(302, 366); c.quadraticCurveTo(300 + s * 50, 352, 300 + s * 84, 390); c.quadraticCurveTo(300 + s * 46, 392, 302, 376); });
  // turbante baixo + cálamo atrás da orelha
  traco(c, [[412, 330], [452, 150]], 24); traco(c, [[412, 330], [452, 150]], 10, '#d9b25a'); traco(c, [[449, 164], [456, 134]], 11, '#2b3a78');
  // cabelo branco revolto preso por uma faixa
  forma(c, '#f2eee6', 13, () => { c.moveTo(196, 214); c.quadraticCurveTo(168, 200, 152, 168); c.quadraticCurveTo(184, 172, 198, 164); c.quadraticCurveTo(190, 136, 202, 108); c.quadraticCurveTo(222, 132, 244, 134); c.quadraticCurveTo(262, 92, 318, 78); c.quadraticCurveTo(306, 104, 322, 122); c.quadraticCurveTo(352, 104, 392, 112); c.quadraticCurveTo(376, 134, 390, 154); c.quadraticCurveTo(414, 158, 440, 148); c.quadraticCurveTo(428, 192, 404, 214); c.quadraticCurveTo(300, 172, 196, 214); }); curva(c, '#c9c2b6', 7, () => { c.moveTo(252, 172); c.quadraticCurveTo(256, 146, 276, 126); c.moveTo(330, 170); c.quadraticCurveTo(334, 152, 352, 138); c.moveTo(212, 184); c.quadraticCurveTo(208, 170, 212, 152); });
  curva(c, TI, 44, () => { c.moveTo(208, 208); c.quadraticCurveTo(300, 172, 392, 208); }); curva(c, '#c8452f', 23, () => { c.moveTo(208, 208); c.quadraticCurveTo(300, 172, 392, 208); });
  c.restore();
  mao(c, hE, pele); const hD = braco(c, 1, [386, 486], p, { manga: man, larg: 46, punho: '#e8c56a' }); p.itemD === 'rolo' && rolo(c, ...hD); mao(c, hD, pele, p.dedo);
} };
export const rolo = (c, x, y) => { c.save(); c.translate(x, y - 62); c.rotate(.1); c.scale(.72, .72); forma(c, '#f6e8c0', 13, () => c.rect(-62, -104, 124, 208)); for (let i = 0; i < 5; i++) traco(c, [[-40, -70 + i * 32], [i % 2 ? 16 : 40, -70 + i * 32]], 9, '#6b4a3a'); for (const q of [-108, 108]) { traco(c, [[-84, q], [84, q]], 36); traco(c, [[-84, q], [84, q]], 17, '#a5522f'); } c.restore(); };

// ---------- 2. Zefa: jumenta em pé, teimosa, com alforje de documentos
export const zefa = { desenho(c, p) {
  const b = -Math.abs(Math.sin(p.passo || 0)) * 12 * (p.anda || 0), pelo = '#8f86a8', esc = '#6a6184', claro = '#f0e4d4', e = E(p);
  curva(c, TI, 30, () => { c.moveTo(190, 760); c.quadraticCurveTo(80, 760, 96, 650 + Math.sin(p.rabo || 0) * 24); }); curva(c, pelo, 12, () => { c.moveTo(190, 760); c.quadraticCurveTo(80, 760, 96, 650 + Math.sin(p.rabo || 0) * 24); }); forma(c, '#3d3354', 10, () => c.ellipse(98, 632 + Math.sin(p.rabo || 0) * 24, 22, 38, .1, 0, 7));
  pernas(c, p, { q: 300, y: 800, abre: 62, cor: pelo, larg: 46, pe: (c, P, s) => forma(c, '#3d3354', 10, () => { c.moveTo(P[0] - 36, P[1] - 30); c.lineTo(P[0] + 36, P[1] - 30); c.lineTo(P[0] + 44, P[1] + 22); c.lineTo(P[0] - 44, P[1] + 22); c.closePath(); }) });
  c.translate(0, b);
  const hE = braco(c, -1, [196, 566], p, { manga: esc, larg: 42 });
  forma(c, pelo, 14, () => { c.moveTo(232, 470); c.bezierCurveTo(140, 560, 128, 700, 168, 800); c.bezierCurveTo(200, 868, 400, 868, 432, 800); c.bezierCurveTo(472, 700, 460, 560, 368, 470); c.closePath(); }); forma(c, claro, 0, () => c.ellipse(300, 716, 84, 104, 0, 0, 7));
  // alça e alforje
  traco(c, [[216, 520], [420, 742]], 32); traco(c, [[216, 520], [420, 742]], 16, '#b5562f'); for (const [x, r] of [[398, -.2], [430, .05], [458, .3]]) { c.save(); c.translate(x, 728); c.rotate(r); forma(c, '#f6e8c0', 9, () => c.roundRect(-13, -62, 26, 90, 9)); c.restore(); } forma(c, '#c8703a', 12, () => c.roundRect(368, 716, 124, 104, 20)); forma(c, '#a5522f', 10, () => { c.moveTo(368, 730); c.lineTo(492, 730); c.quadraticCurveTo(480, 786, 430, 788); c.quadraticCurveTo(380, 786, 368, 730); }); forma(c, '#f0b23a', 8, () => c.arc(430, 780, 11, 0, 7));
  c.save(); c.translate(300, 500); c.rotate(p.cabeca || 0); c.translate(-300, -500);
  // orelhas falam: em pé no susto, caídas na tristeza, uma dobrada no resto
  const or = { susto: [-.12, .12], raiva: [-1.25, 1.25], triste: [-1.7, 1.7], esperto: [-.2, 1], rindo: [-.45, .55], feliz: [-.3, .5] }[e] || [-.22, .8];
  or.forEach((a, i) => { const s = i ? 1 : -1; c.save(); c.translate(300 + s * 70, 208); c.rotate(a + Math.sin((p.rabo || 0) * .7 + i) * .05); forma(c, pelo, 13, () => { c.moveTo(-34, 10); c.bezierCurveTo(-64, -90, -34, -190, 0, -200); c.bezierCurveTo(34, -190, 64, -90, 34, 10); c.closePath(); }); forma(c, '#e3a5a0', 0, () => { c.moveTo(-14, -14); c.bezierCurveTo(-34, -90, -16, -150, 0, -162); c.bezierCurveTo(16, -150, 34, -90, 14, -14); c.closePath(); }); c.restore(); });
  forma(c, pelo, 14, () => { c.moveTo(192, 270); c.bezierCurveTo(190, 150, 410, 150, 408, 270); c.bezierCurveTo(408, 350, 420, 400, 414, 440); c.bezierCurveTo(400, 520, 200, 520, 186, 440); c.bezierCurveTo(180, 400, 192, 350, 192, 270); });
  forma(c, '#3d3354', 11, () => { c.moveTo(246, 196); c.quadraticCurveTo(232, 128, 262, 104); c.quadraticCurveTo(276, 132, 290, 134); c.quadraticCurveTo(296, 96, 324, 92); c.quadraticCurveTo(326, 128, 342, 138); c.quadraticCurveTo(366, 130, 372, 146); c.quadraticCurveTo(352, 200, 306, 226); c.quadraticCurveTo(268, 226, 246, 196); });
  olhos(c, [[250, 288, 36], [350, 288, 36]], p, { pele: esc, grossa: 15, sob: '#3d3354' });
  const q = (p.fala || 0) * 16; forma(c, claro, 14, () => c.ellipse(300, 428 + q * .4, 122, 74 + q, 0, 0, 7)); for (const s of [-1, 1]) forma(c, '#7a5a5a', 0, () => c.ellipse(300 + s * 46, 396, 12, 17, s * .3, 0, 7)); boca(c, 300, 444, 62, p); if (['esperto', 'feliz', 'neutro'].includes(e) && !(p.fala > .05)) forma(c, '#fffdf6', 8, () => c.roundRect(292, 448, 28, 24, 6));
  c.restore();
  // lenço
  forma(c, '#c8452f', 12, () => { c.moveTo(204, 500); c.quadraticCurveTo(300, 552, 396, 500); c.quadraticCurveTo(404, 534, 388, 548); c.quadraticCurveTo(300, 592, 212, 548); c.quadraticCurveTo(196, 534, 204, 500); }); forma(c, '#c8452f', 11, () => { c.moveTo(286, 566); c.lineTo(250, 640); c.lineTo(300, 616); c.lineTo(338, 646); c.lineTo(318, 566); c.closePath(); }); c.fillStyle = '#f6e8c0'; for (const [x, y] of [[236, 536], [274, 552], [326, 552], [364, 536]]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
  const casco = h => forma(c, '#3d3354', 10, () => c.roundRect(h[0] - 30, h[1] - 28, 60, 54, 18));
  casco(hE); const hD = braco(c, 1, [404, 566], p, { manga: pelo, larg: 42 }); if (p.itemD === 'rolo') rolo(c, ...hD); casco(hD);
} };

// ---------- 3. Botija: vaso de barro que foi quebrado, enterrado e colado
export const botija = { desenho(c, p) {
  const b = -Math.abs(Math.sin(p.passo || 0)) * 16 * (p.anda || 0), bar = '#cf6f42', esc = '#a84f2e', e = E(p), sus = e === 'susto' ? 1 : 0, ri = e === 'rindo' ? 1 : 0;
  pernas(c, p, { q: 300, y: 830, abre: 58, cor: esc, larg: 24, pe: (c, P, s) => forma(c, '#2f7f7a', 9, () => c.roundRect(P[0] - 36 + s * 10, P[1] - 12, 72, 34, 16)) });
  c.translate(300, 860 + b); c.rotate(p.cabeca || 0); c.translate(-300, -860);
  for (const s of [-1, 1]) curva(c, TI, 48, () => { c.moveTo(300 + s * 74, 262); c.bezierCurveTo(300 + s * 210, 220, 300 + s * 214, 380, 300 + s * 150, 430); }), curva(c, esc, 26, () => { c.moveTo(300 + s * 74, 262); c.bezierCurveTo(300 + s * 210, 220, 300 + s * 214, 380, 300 + s * 150, 430); });
  // o que guarda por dentro: rolo e ramo
  c.save(); c.translate(262, 214 - sus * 40); c.rotate(-.22); forma(c, '#f6e8c0', 10, () => c.roundRect(-22, -110, 44, 150, 12)); traco(c, [[-22, -62], [22, -62]], 9, '#2f7f7a'); c.restore(); curva(c, TI, 20, () => { c.moveTo(330, 214); c.quadraticCurveTo(336, 130, 372, 84 - sus * 30); }); curva(c, '#6f9a4a', 8, () => { c.moveTo(330, 214); c.quadraticCurveTo(336, 130, 372, 84 - sus * 30); }); for (const [x, y, r] of [[374, 80, .9], [336, 122, -.7], [366, 128, 1.1], [330, 164, -.6]]) forma(c, '#8fb85c', 8, () => c.ellipse(x, y - sus * 26, 13, 26, r, 0, 7));
  const V = () => { c.moveTo(214, 200); c.lineTo(250, 200); c.lineTo(268, 226); c.lineTo(292, 206); c.lineTo(386, 200); c.quadraticCurveTo(398, 226, 372, 246); c.lineTo(364, 316); c.bezierCurveTo(500, 370, 524, 560, 452, 700); c.bezierCurveTo(420, 770, 390, 800, 384, 848); c.quadraticCurveTo(300, 868, 216, 848); c.bezierCurveTo(210, 800, 180, 770, 148, 700); c.bezierCurveTo(76, 560, 100, 370, 236, 316); c.lineTo(228, 246); c.quadraticCurveTo(202, 226, 214, 200); };
  forma(c, bar, 0, V); c.save(); c.beginPath(); V(); c.clip(); c.fillStyle = esc; c.beginPath(); c.moveTo(420, 180); c.bezierCurveTo(480, 480, 430, 700, 360, 870); c.lineTo(560, 870); c.lineTo(560, 180); c.fill(); c.fillStyle = '#2f7f7a'; c.fillRect(60, 706, 480, 62); c.fillRect(200, 262, 200, 22); c.fillStyle = '#f6e8c0'; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(72 + i * 40, 762); c.lineTo(92 + i * 40, 714); c.lineTo(112 + i * 40, 762); c.fill(); } c.fillRect(60, 698, 480, 8); c.fillRect(60, 768, 480, 8);
  // pedaço de outra cor e remendos dourados
  c.fillStyle = '#e39a62'; c.beginPath(); c.moveTo(384, 330); c.lineTo(500, 380); c.lineTo(520, 480); c.lineTo(436, 452); c.fill(); c.restore();
  const racha = pts => { traco(c, pts, 19); traco(c, pts, 9, '#f5c542'); }; racha([[384, 332], [436, 452], [494, 474]]); racha([[122, 600], [170, 640], [158, 690]]); racha([[170, 640], [216, 660]]); c.beginPath(); V(); c.lineWidth = 15; c.strokeStyle = TI; c.lineJoin = 'round'; c.stroke();
  olhos(c, [[236, 474, 46], [364, 474, 46]], p, { pele: '#b9592f', grossa: 17, sob: '#5b2a1a' }); boca(c, 300, 590, 74, p); for (const s of [-1, 1]) forma(c, '#ea9a7a', 0, () => c.ellipse(300 + s * 134, 556, 27, 17, 0, 0, 7));
  for (const s of [-1, 1]) { const h = braco(c, s, [300 + s * 172, 610], p, { manga: esc, larg: 24, osso: 104 }); if (s > 0 && p.itemD === 'rolo') rolo(c, ...h); mao(c, h, '#f6e8c0', s > 0 && p.dedo); }
} };
