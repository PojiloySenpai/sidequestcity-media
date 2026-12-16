# Pack prep for earth-measured-with-stick: chroma-key sheets into transparent cut-outs. Usage: python3 prep_earth_measured.py <uploads_dir_prefix> (see map below)
import cv2, numpy as np, sys, os
from PIL import Image
OUT='packs/earth-measured-with-stick'
SRC=dict(hero='8a273be0',emo='15cfc451',poses='dc3aedf2',hook='16effaea',bg_library='21007da7',bg_well='6af0f4f2',bg_square='aac6a624',bg_road='dddd88af',props='902233b5')
UP=sys.argv[1]
def path(k): return f'{UP}/{SRC[k]}-image.png'
def key(rgb,tol=62):
    edge=np.concatenate([rgb[:6].reshape(-1,3),rgb[-6:].reshape(-1,3),rgb[:,:6].reshape(-1,3),rgb[:,-6:].reshape(-1,3)])
    bg=np.median(edge,axis=0); d=np.linalg.norm(rgb.astype(np.float32)-bg,axis=2)
    n,lab=cv2.connectedComponents((d<tol).astype(np.uint8),connectivity=4)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bgm=np.isin(lab,list(border)).astype(np.uint8)
    k=cv2.dilate(bgm,np.ones((5,5),np.uint8)); trans=((d<tol*1.8)&(k>0)&(bgm==0))
    a=np.where(bgm>0,0.0,1.0).astype(np.float32); a[trans]=np.clip((d[trans]-tol)/(tol*.8),0,1)
    a=cv2.GaussianBlur(a,(0,0),.8); a[bgm>0]=0
    out=rgb.astype(np.float32).copy(); ez=cv2.dilate(bgm,np.ones((9,9),np.uint8))>0
    g=out[...,1]; lim=np.maximum(out[...,0],out[...,2])*1.02+6; sp=ez&(g>lim); g[sp]=lim[sp]; out[...,1]=g
    return np.dstack([np.clip(out,0,255),a*255]).astype(np.uint8)
def trim(x,pad=4):
    ys,xs=np.where(x[...,3]>8); return x[max(0,ys.min()-pad):ys.max()+pad,max(0,xs.min()-pad):xs.max()+pad]
def load(k): return np.array(Image.open(path(k)).convert('RGB'))
def save(n,a): Image.fromarray(a).save(f'{OUT}/{n}.png')
save('hero',trim(key(load('hero')))); save('hook_closeup',trim(key(load('hook'))))
def grid(k,names,R,C):
    im=load(k); H,W=im.shape[:2]
    for i,nm in enumerate(names):
        r,c=divmod(i,C); save(nm,trim(key(im[r*H//R:(r+1)*H//R,c*W//C:(c+1)*W//C])))
grid('emo',['hero_calm','hero_shock','hero_smug','hero_panic','hero_joy','hero_sad'],2,3)
grid('poses',['pose_stick','pose_point_stick','pose_globe','pose_scroll'],2,2)
for k in ('bg_library','bg_well','bg_square','bg_road'):
    Image.open(path(k)).convert('RGB').resize((1080,1920)).save(f'{OUT}/{k}.jpg',quality=92)
# props: separate objects by connected components of non-green
raw=load('props'); p=key(raw)
# also drop enclosed green (inside rope loop, stand, handles, sun glow)
bgc=np.median(np.concatenate([raw[:6].reshape(-1,3),raw[-6:].reshape(-1,3)]),axis=0)
gd=np.linalg.norm(raw.astype(np.float32)-bgc,axis=2); gr=(raw[...,1].astype(int)-np.maximum(raw[...,0],raw[...,2]).astype(int))
enc=(gd<70)|((gr>25)&(gd<130)); p[...,3]=np.where(enc,0,p[...,3])
m=(p[...,3]>40).astype(np.uint8); m=cv2.dilate(m,np.ones((25,25),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(m)
names=iter(['prop_stick','prop_well','prop_sun','prop_scroll','prop_globe','prop_rope','prop_lamps','prop_x'])
for i in sorted(range(1,n),key=lambda i:(st[i][1]//500,st[i][0])):
    x,y,w,h,a=st[i]
    if a<20000: continue
    c=p[y:y+h,x:x+w].copy(); c[...,3]=np.where(lab[y:y+h,x:x+w]==i,c[...,3],0); save(next(names),trim(c))
