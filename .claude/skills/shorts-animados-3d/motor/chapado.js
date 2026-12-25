// Personagens 2D chapados para cenário realista (padrão historias-biblicas-qualidade): contorno preto grosso,
// cabeça redonda gigante, corpo cápsula, mão de bolinha preta, um tom de sombra. Prancheta 600x1000, solas em 960.
// Desenhados de três quartos, olhando para a direita; virar < 0 espelha.
import { SOLA, junta } from './personagens.js';
export const PRETO = '#0d0b10';
const G = 15;
export const linha = (c, larg, fn, cor = PRETO) => { c.beginPath(); fn(); c.lineCap = c.lineJoin = 'round'; c.lineWidth = larg; c.strokeStyle = cor; c.stroke(); };
// luz do cenário na tela: x>0 vem da direita, y<0 vem de cima. A história ajusta com Object.assign(LUZ, {...}).
export const LUZ = { x: .75, y: -.66, quente: '#ffb45a', rebote: '#7f7fe0', sombra: '#3a2036', forca: 1 };
const local = c => { const m = c.getTransform(), k = m.a * m.d - m.b * m.c, e = 1.5; return [(m.d * LUZ.x - m.c * LUZ.y) / k * e, (m.a * LUZ.y - m.b * LUZ.x) / k * e]; };
// volume: escurece aos poucos o lado oposto à luz, aquece o lado da luz e devolve um reflexo frio na borda. Chamar já recortado na forma.
function volume(c, fn, raio) {
  const [x, y] = local(c), camada = (modo, cor, alfa, n, alc, sinal) => { c.globalCompositeOperation = modo; c.fillStyle = cor; c.globalAlpha = alfa * LUZ.forca; for (let i = 1; i <= n; i++) { const d = sinal * alc * (i / n) ** 1.25; c.save(); c.translate(x * d, y * d); c.beginPath(); fn(); c.closePath(); c.rect(-1500, -1800, 3600, 4200); c.fill('evenodd'); c.restore(); } };
  c.save(); camada('multiply', LUZ.sombra, .052, 28, raio * 1.15, 1); camada('screen', LUZ.rebote, .06, 5, raio * .22, 1); camada('screen', LUZ.quente, .032, 16, raio * .5, -1); c.restore();
}
export function chapa(c, cor, sombra, fn, { larg = G, dentro, raio = 44 } = {}) {
  c.save(); c.beginPath(); fn(); c.clip(); c.fillStyle = cor; c.fillRect(-900, -1200, 2400, 3000); dentro?.(); volume(c, fn, raio); c.restore();
  if (larg) linha(c, larg, fn);
}
// membro com volume: contorno, cor, lado escuro e fio de luz
export function tubo(c, fora, dentro, fn, cor) {
  linha(c, fora, fn); linha(c, dentro, fn, cor); const [x, y] = local(c), fio = (k, larg, cr, a) => { c.save(); c.globalAlpha = a; c.translate(x * k * dentro, y * k * dentro); linha(c, larg, fn, cr); c.restore(); };
  fio(-.24, dentro * .5, LUZ.sombra, .38); fio(.22, dentro * .2, '#fff3dc', .28);
}
const brilho = (c, larg, fn, a = .5, cor = '#fff6e6') => { c.save(); c.globalAlpha = a; linha(c, larg, fn, cor); c.restore(); };
const nevoa = (c, x, y, rx, ry, cor, a) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, cor); g.addColorStop(.45, cor); g.addColorStop(1, cor + '00'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const cheio = (c, cor, fn) => { c.beginPath(); fn(); c.fillStyle = cor; c.fill(); };
export function rosto(c, p, { fx = 44, dx = 47, y = 0, s = 1, boca = true, bocaY = 62 } = {}) {
  const e = p.rosto || 'neutro', o = p.olhar || [0, 0], sob = { susto: [-18, 0], medo: [-14, -10], triste: [-4, -13], raiva: [4, 13], esperto: [-6, 5], feliz: [-6, 0], rindo: [-9, 0] }[e] || [0, 0];
  c.save(); c.translate(fx, y); c.scale(s, s);
  [-1, 1].forEach(k => { const x = k * dx + o[0] * 9, yy = o[1] * 8;
    if (p.piscar && e !== 'rindo') linha(c, 8, () => c.arc(x, yy - 8, 17, .3, Math.PI - .3));
    else if (e === 'rindo') linha(c, 9, () => c.arc(x, yy + 8, 18, Math.PI + .25, -.25));
    else { const g = e === 'susto' || e === 'medo' ? 1.18 : 1, meio = e === 'esperto' || e === 'tedio'; c.save(); if (meio) { c.beginPath(); c.rect(x - 40, yy - 7, 80, 60); c.clip(); }
      cheio(c, PRETO, () => c.ellipse(x, yy, 17 * g, 25 * g, 0, 0, 7)); cheio(c, '#4a2c1c', () => c.ellipse(x + 1, yy + 12 * g, 10 * g, 9 * g, 0, 0, 7)); cheio(c, '#fff', () => c.ellipse(x + 3, yy - 10 * g, 7 * g, 8.5 * g, 0, 0, 7)); c.restore(); if (meio) linha(c, 8, () => { c.moveTo(x - 21, yy - 8); c.lineTo(x + 21, yy - 8); }); }
    const by = -50 + sob[0]; linha(c, 9, () => { c.moveTo(x - 20, by + k * sob[1] + 4); c.quadraticCurveTo(x, by - 9, x + 20, by - k * sob[1] + 4); }); });
  if (boca) { const f = p.fala || 0, b = bocaY; if (f > .15 || e === 'susto') cheio(c, PRETO, () => c.ellipse(4, b, 17, 9 + 16 * Math.max(f, e === 'susto' ? .75 : 0), 0, 0, 7)), cheio(c, '#b5453a', () => c.ellipse(4, b + 6 + 6 * f, 9, 5 + 5 * f, 0, 0, 7));
    else if (e === 'rindo') { cheio(c, PRETO, () => { c.arc(4, b - 12, 32, 0, Math.PI); c.closePath(); }); cheio(c, '#b5453a', () => c.ellipse(4, b + 10, 15, 8, 0, 0, 7)); }
    else linha(c, 8, () => { const k = { feliz: 13, esperto: 9, triste: -11, raiva: -9, medo: -7 }[e] ?? 3; c.moveTo(-14, b); c.quadraticCurveTo(4, b + k, 22, b - (e === 'esperto' ? 7 : 0)); }); }
  c.restore();
}
/* ficha: pele, peleS, corpo, corpoS, manga, saia (vestido até o chão), extra(c) dentro da roupa, atras(c) e chapeu(c) na cabeça, barba [cor, sombra]
   pose: rosto, olhar, fala, maoE/maoD [x,y] do ombro, itemE/itemD(c,x,y), anda, passo, cabeca, frente (rosto de frente) */
export const humano = f => ({ desenho(c, p) {
  const an = p.anda || 0, s = p.passo || 0, bob = -Math.abs(Math.sin(s)) * 16 * an, giro = Math.sin(s) * .035 * an; c.translate(300, SOLA); c.rotate(giro); c.translate(-300, -SOLA + bob);
  const pele = f.pele || '#d99a5f', peleS = f.peleS || '#b97a45', base = f.saia ? 938 : 868;
  if (!f.saia) for (const k of [-1, 1]) { const px = 300 + k * 46 + Math.sin(s + (k > 0 ? Math.PI : 0)) * 34 * an; tubo(c, 40, 20, () => { c.moveTo(300 + k * 44, 850); c.lineTo(px, 930); }, f.perna || f.manga || '#6f86a8'); cheio(c, PRETO, () => c.ellipse(px + 13, 944, 33, 16, 0, 0, 7)); }
  else cheio(c, PRETO, () => c.ellipse(312, 944, 48, 14, 0, 0, 7));
  const braco = (k, o, m, it) => { const h = [o[0] + m[0], o[1] + m[1]], j = junta(o, h, Math.max(88, Math.hypot(...m) / 2 + 3), m[1] < 0 ? k : -k); const t = () => { c.moveTo(...o); c.quadraticCurveTo(...j, ...h); }; tubo(c, 42, 20, t, f.manga || f.corpo); it?.(c, ...h); cheio(c, PRETO, () => c.arc(...h, 26, 0, 7)); nevoa(c, h[0] + local(c)[0] * 9, h[1] + local(c)[1] * 9, 11, 9, '#8d86a0', .7); };
  braco(1, [382, 630], p.maoD || [44, 120], p.atrasD ? null : p.itemD);
  const corpo = () => { c.moveTo(238, 545); c.bezierCurveTo(190, 610, 160, 740, 148, base - 14); c.quadraticCurveTo(300, base + 14, 452, base - 14); c.bezierCurveTo(440, 740, 410, 610, 362, 545); c.closePath(); };
  chapa(c, f.corpo, f.corpoS, corpo, { dentro: () => { c.save(); c.translate(300, 545); f.extra?.(c, base - 545); c.restore(); nevoa(c, 306, 556, 170, 70, '#1c0f22', .62); for (const [x, k] of [[232, -34], [286, -8], [352, 22]]) brilho(c, 9, () => { c.moveTo(x, base - 10); c.quadraticCurveTo(x - k * .3, base - 110, x - k, base - 190); }, .16, LUZ.sombra); }, raio: 96 }); brilho(c, 7, () => { const l = local(c)[0] > 0 ? 1 : -1; c.moveTo(300 + l * 96, 650); c.quadraticCurveTo(300 + l * 122, 730, 300 + l * 128, base - 70); }, .55);
  braco(-1, [222, 640], p.maoE || [-30, 125], p.itemE);
  c.save(); c.translate(304, 372); c.rotate(p.cabeca || 0); c.scale(1.07, .95); f.atras?.(c, p); chapa(c, pele, peleS, () => c.ellipse(0, 0, 160, 168, 0, 0, 7), { raio: 118, dentro: () => { if (!f.barba) for (const k of [-1, 1]) nevoa(c, (p.frente ? 6 : 44) + k * 78, 44, 40, 24, '#f0603c', .42); if (f.chapeu) nevoa(c, 20, -112, 190, 74, '#2a1420', .5); } });
  if (f.barba) chapa(c, f.barba[0], f.barba[1], () => { c.moveTo(-128, -2); c.quadraticCurveTo(-60, 44, -14, 34); c.quadraticCurveTo(44, 18, 86, 34); c.quadraticCurveTo(136, 24, 154, -4); c.bezierCurveTo(168, 110, 120, 236, 34, 262); c.bezierCurveTo(-60, 236, -132, 120, -128, -2); c.closePath(); }, { raio: 100, dentro: () => { for (let i = 0; i < 11; i++) { const x = -104 + i * 24; brilho(c, i % 3 ? 5 : 8, () => { c.moveTo(x, 58 + (i * 29) % 34); c.quadraticCurveTo(x + (24 - x) * .12, 130, x + (30 - x) * .5, 190 + (i * 17) % 38); }, i % 2 ? .3 : .22, i % 2 ? '#2a1208' : '#ffd9a0'); } } });
  rosto(c, p, { fx: p.frente ? 6 : 44, y: f.barba ? -34 : -4, bocaY: f.barba ? 104 : 62 }); f.chapeu?.(c, p); c.restore();
} });
// peças de cabeça e roupa
export const cabeloLongo = (cor, sombra) => c => chapa(c, cor, sombra, () => { c.moveTo(-150, -40); c.bezierCurveTo(-196, 90, -186, 230, -150, 300); c.quadraticCurveTo(-60, 330, 20, 290); c.lineTo(40, -120); c.closePath(); });
export const veu = (cor, sombra, cabelo = '#33201a') => ({
  atras: c => chapa(c, cor, sombra, () => { c.moveTo(-40, -196); c.bezierCurveTo(-230, -190, -226, 60, -214, 240); c.quadraticCurveTo(-210, 350, -236, 404); c.quadraticCurveTo(-120, 420, -40, 330); c.lineTo(60, -150); c.closePath(); }),
  chapeu: c => { chapa(c, cabelo, null, () => { c.moveTo(58, -160); c.bezierCurveTo(-10, -128, -72, -70, -84, 40); c.bezierCurveTo(-96, 110, -110, 150, -128, 176); c.lineTo(-180, 60); c.bezierCurveTo(-170, -90, -60, -186, 58, -160); }, { larg: 11 }); chapa(c, cor, sombra, () => { c.moveTo(92, -152); c.bezierCurveTo(-20, -152, -112, -80, -118, 20); c.bezierCurveTo(-122, 140, -128, 210, -96, 330); c.quadraticCurveTo(-190, 330, -214, 250); c.bezierCurveTo(-240, 20, -210, -200, 0, -200); c.quadraticCurveTo(66, -198, 92, -152); c.closePath(); }, { raio: 80, dentro: () => { for (const [k, a, cor] of [[0, .5, '#dfe8ff'], [34, .22, '#dfe8ff'], [66, .35, '#050a2a'], [92, .3, '#050a2a']]) brilho(c, k ? 9 : 7, () => { c.moveTo(20 - k * .5, -176 + k * .5); c.bezierCurveTo(-120, -160 + k, -190 + k, -40, -186 + k, 200); }, a, cor); } }); } });
export const pano = (cor, sombra, tira) => c => { chapa(c, cor, sombra, () => { c.moveTo(150, -72); c.quadraticCurveTo(20, -122, -118, -40); c.bezierCurveTo(-120, 50, -120, 130, -92, 214); c.quadraticCurveTo(-190, 220, -204, 150); c.bezierCurveTo(-220, -60, -170, -206, 0, -204); c.bezierCurveTo(96, -202, 150, -150, 150, -72); c.closePath(); }, { raio: 90, dentro: () => { for (const [k, a, cor] of [[8, .7, '#ffffff'], [44, .28, '#5a3a20'], [74, .24, '#5a3a20']]) brilho(c, 9, () => { c.moveTo(-60 + k, -186 + k * .3); c.bezierCurveTo(-150 + k * .6, -130, -196 + k, -20, -176 + k * .8, 170); }, a, cor); } }); for (const [w, k] of [[32, PRETO], [13, tira]]) linha(c, w, () => { c.moveTo(-146, -62); c.quadraticCurveTo(0, -152, 146, -92); }, k); };
export const faixa = (cor, peito) => (c, h) => { if (peito) { c.fillStyle = peito; c.beginPath(); c.moveTo(-10, 0); c.lineTo(64, 0); c.lineTo(76, h); c.lineTo(10, h); c.fill(); linha(c, 9, () => { c.moveTo(-10, 0); c.lineTo(10, h); c.moveTo(64, 0); c.lineTo(76, h); }); } c.fillStyle = cor; c.fillRect(-200, h * .52, 400, 32); linha(c, 9, () => { c.moveTo(-200, h * .52); c.lineTo(200, h * .52); c.moveTo(-200, h * .52 + 32); c.lineTo(200, h * .52 + 32); }); };
export const cajado = (c, x, y) => { const f = () => { c.moveTo(x, y + 230); c.lineTo(x, y - 210); c.bezierCurveTo(x, y - 300, x + 84, y - 292, x + 70, y - 222); }; linha(c, 34, f); linha(c, 13, f, '#a8703a'); };
// menino enfaixado, para deitar num cocho 3D (objetos.js) ou na manjedoura desenhada
function menino(c, p) { const b = Math.sin(p.rabo || 0) * 3; chapa(c, '#ffffff', '#c9cfdc', () => { c.moveTo(180, 690 + b); c.bezierCurveTo(330, 628 + b, 476, 690 + b, 486, 750); c.bezierCurveTo(480, 806, 300, 806, 190, 786); c.closePath(); }, { raio: 84, dentro: () => { nevoa(c, 262, 740, 60, 80, '#2a1a3a', .5); for (const x of [312, 396, 448]) nevoa(c, x, 752, 16, 60, '#5a5a86', .35); } }); linha(c, 8, () => { c.moveTo(300, 672 + b); c.quadraticCurveTo(340, 724, 312, 790); c.moveTo(384, 680 + b); c.quadraticCurveTo(414, 730, 390, 790); }); chapa(c, '#d99a5f', '#b97a45', () => c.arc(186, 700 + b, 82, 0, 7)); c.save(); c.translate(178, 700 + b); rosto(c, { rosto: 'feliz', piscar: !p.acorda }, { fx: 4, dx: 40, y: -2, s: .72 }); c.restore(); linha(c, 9, () => { c.moveTo(176, 624 + b); c.quadraticCurveTo(202, 600 + b, 206, 626 + b); }); }
export const bebe = { desenho: menino };
export const manjedoura = { desenho(c, p) {
  for (const k of [-1, 1]) for (const [w, cor] of [[42, PRETO], [18, '#7a4a26']]) linha(c, w, () => { c.moveTo(300 - k * 150, 944); c.lineTo(300 + k * 120, 800); }, cor);
  for (const [w, q] of [[24, 0], [11, 1]]) for (let i = 0; i < 17; i++) { const x = 92 + i * 26, h = 30 + (i * 37 % 42); linha(c, w, () => { c.moveTo(x, 800); c.lineTo(x + (i % 2 ? 24 : -20), 776 - h); }, q ? (i % 3 ? '#f2c94f' : '#cf9a2e') : PRETO); }
  if (!p.vazio) { menino(c, p); }
  chapa(c, '#a86c38', '#7f4d25', () => { c.moveTo(62, 792); c.lineTo(538, 792); c.lineTo(482, 900); c.lineTo(118, 900); c.closePath(); }, { dentro: () => linha(c, 8, () => { c.moveTo(80, 846); c.lineTo(520, 846); }) });
} };
// bicho de quatro patas com cabeça gigante: tipo 'burro' | 'boi'. pose: rosto, olhar, fala, cabeca, rabo, anda, passo
export const bicho = ({ tipo = 'burro', pelo = '#a39a94', peloS = '#7f7671', focinho = '#efe3d2', crina = '#3a2c28', mancha, laco } = {}) => ({ desenho(c, p) {
  const an = p.anda || 0, s = p.passo || 0, y = 690 - Math.abs(Math.sin(s)) * 12 * an, boi = tipo === 'boi', rb = Math.sin(p.rabo || 0) * 26;
  linha(c, 32, () => { c.moveTo(96, y - 40); c.quadraticCurveTo(34, y, 48 + rb, y + 90); }); linha(c, 13, () => { c.moveTo(96, y - 40); c.quadraticCurveTo(34, y, 48 + rb, y + 90); }, pelo); chapa(c, crina, null, () => c.ellipse(48 + rb, y + 104, 20, 32, 0, 0, 7), { larg: 9 });
  for (const [x, f] of [[142, 0], [196, 3.1], [300, 3.1], [352, 0]]) { const q = x + Math.sin(s + f) * 44 * an, z = SOLA - 14 - Math.max(0, Math.cos(s + f)) * 30 * an; tubo(c, 56, 32, () => { c.moveTo(x, y + 80); c.lineTo(q, z - 10); }, f ? peloS : pelo); nevoa(c, x, y + 128, 34, 40, '#180d1c', .55); cheio(c, PRETO, () => c.roundRect(q - 28, z - 14, 58, 28, 10)); }
  chapa(c, pelo, peloS, () => c.roundRect(82, y - 100, 324, 212, 104), { raio: 104, dentro: () => { if (mancha) for (const [a, b, r, q] of [[170, -60, 62, 46], [286, 30, 54, 42]]) cheio(c, mancha, () => c.ellipse(a, y + b, r, q, .3, 0, 7)); nevoa(c, 392, y - 40, 150, 120, '#180d1c', .6); } });
  c.save(); c.translate(404 - (['triste', 'medo'].includes(p.rosto) ? 48 : 0), y - 176); c.rotate(p.cabeca || 0); c.scale(.92, .92); const tr = ['triste', 'medo'].includes(p.rosto);
  for (const k of [-1, 1]) { c.save(); if (boi) { linha(c, 44, () => { c.moveTo(k * 62, -118); c.quadraticCurveTo(k * 128, -140, k * 112, -206); }); linha(c, 19, () => { c.moveTo(k * 62, -118); c.quadraticCurveTo(k * 128, -140, k * 112, -206); }, '#f3ead2'); c.translate(k * 140, -58); c.rotate(k * (tr ? .7 : .2)); chapa(c, pelo, peloS, () => c.ellipse(k * 24, 0, 50, 27, 0, 0, 7)); }
    else { c.translate(k * 66, -112); c.rotate(k * (tr ? 1.45 : p.rosto === 'susto' ? .1 : .34) + Math.sin((p.rabo || 0) * .7 + k) * .05); chapa(c, pelo, peloS, () => c.ellipse(0, -74, 38, 96, 0, 0, 7)); cheio(c, '#e0a090', () => c.ellipse(2, -66, 17, 66, 0, 0, 7)); } c.restore(); }
  if (laco) { c.save(); c.translate(-84, -140); for (const k of [-1, 1]) chapa(c, '#e02a2a', '#a81818', () => { c.moveTo(0, 0); c.lineTo(k * 66, -38); c.quadraticCurveTo(k * 82, 0, k * 66, 38); c.closePath(); }, { larg: 11 }); chapa(c, '#e02a2a', null, () => c.arc(0, 0, 17, 0, 7), { larg: 10 }); c.restore(); }
  chapa(c, pelo, peloS, () => c.ellipse(0, 0, 150, 148, 0, 0, 7), { raio: 104, dentro: () => { for (const k of [-1, 1]) nevoa(c, 34 + k * 92, 6, 34, 22, '#f0603c', .32); nevoa(c, 34, 82, 130, 84, '#2a1420', .3); } }); if (!boi) chapa(c, crina, null, () => { c.moveTo(-44, -138); c.quadraticCurveTo(0, -190, 52, -140); c.quadraticCurveTo(34, -92, 10, -82); c.quadraticCurveTo(-26, -100, -44, -138); }, { larg: 10 }); else if (mancha) { c.save(); c.beginPath(); c.ellipse(0, 0, 142, 140, 0, 0, 7); c.clip(); cheio(c, mancha, () => c.ellipse(-86, -70, 74, 86, .3, 0, 7)); c.restore(); }
  chapa(c, focinho, boi ? '#d08f80' : '#cbb9a2', () => c.ellipse(34, 66, 104, 66, 0, 0, 7), { raio: 50, larg: 12 }); brilho(c, 8, () => { const l = local(c)[0] > 0 ? 1 : -1; c.moveTo(34 + l * 48, 24); c.quadraticCurveTo(34 + l * 74, 32, 34 + l * 80, 50); }, .6); for (const k of [-4, 72]) cheio(c, PRETO, () => c.ellipse(k, 46, 8, 11, 0, 0, 7));
  rosto(c, p, { fx: 34, dx: 46, y: -34, boca: false }); const f = p.fala || 0, e = p.rosto; if (f > .15 || e === 'susto') cheio(c, PRETO, () => c.ellipse(34, 94, 26, 8 + 18 * Math.max(f, .6), 0, 0, 7)); else linha(c, 8, () => { const k = { feliz: 16, rindo: 20, esperto: 10, triste: -12 }[e] ?? 5; c.moveTo(6, 90); c.quadraticCurveTo(34, 90 + k, 64, 88); });
  c.restore();
} });
