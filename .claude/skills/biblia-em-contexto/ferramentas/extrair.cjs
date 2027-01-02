// uso: node extrair.cjs <index.html baixado do app> <pasta de saída>
// Abre os dados do app num navegador sem rede e grava dados.json.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{
  const [,,html,saida]=process.argv; if(!html||!saida) throw new Error('uso: node extrair.cjs <index.html> <pasta>');
  const blocos=[...fs.readFileSync(html,'utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  const biblia=blocos.find(b=>/^\s*window\.BIBLE=/.test(b)), dados=blocos.find(b=>/var BLOCKS=/.test(b));
  if(!biblia||!dados) throw new Error('O app mudou de formato: não achei BIBLE ou BLOCKS.');
  const nav=await chromium.launch();
  try{
    const p=await (await nav.newContext({offline:true})).newPage(); const erros=[];
    p.on('pageerror',e=>erros.push(e.message));
    const antes=await p.evaluate(()=>Object.getOwnPropertyNames(window));
    await p.addScriptTag({content:biblia}); await p.addScriptTag({content:dados});
    if(erros.length) throw new Error('Erro nos dados: '+erros[0]);
    const txt=await p.evaluate(antes=>{const a=new Set(antes),o={};
      for(const n of Object.getOwnPropertyNames(window)) if(!a.has(n)&&n!=='BKIMG'&&typeof window[n]!=='function') o[n]=window[n];
      return JSON.stringify(o)},antes);
    const d=JSON.parse(txt); fs.mkdirSync(saida,{recursive:true});
    fs.writeFileSync(path.join(saida,'dados.json'),txt);
    console.log(`${d.BKI.length} livros, ${d.CH.length-1} capítulos, ${Object.keys(d.PEOPLE).length} pessoas, ${Object.keys(d.PLACES).length} lugares`);
  } finally { await nav.close(); }
})().catch(e=>{console.error(e.message);process.exit(1)});
