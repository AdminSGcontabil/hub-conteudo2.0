#!/bin/bash
# Junta os scripts de desenho nas páginas
cd "$(dirname "$0")" && node -e '
const f=require("fs"),r=n=>f.readFileSync(n,"utf8");
for(const[a,b]of[["folha.src.html","folha-de-design.html"],["planos.src.html","lista-de-planos.html"]])
 f.writeFileSync(b,r(a).replace("/*ART*/",()=>r("art.js")).replace("/*PLANOS*/",()=>r("planos.js")))'
