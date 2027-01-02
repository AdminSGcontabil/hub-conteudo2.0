# provas em paralelo: python3 folhas.py SAIDA FRACAO [inicio fim] ; 3 processos, cada um em pasta propria
import sys,subprocess,os,shutil
P=os.path.dirname(os.path.abspath(__file__)); R='/home/user/hub-conteudo2.0/.claude/skills/shorts-animados-cpp'
sai,fr=sys.argv[1],float(sys.argv[2]); L=[l.split()[1:] for l in open(P+'/tomadas.txt')]
if len(sys.argv)>4: a,b=int(sys.argv[3]),int(sys.argv[4]); L=[x for x in L if a<=int(x[0][1:])<=b]
if len(sys.argv)==4: W=set(sys.argv[3].split(',')); L=[x for x in L if x[0][1:].lstrip('0') in W]
it=[f"{n}:{int(int(a)+(int(b)-int(a))*fr)}" for n,a,b in L]; n=3; ps=[]; TAM=12 if len(sys.argv)==4 else 18
pecas=[it[i:i+TAM] for i in range(0,len(it),TAM)]
def roda(k,job):
    d=f'{P}/_prova{k}'; os.makedirs(d+'/som',exist_ok=True)
    for f in ('tempo.json','legendas.tsv'):
        if os.path.exists(f'{P}/som/{f}'): shutil.copy(f'{P}/som/{f}',d+'/som/')
    return subprocess.Popen([P+'/_obra/filme','prova',d,*pecas[job],'--saida',f'{sai}-{job+1:02d}.jpg'],env={**os.environ,'SKILL':R},stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
import time; job=0; viv={}
while job<len(pecas) or viv:
    for k in range(n):
        if k in viv and viv[k].poll() is not None:
            e=viv.pop(k).stderr.read().decode()
            if e: print(e[:300])
        if k not in viv and job<len(pecas): viv[k]=roda(k,job); job+=1
    time.sleep(.3)
print('feito',len(pecas))
