import json,re,subprocess,os,numpy as np,wave
P=os.path.dirname(os.path.abspath(__file__)); S='/home/user/hub-conteudo2.0/.claude/skills/shorts-animados-3d/ferramentas'; os.chdir(P); D=10410/30
E=[]; 
def e(q,som,db,dura=None):
    x={'t':round(max(0,q)/30,3),'som':som,'db':db}
    if dura: x['dura']=min(dura,round(D-q/30-.05,2))
    E.append(x)
T=[(int(l.split()[2]),int(l.split()[3])) for l in open('tomadas.txt')]
quieto=[(3774,4400),(7894,8447),(8700,9170),(9716,10410)]   # sem enfeite: oracao, galo e olhar, "quando voce voltar", perguntas
em=lambda q:any(a<=q<b for a,b in quieto)
for i,(a,b) in enumerate(T):
    if i and not em(a) and i%3==0: e(a-4,'whoosh',-15)
for m in re.finditer(r'T_\(Q, q, (\d+), \d+, "([^"]+)"',open('atos.hpp').read()):
    q=int(m.group(1)); e(q,'pop',-13 if em(q) else -8)
# ambientes
for a,b in ((0,360),(6862,7112),(7226,7894)):
    for q in range(a,b,240): e(q,'fogo',-13,min(8.6,(b-q)/30+.5))
for a,b in ((3564,4062),(4402,4985),(6737,6862)):
    for q in range(a,b,210): e(q,'grilos',-22,min(7.5,(b-q)/30+.5))
for a,b in ((4062,4402),(8319,8447),(2506,2567)): e(a,'vento',-15,(b-a)/30)
for a,b in ((9292,9660),(9718,9996),(10138,10395)):
    for q in range(a,b,270): e(q,'mar',-15,min(9.6,(b-q)/30+.4))
for a,b in ((9447,9716),): e(a,'fogo',-12,(b-a)/30)
e(3488,'mar',-17,2.6)
# acoes
for q,s,d in ((271,'impacto',-5),(398,'virada',-9),(622,'impacto',-9),(688,'correria',-7),(938,'virada',-10),(1310,'ting',-10),(1472,'ting',-5),(1478,'ting',-8),(1486,'ting',-7),(1638,'tambor',-2),(1660,'coracao',-5),(1700,'coracao',-6),(2092,'virada',-9),(2370,'rangido',-13),(2690,'tambor',-5),(2852,'impacto',-7),(3036,'tambor',-3),(3060,'coracao',-6),(3296,'sino',-10),(4122,'passo',-3),(4612,'ronco',-13),(4700,'ronco',-13),(4993,'tambor',-5),(5000,'vento',-12),(5100,'cadeado',-8),(5292,'virada',-9),(5512,'impacto',-3),(5552,'subida',-14),(5838,'cadeado',-5),(5888,'whoosh',-3),(5893,'susto',-9),(6302,'sino',-9),(6340,'ting',-9),(6510,'rangido',-10),(6550,'correria',-5),(6590,'correria',-9),(6654,'whoosh',-5),(6662,'correria',-7),(6900,'rangido',-11),(7180,'impacto',-4),(7408,'tambor',-6),(7564,'tambor',-5),(7797,'impacto',-6),(7858,'tambor',-2),(7901,'galo',-1),(8084,'virada',-16),(8972,'sino',-12),(9084,'ting',-10),(9292,'sino',-13),(9650,'virada',-13),(9832,'ting',-12),(9876,'ting',-12),(9908,'ting',-12)): e(q,s,d)
for q in range(1140,1240,13): e(q,'passo',-16)
for q in range(2372,2500,14): e(q,'passo',-11)
for q in range(2510,2566,14): e(q,'passo',-9)
for q in range(3492,3650,8): e(q,'passo',-16)
for q in range(4064,4108,14): e(q,'passo',-11)
for i in range(7): e(5565+2.5*i,'impacto',-10)
for q in range(8380,8444,15): e(q,'passo',-10)
# silencio da musica
C=[(7846,8084-7846),(3860,40),(9032,30)]
for q,n in C: E.append({'t':q/30,'som':'corta-musica','dura':n/30})
os.makedirs('audio',exist_ok=True); rot=open('/home/user/hub-conteudo2.0/canal/roteiros/ultima-noite/roteiro.txt').read()
open('audio/roteiro.txt','w').write(rot); json.dump({'duracao':D},open('audio/tempos.json','w')); json.dump({'sons':sorted(E,key=lambda x:x['t'])},open('audio/info.json','w'))
R=48000; N=int(D*R)
subprocess.run('cp voz.wav audio/voz.wav',shell=True,check=True)
def le(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)[:N]/32768
# tres climas, em processos separados; cada um com a mesma voz e efeitos
ps=[]
for c in ('tenso','misterio','alegre'):
    os.makedirs(f'audio/{c}',exist_ok=True)
    for f in ('roteiro.txt','tempos.json','info.json','voz.wav'):
        if not os.path.exists(f'audio/{c}/{f}') : os.symlink(f'../{f}',f'audio/{c}/{f}')
    ps.append(subprocess.Popen(['python3',S+'/som.py','--clima',c,'--musica-db','-17'],cwd=f'audio/{c}',stdout=subprocess.DEVNULL,stderr=subprocess.PIPE))
for p in ps:
    er=p.communicate()[1].decode()
    if p.returncode: raise SystemExit(er[-600:])
M={c:np.pad(le(f'audio/{c}/mix.wav'),(0,N))[:N] for c in ('tenso','misterio','alegre')}
faixas=[(0,'tenso'),(480,'misterio'),(1594,'tenso'),(2050,'misterio'),(2506,'tenso'),(2567,'misterio'),(4985,'tenso'),(6250,'misterio'),(6546,'tenso'),(7100,'misterio'),(7300,'tenso'),(7968,'misterio'),(8950,'alegre'),(9566,'alegre'),(10078,'misterio'),(10208,'alegre')]
out=np.zeros(N); k=int(.8*R)
for i,(q,c) in enumerate(faixas):
    a=int(q/30*R); b=int(faixas[i+1][0]/30*R) if i+1<len(faixas) else N; g=np.zeros(N); g[a:b]=1
    if i: g[max(0,a-k//2):a+k//2]=np.linspace(0,1,len(g[max(0,a-k//2):a+k//2]))
    if i+1<len(faixas): g[b-k//2:b+k//2]=np.linspace(1,0,len(g[b-k//2:b+k//2]))
    out+=M[c]*g
w=wave.open('audio/mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(out,-1,1)*32767).astype('<i2').tobytes()); w.close()
def lufs(f):
    t=subprocess.run(f'ffmpeg -hide_banner -nostats -i {f} -af ebur128=peak=true -f null - 2>&1 | tail -14',shell=True,capture_output=True,text=True).stdout; return float(re.findall(r'I:\s+(-?[\d.]+)',t)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',t)[-1])
g=-14-lufs('audio/mix.wav')[0]
for _ in range(3):
    subprocess.run(f'ffmpeg -v error -y -i audio/mix.wav -af "volume={g:.2f}dB,pan=stereo|c0=c0|c1=c0,aresample=192000,alimiter=limit=0.8:level=false,aresample=48000" som/mix.wav',shell=True,check=True); I,pk=lufs('som/mix.wav'); g+=-14-I
print('sons',len(E),'LUFS',I,'pico',pk)
