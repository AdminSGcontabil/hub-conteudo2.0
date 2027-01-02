import { suave, chega, mola, lim } from '/motor/curvas.js';
import { tinta, zefa, botija } from '/apresentadores.js';
const X = { tinta: 0, zefa: 60, botija: 120 };
const plano = (quem, n, luz, a, b) => [
  { nome: quem + ' chega', em: n, luz, clarao: n > 1, desfoque: .12, camera: [{ pos: [X[quem] + .5, 1.6, 6], alvo: [X[quem], 1.2, 0], fov: 40 }, { pos: [X[quem], 1.6, 5], alvo: [X[quem], 1.25, 0], fov: 40 }], atores: c => [{ quem, pos: [X[quem], 0, 0], escala: 1.1, pose: { fala: c.fala(n), rabo: c.t * 3, ...a(c) } }] },
  { nome: quem + ' opina', em: n + 1, luz, desfoque: .35, camera: [{ pos: [X[quem] + .2, 1.75, 4], alvo: [X[quem], { tinta: 1.45, zefa: 1.12, botija: 1.05 }[quem], 0], fov: 38 }, { pos: [X[quem], 1.75, 3.4], alvo: [X[quem], { tinta: 1.45, zefa: 1.12, botija: 1.05 }[quem], 0], fov: 38 }], atores: c => [{ quem, pos: [X[quem], 0, 0], escala: 1.1, pose: { fala: c.fala(n + 1), rabo: c.t * 3, ...b(c) } }] }];
export default {
  elenco: { tinta, zefa, botija },
  luzes: {
    oficina: { ceu: '#fff0d8', chao: '#7a5a48', ambiente: 1.6, sol: '#ffdca0', forca: 2.2, dir: [-.6, .8, .8], nevoa: '#c9a070', perto: 18, longe: 80, area: 8 },
    estrada: { ceu: '#e6f2ff', chao: '#b08050', ambiente: 1.75, sol: '#fff0cf', forca: 2.3, dir: [-.5, .9, .7], nevoa: '#e6e2c8', perto: 28, longe: 150, area: 10, vinheta: .28 },
    museu: { ceu: '#dcebf5', chao: '#4a5a68', ambiente: 1.5, sol: '#fff2dc', forca: 2.1, dir: [.5, .9, .7], nevoa: '#5f8088', perto: 18, longe: 80, area: 8 },
  },
  mundo({ T, cena, mat, TEX, caixa, cilindro, peca, pedra, arvore, casa, ceu, sala, semear, acaso }) {
    semear(8); const g = x => { const k = new T.Group(); k.position.set(x, 0, -1.6); cena.add(k); return k; };
    cena.add(ceu('#2f86d0', '#cfe9f2', { nuvens: 46 })); const ch = peca(new T.PlaneGeometry(400, 300), mat(TEX.liso('#d9ab6c', [60, 40])), 60, -.03, -80, cena); ch.rotation.x = -Math.PI / 2;
    const rolos = (k, x, y, z, n) => { for (let i = 0; i < n; i++) { const r = cilindro(.09, .09, .55, mat(['#f1dfb0', '#e3c98a', '#f6e8c0'][i % 3]), x + i * .2, y + .09, z, k, 12); r.rotation.x = Math.PI / 2; const f = cilindro(.095, .095, .05, mat(i % 2 ? '#c8452f' : '#2f4a86'), x + i * .2, y + .09, z + .2, k, 12); f.rotation.x = Math.PI / 2; } };
    const estante = (k, x, cor) => { const m = mat(TEX.tabua(cor)); for (const s of [-1, 1]) caixa(.1, 3.4, .6, m, x + s * .95, 1.7, -2, k); for (let j = 0; j < 5; j++) caixa(2, .08, .6, m, x, .3 + j * .75, -2, k); };
    const a = g(X.tinta); sala(a, { w: 7, h: 6, d: 7, parede: mat(TEX.tijolo('#c99a68', '#5a332744', [2, 2])), piso: mat(TEX.tabua('#8a5a3a')), rodape: '#5a3327' }); for (const x of [-1.5, 1.5]) { estante(a, x, '#7a4f2a'); for (let j = 0; j < 4; j++) rolos(a, x - .75, .34 + j * .75, -1.95, 6 + j % 3); }
    caixa(1.3, .1, .7, mat(TEX.tabua('#a8743f')), 1.45, .8, .9, a); for (const s of [-1, 1]) caixa(.09, .8, .6, mat('#6b4326'), 1.45 + s * .5, .4, .9, a); cilindro(.1, .13, .2, mat('#2b3a78'), 1.2, .95, .9, a); rolos(a, 1.45, .85, .9, 2);
    casa(X.zefa - 5, -14, cena, { w: 5, h: 3.4, parede: '#e2c8a0' }); casa(X.zefa + 5.5, -17, cena, { w: 6, h: 4 }); for (const [x, z] of [[-1.9, -7], [3, -9], [-8, -18], [9, -13]]) arvore(X.zefa + x, z, cena, 4 + acaso() * 2, '#7f9a4a'); for (let i = 0; i < 12; i++) pedra(.12 + acaso() * .25, mat('#b98f5e'), X.zefa - 4 + acaso() * 8, .03, -1.5 - acaso() * 3, cena);
    for (let i = 0; i < 7; i++) cilindro(.06, .07, 1, mat('#7a5232'), X.zefa - 4.5 + i * 1.5, .5, -3.4, cena, 7); for (const y of [.45, .85]) caixa(9.4, .07, .06, mat('#8f6540'), X.zefa, y, -3.4, cena);
    const b = g(X.botija); sala(b, { w: 7, h: 6, d: 7, parede: mat(TEX.liso('#3f7f88')), piso: mat(TEX.xadrez('#d8d0c0', '#9fb0b0', [5, 5])), rodape: '#24505a' }); for (const [x, h, k] of [[-1.55, 1.1, '#e3b06a'], [1.6, 1.4, '#8f5aa0'], [0, 1.9, '#d9c59a']]) { caixa(.95, h, .8, mat('#efe6d4'), x, h / 2, -1.6 - (x ? 0 : .7), b); const z = -1.6 - (x ? 0 : .7); cilindro(.2, .12, .5, mat(k), x, h + .25, z, b, 18); cilindro(.12, .2, .2, mat(k), x, h + .6, z, b, 18); cilindro(.16, .12, .08, mat(k), x, h + .74, z, b, 18); }
  },
  animar() { },
  planos: [
    ...plano('tinta', 1, 'oficina', ({ dt }) => ({ rosto: 'feliz', olhar: [0, 0], itemD: 'rolo', maoD: [100, 200 - 180 * mola(dt / .6)], maoE: [-70, 150], cabeca: Math.sin(dt * 5) * .04 }), ({ t, tempo }) => { const k = mola((t - tempo.palavra(2, 'alguém')) / .5), u = t > tempo.palavra(2, 'aumenta'); return { rosto: u ? 'esperto' : 'neutro', olhar: u ? [.8, 0] : [0, 0], dedo: k > .3, maoD: [66, 190 - 320 * k], maoE: [-60, 160], cabeca: u ? .09 : 0 }; }),
    ...plano('zefa', 3, 'estrada', ({ t, dt, tempo }) => { const k = t > tempo.palavra(3, 'teimosa'); return { rosto: k ? 'raiva' : 'neutro', maoE: [-76, k ? 90 : 170], maoD: [76, k ? 90 : 170], cabeca: k ? Math.sin(t * 16) * .06 : 0 }; }, ({ t, tempo }) => { const k = mola((t - tempo.palavra(4, 'conferir')) / .5); return { rosto: k > .3 ? 'esperto' : 'feliz', olhar: [.3 * k, 0], itemD: k > .1 && 'rolo', maoD: [104, 200 - 170 * k], maoE: [-60, 150], cabeca: -.05 * k }; }),
    ...plano('botija', 5, 'museu', ({ t, tempo }) => { const q = t > tempo.palavra(5, 'quebrada'), f = t > tempo.palavra(5, 'colada'); return { rosto: f ? 'feliz' : q ? 'susto' : 'neutro', maoE: q && !f ? [-60, -110] : [-60, 130], maoD: q && !f ? [60, -110] : [60, 130], cabeca: q && !f ? Math.sin(t * 24) * .05 : 0 }; }, ({ t, tempo }) => { const k = mola((t - tempo.palavra(6, 'conto')) / .5), v = t > tempo.palavra(6, 'vi'); return { rosto: v ? 'rindo' : 'feliz', dedo: k > .3, maoD: [44, 170 - 280 * k], maoE: [-60, 120], cabeca: Math.sin(t * 6) * .04 }; }),
  ],
  legenda: { destaques: { aumenta: '#ffd23f', fonte: '#ffd23f', vi: '#ffd23f' } },
  sons: ({ tempo: T }) => { const w = T.palavra; return [{ t: .1, som: 'whoosh', db: -10 }, { t: w(2, 'aumenta'), som: 'pop', db: -6 }, { t: T.frase(3) - .1, som: 'whoosh', db: -9 }, { t: w(3, 'teimosa'), som: 'impacto', db: -8 }, { t: w(4, 'conferir'), som: 'ting', db: -8 }, { t: T.frase(5) - .1, som: 'whoosh', db: -9 }, { t: w(5, 'quebrada'), som: 'explosao', dura: .5, db: -14 }, { t: w(5, 'colada'), som: 'ting', db: -8 }, { t: w(6, 'vi'), som: 'pop', db: -6 }]; },
};
