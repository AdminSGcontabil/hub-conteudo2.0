# Cenário realista -> cenário pintado (manchas de cor + traço). Uso: python3 pintar.py saida/ a.jpg b.jpg ...   Precisa de opencv-python-headless.
import cv2,sys,numpy as np
from concurrent.futures import ProcessPoolExecutor as E
import os
O=sys.argv[1]
def f(n):
    i=cv2.imread(n); h=1600; i=cv2.resize(i,(round(i.shape[1]*h/i.shape[0]),h),interpolation=cv2.INTER_AREA)
    m=cv2.pyrMeanShiftFiltering(i,13,26); m=cv2.medianBlur(m,7)
    g=cv2.GaussianBlur(cv2.cvtColor(m,cv2.COLOR_BGR2GRAY),(0,0),1.2).astype(float); d=g-cv2.GaussianBlur(g,(0,0),3.2); l=np.clip((-d-2.2)/6,0,1); l=cv2.GaussianBlur(l,(0,0),.7)[...,None]
    v=cv2.cvtColor(m,cv2.COLOR_BGR2HSV).astype(float); v[...,1]=np.clip(v[...,1]*1.2,0,255); m=cv2.cvtColor(v.astype(np.uint8),cv2.COLOR_HSV2BGR)
    cv2.imwrite(os.path.join(O,os.path.basename(n)),(m*(1-.72*l)+np.array([30,14,16])*.72*l).astype(np.uint8),[1,88])
if __name__=='__main__':
    with E(4) as e: list(e.map(f,sys.argv[2:]))
