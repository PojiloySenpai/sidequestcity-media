import cv2, numpy as np, json, math, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1080,1920,30
A=os.environ.get('PACK','/home/claude/sidequestcity-media/packs/earth-measured-with-stick')+'/'
def clamp(x,a=0,b=1): return max(a,min(b,x))
def sm(a,b,t): x=clamp((t-a)/(b-a)); return x*x*(3-2*x)
def lerp(a,b,k): return a+(b-a)*k
def kf(t,K):
    if t<=K[0][0]: return K[0][1]
    for i in range(1,len(K)):
        if t<=K[i][0]: return lerp(K[i-1][1],K[i][1],sm(K[i-1][0],K[i][0],t))
    return K[-1][1]
def hsh(a,b=0): return (math.sin(a*127.1+b*311.7)*43758.5453)%1
# ------------------------------------------------ assets
def clean(im):
    a=(im[...,3]>40).astype(np.uint8); n,lab,st,_=cv2.connectedComponentsWithStats(a,connectivity=8)
    if n>2:
        k=1+np.argmax(st[1:,4]); keep=cv2.dilate((lab==k).astype(np.uint8),np.ones((9,9),np.uint8))>0
        im=im.copy(); im[...,3]=np.where(keep,im[...,3],0)
    ys,xs=np.where(im[...,3]>8); return im[ys.min():ys.max()+1,xs.min():xs.max()+1]
class Spr:
    def __init__(s,im,maxdim=1500):
        h,w=im.shape[:2]; k=min(1,maxdim/max(h,w))
        if k<1: im=cv2.resize(im,(int(w*k),int(h*k)),interpolation=cv2.INTER_AREA)
        s.k0=k; s.lv=[]; cur=im
        for i in range(4):
            a=cur[...,3:4].astype(np.float32)/255; pm=np.dstack([cur[...,:3].astype(np.float32)*a,cur[...,3:4].astype(np.float32)]).astype(np.uint8)
            s.lv.append(pm); 
            if min(cur.shape[:2])<64: break
            cur=cv2.resize(cur,(cur.shape[1]//2,cur.shape[0]//2),interpolation=cv2.INTER_AREA)
        s.h,s.w=s.lv[0].shape[:2]
def LS(n,clean_=False):
    im=np.array(Image.open(A+n+'.png').convert('RGBA'))
    if clean_: im=clean(im)
    return Spr(im)
def draw(cv,sp,wx,wy,scale,rot=0,sx=1,sy=1,alpha=1.0,cam=(1,540,960),anc=(.5,1.0)):
    z,cx,cy=cam; sc=scale
    # choose mip level
    e=z*sc*max(sx,sy); lv=0
    while e<0.55 and lv<len(sp.lv)-1: e*=2; lv+=1
    img=sp.lv[lv]; f=2**lv; h,w=img.shape[:2]
    ax,ay=anc[0]*w,anc[1]*h; r=math.radians(rot); c,s_=math.cos(r),math.sin(r)
    M=np.array([[c,-s_],[s_,c]])@np.diag([sx*sc*f,sy*sc*f])*z
    t=np.array([z*(wx-cx)+W/2,z*(wy-cy)+H/2])-M@np.array([ax,ay])
    cs=np.array([[0,0],[w,0],[w,h],[0,h]])@M.T+t
    x0,y0=np.floor(cs.min(0)).astype(int); x1,y1=np.ceil(cs.max(0)).astype(int)
    x0=max(x0,0);y0=max(y0,0);x1=min(x1,W);y1=min(y1,H)
    if x1-x0<2 or y1-y0<2: return
    M3=np.hstack([M,(t-np.array([x0,y0]))[:,None]]).astype(np.float32)
    wr=cv2.warpAffine(img,M3,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=(0,0,0,0)).astype(np.float32)
    a=wr[...,3:4]/255*alpha; roi=cv[y0:y1,x0:x1].astype(np.float32)
    cv[y0:y1,x0:x1]=np.clip(wr[...,:3]*alpha+roi*(1-a),0,255).astype(np.uint8)

def bgdraw(img,z,cx,cy):
    M=np.float32([[z,0,W/2-z*cx],[0,z,H/2-z*cy]])
    return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def rg(n,r=128,col=(255,255,255)):
    y,x=np.mgrid[-1:1:r*1j,-1:1:r*1j]; d=np.sqrt(x*x+y*y); a=np.clip(1-d,0,1)**2
    im=np.zeros((r,r,4),np.uint8); im[...,:3]=col; im[...,3]=(a*255).astype(np.uint8); return Spr(im)
GL={}
def glow(cv,x,y,r,col,a,cam):
    k=col
    if k not in GL: GL[k]=rg(0,128,col)
    draw(cv,GL[k],x,y,r*2/128,0,alpha=a,cam=cam,anc=(.5,.5))

FONT='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf'
def textspr(txt,size,fill,stroke=(20,16,28),sw=14):
    f=ImageFont.truetype(FONT,size); dm=ImageDraw.Draw(Image.new('RGBA',(10,10)))
    bb=dm.textbbox((0,0),txt,font=f,stroke_width=sw); w=bb[2]-bb[0]+sw*2+16; h=bb[3]-bb[1]+sw*2+16
    im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.text((8+sw-bb[0],8+sw-bb[1]+10),txt,font=f,fill=stroke,stroke_width=sw,stroke_fill=stroke); d.text((8+sw-bb[0],8+sw-bb[1]),txt,font=f,fill=fill,stroke_width=sw,stroke_fill=stroke)
    return Spr(np.array(im))

def pil2spr(im): return Spr(np.array(im))

def mk_bulb():
    im=Image.new('RGBA',(300,360),(0,0,0,0)); d=ImageDraw.Draw(im)
    for a in range(0,360,45):
        x=150+int(math.cos(math.radians(a))*128); y=140+int(math.sin(math.radians(a))*128); x2=150+int(math.cos(math.radians(a))*150); y2=140+int(math.sin(math.radians(a))*150); d.line((x,y,x2,y2),fill=(255,214,60,255),width=10)
    d.ellipse((60,50,240,230),fill=(255,236,120,255),outline=(60,40,20,255),width=8); d.rounded_rectangle((105,226,195,290),12,fill=(190,190,200,255),outline=(60,40,20,255),width=7); d.line((115,250,185,250),fill=(60,40,20,255),width=5); d.line((120,268,180,268),fill=(60,40,20,255),width=5)
    d.arc((100,90,200,190),200,300,fill=(255,255,255,200),width=8)
    return pil2spr(im)
BULB=mk_bulb()

def shadow(cv,x,y,w,cam,a=.35):
    z,cx,cy=cam; sx_=int(z*(x-cx)+W/2); sy_=int(z*(y-cy)+H/2); ov=cv.copy(); cv2.ellipse(ov,(sx_,sy_),(int(w*z/2),int(w*z/9)),0,0,360,(20,14,24),-1); cv2.addWeighted(ov,a,cv,1-a,0,cv)
