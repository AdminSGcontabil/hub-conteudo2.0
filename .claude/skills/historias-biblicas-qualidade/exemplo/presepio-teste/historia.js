import { humano, bicho, manjedoura, veu, pano, faixa, cajado } from './motor/chapado.js';
import { fundoFoto } from './motor/fundo.js';
const az = veu('#1f4fc4', '#16398f'), F = .4, senta = (t, k = 0) => Math.sin(t * 2.6 + k) * .03;
const maria = { quem: 'maria', pos: [-.92, 0, -5.4], pose: { rosto: 'feliz', olhar: [.2, .5], maoE: [70, 96], maoD: [-20, 104] } };
const jose = { quem: 'jose', pos: [1.02, 0, -5.4], pose: { virar: -1, rosto: 'feliz', olhar: [.2, .4], maoE: [-34, 60], itemE: cajado, maoD: [40, 110] } };
const menino = { quem: 'menino', pos: [0, 0, -4.9], escala: .8, pose: {} };
const boi = { quem: 'boi', pos: [-.6, 0, -7], escala: 1.12, pose: { rosto: 'neutro' } };
const zefa = { quem: 'zefa', pos: [.62, 0, -6.8], escala: 1.12, pose: { virar: -1, rosto: 'feliz' } };
const com = (a, t, pose = {}, o = {}) => ({ ...a, ...o, pose: { ...a.pose, rabo: t * 3, cabeca: senta(t, a.quem.length), ...pose } });
const luz = { ceu: '#fff', chao: '#fff', sol: '#fff', dir: [.45, .9, -.5], nevoa: '#0b1230', perto: 60, longe: 300, tinta: '#0d0b10', sat: 1.06, vinheta: .3, area: 9 };
const cam = (x, y, z, ax, ay, az, fov = 50) => ({ pos: [x, y, z], alvo: [ax, ay, az], fov });
export default {
  legenda: { modo: 'fragmentos', y: .81 }, luzes: { noite: luz },
  elenco: {
    maria: humano({ corpo: '#f4f4f8', corpoS: '#c3cada', manga: '#e3e7f0', saia: true, ...az }),
    jose: humano({ corpo: '#b5562f', corpoS: '#8a3d20', manga: '#d9b88a', perna: '#c9a274', barba: ['#8a5630', '#6b3f20'], chapeu: pano('#f1dfb8', '#cfb988', '#c23a2a'), extra: faixa('#6b3a1e', '#f0e0c0') }),
    menino: manjedoura, boi: bicho({ tipo: 'boi', pelo: '#b9683a', peloS: '#8f4a26', focinho: '#eeb8a6', mancha: '#f3e6d2', crina: '#6b3418' }), zefa: bicho({ laco: true }),
  },
  async mundo({ cena }) { return { fundo: await fundoFoto(cena, '/estabulo.jpg', { horizonte: .44, base: .56, altura: 1.45, sombra: .8 }) }; },
  sons: ({ tempo: T }) => [{ t: T.palavra(1, 'burro'), som: 'pop', db: -9 }, { t: T.palavra(1, 'não'), som: 'impacto', db: -10 }, { t: T.frase(2) - .1, som: 'whoosh', db: -9 }, { t: T.palavra(3, 'Lucas') - .1, som: 'sino', db: -12 }, ...['Maria', 'José', 'menino'].map(p => ({ t: T.palavra(3, p), som: 'pop', db: -9 })), { t: T.palavra(5, 'Nada'), som: 'whoosh', db: -8 }, { t: T.palavra(5, 'Também'), som: 'mugido', dura: .6, db: -12 }],
  planos: [
    { nome: 'presépio', em: 1, luz: 'noite', camera: [cam(0, 1.45, .7, 0, .95, -6), cam(0, 1.45, .1, 0, .95, -6)], atores: ({ t }) => [com(boi, t), com(zefa, t), com(maria, t), com(jose, t), com(menino, t)] },
    { nome: 'o burro', em: { frase: 1, palavra: 'burro', mais: -.1 }, luz: 'noite', desfoque: .25, camera: [cam(.3, 1.5, -3, .45, 1.0, -7, 42), cam(.3, 1.5, -3.5, .42, 1.05, -7, 42)], atores: ({ t, dt }) => [com(boi, t, { olhar: [.8, 0] }), com(zefa, t, { rosto: dt < 1.4 ? 'feliz' : 'susto', olhar: [Math.sin(t * 1.4) * .8, 0] })] },
    { nome: 'todos olham', em: { frase: 1, palavra: 'não', mais: -.1 }, luz: 'noite', camera: [cam(0, 1.45, .1, 0, .95, -6), cam(.1, 1.45, -.3, .05, .95, -6)], atores: ({ t }) => [com(boi, t, { rosto: 'susto', olhar: [.9, 0] }), com(zefa, t, { rosto: 'medo' }), com(maria, t, { rosto: 'neutro', olhar: [.9, -.2] }), com(jose, t, { rosto: 'esperto', olhar: [-.8, 0] }), com(menino, t, { acorda: true })] },
    { nome: 'Zefa se apresenta', em: { frase: 2, mais: -.1 }, luz: 'noite', desfoque: .2, camera: [cam(0, 1.35, .1, .1, .75, -5), cam(0, 1.35, -.2, .1, .78, -5)], atores: ({ t, fala }) => [com(zefa, t, { virar: 1, rosto: 'feliz', fala: fala(2) }, { pos: [-.1, 0, -4], escala: 1.1 })] },
    { nome: 'dói', em: { frase: 2, palavra: 'isso', mais: -.15 }, luz: 'noite', desfoque: .35, camera: [cam(.1, 1.6, -1, .3, 1.05, -5, 44), cam(.1, 1.6, -1.4, .3, 1.1, -5, 44)], atores: ({ t, fala }) => [com(zefa, t, { virar: 1, rosto: 'triste', fala: fala(2), cabeca: .08 + senta(t) }, { pos: [-.1, 0, -4], escala: 1.1 })] },
    { nome: 'fui conferir', em: { frase: 3, mais: -.1 }, luz: 'noite', camera: [cam(-.3, 1.45, .3, 0, 1.05, -6), cam(.1, 1.45, 0, .05, 1.05, -6)], titulo: [['O QUE LUCAS DIZ', '#ffffff'], ['LUCAS 2', '#ffd23f']], atores: ({ t, dt, fala }) => [com(zefa, t, { virar: 1, rosto: 'esperto', anda: 1 - Math.min(1, Math.max(0, dt - .9) * 4), passo: t * 9, fala: fala(3) }, { pos: [-1.5 + Math.min(1, dt / 1) * 1.5, 0, -5] })] },
    { nome: 'Maria', em: { frase: 3, palavra: 'Maria', mais: -.1 }, luz: 'noite', desfoque: .25, camera: [cam(-.5, 1.5, -1.6, -.75, .98, -6, 46), cam(-.5, 1.5, -1.9, -.75, 1, -6, 46)], atores: ({ t }) => [com(maria, t, { olhar: [.3, .1] })] },
    { nome: 'José', em: { frase: 3, palavra: 'José', mais: -.1 }, luz: 'noite', desfoque: .25, camera: [cam(.5, 1.5, -1.6, .8, .98, -6, 46), cam(.5, 1.5, -1.9, .8, 1, -6, 46)], atores: ({ t }) => [com(jose, t, { olhar: [.3, .1] })] },
    { nome: 'menino', em: { frase: 3, palavra: 'menino', mais: -.15 }, luz: 'noite', desfoque: .3, camera: [cam(0, 1.6, -2, 0, .25, -4.9, 40), cam(0, 1.5, -2.4, 0, .28, -4.9, 40)], atores: ({ t }) => [com(menino, t, { acorda: true })] },
    { nome: 'sem bichos', em: { frase: 4, palavra: 'manjedoura', mais: -.9 }, luz: 'noite', camera: [cam(0, 1.45, .1, 0, .95, -6), cam(0, 1.45, .6, 0, .95, -6)], atores: ({ t }) => [com(maria, t), com(jose, t), com(menino, t)] },
    { nome: 'burro? nada', em: { frase: 5, mais: -.1 }, luz: 'noite', camera: [cam(0, 1.45, .3, 0, .95, -6), cam(0, 1.45, 0, 0, .95, -6)], atores: ({ t, dt, tempo: T }) => { const sai = Math.max(0, t - T.palavra(5, 'Nada')); return [...(sai < 1.1 ? [com(zefa, t, { virar: 1, rosto: 'susto', anda: +(sai > 0), passo: t * 16 }, { pos: [.35 + sai * 4, 0, -6.6] })] : []), com(maria, t, { rosto: 'neutro', olhar: [.9, 0] }), com(jose, t, { virar: sai > .3 ? 1 : -1 }), com(menino, t)]; } },
    { nome: 'boi? também não', em: { frase: 5, palavra: 'Boi', mais: -.1 }, luz: 'noite', camera: [cam(0, 1.45, .3, 0, .95, -6), cam(0, 1.45, 0, 0, .95, -6)], atores: ({ t, tempo: T }) => { const sai = Math.max(0, t - T.palavra(5, 'Também')); return [com(boi, t, { virar: sai ? -1 : 1, rosto: sai ? 'triste' : 'susto', anda: +(sai > 0), passo: t * 13 }, { pos: [-.4 - sai * 3, 0, -6.6] }), com(maria, t, { rosto: 'neutro' }), com(jose, t), com(menino, t)]; } },
  ],
};
