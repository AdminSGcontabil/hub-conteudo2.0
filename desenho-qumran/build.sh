#!/bin/bash
# Junta art.js na página da folha de design
cd "$(dirname "$0")" && node -e 'const f=require("fs");f.writeFileSync("folha-de-design.html",f.readFileSync("folha.src.html","utf8").replace("/*ART*/",()=>f.readFileSync("art.js","utf8")))'
