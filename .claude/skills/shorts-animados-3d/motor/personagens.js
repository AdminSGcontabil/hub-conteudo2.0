// Personagem 2D em prancheta 600x1000 (solas em y=960). Tudo original, desenhado por código.
export const L = 600, A = 1000, SOLA = 960;
const TINTA = '#1d1420';
const lim = (v, a, b) => Math.max(a, Math.min(b, v));

export const TINTA_COR = TINTA;
export function traco(c, pts, larg, cor = TINTA) {
  c.lineWidth = larg; c.strokeStyle = cor; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke();
}
export function forma(c, cor, larg, fn) {
  c.beginPath(); fn(); c.fillStyle = cor; c.fill();
  if (larg) { c.lineWidth = larg; c.strokeStyle = TINTA; c.lineJoin = 'round'; c.stroke(); }
}
// cotovelo/joelho: IK de dois ossos
export function junta(a, b, osso, lado) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
  const h = Math.sqrt(Math.max(0, osso * osso - d * d / 4));
  return [(a[0] + b[0]) / 2 - dy / d * h * lado, (a[1] + b[1]) / 2 + dx / d * h * lado];
}
function alcance(a, b, max) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  return d <= max ? b : [a[0] + dx / d * max, a[1] + dy / d * max];
}

// Objetos de mão. (x,y) = mão. Acrescente os da sua história aqui.
export const OBJETOS = {
  lanterna(c, x, y) { forma(c, '#ffd66b', 9, () => c.roundRect(x - 24, y + 14, 48, 60, 8)); forma(c, '#8a4b2a', 8, () => c.rect(x - 30, y + 70, 60, 14)); traco(c, [[x - 20, y + 14], [x, y - 8], [x + 20, y + 14]], 7); },
  sino(c, x, y) { forma(c, '#f0b23a', 10, () => { c.moveTo(x - 38, y + 66); c.quadraticCurveTo(x - 26, y + 50, x - 24, y + 24); c.arc(x, y + 24, 24, Math.PI, 0); c.quadraticCurveTo(x + 26, y + 50, x + 38, y + 66); c.closePath(); }); forma(c, '#7a4a12', 6, () => c.arc(x, y + 74, 9, 0, 7)); },
  chave(c, x, y) { traco(c, [[x, y], [x + 60, y - 30]], 15); traco(c, [[x, y], [x + 60, y - 30]], 7, '#f0b23a'); forma(c, '#f0b23a', 7, () => c.arc(x + 66, y - 33, 14, 0, 7)); },
  carta(c, x, y) { forma(c, '#fff6dd', 8, () => c.rect(x - 40, y - 26, 80, 54)); traco(c, [[x - 40, y - 26], [x, y + 6], [x + 40, y - 26]], 5); },
  pa(c, x, y) { traco(c, [[x - 20, y - 90], [x + 30, y + 90]], 18); traco(c, [[x - 20, y - 90], [x + 30, y + 90]], 8, '#b5762f'); forma(c, '#b9bdd0', 9, () => { c.moveTo(x + 2, y + 92); c.lineTo(x + 62, y + 76); c.lineTo(x + 66, y + 140); c.lineTo(x + 46, y + 164); c.lineTo(x + 14, y + 150); c.closePath(); }); },
  saco(c, x, y) { forma(c, '#e2c27c', 10, () => { c.moveTo(x - 14, y + 8); c.bezierCurveTo(x - 90, y + 60, x - 60, y + 130, x, y + 130); c.bezierCurveTo(x + 60, y + 130, x + 90, y + 60, x + 14, y + 8); c.closePath(); }); },
};

// Chapéus e cabelos. Centro da cabeça = (0,0), raio 140.
export const CHAPEUS = {
  nenhum() {},
  quepe(c) { forma(c, '#26345f', 13, () => { c.moveTo(-150, -70); c.quadraticCurveTo(-175, -165, -60, -178); c.quadraticCurveTo(0, -196, 60, -178); c.quadraticCurveTo(175, -165, 150, -70); c.closePath(); }); forma(c, '#141a33', 11, () => c.roundRect(-152, -92, 304, 34, 14)); forma(c, '#f0b23a', 7, () => c.arc(0, -128, 17, 0, 7)); },
  gorro(c) { forma(c, '#7c86c9', 13, () => { c.moveTo(-138, -56); c.quadraticCurveTo(-120, -200, 30, -196); c.quadraticCurveTo(190, -170, 206, 0); c.quadraticCurveTo(150, -90, 138, -56); c.closePath(); }); forma(c, '#f4f0ff', 11, () => c.roundRect(-150, -80, 300, 40, 20)); forma(c, '#f4f0ff', 9, () => c.arc(206, 14, 25, 0, 7)); },
  capacete(c) { forma(c, '#8d97ab', 13, () => { c.arc(0, -20, 150, Math.PI, 0); c.closePath(); }); },
  coque(c) { CHAPEUS.cabelo(c); forma(c, '#2a1a1c', 11, () => c.arc(0, -168, 36, 0, 7)); },
  cabelo(c, cor = '#4a2b1d') { forma(c, cor, 12, () => { c.arc(0, 0, 141, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(60, -92, 0, -84); c.quadraticCurveTo(-90, -86, -141, -9); c.closePath(); }); },
  longo(c, cor = '#6b2f1c') { forma(c, cor, 12, () => { c.arc(0, 0, 146, Math.PI * .93, Math.PI * 2.07); c.quadraticCurveTo(96, -60, 40, -84); c.quadraticCurveTo(-70, -84, -146, 31); c.closePath(); }); },
};

// [olho, boca, sobrancelha]
export const ROSTOS = {
  neutro: ['ponto', 'reta', 0], feliz: ['ponto', 'sorriso', -6], rindo: ['arco', 'riso', -10],
  susto: ['aberto', 'o', -22], medo: ['aberto', 'dentes', -14], raiva: ['ponto', 'dentes', 20],
  triste: ['ponto', 'triste', -16], esforco: ['aperto', 'dentes', 12], esperto: ['meio', 'lado', 6],
  dormindo: ['fechado', 'ozinho', 0], tedio: ['meio', 'reta', 0],
};

function rosto(c, p) {
  const [olho, bocaBase, sob] = ROSTOS[p.rosto] || ROSTOS.neutro;
  const vx = (p.virar || 0) * 62, ox = (p.olhar?.[0] || 0) * 9, oy = (p.olhar?.[1] || 0) * 9;
  const abre = Math.abs(p.virar || 0) > .75 ? 34 : 44;
  for (const s of [-1, 1]) {
    const x = vx + s * abre, y = -8;
    const o = p.piscar && olho !== 'fechado' && olho !== 'arco' ? 'fechado' : olho;
    if (o === 'ponto') forma(c, TINTA, 0, () => c.ellipse(x + ox, y + oy, 12, 16, 0, 0, 7));
    if (o === 'aberto') { forma(c, '#fff', 8, () => c.arc(x, y, 27, 0, 7)); forma(c, TINTA, 0, () => c.arc(x + ox, y + oy, 9, 0, 7)); }
    if (o === 'meio') { forma(c, TINTA, 0, () => { c.arc(x + ox, y, 18, 0, Math.PI); c.closePath(); }); traco(c, [[x - 26, y], [x + 26, y]], 9); }
    if (o === 'fechado') { c.beginPath(); c.arc(x, y - 6, 22, .25, Math.PI - .25); c.lineWidth = 9; c.strokeStyle = TINTA; c.lineCap = 'round'; c.stroke(); }
    if (o === 'arco') { c.beginPath(); c.arc(x, y + 10, 22, Math.PI + .2, -.2); c.lineWidth = 9; c.strokeStyle = TINTA; c.lineCap = 'round'; c.stroke(); }
    if (o === 'aperto') traco(c, [[x - s * 18, y - 16], [x + s * -0 + s * -(-14), y], [x - s * 18, y + 16]].map(([a, b]) => [2 * x - a, b]), 9);
    if (sob) { const by = y - 44 + Math.min(0, sob) * .7; traco(c, [[x - s * 24, by + sob * .5], [x + s * 24, by - sob * .5]], 9); }
  }
  const bx = vx, by = 62, f = lim(p.fala || 0, 0, 1);
  const boca = f > .15 && !['dentes', 'riso'].includes(bocaBase) ? 'fala' : bocaBase;
  c.lineWidth = 9; c.strokeStyle = TINTA; c.lineCap = 'round';
  if (boca === 'reta') traco(c, [[bx - 20, by], [bx + 20, by]], 9);
  if (boca === 'sorriso') { c.beginPath(); c.arc(bx, by - 18, 32, .35, Math.PI - .35); c.stroke(); }
  if (boca === 'triste') { c.beginPath(); c.arc(bx, by + 26, 30, Math.PI + .4, -.4); c.stroke(); }
  if (boca === 'lado') { c.beginPath(); c.arc(bx + 8, by - 14, 24, .1, Math.PI * .7); c.stroke(); }
  if (boca === 'o') forma(c, '#5b1626', 8, () => c.ellipse(bx, by + 4, 17, 23, 0, 0, 7));
  if (boca === 'ozinho') forma(c, '#5b1626', 7, () => c.arc(bx, by, 9, 0, 7));
  if (boca === 'fala') forma(c, '#5b1626', 8, () => c.ellipse(bx, by, 22, 5 + 18 * f, 0, 0, 7));
  if (boca === 'riso') { forma(c, '#5b1626', 9, () => { c.arc(bx, by - 14, 42, 0, Math.PI); c.closePath(); }); forma(c, '#fff', 0, () => c.rect(bx - 34, by - 10, 68, 11)); }
  if (boca === 'dentes') { forma(c, '#fff', 8, () => c.roundRect(bx - 34, by - 15, 68, 32, 12)); traco(c, [[bx - 32, by + 1], [bx + 32, by + 1]], 4); for (const k of [-17, 0, 17]) traco(c, [[bx + k, by - 13], [bx + k, by + 15]], 4); }
}

/* f = ficha fixa {corpo, corpo2, pele, chapeu, corCabelo, extra(c)}; p = pose do quadro:
   virar -1..1 | olhar [x,y] | rosto | piscar | fala 0..1 | maoE/maoD [x,y] relativo ao ombro (px)
   itemE/itemD | passo (rad) | anda 0..1 | inclina (rad) | cabeca (rad) | agacha 0..1 */
export function desenhar(c, f, p) {
  c.clearRect(0, 0, L, A); c.save();
  if (f.desenho) { c.translate(300, SOLA); if (p.virar < 0) c.scale(-1, 1); c.rotate(p.inclina || 0); c.translate(-300, -SOLA); f.desenho(c, p); return c.restore(); }
  const ag = (p.agacha || 0) * 120, anda = p.anda || 0, passo = p.passo || 0;
  const bob = anda * Math.abs(Math.sin(passo)) * -14;
  c.translate(300, SOLA); c.rotate(p.inclina || 0); c.translate(-300, -SOLA);
  const quadril = 690 + ag + bob;
  for (const s of [-1, 1]) { // pernas
    const fase = Math.sin(passo + (s > 0 ? Math.PI : 0)), sobe = Math.max(0, Math.cos(passo + (s > 0 ? Math.PI : 0)));
    const q = [300 + s * 34, quadril], pe = [300 + s * 40 + fase * 62 * anda, SOLA - 8 - sobe * 34 * anda];
    const frente = p.virar < 0 ? -1 : 1;
    traco(c, [q, junta(q, alcance(q, pe, 286), 143, frente * (p.virar ? -1 : s * -1)), pe, [pe[0] + (p.virar ? frente : s) * 28, pe[1]]], 17);
  }
  const ombroY = 432 + ag + bob;
  const braco = (s) => {
    const o = [300 + s * 74, ombroY], m = p[s < 0 ? 'maoE' : 'maoD'] || [s * 34, 210];
    const h = alcance(o, [o[0] + m[0], o[1] + m[1]], 236);
    traco(c, [o, junta(o, h, 120, m[1] < 0 ? s : -s), h], 18);
    const it = p[s < 0 ? 'itemE' : 'itemD']; if (it) (typeof it === 'function' ? it : OBJETOS[it])(c, ...h);
    forma(c, TINTA, 0, () => c.arc(...h, 17, 0, 7));
  };
  const atras = p.virar > .3 ? -1 : p.virar < -.3 ? 1 : 0;
  if (atras) braco(atras);
  // corpo em feijão
  const y0 = 372 + ag + bob, y1 = 726 + ag + bob;
  const corpo = () => { c.moveTo(300, y0); c.bezierCurveTo(376, y0, 386, y0 + 90, 402, y0 + 190); c.bezierCurveTo(420, y1 + 4, 350, y1, 300, y1); c.bezierCurveTo(250, y1, 180, y1 + 4, 198, y0 + 190); c.bezierCurveTo(214, y0 + 90, 224, y0, 300, y0); };
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(.35, f.corpo); g.addColorStop(1, f.corpo2 || f.corpo);
  forma(c, g, 0, corpo);
  c.save(); c.beginPath(); corpo(); c.clip(); c.translate(300, y0); f.extra?.(c); c.restore();
  c.beginPath(); corpo(); c.lineWidth = 17; c.strokeStyle = TINTA; c.stroke();
  if (!atras) braco(-1); braco(atras ? -atras : 1);
  c.save(); c.translate(300 + (p.virar || 0) * 10, 250 + ag + bob); c.rotate(p.cabeca || 0);
  forma(c, f.pele || '#fdf3ea', 17, () => c.arc(0, 0, 140, 0, 7));
  f.barba?.(c, (p.virar || 0) * 62); rosto(c, p);
  c.save(); if (p.virar < 0) c.scale(-1, 1); (typeof f.chapeu === 'function' ? f.chapeu : CHAPEUS[f.chapeu || 'nenhum'])(c, f.corCabelo); c.restore();
  c.restore(); c.restore();
}

// Emu. Ficha com `desenho` próprio: serve de molde para outros bichos. Olha para a direita; virar < 0 espelha.
// pose: rosto (neutro, esperto, susto, rindo, raiva) | come 0..1 | bico 0..1 | anda, passo | olhar | piscar | mastiga
export const emu = ({ corpo = '#7a5a43', escuro = '#553a2c', pescoco = '#8fb0c4', chapeu } = {}) => ({ desenho(c, p) {
  const anda = p.anda || 0, passo = p.passo || 0, come = p.come || 0, bob = -Math.abs(Math.sin(passo)) * 26 * anda, y = 560 + bob;
  for (const s of [-1, 1]) {
    const f = passo + (s > 0 ? Math.PI : 0), q = [270 + s * 34, y + 90], pe = [280 + s * 30 + Math.sin(f) * 120 * anda, SOLA - 10 - Math.max(0, Math.cos(f)) * 90 * anda], j = junta(q, pe, 165, 1);
    traco(c, [q, j, pe], 24); traco(c, [q, j, pe], 10, '#b89a72'); traco(c, [[pe[0] - 14, pe[1]], [pe[0] + 44, pe[1]]], 15); traco(c, [pe, [pe[0] + 34, pe[1] - 14]], 11);
  }
  const H = [430 + come * 60 + anda * 30, 235 + come * 500 + bob * 1.4 + anda * 40], b = [368, y - 50], m = [400 + come * 40 - anda * 10, (b[1] + H[1]) / 2 + 30];
  const curva = (w, cor) => { c.lineWidth = w; c.strokeStyle = cor; c.lineCap = 'round'; c.beginPath(); c.moveTo(...b); c.quadraticCurveTo(...m, ...H); c.stroke(); };
  curva(76, TINTA); curva(46, pescoco);
  forma(c, corpo, 15, () => { const n = 22; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = i % 2 ? 1 : 1.13, x = 262 + Math.cos(a) * 168 * r, yy = y + Math.sin(a) * 122 * r; i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.closePath(); });
  for (let i = 0; i < 15; i++) { const x = 140 + (i * 67) % 235, yy = y - 70 + (i * 41) % 140; traco(c, [[x, yy], [x - 34, yy + 26]], 9, escuro); }
  c.save(); c.translate(...H); c.rotate((p.cabeca || 0) + come * .5);
  const ab = Math.max(p.bico || 0, p.mastiga ? .35 + .35 * Math.sin(p.mastiga) : 0) * 30;
  forma(c, '#4a3a3a', 11, () => { c.moveTo(40, 14); c.lineTo(132, 26 + ab); c.lineTo(38, 44 + ab * .4); c.closePath(); }); forma(c, '#5f4c4a', 11, () => { c.moveTo(38, -14); c.quadraticCurveTo(110, -10, 138, 22); c.lineTo(38, 24); c.closePath(); });
  for (const k of [-40, -14, 12]) traco(c, [[k, -58], [k - 14, -98 + Math.abs(k)]], 9);
  forma(c, escuro, 14, () => c.arc(0, 0, 66, 0, 7));
  const o = p.olhar || [0, 0], r = p.rosto || 'neutro', R = r === 'susto' ? 40 : 33;
  for (const x of [-2, 46]) {
    if (p.piscar || r === 'rindo') { c.beginPath(); c.arc(x, -6, 24, Math.PI + .2, -.2); c.lineWidth = 9; c.strokeStyle = '#fff'; c.stroke(); continue; }
    forma(c, '#fff', 9, () => c.arc(x, -10, R, 0, 7)); forma(c, TINTA, 0, () => c.arc(x + 8 + o[0] * 12, -8 + o[1] * 12, r === 'susto' ? 8 : 12, 0, 7));
    if (r === 'esperto' || r === 'raiva') { forma(c, escuro, 0, () => { c.arc(x, -10, R + 1, Math.PI, 0); c.closePath(); }); const d = r === 'raiva' ? 10 : 0; traco(c, [[x - R, -10 - d * (x < 20 ? 1 : -1)], [x + R, -10 + d * (x < 20 ? 1 : -1)]], 9); }
  }
  if (chapeu) { c.translate(4, 4); c.scale(.56, .56); chapeu(c); }
  c.restore();
} });
