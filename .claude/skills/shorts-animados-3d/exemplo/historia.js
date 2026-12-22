// "O farol" — ficção original de exemplo. Copie a ESTRUTURA, troque a história.
import { suave, chega, mola, entre } from '/motor/curvas.js';
const faroleiro = { corpo: '#d9a441', corpo2: '#a8642a', extra: c => { c.fillStyle = '#1d1420'; for (const y of [90, 150, 210, 270]) { c.beginPath(); c.arc(0, y, 8, 0, 7); c.fill(); } },
  barba: (c, x) => { c.fillStyle = '#b9bccb'; c.strokeStyle = '#1d1420'; c.lineWidth = 10; c.beginPath(); c.moveTo(-134, 30); c.quadraticCurveTo(-70 + x * .6, 34, -52 + x * .8, 30); c.quadraticCurveTo(x, 8, 52 + x * .8, 30); c.quadraticCurveTo(70 + x * .6, 34, 134, 30); for (const [bx, by] of [[128, 104], [78, 156], [26, 172], [-26, 172], [-78, 156], [-128, 104], [-134, 30]]) c.quadraticCurveTo(bx * 1.12, by * 1.08 + 8, bx, by); c.closePath(); c.fill(); c.stroke(); } };
const LANT = [0, 11.2, 0], Q = 100, S = 200; // exterior, quarto e topo ficam longe um do outro no mesmo mundo

export default {
  elenco: { farol: { ...faroleiro, chapeu: 'quepe' }, pijama: { ...faroleiro, corpo: '#8fa3e0', corpo2: '#5566ad', chapeu: 'gorro' } },
  luzes: {
    noite: { ceu: '#7f93ff', chao: '#2a2350', ambiente: 1.5, sol: '#b9c8ff', forca: 1.7, dir: [-.5, .8, .6], nevoa: '#2b3a86', perto: 30, longe: 260, cartao: '#c9cff5', area: 18 },
    quarto: { ceu: '#ffe2b8', chao: '#6b4038', ambiente: 1.6, sol: '#ffc987', forca: 2.2, dir: [.5, .9, .7], nevoa: '#3a2540', cartao: '#fff1dc', area: 7 },
    escuro: { ceu: '#6a74d8', chao: '#231b45', ambiente: 1.1, sol: '#93a6ff', forca: 1.3, dir: [-.7, .8, .5], nevoa: '#1a1740', cartao: '#a9b0e6', area: 7 },
    topo: { ceu: '#ffe9a8', chao: '#6b4a30', ambiente: 1.7, sol: '#ffd36b', forca: 2.4, dir: [.2, .5, 1], nevoa: '#2b3a86', perto: 30, longe: 260, cartao: '#fff3c9', area: 7 },
  },
  mundo({ T, cena, mat, TEX, caixa, cilindro, peca, pedra, sala, ceu, brilho, feixe, semear, acaso }) {
    semear(11); const m = {};
    cena.add(m.ceu = ceu('#0b1550', '#4a5fc0', { estrelas: 500, nuvens: 34, corNuvem: '#c4ccee' }));
    const lua = peca(new T.CircleGeometry(9, 40), new T.MeshBasicMaterial({ color: '#fff6d8', fog: false }), -34, 62, -150, cena); lua.castShadow = false; lua.userData.semTinta = true;
    const h = brilho('#aebcff', 60, .5); h.position.copy(lua.position); cena.add(h);
    const mar = peca(new T.PlaneGeometry(800, 800), mat(TEX.liso('#1d3f8f', [60, 60])), 0, -.6, 0, cena); mar.rotation.x = -Math.PI / 2; mar.castShadow = false;
    m.ondas = []; for (let i = 0; i < 70; i++) { const o = peca(new T.PlaneGeometry(1.5 + acaso() * 4, .09), new T.MeshBasicMaterial({ color: '#a9c2ff' }), (acaso() - .5) * 70, -.55, 12 - acaso() * 75); o.rotation.x = -Math.PI / 2; o.castShadow = false; o.userData.semTinta = true; o.userData.x = o.position.x; m.ondas.push(o); cena.add(o); }
    const rocha = mat(TEX.liso('#6a5a78')); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; pedra(1.3 + acaso() * 1.2, rocha, Math.cos(a) * (3.6 + acaso()), -.3, Math.sin(a) * (3.4 + acaso()), cena); }
    cilindro(4.2, 4.8, 1, mat(TEX.liso('#4f8a4a')), 0, .1, 0, cena);
    cilindro(1.25, 2, 9.4, mat(TEX.listras('#d8412f', '#f6efe0', 6)), 0, 5.2, 0, cena, 36); caixa(.9, 1.8, .3, mat('#4a2c1d'), 0, 1.4, 1.88, cena);
    cilindro(1.9, 1.7, .3, mat('#2c2f4d'), 0, 10, 0, cena); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; cilindro(.05, .05, 1, mat('#2c2f4d'), Math.cos(a) * 1.75, 10.6, Math.sin(a) * 1.75, cena, 6); }
    const an = peca(new T.TorusGeometry(1.75, .06, 6, 40), mat('#2c2f4d'), 0, 11.1, 0, cena); an.rotation.x = Math.PI / 2;
    m.lampada = new T.MeshBasicMaterial({ color: '#ffe89a' }); cilindro(.95, .95, 1.8, m.lampada, 0, 11.1, 0, cena, 24); peca(new T.ConeGeometry(1.5, 1.2, 28), mat('#b83226'), 0, 12.6, 0, cena);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; cilindro(.05, .05, 1.8, mat('#2c2f4d'), Math.cos(a), 11.1, Math.sin(a), cena, 6); }
    m.luzes = [brilho('#ffe28a', 9, .9)]; m.luzes[0].position.set(0, 11.2, 1.4); cena.add(m.luzes[0]);
    m.giro = new T.Group(); m.giro.position.set(...LANT); for (const s of [0, Math.PI]) { const f = feixe('#ffe9a0', 60, 6, .42); f.rotation.y = s; m.giro.add(f); } cena.add(m.giro);
    // quarto
    const q = m.quarto = new T.Group(); q.position.x = Q; cena.add(q);
    sala(q, { w: 6, h: 5.5, d: 5, parede: mat(TEX.tijolo('#c9795a', '#4a201866', [2, 2.1])), piso: mat(TEX.tabua('#a86a3c', [2, 2])) });
    m.porta = new T.Group(); m.porta.position.set(1.1, 0, -2.36); q.add(m.porta); caixa(1.36, 2.5, .1, mat('#4a2c1d'), 0, 1.25, 0, m.porta);
    m.folha = new T.Group(); m.folha.position.set(-.55, 0, .08); m.porta.add(m.folha); const tp = TEX.tabua('#2f8f86'); tp.center.set(.5, .5); tp.rotation = Math.PI / 2; caixa(1.1, 2.3, .1, mat(tp), .55, 1.18, 0, m.folha);
    m.cadeados = [1.75, 1.35, .95].map(y => { const g = new T.Group(); caixa(.24, .22, .1, mat('#f0b23a'), 0, 0, 0, g); peca(new T.TorusGeometry(.08, .025, 8, 18), mat('#c9ccd8'), 0, .13, 0, g); g.position.set(.86, y, .12); m.folha.add(g); return g; });
    m.sino = new T.Group(); m.sino.position.set(.55, 2.1, .3); m.folha.add(m.sino); cilindro(.015, .015, .3, mat('#e9dcc0'), 0, -.12, 0, m.sino, 6); cilindro(.07, .19, .3, mat('#f0b23a'), 0, -.4, 0, m.sino); peca(new T.SphereGeometry(.05), mat('#7a4a12'), 0, -.57, 0, m.sino);
    caixa(1.5, .4, 2.4, mat('#5f3b25'), -2, .3, -1.1, q); caixa(1.42, .24, 2.3, mat('#f3ead8'), -2, .6, -1.1, q); caixa(1.46, .16, 1.5, mat('#c23b4e'), -2, .72, -.7, q); caixa(1, .2, .5, mat('#ffffff'), -2, .8, -1.95, q);
    caixa(1.2, 1.2, .08, mat('#5f3b25'), -.95, 2.2, -2.38, q); caixa(1, 1, .1, new T.MeshBasicMaterial({ color: '#33479c' }), -.95, 2.2, -2.36, q); caixa(.06, 1, .13, mat('#5f3b25'), -.95, 2.2, -2.35, q); caixa(1, .06, .13, mat('#5f3b25'), -.95, 2.2, -2.35, q);
    // topo do farol
    const s = m.topo = new T.Group(); s.position.set(S, 10, 0); cena.add(s); cilindro(3.4, 3.4, .3, mat(TEX.tabua('#8a5a3a', [2, 2])), 0, -.15, 0, s, 40);
    for (let i = 0; i < 18; i++) { const a = Math.PI + i / 17 * Math.PI; cilindro(.05, .05, 1.1, mat('#d8412f'), Math.cos(a) * 3.1, .55, Math.sin(a) * 3.1, s, 6); } const c = peca(new T.TorusGeometry(3.1, .07, 6, 50, Math.PI), mat('#d8412f'), 0, 1.1, 0, s); c.rotation.x = -Math.PI / 2;
    cilindro(.6, .75, .9, mat('#2c2f4d'), -.9, .45, -.9, s); cilindro(.55, .55, 1.3, m.lampada, -.9, 1.55, -.9, s); cilindro(.2, .66, .4, mat('#b83226'), -.9, 2.4, -.9, s); for (const y of [1.2, 1.55, 1.9]) { const t = peca(new T.TorusGeometry(.57, .035, 6, 30), mat('#c98a2a'), -.9, y, -.9, s); t.rotation.x = Math.PI / 2; }
    caixa(.3, 1.2, .3, mat('#3b3f66'), .62, .6, -.3, s); m.alavanca = new T.Group(); m.alavanca.position.set(.62, 1.2, -.12); s.add(m.alavanca); cilindro(.03, .03, .55, mat('#c9ccd8'), 0, .27, 0, m.alavanca, 8); peca(new T.SphereGeometry(.09, 16, 12), mat('#d8412f'), 0, .58, 0, m.alavanca);
    const b = brilho('#ffe28a', 5, .75); b.position.set(-.9, 1.6, -.2); s.add(b); m.luzes.push(b);
    return m;
  },
  animar({ t, mundo: m }) { // o que vive em todo plano; estado padrão antes do animar() do plano
    m.giro.rotation.y = t * .8 + .5; m.ondas.forEach((o, i) => { o.position.x = o.userData.x + Math.sin(t * .8 + i) * .5; });
    m.cadeados.forEach(c => c.visible = false); m.sino.visible = false; m.sino.rotation.z = 0; m.folha.rotation.y = 0; m.alavanca.rotation.x = -.6; aceso(m, 1);
  },
  planos: [
    { nome: 'farol apaga', em: 1, luz: 'noite', camera: [{ pos: [3, 7.5, 15], alvo: [0, 10, 0], fov: 38 }, { pos: [6, 5, 27], alvo: [0, 7.6, 0], fov: 40 }],
      tremor: [{ em: { frase: 1, palavra: 'apagava' }, forca: .5 }], animar: ({ t, tempo, mundo }) => aceso(mundo, 1 - entre(t, tempo.palavra(1, 'apagava'), tempo.palavra(1, 'apagava') + .07)) },
    { nome: 'sozinho', em: 2, luz: 'quarto', desfoque: .5, camera: [{ pos: [Q + .4, 1.7, 5.2], alvo: [Q - .2, 1.4, -1], fov: 40 }, { pos: [Q + .2, 1.75, 3], alvo: [Q, 1.5, -1], fov: 40 }],
      atores: ({ dt, t, tempo }) => { const s = mola(entre(t, tempo.palavra(2, 'sozinho'), tempo.palavra(2, 'sozinho') + .7)); return [{ quem: 'farol', pos: [Q, 0, -.6], pose: { rosto: s > .3 ? 'susto' : 'neutro', virar: s > .3 ? 0 : Math.sin(dt * 4) * .9, maoE: [-40 - 60 * s, 200 - 330 * s], maoD: [40 + 60 * s, 200 - 330 * s] } }]; } },
    { nome: 'cadeados', em: 3, luz: 'quarto', desfoque: .4, camera: [{ pos: [Q + .2, 1.5, 3.6], alvo: [Q + .75, 1.35, -2.2], fov: 38 }, { pos: [Q + .5, 1.5, 2.7], alvo: [Q + 1, 1.35, -2.2], fov: 38 }],
      tremor: [{ em: { frase: 3, palavra: 'três' }, forca: .4 }],
      animar: ({ t, tempo, mundo }) => mundo.cadeados.forEach((c, i) => { const k = tempo.palavra(3, 'com') + i * .22; c.visible = t >= k; c.scale.setScalar(.4 + .6 * mola((t - k) / .5) + 1.2 * (1 - chega((t - k) / .15))); }),
      atores: ({ t, tempo }) => [{ quem: 'farol', pos: [Q + .35, 0, -1.7], pose: { rosto: t > tempo.palavra(3, 'três') ? 'esperto' : 'esforco', virar: .8, itemD: 'chave', maoD: [130, 20 + Math.sin(t * 22) * 14 * (t < tempo.palavra(3, 'três'))] } }] },
    { nome: 'apaga de novo', em: 4, luz: 'noite', clarao: true, camera: [{ pos: [-2.5, 8.6, 8.5], alvo: [0, 10.6, 0], fov: 40 }, { pos: [-2.2, 9, 7.2], alvo: [0, 10.8, 0], fov: 38, giro: .05 }],
      tremor: [{ em: 4, forca: 1 }], animar: ({ t, tempo, mundo }) => aceso(mundo, 1 - entre(t, tempo.frase(4) + .15, tempo.frase(4) + .2)) },
    { nome: 'sino na porta', em: 5, luz: 'quarto', desfoque: .5, camera: [{ pos: [Q + .9, 1.6, 3.4], alvo: [Q + .7, 1.4, -2], fov: 38 }, { pos: [Q + 1, 1.75, 1.9], alvo: [Q + .85, 1.6, -2.2], fov: 38 }],
      animar: ({ t, tempo, mundo }) => { mundo.cadeados.forEach(c => c.visible = true); const k = tempo.palavra(5, 'sino'); mundo.sino.visible = t >= k; mundo.sino.rotation.z = .7 * Math.exp(-2.2 * (t - k)) * Math.sin((t - k) * 11); },
      atores: ({ t, tempo }) => { const pos = t >= tempo.palavra(5, 'sino'); return [{ quem: 'farol', pos: [Q + .3, 0, -1.7], pose: { rosto: pos ? 'feliz' : 'esforco', virar: .7, itemD: pos ? null : 'sino', maoD: pos ? [60, 150] : [120, -110 + Math.sin(t * 14) * 12] } }]; } },
    { nome: 'três da manhã', em: 6, luz: 'escuro', desfoque: .6, camera: [{ pos: [Q - .3, 1.5, 3.4], alvo: [Q + .6, 1.5, -2.2], fov: 40, giro: -.04 }, { u: .55, pos: [Q + .6, 1.6, .9], alvo: [Q + 1, 1.65, -2.2], fov: 38 }, { pos: [Q + .9, 1.65, .1], alvo: [Q + 1.06, 1.68, -2.2], fov: 34, giro: .06 }],
      tremor: [{ em: { frase: 6, palavra: 'sino' }, forca: 1 }],
      animar: ({ t, tempo, mundo }) => { mundo.sino.visible = true; mundo.cadeados.forEach(c => c.visible = true); const k = t - tempo.palavra(6, 'sino'); mundo.sino.rotation.z = k > 0 ? .8 * Math.exp(-.7 * k) * Math.sin(k * 26) : Math.sin(t * 2) * .05; mundo.folha.rotation.y = -.35 * suave(k / .8); } },
    { nome: 'era ele', em: 7, luz: 'topo', desfoque: .35, camera: [{ pos: [S + .5, 11.2, 6.4], alvo: [S, 11.3, -.4], fov: 40 }, { u: .5, pos: [S + .3, 11.6, 3.4], alvo: [S + .1, 11.55, -.2], fov: 40 }, { pos: [S + .2, 11.6, 2.9], alvo: [S + .12, 11.4, -.2], fov: 40, giro: -.04 }],
      atores: ({ t, dt, plano }) => { const v = suave(dt / 1.3); return [{ quem: 'pijama', pos: [S + 1.5 - 1.35 * v, 10, .1], pose: { rosto: 'dormindo', virar: v < .95 ? -.8 : -.25, anda: 1 - v * v, passo: dt * 9, maoE: [-150, -20], maoD: [-90, 10] } }]; } },
    { nome: 'sonâmbulo', em: 8, luz: 'topo', desfoque: .3, camera: [{ pos: [S - .6, 11.4, 4.2], alvo: [S + .1, 11.25, -.3], fov: 42 }, { pos: [S + .2, 11.4, 3.6], alvo: [S + .15, 11.3, -.3], fov: 42 }],
      atores: ({ t, dt }) => [{ quem: 'pijama', pos: [S + .05, 10, .1], pose: { rosto: 'dormindo', virar: .5, inclina: Math.sin(dt * 2.6) * .07, maoD: [110, 20], maoE: [70, 40] } }] },
    { nome: 'clique', em: 9, luz: ({ t, tempo }) => t >= tempo.palavra(9, 'acesa') + .3 ? 'escuro' : 'topo', desfoque: .4, camera: [{ pos: [S + .3, 11.5, 3.2], alvo: [S + .25, 11.4, -.3], fov: 40 }, { pos: [S + .35, 11.55, 2.9], alvo: [S + .28, 11.4, -.3], fov: 40 }],
      animar: ({ t, tempo, mundo }) => { const k = tempo.palavra(9, 'acesa') + .3; mundo.alavanca.rotation.x = -.6 + 1.3 * chega((t - k + .1) / .12); aceso(mundo, t < k ? 1 : 0); },
      atores: ({ t, tempo }) => { const k = tempo.palavra(9, 'acesa') + .3, b = suave((t - k + .5) / .45); return [{ quem: 'pijama', pos: [S + .05, 10, .1], pose: { rosto: t < tempo.palavra(9, 'dormir') ? 'raiva' : t < k ? 'dormindo' : 'feliz', piscar: true, virar: .6, maoD: [130, -70 + 110 * b], maoE: [-30, 200] } }]; } },
  ],
  legenda: { destaques: { apagava: '#ffd23f', dormindo: '#7fe3a1', sonambulo: '#ffd23f' }, falas: {} },
  sons: ({ tempo: T }) => [
    { t: 0, som: 'mar', dura: 3, db: -13 }, { t: T.palavra(1, 'apagava'), som: 'clique' }, { t: T.palavra(1, 'apagava') + .03, som: 'impacto', db: -5 },
    { t: T.palavra(2, 'sozinho'), som: 'pop' }, ...[0, .22, .44].map(d => ({ t: T.palavra(3, 'com') + d, som: 'cadeado', db: -4 })),
    { t: T.frase(4) - .15, som: 'whoosh', db: -5 }, { t: T.frase(4) + .15, som: 'impacto', db: -3 }, { t: T.palavra(5, 'sino'), som: 'sino', db: -11 },
    { t: T.frase(6), som: 'grilos', dura: 2.4, db: -17 }, { t: T.palavra(6, 'sino'), som: 'corta-musica', dura: 3 }, ...[0, .24, .48].map(d => ({ t: T.palavra(6, 'sino') + d, som: 'sino', db: -7 })), { t: T.palavra(6, 'sino') + .2, som: 'rangido', db: -11 },
    { t: T.frase(7), som: 'virada', db: -3 }, ...[.1, .45, .8].map(d => ({ t: T.frase(7) + d, som: 'passo', db: -5 })), { t: T.palavra(7, 'dormindo') + .1, som: 'ronco', dura: 1.1, db: -9 },
    { t: T.palavra(9, 'acesa') + .3, som: 'clique', db: 1 }, { t: T.palavra(9, 'acesa') + .32, som: 'impacto', db: -6 },
  ],
};
function aceso(m, k) { m.lampada.color.set(k > .5 ? '#ffe89a' : '#39406e'); m.luzes.forEach(l => l.visible = k > .5); m.giro.visible = k > .5; }
