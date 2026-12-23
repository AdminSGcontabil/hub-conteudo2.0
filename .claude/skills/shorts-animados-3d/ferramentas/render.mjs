// node ferramentas/render.mjs folha            uma folha com início/meio/fim de cada plano
// node ferramentas/render.mjs quadros 10,55    quadros avulsos (stills/)
// --deitado em qualquer modo: 16:9 (1920x1080) para vídeo longo
// node ferramentas/render.mjs video [--w 1080] [--n núcleos-1]   renderiza tudo (retoma de onde parou; --limpar recomeça)
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync, execFileSync } from 'node:child_process';
const req = createRequire(path.resolve('x.js')); let pw; try { pw = req('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/x.js')('playwright'); }
const [modo = 'folha', ...r] = process.argv.slice(2), op = (k, d) => r.includes('--' + k) ? +r[r.indexOf('--' + k) + 1] : d;
const raiz = process.cwd(), tipos = { '.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, s) => { const f = path.normalize(path.join(raiz, decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(raiz + path.sep) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(k => srv.listen(0, '127.0.0.1', k)); const deitado = r.includes('--deitado'), w = op('w', deitado ? (modo === 'video' ? 1920 : 960) : modo === 'video' ? 1080 : 540), url = `http://127.0.0.1:${srv.address().port}/motor/index.html?w=${w}${deitado ? '&f=16x9' : ''}`;
// um navegador por trabalhador: páginas do mesmo navegador dividem um só processo gráfico (1 núcleo)
const navs = [], abrir = () => pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
async function pagina() { const nav = await abrir(); navs.push(nav); const p = await nav.newPage(); let erro; p.on('pageerror', e => erro = e.message); p.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.location().url)) { erro ??= m.text(); console.error(m.text().slice(0, 900)); } }); await p.goto(url); for (let i = 0; !await p.evaluate(() => window.pronto); i++) { if (erro || i > 300) throw Error('motor não iniciou: ' + erro); await new Promise(k => setTimeout(k, 200)); } return p; }
const grava = async (p, f, arq) => { const b = Buffer.from((await p.evaluate(f => window.jpg(f), f)).split(',')[1], 'base64'); fs.writeFileSync(arq + '.tmp', b); fs.renameSync(arq + '.tmp', arq); };
try {
  const p = await pagina(), info = await p.evaluate(() => window.info); fs.writeFileSync('info.json', JSON.stringify(info, null, 1));
  if (modo === 'video') {
    const N = info.quadros, chave = JSON.stringify([w, deitado, fs.readFileSync('historia.js', 'utf8'), fs.readFileSync('tempos.json', 'utf8'), ...fs.readdirSync('motor').sort().map(f => fs.readFileSync('motor/' + f, 'utf8'))]);
    if (r.includes('--limpar') || !fs.existsSync('quadros/chave') || fs.readFileSync('quadros/chave', 'utf8') !== chave) fs.rmSync('quadros', { recursive: true, force: true });
    fs.mkdirSync('quadros', { recursive: true }); fs.writeFileSync('quadros/chave', chave);
    const fila = [...Array(N).keys()].filter(f => !fs.existsSync(`quadros/${String(f).padStart(5, '0')}.jpg`)), total = fila.length, t0 = Date.now(); let feitos = 0;
    const ps = [p]; for (let i = 1; i < op('n', Math.max(1, os.cpus().length - 1)); i++) ps.push(await pagina());
    await Promise.all(ps.map(async p => { let f; while ((f = fila.shift()) !== undefined) { await grava(p, f, `quadros/${String(f).padStart(5, '0')}.jpg`); if (++feitos % 60 === 0) { const s = (Date.now() - t0) / 1000; console.log(`${feitos}/${total}  ${(s / feitos).toFixed(2)}s/quadro  faltam ~${Math.round(s / feitos * (total - feitos) / 60)} min`); } } }));
    console.log(`${N} quadros prontos`);
  } else {
    fs.rmSync('stills', { recursive: true, force: true }); fs.mkdirSync('stills');
    const fs_ = modo === 'quadros' ? r[0].split(',').map(Number) : info.planos.flatMap(x => [.04, .5, .94].map(k => Math.min(info.quadros - 1, Math.round((x.ini + (x.fim - x.ini) * k) * 30))));
    for (const [i, f] of fs_.entries()) await grava(p, f, `stills/${String(i).padStart(3, '0')}.jpg`);
    const col = Math.min(9, fs_.length); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'stills/%03d.jpg', '-vf', `scale=300:-1,tile=${col}x${Math.ceil(fs_.length / col)}:padding=6`, '-frames:v', '1', '-update', '1', 'folha.jpg']);
    console.log('folha.jpg', fs_.join(','));
  }
} finally { await Promise.all(navs.map(n => n.close())); srv.close(); }
