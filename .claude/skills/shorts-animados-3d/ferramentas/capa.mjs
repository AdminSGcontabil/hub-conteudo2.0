// node ferramentas/capa.mjs QUADRO "TÍTULO|CURTO" [saida.jpg] [--cor '#ffd23f'] [--fundo '#1b1036'] [--zoom 1.15] [--x 0.5] [--y 1] [--topo 0.14] [--faixa 0.52]
// Capa 1080x1920 a partir de um quadro sem legenda. "|" quebra a linha; *palavra* ganha a cor. --x/--y: ponto fixo do zoom.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const req = createRequire(path.resolve('x.js')); let pw; try { pw = req('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/x.js')('playwright'); }
const a = process.argv.slice(2), op = {}, pos = []; for (let i = 0; i < a.length; i++) a[i].startsWith('--') ? op[a[i].slice(2)] = a[++i] : pos.push(a[i]);
const [quadro, titulo, saida = 'capa.jpg'] = pos; if (!titulo) throw Error('uso: capa.mjs QUADRO "TÍTULO|CURTO" [saida.jpg]');
const raiz = process.cwd(), tipos = { '.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, s) => { const f = path.normalize(path.join(raiz, decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(raiz + path.sep) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(k => srv.listen(0, '127.0.0.1', k)); const nav = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const p = await nav.newPage(); let erro; p.on('pageerror', e => erro = e.message); await p.goto(`http://127.0.0.1:${srv.address().port}/motor/index.html?w=1080&limpo`);
  for (let i = 0; !await p.evaluate(() => window.pronto); i++) { if (erro || i > 300) throw Error('motor não iniciou: ' + erro); await new Promise(k => setTimeout(k, 200)); }
  const d = await p.evaluate(({ f, titulo, o }) => {
    const img = window.quadro(f), W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const z = o.zoom; g.drawImage(img, -(z - 1) * W * o.x, -(z - 1) * H * o.y, W * z, H * z);
    const gr = g.createLinearGradient(0, 0, 0, H * o.faixa); gr.addColorStop(0, o.fundo + 'f2'); gr.addColorStop(.55, o.fundo + 'b0'); gr.addColorStop(1, o.fundo + '00'); g.fillStyle = gr; g.fillRect(0, 0, W, H * o.faixa);
    const linhas = titulo.toUpperCase().split('|'); let y = H * o.topo; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (const l of linhas) {
      const partes = l.split('*'), limpo = partes.join(''); g.font = '100px Legenda'; const s = Math.min(230, 100 * W * .88 / g.measureText(limpo).width); g.font = `${s}px Legenda`; y += s * .86;
      let x = (W - g.measureText(limpo).width) / 2; const px = partes.map(t => { const r = x; x += g.measureText(t).width; return r; });
      g.lineWidth = s * .25; g.strokeStyle = '#120a18'; partes.forEach((t, i) => { g.strokeText(t, px[i], y + s * .05); g.strokeText(t, px[i], y); });
      partes.forEach((t, i) => { g.fillStyle = i % 2 ? o.cor : '#fff'; g.fillText(t, px[i], y); }); y += s * .16;
    }
    return c.toDataURL('image/jpeg', .93);
  }, { f: +quadro, titulo, o: { cor: op.cor || '#ffd23f', fundo: op.fundo || '#1b1036', zoom: +(op.zoom || 1), x: +(op.x ?? .5), y: +(op.y ?? 1), topo: +(op.topo ?? .14), faixa: +(op.faixa ?? .52) } });
  fs.writeFileSync(saida, Buffer.from(d.split(',')[1], 'base64')); console.log(saida);
} finally { await nav.close(); srv.close(); }
