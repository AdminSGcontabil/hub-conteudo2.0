// Elenco por tema. Prancheta 600x1000, solas em y=960. Mesmas poses de apresentadores.js.
import { forma, traco, TINTA_COR as TI } from '/motor/personagens.js';
import { lim, curva, membro, olhos, boca, braco, mao, pernas, rolo } from '/apresentadores.js';
const E = p => p.rosto || 'neutro', pulo = (p, k = 12) => -Math.abs(Math.sin(p.passo || 0)) * k * (p.anda || 0);
const encolhe = (c, k) => { c.translate(300, 960); c.scale(k, k); c.translate(-300, -960); }; // cabe tudo na prancheta com braço aberto
const gira = (c, x, y, a, fn) => { c.save(); c.translate(x, y); c.rotate(a); c.translate(-x, -y); fn(); c.restore(); };
const recorta = (c, cor, fn, dentro) => { forma(c, cor, 0, fn); c.save(); c.beginPath(); fn(); c.clip(); dentro(); c.restore(); c.beginPath(); fn(); c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = TI; c.stroke(); };
const lupa = (c, x, y) => { traco(c, [[x, y + 20], [x + 14, y - 40]], 34); traco(c, [[x, y + 20], [x + 14, y - 40]], 16, '#a5522f'); forma(c, '#cfeef2', 0, () => c.arc(x + 30, y - 104, 58, 0, 7)); c.beginPath(); c.arc(x + 30, y - 104, 58, 0, 7); c.lineWidth = 32; c.strokeStyle = TI; c.stroke(); c.lineWidth = 13; c.strokeStyle = '#f0b23a'; c.stroke(); curva(c, '#fff', 9, () => c.arc(x + 30, y - 104, 34, 3.5, 4.5)); };
const lampiao = (c, x, y, t) => { c.fillStyle = 'rgba(255,205,90,.28)'; c.beginPath(); c.arc(x, y + 74, 92 + Math.sin(t || 0) * 5, 0, 7); c.fill(); curva(c, TI, 14, () => c.arc(x, y + 18, 30, Math.PI, 0)); forma(c, '#ffd866', 12, () => c.roundRect(x - 34, y + 30, 68, 88, 16)); forma(c, '#ff9a3c', 0, () => { c.moveTo(x, y + 46); c.quadraticCurveTo(x + 24, y + 84, x, y + 104); c.quadraticCurveTo(x - 24, y + 84, x, y + 46); }); for (const q of [30, 114]) { traco(c, [[x - 36, y + q], [x + 36, y + q]], 28); traco(c, [[x - 36, y + q], [x + 36, y + q]], 12, '#b5562f'); } };
const segura = (c, p, h) => p.itemD === 'rolo' ? rolo(c, ...h) : p.itemD === 'lupa' ? lupa(c, ...h) : p.itemD === 'lampiao' && lampiao(c, h[0], h[1], p.rabo);

// ---------- Cida: arqueóloga, a personagem geral
export const cida = { desenho(c, p) {
  const pele = '#a9683f', jq = '#1f8a83', jq2 = '#15635f', cab = '#33202a';
  pernas(c, p, { q: 300, y: 800, abre: 50, cor: '#d9b777', larg: 40, pe: (c, P, s) => forma(c, '#6a3b22', 11, () => c.roundRect(P[0] - 34 + s * 10, P[1] - 28, 70, 52, 16)) });
  c.translate(0, pulo(p));
  // trança atrás do corpo
  gira(c, 300, 440, p.cabeca || 0, () => { for (let i = 0; i < 5; i++) forma(c, cab, 11, () => c.ellipse(424 + Math.sin(i * .7 + (p.rabo || 0) * .3) * 8, 372 + i * 42, 32 - i * 2, 28, 0, 0, 7)); forma(c, '#f0b23a', 9, () => c.roundRect(406, 556, 36, 22, 8)); });
  const hE = braco(c, -1, [206, 530], p, { manga: jq2, larg: 44, punho: '#f6e8c0' });
  recorta(c, jq, () => { c.moveTo(228, 470); c.quadraticCurveTo(176, 500, 178, 640); c.quadraticCurveTo(172, 760, 188, 822); c.quadraticCurveTo(300, 850, 412, 822); c.quadraticCurveTo(428, 760, 422, 640); c.quadraticCurveTo(424, 500, 372, 470); c.closePath(); }, () => {
    c.fillStyle = '#f6e8c0'; c.beginPath(); c.moveTo(246, 450); c.lineTo(354, 450); c.lineTo(330, 850); c.lineTo(270, 850); c.fill(); c.fillStyle = jq2; c.fillRect(384, 440, 60, 420); });
  for (const x of [262, 338]) traco(c, [[x - (x < 300 ? 8 : -8), 490], [x + (x < 300 ? 6 : -6), 824]], 9);
  for (const x of [196, 350]) { forma(c, jq2, 10, () => c.roundRect(x, 632, 56, 60, 10)); traco(c, [[x + 4, 652], [x + 52, 652]], 8); }
  // pincéis no bolso e cinto
  for (const [x, cor] of [[366, '#f0b23a'], [388, '#c8452f']]) { traco(c, [[x, 640], [x + 2, 590]], 20); traco(c, [[x, 640], [x + 2, 590]], 8, cor); forma(c, '#f6e8c0', 7, () => c.roundRect(x - 9, 560, 22, 32, 8)); }
  traco(c, [[184, 744], [416, 744]], 42); traco(c, [[184, 744], [416, 744]], 22, '#8a4b2a'); forma(c, '#f0b23a', 9, () => c.roundRect(276, 722, 48, 44, 8));
  gira(c, 300, 460, p.cabeca || 0, () => {
    for (const s of [-1, 1]) forma(c, cab, 12, () => c.ellipse(300 + s * 112, 296, 34, 82, s * -.1, 0, 7));
    forma(c, pele, 14, () => { c.moveTo(190, 250); c.bezierCurveTo(180, 390, 226, 476, 300, 476); c.bezierCurveTo(374, 476, 420, 390, 410, 250); c.bezierCurveTo(396, 150, 204, 150, 190, 250); });
    for (const s of [-1, 1]) forma(c, '#c9744f', 0, () => c.ellipse(300 + s * 76, 378, 22, 13, 0, 0, 7));
    boca(c, 300, 416, 50, p);
    olhos(c, [[248, 306, 34], [352, 306, 34]], p, { pele: '#93552f', sob: cab, grossa: 15 });
    for (const x of [248, 352]) { c.beginPath(); c.arc(x, 306, 47, 0, 7); c.lineWidth = 20; c.strokeStyle = TI; c.stroke(); c.lineWidth = 9; c.strokeStyle = '#ffd866'; c.stroke(); } traco(c, [[295, 300], [305, 300]], 10, '#ffd866');
    curva(c, TI, 10, () => { c.moveTo(294, 350); c.quadraticCurveTo(302, 366, 314, 354); });
    // chapéu com um furo de tanto cavar
    forma(c, '#e2c184', 14, () => { c.moveTo(206, 206); c.bezierCurveTo(204, 90, 262, 66, 300, 92); c.bezierCurveTo(338, 66, 396, 90, 394, 206); c.closePath(); }); traco(c, [[210, 190], [390, 190]], 36); traco(c, [[210, 190], [390, 190]], 20, '#c8452f');
    forma(c, '#e2c184', 14, () => { c.moveTo(112, 214); c.quadraticCurveTo(300, 176, 488, 214); c.quadraticCurveTo(474, 250, 410, 244); c.quadraticCurveTo(300, 226, 190, 244); c.quadraticCurveTo(126, 250, 112, 214); });
    forma(c, '#6b4a3a', 7, () => c.ellipse(348, 134, 13, 10, .4, 0, 7));
  });
  forma(c, '#f0b23a', 11, () => { c.moveTo(226, 474); c.quadraticCurveTo(300, 516, 374, 474); c.quadraticCurveTo(380, 504, 346, 520); c.lineTo(300, 566); c.lineTo(254, 520); c.quadraticCurveTo(220, 504, 226, 474); });
  mao(c, hE, pele); const hD = braco(c, 1, [394, 530], p, { manga: jq, larg: 44, punho: '#f6e8c0' }); segura(c, p, hD); mao(c, hD, pele, p.dedo);
} };

// ---------- Jejum: leão da cova de Daniel, de babador e prato vazio (reis, impérios, coragem)
export const jejum = { desenho(c, p) {
  const pelo = '#eeb04a', esc = '#d18f2f', juba = '#a4481f', juba2 = '#7f3416', claro = '#fbe6bd', e = E(p), r = Math.sin(p.rabo || 0) * 22;
  const cauda = () => { c.moveTo(400, 780); c.bezierCurveTo(520, 800, 540, 690, 516, 600 + r); }; curva(c, TI, 40, cauda); curva(c, pelo, 20, cauda); forma(c, juba, 12, () => { c.moveTo(488, 618 + r); c.quadraticCurveTo(480, 556 + r, 520, 520 + r); c.quadraticCurveTo(562, 570 + r, 542, 622 + r); c.closePath(); });
  pernas(c, p, { q: 300, y: 800, abre: 68, cor: pelo, larg: 54, pe: (c, P, s) => { forma(c, claro, 12, () => c.roundRect(P[0] - 48 + s * 6, P[1] - 28, 96, 52, 26)); for (const k of [-16, 16]) traco(c, [[P[0] + k + s * 6, P[1] + 2], [P[0] + k + s * 6, P[1] + 20]], 7); } });
  c.translate(0, pulo(p));
  const hE = braco(c, -1, [186, 580], p, { manga: esc, larg: 48 });
  forma(c, pelo, 14, () => { c.moveTo(220, 500); c.bezierCurveTo(150, 580, 152, 740, 184, 806); c.bezierCurveTo(220, 862, 380, 862, 416, 806); c.bezierCurveTo(448, 740, 450, 580, 380, 500); c.closePath(); }); forma(c, claro, 0, () => c.ellipse(300, 726, 70, 92, 0, 0, 7));
  gira(c, 300, 500, p.cabeca || 0, () => {
    const inc = e === 'susto' ? 22 : e === 'raiva' ? 12 : 0, N = 15; // juba arrepia no susto
    forma(c, juba2, 14, () => { for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2, b = a - Math.PI / N, R = 208 + inc; i ? c.quadraticCurveTo(300 + Math.cos(b) * (R + 46), 318 + Math.sin(b) * (R + 40), 300 + Math.cos(a) * R * .93, 318 + Math.sin(a) * R * .93) : c.moveTo(300 + Math.cos(a) * R * .93, 318 + Math.sin(a) * R * .93); } });
    forma(c, juba, 0, () => c.arc(300, 318, 184, 0, 7));
    for (const s of [-1, 1]) { forma(c, pelo, 12, () => c.arc(300 + s * 122, 186, 42, 0, 7)); forma(c, '#c9744f', 0, () => c.arc(300 + s * 122, 190, 20, 0, 7)); }
    forma(c, pelo, 14, () => c.ellipse(300, 316, 146, 150, 0, 0, 7));
    olhos(c, [[244, 278, 35], [356, 278, 35]], p, { pele: esc, sob: juba2, grossa: 18 });
    const q = (p.fala || 0) * 14; forma(c, claro, 12, () => { c.ellipse(258, 382, 58, 44, 0, 0, 7); }); forma(c, claro, 12, () => c.ellipse(342, 382, 58, 44, 0, 0, 7)); forma(c, claro, 0, () => c.ellipse(300, 392 + q * .4, 88, 38 + q, 0, 0, 7));
    boca(c, 300, 412, 56, p); forma(c, '#5b2a2a', 10, () => { c.moveTo(264, 340); c.quadraticCurveTo(300, 324, 336, 340); c.quadraticCurveTo(326, 374, 300, 378); c.quadraticCurveTo(274, 374, 264, 340); }); traco(c, [[300, 378], [300, 400]], 8); for (const s of [-1, 1]) for (const k of [0, 18]) forma(c, juba2, 0, () => c.arc(300 + s * (52 + k), 384 + (k ? 10 : 0), 5, 0, 7));
  });
  // babador
  forma(c, '#fffdf6', 12, () => { c.moveTo(212, 508); c.quadraticCurveTo(300, 560, 388, 508); c.quadraticCurveTo(404, 640, 300, 680); c.quadraticCurveTo(196, 640, 212, 508); }); c.fillStyle = '#c8452f'; for (const [x, y] of [[246, 560], [300, 580], [354, 560], [272, 612], [328, 612], [300, 644]]) c.fillRect(x - 8, y - 8, 16, 16);
  const pata = h => forma(c, claro, 11, () => c.arc(...h, 34, 0, 7)); if (p.itemE === 'prato') { forma(c, '#dfe6ea', 12, () => c.ellipse(hE[0] - 8, hE[1] - 22, 84, 24, 0, 0, 7)); forma(c, '#b9c6ce', 0, () => c.ellipse(hE[0] - 8, hE[1] - 24, 48, 11, 0, 0, 7)); } pata(hE);
  const hD = braco(c, 1, [414, 580], p, { manga: pelo, larg: 48 }); segura(c, p, hD); if (p.dedo) { traco(c, [hD, [hD[0], hD[1] - 60]], 40); traco(c, [hD, [hD[0], hD[1] - 60]], 20, claro); } pata(hD);
} };

// ---------- Breu: corvo de lampião (noite, profetas, mistério)
export const breu = { desenho(c, p) {
  encolhe(c, .86); const pena = '#34365c', esc = '#23243f', brilho = '#5a62a0', e = E(p), r = Math.sin(p.rabo || 0) * .06;
  gira(c, 210, 720, r, () => { for (const k of [0, 1, 2]) forma(c, k % 2 ? pena : esc, 12, () => { c.moveTo(230, 700 + k * 22); c.quadraticCurveTo(120, 760 + k * 30, 62 + k * 22, 850 + k * 14); c.quadraticCurveTo(170, 870, 270, 800); c.closePath(); }); });
  pernas(c, p, { q: 310, y: 800, abre: 46, cor: '#e08a34', larg: 15, pe: (c, P) => { for (const k of [-1, 0, 1]) { const f = [P[0] + k * 34 + 8, P[1] + 14 - (k ? 0 : -4)]; traco(c, [[P[0], P[1] - 8], f], 26); } for (const k of [-1, 0, 1]) traco(c, [[P[0], P[1] - 8], [P[0] + k * 34 + 8, P[1] + 14 - (k ? 0 : -4)]], 11, '#e08a34'); } });
  c.translate(0, pulo(p, 20));
  const asa = (s, h, o) => { const dx = h[0] - o[0], dy = h[1] - o[1], d = Math.hypot(dx, dy); c.save(); c.translate(...o); c.rotate(Math.atan2(dy, dx)); if (s > 0) c.scale(1, -1); forma(c, s < 0 ? esc : pena, 13, () => { c.moveTo(-14, -34); c.quadraticCurveTo(d * .55, -58, d + 30, -14); c.quadraticCurveTo(d + 14, 8, d - 10, 12); c.quadraticCurveTo(d - 10, 40, d - 48, 34); c.quadraticCurveTo(d - 56, 64, d - 94, 52); c.quadraticCurveTo(10, 60, -14, 34); c.closePath(); }); c.restore(); };
  const alvo = (s, o) => { const m = p[s < 0 ? 'maoE' : 'maoD'] || [s * 46, 190], d = Math.hypot(...m), k = Math.min(1, 205 / d); return [o[0] + m[0] * k, o[1] + m[1] * k]; };
  asa(-1, alvo(-1, [200, 560]), [200, 560]);
  recorta(c, pena, () => { c.moveTo(230, 450); c.bezierCurveTo(130, 560, 140, 760, 220, 822); c.bezierCurveTo(280, 856, 360, 852, 402, 814); c.bezierCurveTo(470, 740, 462, 560, 380, 450); c.closePath(); }, () => { c.fillStyle = '#8f98c9'; c.beginPath(); c.ellipse(310, 690, 78, 128, 0, 0, 7); c.fill(); c.strokeStyle = pena; c.lineWidth = 9; for (const [x, y] of [[280, 620], [340, 620], [310, 664], [260, 706], [360, 706], [310, 750]]) { c.beginPath(); c.arc(x, y, 20, .3, Math.PI - .3); c.stroke(); } });
  gira(c, 300, 480, p.cabeca || 0, () => {
    const ar = e === 'susto' ? 34 : e === 'raiva' ? 16 : 0;
    forma(c, esc, 12, () => { c.moveTo(196, 206); c.quadraticCurveTo(170, 140 - ar, 190, 104 - ar); c.quadraticCurveTo(222, 126, 240, 150); c.quadraticCurveTo(236, 90 - ar, 268, 62 - ar); c.quadraticCurveTo(292, 100, 300, 142); c.quadraticCurveTo(316, 96 - ar * .6, 350, 84 - ar * .6); c.quadraticCurveTo(352, 140, 356, 190); c.closePath(); });
    forma(c, pena, 14, () => c.ellipse(300, 308, 144, 162, 0, 0, 7)); curva(c, brilho, 12, () => c.arc(300, 308, 122, 3.5, 4.3));
    olhos(c, [[244, 278, 44], [356, 278, 44]], p, { pele: esc, sob: '#8f98c9', grossa: 14 });
    const f = lim((p.fala || 0) * 1 + (e === 'susto' ? .8 : e === 'rindo' ? .7 : 0), 0, 1) * 52;
    if (f > 3) forma(c, '#5b1626', 10, () => { c.moveTo(252, 362); c.lineTo(348, 362); c.quadraticCurveTo(330, 392 + f, 300, 408 + f); c.quadraticCurveTo(270, 392 + f, 252, 362); });
    if (f > 3) forma(c, '#c9742a', 11, () => { c.moveTo(258, 380 + f * .5); c.quadraticCurveTo(300, 398 + f * .7, 342, 380 + f * .5); c.quadraticCurveTo(326, 424 + f, 300, 432 + f); c.quadraticCurveTo(274, 424 + f, 258, 380 + f * .5); });
    const tr = e === 'triste' ? 10 : 0; forma(c, '#f09a3e', 13, () => { c.moveTo(236, 356 + tr); c.quadraticCurveTo(300, 296, 364, 356 + tr); c.quadraticCurveTo(346, 390, 300, 432 - f * .5); c.quadraticCurveTo(254, 390, 236, 356 + tr); }); for (const s of [-1, 1]) forma(c, '#8a4b1c', 0, () => c.ellipse(300 + s * 20, 350, 5, 9, s * .4, 0, 7));
  });
  // cachecol listrado
  forma(c, '#c8452f', 12, () => { c.moveTo(196, 458); c.quadraticCurveTo(300, 518, 404, 458); c.quadraticCurveTo(414, 500, 396, 512); c.quadraticCurveTo(300, 562, 204, 512); c.quadraticCurveTo(186, 500, 196, 458); }); forma(c, '#c8452f', 12, () => { c.moveTo(226, 526); c.lineTo(286, 542); c.lineTo(270, 654); c.lineTo(204, 640); c.closePath(); }); traco(c, [[220, 566], [282, 580]], 12, '#f6e8c0'); traco(c, [[213, 606], [276, 620]], 12, '#f6e8c0');
  const o = [406, 560], h = alvo(1, o); segura(c, p, h); asa(1, h, o);
} };

// ---------- Bocão: peixe grande de Jonas, com um barquinho na cabeça (mar, dilúvio, viagens)
export const bocao = { desenho(c, p) {
  encolhe(c, .8); const cor = '#3f9fc4', esc = '#2b7599', claro = '#d9f0ea', e = E(p), r = Math.sin(p.rabo || 0);
  pernas(c, p, { q: 300, y: 850, abre: 66, cor: esc, larg: 30, pe: (c, P, s) => forma(c, '#f0a04a', 11, () => { c.moveTo(P[0] - 14, P[1] - 34); c.lineTo(P[0] + 14, P[1] - 34); c.quadraticCurveTo(P[0] + 60 + s * 8, P[1], P[0] + 56 + s * 8, P[1] + 22); c.lineTo(P[0] - 56 + s * 8, P[1] + 22); c.quadraticCurveTo(P[0] - 60 + s * 8, P[1], P[0] - 14, P[1] - 34); }) });
  c.translate(0, pulo(p, 16));
  c.save(); c.translate(500, 690); c.rotate(r * .16); forma(c, '#f0a04a', 13, () => { c.moveTo(-60, 20); c.quadraticCurveTo(20, -40, 40, -120); c.quadraticCurveTo(96, -60, 60, 6); c.quadraticCurveTo(100, 60, 50, 120); c.quadraticCurveTo(10, 60, -60, 50); c.closePath(); }); c.restore();
  c.translate(300, 860); c.rotate(p.cabeca || 0); c.translate(-300, -860);
  // barquinho encalhado
  c.save(); c.translate(312, 236); c.rotate(.12 + r * .05); traco(c, [[0, 0], [0, -146]], 24); traco(c, [[0, 0], [0, -146]], 10, '#a5522f'); forma(c, '#fffdf6', 11, () => { c.moveTo(12, -140); c.quadraticCurveTo(98, -90, 84, -30); c.lineTo(12, -30); c.closePath(); }); forma(c, '#c8452f', 9, () => { c.moveTo(-6, -146); c.lineTo(-50, -130); c.lineTo(-6, -112); c.closePath(); }); forma(c, '#b5703a', 13, () => { c.moveTo(-104, -16); c.lineTo(110, -16); c.quadraticCurveTo(84, 52, 40, 52); c.lineTo(-40, 52); c.quadraticCurveTo(-84, 52, -104, -16); }); c.restore();
  const V = () => { c.moveTo(300, 250); c.bezierCurveTo(500, 250, 548, 470, 520, 650); c.bezierCurveTo(494, 830, 400, 880, 300, 880); c.bezierCurveTo(200, 880, 106, 830, 80, 650); c.bezierCurveTo(52, 470, 100, 250, 300, 250); };
  recorta(c, cor, V, () => { c.fillStyle = esc; c.beginPath(); c.moveTo(470, 230); c.bezierCurveTo(500, 520, 480, 720, 400, 900); c.lineTo(600, 900); c.lineTo(600, 230); c.fill(); c.fillStyle = claro; c.beginPath(); c.ellipse(300, 830, 206, 210, 0, 0, 7); c.fill(); c.strokeStyle = '#a9d3cf'; c.lineWidth = 9; for (const x of [200, 250, 300, 350, 400]) { c.beginPath(); c.moveTo(x, 740); c.quadraticCurveTo(300 + (x - 300) * .8, 820, 300 + (x - 300) * .7, 890); c.stroke(); } c.fillStyle = '#7cc4dd'; for (const [x, y, q] of [[150, 350, 16], [190, 312, 10], [130, 400, 9], [430, 330, 12]]) { c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); } });
  olhos(c, [[212, 442, 50], [388, 442, 50]], p, { pele: esc, sob: '#1d4f69', grossa: 19 });
  // boca enorme: marca do personagem
  const f = lim((p.fala || 0) + (e === 'susto' ? 1 : e === 'rindo' ? .8 : 0), 0, 1);
  if (f > .05) { const h = 40 + f * 100, B = () => { c.moveTo(148, 580); c.quadraticCurveTo(300, 622, 452, 580); c.bezierCurveTo(446, 580 + h, 390, 612 + h, 300, 612 + h); c.bezierCurveTo(210, 612 + h, 154, 580 + h, 148, 580); }; recorta(c, '#5b1626', B, () => { c.fillStyle = '#e8737a'; c.beginPath(); c.ellipse(300, 622 + h, 104, h * .52, 0, 0, 7); c.fill(); c.fillStyle = '#fffdf6'; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(168 + i * 40, 574); c.lineTo(208 + i * 40, 574); c.lineTo(188 + i * 40, 628); c.fill(); } }); }
  else { const k = { feliz: 62, neutro: 26, esperto: 40, triste: -46, raiva: -34, tedio: 0 }[e] ?? 26; curva(c, TI, 15, () => { c.moveTo(150, 600 - k * .3); c.quadraticCurveTo(300, 600 + k * 1.5, 450, 600 - k * .3 - (e === 'esperto' ? 20 : 0)); }); if (k >= 0) { c.fillStyle = '#fffdf6'; } }
  for (const s of [-1, 1]) { const m = p[s < 0 ? 'maoE' : 'maoD'] || [s * 46, 190], o = [300 + s * 206, 640], d = Math.hypot(...m), k = Math.min(1, 150 / d), h = [o[0] + m[0] * k * .8, o[1] + m[1] * k]; if (s > 0) segura(c, p, h); c.save(); c.translate(...o); c.rotate(Math.atan2(h[1] - o[1], h[0] - o[0])); const D = Math.hypot(h[0] - o[0], h[1] - o[1]); forma(c, '#f0a04a', 12, () => { c.moveTo(-16, -24); c.quadraticCurveTo(D * .6, -58, D + 26, -34); c.quadraticCurveTo(D + 38, 0, D + 26, 34); c.quadraticCurveTo(D * .6, 58, -16, 24); c.closePath(); }); for (const q of [-14, 14]) traco(c, [[D * .5, q], [D + 8, q * 1.3]], 7); c.restore(); }
} };
