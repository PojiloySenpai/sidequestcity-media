import cv2, numpy as np
from PIL import Image
U='/mnt/user-data/uploads/%s-image.jpg'
def key(rgb, tol=62):
    """RGB uint8 -> RGBA; removes border-connected green-ish background."""
    h,w=rgb.shape[:2]
    # sample bg colour from corners/edges
    edge=np.concatenate([rgb[:6].reshape(-1,3),rgb[-6:].reshape(-1,3),rgb[:,:6].reshape(-1,3),rgb[:,-6:].reshape(-1,3)])
    bg=np.median(edge,axis=0)
    d=np.linalg.norm(rgb.astype(np.float32)-bg,axis=2)
    near=(d<tol).astype(np.uint8)
    n,lab=cv2.connectedComponents(near,connectivity=4)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bgm=np.isin(lab,list(border)).astype(np.uint8)
    # soft edge: partial alpha where distance is in the transition zone next to bg
    k=cv2.dilate(bgm,np.ones((5,5),np.uint8))
    trans=((d<tol*1.8)&(k>0)&(bgm==0))
    a=np.where(bgm>0,0.0,1.0).astype(np.float32)
    a[trans]=np.clip((d[trans]-tol)/(tol*.8),0,1)
    a=cv2.GaussianBlur(a,(0,0),.8)
    a=np.where(bgm>0,np.minimum(a,0.0)+0*a,a)
    out=rgb.astype(np.float32).copy()
    # despill: pull green toward average of r,b near edge
    edge_zone=cv2.dilate(bgm,np.ones((9,9),np.uint8))>0
    g=out[...,1]; lim=np.maximum(out[...,0],out[...,2])*1.02+6
    sp=edge_zone&(g>lim)
    g[sp]=lim[sp]
    out[...,1]=g
    return np.dstack([np.clip(out,0,255),a*255]).astype(np.uint8)
def crop(img,box): x0,y0,x1,y1=box; return img[y0:y1,x0:x1]
def trim(rgba,pad=4):
    ys,xs=np.where(rgba[...,3]>8); return rgba[max(0,ys.min()-pad):ys.max()+pad,max(0,xs.min()-pad):xs.max()+pad]
def load(i): return np.array(Image.open(U%i).convert('RGB'))
def save(n,a): Image.fromarray(a).save(f'assets/{n}.png')
chem=trim(key(load('6d8d0b5f'))); save('chem',chem)
cow=trim(key(load('fbc56031'))); save('cow',cow)
sk=trim(key(load('b625349f'))); save('skept',sk)
for nm,i in (('chem','206068c2'),('cow','0fafb63f')):
    im=load(i); H,W=im.shape[:2]; sx=W/2352; sy=H/1568
    cols=[(38,776),(805,1546),(1574,2314)]; rows=[(33,770),(797,1534)]
    names=['calm','shock','smug','panic','joy','sad']; k=0
    for r in rows:
        for c in cols:
            box=(int((c[0]+14)*sx),int((r[0]+14)*sy),int((c[1]-14)*sx),int((r[1]-14)*sy))
            cell=crop(im,box); save(f'{nm}_{names[k]}',key(cell)); k+=1
pm=load('248d9c1c'); H,W=pm.shape[:2]
# 2x2 grid with frames
for k,(x0,y0,x1,y1) in enumerate([(55,55,940,940),(995,55,1880,940),(55,995,940,1880),(995,995,1880,1880)]):
    cell=crop(pm,(int(x0*W/1932),int(y0*H/1932),int(x1*W/1932),int(y1*H/1932)))
    save('pose_'+['point','flask','shrug','cheer'][k],trim(key(cell)))
pr=load('884c1b26'); H,W=pr.shape[:2]; 
P=key(pr,tol=70)
# split props by connected alpha components
a=(P[...,3]>40).astype(np.uint8); a=cv2.dilate(a,np.ones((15,15),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(a)
items=sorted([(s[4],i) for i,s in enumerate(st) if i>0 and s[4]>5000],reverse=True)[:5]
print('props comps',[(st[i][:4].tolist()) for _,i in items])
for _,i in items:
    x,y,w,h=st[i][:4]; print(x,y,w,h)
    save(f'prop_{x}_{y}',trim(P[y:y+h,x:x+w]))
for n,i in (('lab','1092417f'),('meet','2eba05ef'),('church','d828e416'),('office','da552ab8')):
    save('bg_'+n,load(i))
