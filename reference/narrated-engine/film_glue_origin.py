import cv2, numpy as np, json, math, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1080,1920,30; T=0; 
A=os.environ.get('PACK','packs/glue-origin')+'/'
VO=json.load(open(''+os.environ.get('PACK','packs/glue-origin')+'/voice.json'))
WORDS=VO['words']
T=round(VO['total']+1.5,1); N=int(round(T*FPS))
BT=[0,5.26,11.3,14.95,22.4,29.25]
NB=[0]+[round(min(w['t0'] for w in WORDS if w['beat']==b)-.22,2) for b in range(1,7)]; OBE=38.6
SIGN_T=round([w['t0'] for w in WORDS if w['w']=='worst'][-1]-.16,2)
def warp(t):
    if t<NB[1]: return 0.0
    j=max(i for i in range(1,7) if t>=NB[i])
    e_new=NB[j+1] if j<6 else T; e_old=BT[j] if j<6 else OBE
    return BT[j-1]+(t-NB[j])*(e_old-BT[j-1])/(e_new-NB[j])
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
def bgload(n):
    im=np.array(Image.open(A+'bg_'+n+'.jpg').convert('RGB')); im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA); return im
BG={n:bgload(n) for n in ('lab','meet','church','office')}
BGB={n:cv2.GaussianBlur(BG[n],(0,0),16) for n in BG}
BGS={n:cv2.GaussianBlur(BG[n],(0,0),5) for n in BG}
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
KEY={'glue','strongest','failed','peel','nobody','bookmarks','useless','stuck','yellow','best','worst','six','1968'}
CAPS={}
for i,w in enumerate(WORDS):
    CAPS[i]=textspr(w['w'],128,(255,228,92) if w['w'].lower().strip(',.') in KEY else (255,255,255))
POPS=[(6.05,'PLOP!',(255,228,92),-6),(10.4,'RIP!',(255,106,92),5),(18.45,'OOPS!',(255,228,92),-5),(26.25,'STUCK!',(122,224,138),-4),(36.1,'BOOM!',(122,200,255),4)]
POPSP=[textspr(t,190,c,sw=20) for _,t,c,_ in POPS]
CAPY=[1700]
def caption(cv,t,tw):
    i=-1
    for k,w in enumerate(WORDS):
        if t>=w['t0']-.02: i=k
        else: break
    if i>=0:
        w=WORDS[i]
        if t<w['t1']+.18:
            a=t-w['t0']; k=1.28-.28*(1-(1-clamp(a/.12))**2) if a<.12 else 1.0
            draw(cv,CAPS[i],540,CAPY[0],1.0,rot=-1.2+(i%3)*1.1,sx=k,sy=k,anc=(.5,.5))
    for (t0,_,_,rot),sp in zip(POPS,POPSP):
        a=tw-t0
        if 0<=a<=.75:
            k=.3+.95*(a/.12) if a<.12 else 1.25-.25*clamp((a-.12)/.2)
            draw(cv,sp,540,520,1.0,rot=rot,sx=k,sy=k,alpha=1-clamp((a-.55)/.2),anc=(.5,.5))
# --------------------------------------------- drawn props
def pil2spr(im): return Spr(np.array(im))
def mk_strip():
    im=Image.new('RGBA',(90,300),(0,0,0,0)); d=ImageDraw.Draw(im); d.rounded_rectangle((4,4,86,296),6,fill=(246,243,234,255),outline=(40,26,30,255),width=5)
    for y in range(40,270,26): d.line((18,y,72,y),fill=(120,120,150,255),width=4)
    return pil2spr(im)
STRIP=mk_strip()
def mk_stripy():
    im=Image.new('RGBA',(90,300),(0,0,0,0)); d=ImageDraw.Draw(im); d.rounded_rectangle((4,4,86,296),6,fill=(255,226,96,255),outline=(40,26,30,255),width=5)
    for y in range(40,270,26): d.line((18,y,72,y),fill=(214,170,40,255),width=4)
    return pil2spr(im)
STRIPY=mk_stripy()
def mk_finger():
    im=Image.new('RGBA',(420,130),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((6,20,414,110),45,fill=(244,196,160,255),outline=(50,28,20,255),width=6); d.rounded_rectangle((330,36,396,76),16,fill=(250,222,200,255),outline=(50,28,20,255),width=4)
    return pil2spr(im)
FINGER=mk_finger()
def mk_bulb():
    im=Image.new('RGBA',(300,360),(0,0,0,0)); d=ImageDraw.Draw(im)
    for a in range(0,360,45):
        x=150+int(math.cos(math.radians(a))*128); y=140+int(math.sin(math.radians(a))*128); x2=150+int(math.cos(math.radians(a))*150); y2=140+int(math.sin(math.radians(a))*150); d.line((x,y,x2,y2),fill=(255,214,60,255),width=10)
    d.ellipse((60,50,240,230),fill=(255,236,120,255),outline=(60,40,20,255),width=8); d.rounded_rectangle((105,226,195,290),12,fill=(190,190,200,255),outline=(60,40,20,255),width=7); d.line((115,250,185,250),fill=(60,40,20,255),width=5); d.line((120,268,180,268),fill=(60,40,20,255),width=5)
    d.arc((100,90,200,190),200,300,fill=(255,255,255,200),width=8)
    return pil2spr(im)
BULB=mk_bulb()
def mk_dab():
    im=Image.new('RGBA',(200,120),(0,0,0,0)); d=ImageDraw.Draw(im); d.ellipse((10,10,190,90),fill=(250,244,206,255),outline=(70,52,40,255),width=7); d.rounded_rectangle((95,70,131,112),16,fill=(250,244,206,255),outline=(70,52,40,255),width=6); d.ellipse((97,72,129,96),fill=(250,244,206,255)); d.ellipse((35,24,95,48),fill=(255,255,250,255)); return pil2spr(im)
DAB=mk_dab()
def mk_glueb():
    im=Image.new('RGBA',(360,320),(0,0,0,0)); d=ImageDraw.Draw(im); ink=(70,52,40,255)
    d.ellipse((30,30,330,220),fill=(250,244,206,255),outline=ink,width=7)
    for x,l in ((90,95),(170,70),(250,55)): d.rounded_rectangle((x,170,x+36,170+l+50),18,fill=(250,244,206,255),outline=ink,width=6); d.ellipse((x+2,172,x+34,200),fill=(250,244,206,255))
    d.ellipse((70,60,170,105),fill=(255,255,250,255)); return pil2spr(im)
GLUEB=mk_glueb()
def mk_star():
    im=Image.new('RGBA',(120,120),(0,0,0,0)); d=ImageDraw.Draw(im); d.polygon([(60,0),(72,48),(120,60),(72,72),(60,120),(48,72),(0,60),(48,48)],fill=(255,248,200,255),outline=(230,170,40,255)); return pil2spr(im)
STAR=mk_star()
def mk_cal(y):
    im=Image.new('RGBA',(400,420),(0,0,0,0)); d=ImageDraw.Draw(im); d.rounded_rectangle((6,6,394,414),28,fill=(250,246,236,255),outline=(30,20,24,255),width=8); d.rounded_rectangle((6,6,394,110),28,fill=(214,64,48,255),outline=(30,20,24,255),width=8); d.rectangle((10,70,390,110),fill=(214,64,48,255))
    f=ImageFont.truetype(FONT,64); d.text((200,58),'YEAR',font=f,fill=(255,255,255,255),anchor='mm'); f2=ImageFont.truetype(FONT,128); d.text((200,262),str(y),font=f2,fill=(30,30,40,255),anchor='mm'); return pil2spr(im)
CALS=[mk_cal(y) for y in range(1968,1975)]
chem=LS('chem'); chem_pt=LS('pose_point'); chem_fl=LS('pose_flask'); chem_sh=LS('pose_shrug'); chem_ch=LS('pose_cheer')
cow=LS('cow'); skept=LS('skept')
EM={k:LS('chem_'+k) for k in ('calm','shock','smug','panic','joy','sad')}
CEM={k:LS('cow_'+k) for k in ('calm','shock','smug','panic','joy','sad')}
paper=LS('prop_1294_935',True); flask=LS('prop_1461_242',True); book=LS('prop_366_212',True); glue=LS('prop_422_1089',True)
sticky_im=np.array(Image.open(A+'prop_968_701.png').convert('RGBA')); sticky_im=clean(sticky_im)
rgb=sticky_im[...,:3].astype(int); tape=(rgb[...,1]>rgb[...,0]-5)&(rgb[...,1]>rgb[...,2]+10)&(sticky_im[...,3]>20)
sticky_im[tape,:3]=(250,226,122); sticky=Spr(sticky_im)
def tint(im,k):  # yellow variants
    o=im.copy(); o[...,:3]=np.clip(o[...,:3].astype(np.float32)*k,0,255).astype(np.uint8); return Spr(o)
STK=[sticky,tint(sticky_im,[1,1,.88]),tint(sticky_im,[1,.93,.8]),tint(sticky_im,[.98,1,.9])]
# ------------------------------------------------ helpers
def figure(cv,sp,fx,fy,hh,t,cam,sw=0.0,rot=0,bob=1.0,pop=None,phase=0):
    s=hh/sp.h
    by=1+.010*bob*math.sin(2*math.pi*t*.8+phase); bx=1-.006*bob*math.sin(2*math.pi*t*.8+phase)
    k=1
    if pop is not None:
        a=t-pop
        if 0<=a<.18: k=1.08-.08*(a/.18)
    draw(cv,sp,fx,fy,s,rot=rot+.5*math.sin(t*1.6+phase)*bob+sw,sx=bx*k,sy=by*k,cam=cam)
def shadow(cv,x,y,w,cam,a=.35):
    z,cx,cy=cam; sx_=int(z*(x-cx)+W/2); sy_=int(z*(y-cy)+H/2); ov=cv.copy(); cv2.ellipse(ov,(sx_,sy_),(int(w*z/2),int(w*z/9)),0,0,360,(20,14,24),-1); cv2.addWeighted(ov,a,cv,1-a,0,cv)
def closeup(cv,sp,t,t0,bottom=1990,wid=1000,sw=0,cx=540):
    CAPY[0]=1190; bottom+=120; wid*=.9
    s=wid/sp.w; a=t-t0; k=1.0
    if 0<=a<.15: k=1.07-.07*(a/.15)
    sx=1+.008*math.sin(t*1.9); sy=1-.008*math.sin(t*1.9)
    draw(cv,sp,cx+10*math.sin(t*.9)+sw,bottom,s,rot=.8*math.sin(t*1.1),sx=sx*k,sy=sy*k)
VIG=None
def vignette():
    y,x=np.mgrid[-1:1:H*1j,-1:1:W*1j]; d=(x*x*.9+y*y*.55); return (1-.28*np.clip(d,0,1.4)).astype(np.float32)[...,None]
VIG=vignette()
def finish(cv,t):
    # whip blur near cuts
    for b in NB[1:]:
        d=abs(t-b)
        if d<.13:
            k=int(1+120*(1-d/.13)); k|=1
            cv=cv2.blur(cv,(k,1))
    cv=np.clip(cv.astype(np.float32)*VIG,0,255).astype(np.uint8)
    hsv=cv2.cvtColor(cv,cv2.COLOR_RGB2HSV).astype(np.float32); hsv[...,1]=np.clip(hsv[...,1]*1.08,0,255); cv=cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2RGB)
    return cv
# ------------------------------------------------ the film
def beat_of(t):
    for i in range(5,-1,-1):
        if t>=BT[i]: return i+1
def frame_scene(t):
    b=beat_of(t); bs=BT[b-1]; q=t-bs
    cv=None
    if b==1:
        z=kf(t,[(0,2.7),(1.9,1.15),(5.26,1.24)]); cx=kf(t,[(0,790),(1.9,560),(5.26,610)]); cy=kf(t,[(0,830),(1.9,1180),(5.26,1150)]); cam=(z,cx,cy)
        cv=bgdraw(BG['lab'],1+(z-1)*.8,cx,cy)
        shadow(cv,790,1884,520,cam)
        # flask on bench + bubbles
        fs=1+.03*math.sin(t*7); draw(cv,flask,470,1292,150/flask.w,rot=2*math.sin(t*3),sx=fs,sy=1/fs,cam=cam)
        for i in range(9):
            ph=(t*(.55+.3*hsh(i,1))+hsh(i,2))%1; glow(cv,470+(hsh(i,3)-.5)*70*ph,1200-ph*260,10+16*hsh(i,4)*(1-ph),(160,255,150),.7*(1-ph),cam)
        sp=chem if t<1.5 else (chem_fl if t<3.5 else chem_pt)
        figure(cv,sp,790,1880,1180,t,cam,pop=1.5 if t<3.5 else 3.5)
    elif b==2:
        z=1.38; cam=(1.0,540,960); zc=(z,540+20*math.sin(t*.4),930)
        cv=bgdraw(BGS['lab'],1.25+.04*q,540,900)
        # paper on wall #1 falls at 6.05
        def paper_fall(t0,x,y):
            a=t-t0
            if a<0: return (x,y,0)
            yy=min(1500,y+1900*a*a); bounce=0
            if yy>=1500: yy=1500-120*abs(math.sin((a-math.sqrt((1500-y)/1900))*9))*math.exp(-(a-math.sqrt((1500-y)/1900))*3)
            return (x+260*a,yy,-540*min(a,.8)-20*a)
        px,py,pr=paper_fall(6.05,130,700)
        draw(cv,GLUEB,130,700,210/GLUEB.w,rot=-4,anc=(.5,.45))
        if t>=6.9: draw(cv,GLUEB,480,760,190/GLUEB.w,rot=8,anc=(.5,.4))
        if t<10.9:
            if t>=6.05:
                if t<7.4: draw(cv,paper,px,py,150/paper.w,rot=pr)
            else: draw(cv,paper,130,700,150/paper.w,rot=-4+1.5*math.sin(t*30)*sm(5.6,6.05,t))
        if t>=6.9 and t<10.4:  # second paper hangs weakly
            peel=sm(8.9,10.35,t); sh=1.5*math.sin(t*14)*(1-peel)
            draw(cv,paper,480,760,260/paper.w,rot=3+sh-34*peel,sx=1-.1*peel,anc=(.9,.1),cam=(1,540,960))
            fx=lerp(1300,500,sm(8.6,9.4,t))-60*peel; fy=lerp(900,790,sm(8.6,9.4,t))-120*peel
            if t>8.6: draw(cv,FINGER,fx,fy,.9,rot=-6-18*peel,anc=(.1,.5))
        if t>=10.4 and t<10.9:
            a=t-10.4; draw(cv,paper,480+1100*a,760-700*a,260/paper.w,rot=-34-900*a,alpha=1-a*2)
        if t<6.9: closeup(cv,EM['sad'],t,5.5,bottom=2050,wid=1020)
        elif t<10.4:
            shadow(cv,830,1884,420,(1,540,960)); figure(cv,chem_sh,830,1884,900,t,(1,540,960),pop=6.9)
        else: closeup(cv,EM['smug'],t,10.4,bottom=2050,wid=1020)
    elif b==3:
        cam=(1.0,540,960); zz=1.0+.05*q/3.65
        cv=bgdraw(BG['meet'],zz,540,960)
        yi=min(6,int(q/.22)); a=(q%.22)
        draw(cv,CALS[yi],540,560,1.0*(1.0+.1*math.exp(-a*12)),rot=-3+1.5*math.sin(q*2),cam=cam,anc=(.5,.5))
        shadow(cv,540,1560,900,cam,.25)
        sh=1.2*math.sin(q*8)
        draw(cv,skept,540,1560,1010/skept.w,rot=sh*.6,sx=1,sy=1+.01*math.sin(q*6),cam=cam)
        figure(cv,chem_sh,170,1900,640,t,cam,pop=bs+.1)
    elif b==4 or b==5:
        if b==4:
            z=kf(t,[(14.95,1.0),(18.3,1.18),(22.4,1.3)]); cam=(z,540,kf(t,[(14.95,1200),(22.4,1350)]))
            cv=bgdraw(BG['church'],1+(z-1)*.8,540,kf(t,[(14.95,960),(22.4,1050)]))
            if t<19.7:
                shadow(cv,540,1870,520,cam)
                figure(cv,cow,540,1870,1250,t,cam,pop=14.95)
            else:
                cv=bgdraw(BGS['church'],1.3,540,960)
                closeup(cv,CEM['shock'],t,19.7,bottom=2050,wid=1020)
            # falling bookmarks
            for i in range(6):
                t0=18.35+i*.62; a=t-t0
                if a<0: continue
                vx=(1 if i%2 else -1)*(190+60*i); vy=-720-70*i
                x=540+vx*a*.8+10*i; y=1330+vy*a+2100*a*a; rot=(i*37)+700*a*(1 if i%2 else -1)
                if y>1800: y=1800+8*math.sin(i); rot=80+i*20
                draw(cv,STRIP,x,y,.85,rot=rot,cam=(1,540,960) if t>=19.7 else cam,anc=(.5,.5))
        else:
            a=t-BT[4]
            if a<2.0:
                cv=bgdraw(BGS['church'],1.3,540,960)
                closeup(cv,CEM['joy'] if a>.3 else CEM['calm'],t,BT[4]+.3,bottom=2050,wid=1020)
                if a>.55:
                    k=1.25-.25*clamp((a-.55)/.2) if a<.75 else 1+.03*math.sin(a*14)
                    glow(cv,540,520,330,(255,220,90),.75*(1 if a>.7 else (a-.55)/.15),(1,540,960)); draw(cv,BULB,540,560,1.1,sx=k,sy=k,anc=(.5,.5))
            else:
                cv=bgdraw(BGS['church'],1.4,540,960)
                b4=sm(2.0,2.4,a)
                draw(cv,book,540,1560+80*(1-b4),980/book.w,rot=-4,alpha=b4)
                # strip lies on the book edge, then sticks
                tv=t
                tubex=kf(tv,[(24.2,1200),(24.7,830),(25.5,830),(26.0,1300)]); tubey=kf(tv,[(24.2,760),(24.7,760),(25.5,820),(26.0,700)])
                if tv<26.1: draw(cv,glue,tubex,tubey,520/glue.w,rot=-24,anc=(.2,.8))
                # strip: in the air at top, dab appears, then pressed to the book
                sy_=kf(tv,[(24.2,980),(26.1,980),(26.45,1270),(27.7,1270),(28.5,700),(29.25,640)]); sx_=kf(tv,[(24.2,540),(27.7,540),(28.5,540)])
                srot=kf(tv,[(24.2,-8),(26.1,-8),(26.45,-3),(27.7,-3),(28.5,10)])
                if tv<27.7: draw(cv,STRIP,sx_,sy_,2.3,rot=srot,anc=(.5,.5))
                else:
                    pr=sm(27.7,28.5,tv); fl=sm(28.4,29.1,tv)
                    draw(cv,STRIP,540+300*fl,925-500*fl,2.3,rot=-3-75*pr-40*fl,alpha=1-fl,anc=(.5,0)); draw(cv,STRIPY,540+300*fl,925-500*fl,2.3,rot=-3-75*pr-40*fl,alpha=pr*(1-fl),anc=(.5,0))
                if tv>25.0 and tv<26.9:
                    k=sm(25.0,25.6,tv); draw(cv,DAB,sx_,sy_-300*2.3/2+80,1.3*k,rot=srot,anc=(.5,.5))
                if tv>26.25 and tv<27.0:
                    for i in range(6):
                        ang=i*1.05; r=(tv-26.25)*620; glow(cv,540+math.cos(ang)*r,1270+math.sin(ang)*r*.7,26,(255,240,150),1-(tv-26.25)/.75,(1,540,960))
                if tv>28.0 and tv<29.0:
                    for i in range(5):
                        aa=(tv-28.0)/1.0; draw(cv,STAR,540+(hsh(i,1)-.5)*700,1300+(hsh(i,2)-.5)*340-aa*60,.45*(1-aa),rot=aa*180,alpha=1-aa,anc=(.5,.5))
    else:
        z=kf(t,[(29.25,1.05),(36.0,1.0)]); cam=(1.0,540,960)
        if t<36.0:
            cv=bgdraw(BG['office'],1.05+.05*sm(29.25,36,t),540,960)
            SP=[(150,470),(300,520),(470,455),(640,500),(800,470),(930,540),(230,640),(420,610),(600,650),(780,630),
                (130,1190),(280,1235),(450,1255),(620,1225),(790,1255),(940,1205),(210,1330),(560,1340),(350,960),(430,1010),(180,1450),(330,1480)]+[(70+hsh(j,21)*940,380+hsh(j,22)*1100) for j in range(22)]
            for i,(x,y) in enumerate(SP):
                x+=(hsh(i,5)-.5)*20; y+=(hsh(i,6)-.5)*16; t0=29.85+(i/len(SP))**.85*3.2+hsh(i,7)*.1; a=t-t0
                if a<0: continue
                k=1.5*math.sin(min(1,a/.16)*1.57) if a<.16 else 1+.12*math.exp(-(a-.16)*9)*math.cos((a-.16)*26)
                draw(cv,STK[i%4],x,y,128/sticky.w*(1),rot=(hsh(i,8)-.5)*22,sx=k,sy=k,cam=(1.0+.0,540,960),anc=(.5,.5))
            if t>31.2:
                e=sm(31.2,32.0,t); fy=lerp(2300,1900,e)
                shadow(cv,790,1884,520,cam,.3*e)
                figure(cv,chem_ch,790,fy,1160,t,cam,bob=2.0 if t>32 else 0)
            if t>31.8:
                e2=sm(31.8,32.5,t); shadow(cv,270,1884,420,cam,.3*e2)
                figure(cv,cow,270,lerp(2300,1890,e2),1000,t,cam,bob=1.5,phase=1.7)
        else:
            cv=bgdraw(BGS['office'],1.1,540,960)
            for i in range(28):
                a=t-36.0-hsh(i,1)*.5
                if a<0: continue
                x=100+hsh(i,2)*880; y=-100+a*(700+300*hsh(i,3))+0; draw(cv,STK[i%4],x,y,150/sticky.w,rot=hsh(i,4)*360+a*180,anc=(.5,.5),alpha=1)
            closeup(cv,EM['joy'],t,36.0,bottom=2020,wid=700,cx=290); closeup(cv,CEM['joy'],t,36.1,bottom=2020,wid=700,cx=790)
            e=sm(36.05,36.2,t); k=1.7*math.sin(clamp((t-36.05)/.14)*1.57) if t<36.2 else 1.0
            draw(cv,sticky,540,900,300/sticky.w*k,rot=-6,anc=(.5,.5))
    return cv
SPS=[(150,470),(300,520),(470,455),(640,500),(800,470),(930,540),(230,640),(420,610),(600,650),(780,630),
     (130,1190),(280,1235),(450,1255),(620,1225),(790,1255),(940,1205),(210,1330),(560,1340),(350,960),(430,1010),(180,1450),(330,1480)]
def hook(t):
    cv=bgdraw(BGS['office'],1.08+.03*t/4.6,540,960)
    for i,(x,y) in enumerate(SPS):
        a=t+.5-hsh(i,7)*.15
        k=1.0 if a>.25 else 1.5*math.sin(clamp(a/.25)*1.57)
        if a>=0: draw(cv,STK[i%4],x+(hsh(i,5)-.5)*20,y+(hsh(i,6)-.5)*16,128/sticky.w,rot=(hsh(i,8)-.5)*22,sx=k,sy=k,anc=(.5,.5))
    if t>2.4:
        for i in range(26):
            a=t-2.4-hsh(i,1)*.9
            if a<0: continue
            draw(cv,STK[i%4],100+hsh(i,2)*880,-100+a*(650+300*hsh(i,3)),150/sticky.w,rot=hsh(i,4)*360+a*180,anc=(.5,.5))
    em,t0=(EM['smug'],0.0) if t<2.4 else (EM['joy'],2.4)
    closeup(cv,em,t,t0,bottom=2020,wid=1000)
    return cv
BGL=np.array(Image.open(A+'bg_lab.jpg').convert('RGB')); BK=BGL.shape[1]/1080
SIGNP=textspr('WORST',150,(214,44,40),stroke=(250,240,214),sw=7)
def sign_scene(t):
    q=t-SIGN_T; z=lerp(1.55,2.2,sm(0,.5,q)); cx,cy=415,600
    cv=cv2.warpAffine(BGL,np.float32([[z/BK,0,W/2-z*cx],[0,z/BK,H/2-z*cy]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    X=lambda x:z*(x-cx)+540; Y=lambda y:z*(y-cy)+960
    p=clamp((q-.15)/.3)
    if p>0: cv2.line(cv,(int(X(300)),int(Y(512))),(int(X(300+245*p)),int(Y(512))),(210,36,36),int(14*z/2),cv2.LINE_AA)
    a=q-.55
    if a>0:
        k=1.0+.35*math.exp(-a*9)*math.cos(a*22)
        draw(cv,SIGNP,X(420),Y(467),1.0*z/2.2,rot=-5,sx=k,sy=k,anc=(.5,.5))
    return cv
def frame(t):
    CAPY[0]=1700; tw=warp(t)
    if t<NB[1]: cv=hook(t)
    elif t>=SIGN_T: cv=sign_scene(t)
    else: cv=frame_scene(tw)
    caption(cv,t,tw)
    return finish(cv,t)
if __name__=='__main__':
    if sys.argv[1]=='snap':
        ts=[float(x) for x in sys.argv[2].split(',')]
        ims=[cv2.resize(frame(t),(360,640)) for t in ts]
        sheet=np.hstack(ims); Image.fromarray(sheet).save('snap.jpg',quality=88); print('ok')
    else:
        out=sys.argv[2]
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
        for i in range(N): p.stdin.write(frame(i/FPS).tobytes())
        p.stdin.close(); p.wait(); print('done')
