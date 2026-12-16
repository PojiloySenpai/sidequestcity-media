import cv2, numpy as np, json, math, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
exec(open('earth_base.py').read().split("def mk_bulb")[0])
VO=json.load(open('voice.json')); WORDS=VO['words']
T=round(VO['total']+1.4,1); N=int(round(T*FPS))
NB=[0]+[round(min(w['t0'] for w in WORDS if w['beat']==b)-.22,2) for b in range(2,7)]+[T]  # scene starts S1..S6, end
def L(n): return LS(n)
def bgl(n):
    im=np.array(Image.open(A+'bg_'+n+'.jpg').convert('RGB')); return cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)
BG={n:bgl(n) for n in ('library','well','square','road')}
HOOK=L('hook_closeup'); PST=L('pose_stick'); PPT=L('pose_point_stick'); PGL=L('pose_globe'); PSC=L('pose_scroll')
STK=L('prop_stick'); WELL=L('prop_well'); SUN=L('prop_sun'); GLB=L('prop_globe'); SCR=L('prop_scroll')
HSH=L('hero_shock'); HJO=L('hero_joy'); HCA=L('hero_calm'); HSM=L('hero_smug')
def vig():
    y,x=np.mgrid[-1:1:H*1j,-1:1:W*1j]; return (1-.26*np.clip(x*x*.9+y*y*.55,0,1.4)).astype(np.float32)[...,None]
VIG=vig()
FA='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf'
def title_spr(parts,size=92):
    f=ImageFont.truetype(FA,size); sw=12
    dm=ImageDraw.Draw(Image.new('RGBA',(10,10))); ws=[dm.textlength(p[0],font=f) for p in parts]
    sp=dm.textlength(' ',font=f); tot=int(sum(ws)+sp*(len(parts)-1)+sw*2+30); h=size+sw*2+40
    im=Image.new('RGBA',(tot,h),(0,0,0,0)); d=ImageDraw.Draw(im); x=sw+15
    for (txt,col),w in zip(parts,ws):
        d.text((x,sw+14),txt,font=f,fill=(30,22,16),stroke_width=sw,stroke_fill=(30,22,16)); d.text((x,sw+8),txt,font=f,fill=col,stroke_width=sw,stroke_fill=(30,22,16)); x+=w+sp
    return Spr(np.array(im))
Y=(255,214,84); Wh=(255,255,255)
def W_(w,beat=None,last=False):
    c=[x for x in WORDS if x['w'].strip(',.').lower()==w.lower() and (beat is None or x['beat']==beat)]
    return c[-1]['t0'] if last else c[0]['t0']
T_FIVE=W_('five'); T_MUL=W_('multiplied'); T_TWO=W_('Two',5); T_STICK1=W_('stick',1); T_WELL=W_('well'); T_BOT=W_('bottom'); T_SH3=W_('shadow',3)
T_SH4=W_('shadow',4); T_FIF=W_('fiftieth'); T_ST6=W_('stick',6); T_SHW6=W_('shadow',6); T_IDEA=W_('measured',6)

TT=[ (0.0,[("HE MEASURED",Wh),("THE EARTH",Y)],0),
     (NB[1],[("A WELL",Wh),("IN THE SOUTH",Y)],1),
     (NB[2],[("NO SHADOW.",Y),("ANYWHERE.",Wh)],2),
     (NB[3],[("JUST",Wh),("1/50",Y),("OF A CIRCLE",Wh)],3),
     (NB[4],[("5,000",Y),("×",Wh),("50",Y)],4),
     (NB[5],[("250,000",Y),("STADIA",Wh)],5),
     (W_('cities',6)-.1,[("TWO CITIES.",Wh),("ONE STICK.",Y)],5),
     (W_('measured',6)-.1,[("EARTH",Y),("MEASURED",Wh)],5)]
TS=[title_spr(p[1], 84 if len(' '.join(x[0] for x in p[1]))>16 else 100) for p in TT]
def titles(cv,t):
    for i,(t0,_,sc) in enumerate(TT):
        t1=TT[i+1][0] if i+1<len(TT) else T
        if t0<=t<t1:
            a=t-t0; ia=sm(0,.25,a); oa=1-sm(t1-.25,t1,t) if i+1<len(TT) else 1-sm(T-1.5,T-.6,t)
            if i==0: ia=1.0
            draw(cv,TS[i],540,1690+int(30*(1-ia)),min(1.0,980/TS[i].w),alpha=ia*oa,anc=(.5,.5))
def shadow(cv,x,y,w,cam,a=.35):
    z,cx,cy=cam; sx_=int(z*(x-cx)+W/2); sy_=int(z*(y-cy)+H/2); ov=cv.copy(); cv2.ellipse(ov,(sx_,sy_),(int(w*z/2),int(w*z/9)),0,0,360,(20,14,24),-1); cv2.addWeighted(ov,a,cv,1-a,0,cv)
def txt(s,size,fill,sw=10): return textspr(s,size,fill,stroke=(30,22,16),sw=sw)
# --- scenes
def lib(z,cx,cy): return bgdraw(BG['library'],z,cx,cy)

def hook_frame(t):
    cv=bgdraw(BG['library'],1.0,540,960); cv=cv2.GaussianBlur(cv,(0,0),6)
    k=kf(t,[(0,1.0),(.3,1.07),(.8,1.0),(NB[1],.80)])
    draw(cv,HOOK,540,1950+(1-k)*600,1.3*k*0.88,anc=(.5,1.0))
    if t>T_STICK1-.1:  # tiny ding sparkle on the word stick
        a=clamp(1-(t-T_STICK1)/.5); glow(cv,260,1060,160,(255,230,140),.5*a,(1,540,960))
    return cv
HK1=txt('NO SATELLITES.',104,(255,214,84),sw=11); HK0=txt('2,000 YEARS AGO',64,(255,255,255),sw=8)
def hook_text(cv,a):
    if a<=0: return
    draw(cv,HK0,540,120,1.0,alpha=a,anc=(.5,.5)); draw(cv,HK1,540,225,min(1,980/HK1.w),alpha=a,anc=(.5,.5))
KEYW={'earth','stick','shadow','well','south','stadia','fifty','fiftieth','discovery','satellites','measured','bottom','alexandria','cities'}
CAPS=[textspr(w['w'],128,(255,214,84) if w['w'].lower().strip(',.') in KEYW else (255,255,255),stroke=(24,18,14),sw=14) for w in WORDS]
def captions(cv,t):
    i=-1
    for k,w in enumerate(WORDS):
        if t>=w['t0']-.02: i=k
        else: break
    if i>=0 and t<WORDS[i]['t1']+.18 and t<T-1.6:
        a=t-WORDS[i]['t0']; k=1.28-.28*(1-(1-clamp(a/.12))**2) if a<.12 else 1.0
        sp=CAPS[i]; sc=min(1.0,900/sp.w)
        draw(cv,sp,540,1700,sc,rot=-1.2+(i%3)*1.1,sx=k,sy=k,anc=(.5,.5))
def insert(cv,t,t0,t1,sp,scale,x=540,y=1000,rot=0,dim=.55):
    if not (t0<=t<t1): return cv
    a=sm(t0,t0+.12,t)*(1-sm(t1-.12,t1,t)); u=(t-t0)/(t1-t0)
    ov=(cv.astype(np.float32)*(1-dim*a)).astype(np.uint8)
    draw(ov,sp,x,y+60*(1-u),scale*(1+.12*u)*(.85+.15*a),rot=rot+3*u,alpha=a,anc=(.5,.5)); return ov
def bloom(cv):
    s=cv2.resize(cv,(W//4,H//4),interpolation=cv2.INTER_AREA); b=np.clip(s.astype(np.int16)-170,0,255).astype(np.uint8)
    b=cv2.GaussianBlur(b,(0,0),9); b=cv2.resize(b,(W,H)); return cv2.add(cv,(b*.9).astype(np.uint8))
MAP=np.array(Image.open('map.png').convert('RGB'))[110:3530,40:984]; MK=1160/MAP.shape[1]
MAP=cv2.resize(MAP,(1160,int(MAP.shape[0]*MK)),interpolation=cv2.INTER_AREA); MH,MW=MAP.shape[:2]
SPC=cv2.resize(np.array(Image.open('space.png').convert('RGB')),(W,H),interpolation=cv2.INTER_AREA)
def trace():
    hsv=cv2.cvtColor(MAP,cv2.COLOR_RGB2HSV); m=((hsv[...,0]>=88)&(hsv[...,0]<=108)&(hsv[...,1]>80)&(hsv[...,2]>110)).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    y0=int(MH*.83); xs=np.where(m[y0]>0)[0]; x=float(np.median(xs[(xs>300)&(xs<800)])) if len(xs) else 600.
    pts=[]
    for y in range(y0,int(MH*.225),-12):
        xs=np.where(m[y]>0)[0]
        if len(xs):
            br=np.split(xs,np.where(np.diff(xs)>6)[0]+1); br=[c for c in br if len(c)>14]
            if br:
                c=min(br,key=lambda c:abs(c.mean()-x)); 
                if abs(c.mean()-x)<90: x=0.6*x+0.4*float(c.mean())
        pts.append((x,y))
    return pts
_TR=trace()
sm_x=np.convolve(np.array([p[0] for p in _TR]),np.ones(9)/9,mode='same'); sm_x[:4]=[p[0] for p in _TR][:4]; sm_x[-4:]=[p[0] for p in _TR][-4:]
LH=((460*1.4124-40)*1160/944,(2420*1.4124-110)*1160/944)
RT=np.array([LH,(LH[0]-70,LH[1]-170),(sm_x[0],_TR[0][1]+40)]+[(sm_x[i],_TR[i][1]) for i in range(len(_TR))]+[(740,800),(610,730),(480,620),(425,480)],np.float32)
_seg=np.r_[0,np.cumsum(np.hypot(*np.diff(RT,axis=0).T))]
def rpt(p):
    d=p*_seg[-1]; i=min(np.searchsorted(_seg,d,side='right')-1,len(RT)-2); u=(d-_seg[i])/(_seg[i+1]-_seg[i]+1e-6); return RT[i]+(RT[i+1]-RT[i])*u
def map_view(u):
    p=u*u*(3-2*u); c=rpt(clamp(p+.05)); cx=clamp(c[0],W/2,MW-W/2); cy=clamp(c[1],H/2,MH-H/2)
    M=np.float32([[1,0,W/2-cx],[0,1,H/2-cy]]); cv=cv2.warpAffine(MAP,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    n=max(2,int(p*60)); pts=[rpt(p*k/n) for k in range(n+1)]
    P=np.array([[x-cx+W/2,y-cy+H/2] for x,y in pts],np.int32)
    ov=cv.copy()
    for k in range(0,len(P)-1,2): cv2.line(ov,tuple(P[k]),tuple(P[k+1]),(255,255,255),12,cv2.LINE_AA); 
    for k in range(0,len(P)-1,2): cv2.line(ov,tuple(P[k]),tuple(P[k+1]),(215,40,40),7,cv2.LINE_AA)
    cv=cv2.addWeighted(ov,.95,cv,.05,0)
    s=rpt(0); sp=(int(s[0]-cx+W/2),int(s[1]-cy+H/2)); cv2.circle(cv,sp,26,(255,255,255),-1,cv2.LINE_AA); cv2.circle(cv,sp,17,(215,40,40),-1,cv2.LINE_AA)
    e=P[-1]; cv2.circle(cv,tuple(e),30,(255,255,255),-1,cv2.LINE_AA); cv2.circle(cv,tuple(e),20,(255,214,84),-1,cv2.LINE_AA)
    return cv
def blurbg(n,z,cx,cy,b=5):
    return cv2.GaussianBlur(bgdraw(BG[n],z,cx,cy),(0,0),b) if b else bgdraw(BG[n],z,cx,cy)
def s2(t):
    q=t-NB[1]; z=kf(q,[(0,1.0),(5.1,1.1)]); cam=(z,540,960)
    cv=blurbg('library',1.0*z,540,960,5)
    shadow(cv,540,1560,520,cam,.3)
    draw(cv,PSC,540,1560,1.22,rot=.4*math.sin(t*1.2),sy=1+.006*math.sin(t*1.7),cam=cam)
    a=sm(T_WELL-.1,T_WELL+.4,t)
    if a>0:   # thought bubble with schematic well
        ov=cv.copy(); cv2.circle(ov,(820,420),235,(238,222,184),-1); cv2.circle(ov,(820,420),235,(40,28,20),9,cv2.LINE_AA)
        cv2.addWeighted(ov,a,cv,1-a,0,cv)
        for r,(x,y) in enumerate([(640,640),(590,720)]): cv2.circle(cv,(x,y),22-r*8,(238,222,184),-1,cv2.LINE_AA)
        draw(cv,WELL,820,560,.34*(.9+.1*a),alpha=a,anc=(.5,1.0))
    cv=insert(cv,t,NB[1]+.7,NB[1]+2.0,SCR,2.1,y=900,rot=-4)
    return cv
def s3(t):
    q=t-NB[2]; cy=kf(q,[(0,760),(4.4,1010)]); z=kf(q,[(0,1.0),(4.4,1.22)]); cam=(z,540,cy)
    cv=blurbg('well',1.0,540,960,0)
    cv=cv2.addWeighted(cv,.85,np.full_like(cv,(40,34,26)),.15,0)
    glow(cv,540,120,520,(255,250,225),.75,(1,540,960))
    draw(cv,WELL,540,1500,1.28,cam=cam)
    gb=sm(T_BOT-.3,T_BOT+.2,t); glow(cv,540,1330,230,(180,235,255),.55*gb,cam)
    x=kf(t,[(T_BOT+.4,1500),(T_BOT+1.2,880)]); 
    if t>T_BOT+.4: draw(cv,HSH,x,1980,.78,rot=-3,cam=(1,540,960),anc=(.5,1.0))
    return cv
def s4(t):
    q=t-NB[3]; z=kf(q,[(0,1.0),(6.5,1.1)]); cam=(z,540,960)
    cv=bgdraw(BG['square'],z,540,960)
    sh=sm(T_SH4-.2,T_SH4+.5,t)
    sx0,sy0=860,1390
    # stick shadow: short, to the left-back
    ln=300*sh; pts=np.array([[sx0-30,sy0-14],[sx0+14,sy0-8],[sx0-20-ln,sy0+34],[sx0-90-ln,sy0+24]])
    pts=np.array([[z*(x-540)+540,z*(y-960)+960] for x,y in pts],np.int32)
    ov=cv.copy(); cv2.fillPoly(ov,[pts],(34,26,40),cv2.LINE_AA); cv2.addWeighted(ov,.8,cv,.2,0,cv)
    draw(cv,STK,sx0,sy0,.78,cam=cam)
    draw(cv,PPT,300,1560,1.12,rot=.5*math.sin(t*1.1),cam=cam)
    a=sm(T_SH4+1.0,T_SH4+1.4,t)
    if a>0:
        ov=cv.copy(); cv2.rectangle(ov,(470,110),(1050,740),(238,222,184),-1); cv2.rectangle(ov,(470,110),(1050,740),(40,28,20),8)
        cv2.addWeighted(ov,.94*a,cv,1-.94*a,0,cv)
        c=(700,440); R=190; sw=clamp((t-T_SH4-1.3)/1.2); ang=7.2*sm(0,1,sw)
        cv2.circle(cv,c,R,(60,44,30),6,cv2.LINE_AA)
        for k in range(0,360,45): 
            r=math.radians(k); cv2.line(cv,(int(c[0]+R*math.cos(r)),int(c[1]+R*math.sin(r))),(int(c[0]+(R-14)*math.cos(r)),int(c[1]+(R-14)*math.sin(r))),(60,44,30),3,cv2.LINE_AA)
        a0=-90; pw=np.array([c]+[(c[0]+R*math.cos(math.radians(a0+d)),c[1]+R*math.sin(math.radians(a0+d))) for d in np.linspace(0,max(ang*2.6,0.01),20)],np.int32)
        cv2.fillPoly(cv,[pw],(240,170,40),cv2.LINE_AA); cv2.polylines(cv,[pw],True,(60,44,30),4,cv2.LINE_AA)
        if sw>.6: 
            lab=txt('7.2°',96,(255,255,255),sw=9); draw(cv,lab,975,440,.55,anc=(.5,.5),alpha=sm(.6,.9,sw))
            if t>T_FIF: draw(cv,txt('= 1/50',80,(255,214,84),sw=9),770,690,.8,anc=(.5,.5),alpha=sm(T_FIF,T_FIF+.3,t))
    cv=insert(cv,t,T_SH4-.2,T_SH4+.9,STK,1.8,x=540,y=1000)
    return cv
def card(cv,a):
    ov=cv.copy(); cv2.rectangle(ov,(500,330),(1040,1250),(238,222,184),-1); cv2.rectangle(ov,(500,330),(1040,1250),(40,28,20),8); cv2.addWeighted(ov,.9*a,cv,1-.9*a,0,cv)
NUMS=[txt('5,000',150,(70,44,22),sw=0),txt('× 50',150,(70,44,22),sw=0),txt('250,000',108,(190,40,30),sw=0),txt('stadia',70,(70,44,22),sw=0)]
def pops(cv,t0,sp,x,y,alpha=1):
    a=t-t0 if False else None
def s5(t):
    q=t-NB[4]; split=T_MUL-.25
    if t<split:
        cv=map_view(clamp((t-NB[4])/(split-NB[4])))
        a=sm(T_FIVE-.1,T_FIVE+.3,t)
        if a>0:
            draw(cv,txt('5,000 STADIA',96,(255,214,84),sw=10),540,200,1.0,alpha=a,anc=(.5,.5),sx=1+.2*(1-a),sy=1+.2*(1-a))
            pass
    else:
        z=kf(t,[(split,1.0),(NB[5],1.06)]); cam=(z,540,960)
        cv=blurbg('road',z,540,960,6); shadow(cv,300,1580,400,cam,.3)
        draw(cv,PSC,300,1580,1.0,rot=.4*math.sin(t*1.2),cam=cam)
        a=sm(split,split+.3,t); card(cv,a)
        draw(cv,NUMS[0],770,540,1.0,alpha=a,anc=(.5,.5)); draw(cv,NUMS[3],770,660,1.0,alpha=a,anc=(.5,.5))
        b=sm(T_MUL,T_MUL+.25,t); draw(cv,NUMS[1],770,830,1.0,alpha=b,anc=(.5,.5),sx=1+.25*(1-b),sy=1+.25*(1-b))
        cv2.line(cv,(560,930),(980,930),(70,44,22),8,cv2.LINE_AA)
        c=sm(T_TWO,T_TWO+.3,t); draw(cv,NUMS[2],770,1070,1.0,alpha=c,anc=(.5,.5),sx=1+.2*(1-c),sy=1+.2*(1-c))
    return cv
def s6(t):
    q=t-NB[5]; z=kf(q,[(0,1.12),(NB[6]-NB[5],1.0)]); cam=(z,540,960)
    cv=blurbg('library',z,540,960,5)
    shadow(cv,540,1650,520,cam,.3)
    draw(cv,PGL,540,1650,1.3,rot=.4*math.sin(t*1.1),sy=1+.006*math.sin(t*1.5),cam=cam)
    for tt,sp,x,y,s in ((T_ST6,STK,150,1500,.62),):
        a=sm(tt,tt+.2,t)*(1-sm(T_IDEA-.2,T_IDEA,t))
        if a>0: draw(cv,sp,x,y,s*(1+.1*(1-a)),alpha=a,cam=(1,540,960))
    a=sm(T_SHW6,T_SHW6+.2,t)*(1-sm(T_IDEA-.2,T_IDEA,t))
    if a>0:
        ov=cv.copy(); cv2.ellipse(ov,(300,1520),(150,24),-8,0,360,(40,30,34),-1,cv2.LINE_AA); cv2.addWeighted(ov,.5*a,cv,1-.5*a,0,cv)
    gi=sm(T_IDEA,T_IDEA+.3,t); glow(cv,540,700,380,(255,236,150),.45*gi,(1,540,960))
    cv=insert(cv,t,T_CIT-.15,T_CIT+1.7,PIE,1.05,y=860,rot=0,dim=.6)
    sa=sm(T_IDEA-.2,T_IDEA+.15,t)
    if sa>0:
        u=clamp((t-T_IDEA)/(T-1.4-T_IDEA)); zz=lerp(1.0,1.5,u*u*(3-2*u)); sc_=bgdraw(SPC,zz,lerp(540,610,u),lerp(960,1075,u))
        cv=cv2.addWeighted(cv,1-sa,sc_,sa,0)
    return cv
def pie50():
    im=np.zeros((900,900,4),np.uint8); c=(450,450)
    cv2.circle(im,c,430,(238,222,184,255),-1,cv2.LINE_AA)
    for k in range(50):
        r=math.radians(k*7.2-90); cv2.line(im,c,(int(450+430*math.cos(r)),int(450+430*math.sin(r))),(60,44,30,255),3,cv2.LINE_AA)
    r0=math.radians(-90); r1=math.radians(-90+7.2)
    cv2.fillPoly(im,[np.array([c,(450+430*math.cos(r0),450+430*math.sin(r0)),(450+430*math.cos(r1),450+430*math.sin(r1))],np.int32)],(240,170,40,255),cv2.LINE_AA)
    cv2.circle(im,c,430,(60,44,30,255),10,cv2.LINE_AA); return Spr(im)
PIE=pie50(); T_CIT=W_('cities',6)
SC=[None,s2,s3,s4,s5,s6]
def scene(i,t): return hook_frame(t) if i==0 else SC[i](t)
def whip(a,b,u):
    u=clamp(u); e=u*u*(3-2*u); sh=int(e*W)
    k=int(1+150*math.sin(math.pi*u))|1
    A=np.roll(a,-sh,axis=1); B=np.roll(b,W-sh,axis=1)
    m=np.zeros((H,W,1),np.float32); m[:,W-sh:]=1
    out=(A*(1-m)+B*m).astype(np.uint8)
    return cv2.blur(out,(k,1)) if k>2 else out
def frame(t):
    i=max(k for k in range(6) if t>=NB[k]) if t<NB[6] else 5
    cv=scene(i,t)
    if i<5 and t>NB[i+1]-.16:
        u=(t-(NB[i+1]-.16))/.32; cv=whip(cv,scene(i+1,t),u)
    elif i>0 and t<NB[i]+.16:
        u=(t-(NB[i]-.16))/.32; cv=whip(scene(i-1,t),cv,u)
    if t>T-1.5:
        a=sm(T-1.5,T-.3,t); cv=cv2.addWeighted(cv,1-a,hook_frame(0),a,0)
    captions(cv,t)
    ha=1-sm(2.0,2.6,t) if t<T/2 else sm(T-1.5,T-.3,t)
    hook_text(cv,ha)
    cv=bloom(cv)
    return np.clip(cv.astype(np.float32)*VIG,0,255).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='snap':
        ts=[float(x) for x in sys.argv[2].split(',')]
        ims=[cv2.resize(frame(t),(270,480)) for t in ts]
        rows=[np.hstack(ims[i:i+6]+[np.zeros_like(ims[0])]*(6-len(ims[i:i+6]))) for i in range(0,len(ims),6)]
        Image.fromarray(np.vstack(rows)).save('snap.jpg',quality=88); print('ok')
    else:
        out=sys.argv[2]
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
        for i in range(N): p.stdin.write(frame(i/FPS).tobytes())
        p.stdin.close(); p.wait(); print('done')
