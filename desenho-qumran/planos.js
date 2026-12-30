// Os 4 planos do teste de 10 s: dados e quadro parado de cada um
const cam=(z,fx,fy,sx,sy,s)=>G(`translate(${sx-fx*z} ${sy-fy*z}) scale(${z})`,s);
const PLANOS=[
{s:2.5,fala:'Um pastor joga uma pedra na caverna.',enq:'Close',mov:'Aproximação lenta',mexe:'O braço dele arma e solta a pedra',leg:'joga uma pedra',seed:101,
 q(){const p={view:'side',a:[93,148],b:[0,8],wow:.3,holdA:k=>rock(k[0]+20,k[1]-34,1)};return cam(1.35,860,900,800,740,penhasco())+at(225,2620,2.7,pastor(p))}},
{s:2,fala:'Algo quebra lá dentro.',enq:'Médio',mov:'Parado',mexe:'Os cacos do jarro voam',leg:'Algo quebra',seed:102,
 q(){const star=[];for(let i=0;i<18;i++){const a=i/18*6.283,r=i%2?120:i%4?205:270;star.push([640+Math.cos(a)*r,1040+Math.sin(a)*r])}
  return cam(1.5,550,1240,540,960,caverna(1)+sh(star,C.yellow,{w:8})+rock(640,1040,1.9)+caco(400,960,1.3,-30)+caco(470,840,1,60)+caco(840,900,1.2,20)+caco(350,1140,.9,110)+caco(860,1130,1,-50)+caco(610,770,.8,10))}},
{s:2,fala:'Ele procurava um animal perdido.',enq:'Aberto',mov:'Panorâmica do pastor até a cabra',mexe:'A cabra vira a cabeça',leg:'animal perdido',seed:103,
 q(){const p={view:'side',a:[78,112],b:[24,60],step:20,holdB:staff};return penhasco()+at(645,676,.6,cabra({head:-4}))+sombra(270,1470,.66,()=>pastor(p),1)+at(270,1470,.66,pastor(p),1)}},
{s:3.5,fala:'Acabou revelando Isaías: um rolo de dois mil anos.',enq:'Close',mov:'Aproximação lenta',mexe:'O rolo se abre e a chama treme',leg:'dois mil anos',seed:104,
 q(){return cam(1.45,425,1130,540,860,rolo())}}];
const quadro=(i,leg=true)=>{const p=PLANOS[i];reset(p.seed);return p.q()+(leg?legenda(p.leg,1590):'')};
