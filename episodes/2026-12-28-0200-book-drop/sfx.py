import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(28)
TM,TBACK=4.3,8.0
def add(s,t,g=1.):
    i=int(t*SR); j=min(N,i+len(s))
    if i<N: out[i:j]+=g*s[:j-i]
def env(n,a=.005,r=.1): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def lp(x,k=.05):
    y=np.zeros_like(x); a=0.
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
def bell(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.3 for h in range(1,5)); return s*np.minimum(1,t/.008)*np.exp(-t/(dur*.4))
def step(t0,g=.35):
    n=int(.08*SR); add(lp(R.randn(n),.25)*env(n,.002,.025),t0,g)
def thump(t0,g=.6,f=90):
    n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t*np.exp(-t*8))*np.exp(-t/.06)+lp(R.randn(n),.3)*np.exp(-t/.02)*.4,t0,g)
def squeak(t0,f0,f1,d,g=.4):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(f0,f1,n)*(1+.03*np.sin(2*np.pi*30*t)); ph=2*np.pi*np.cumsum(fr)/SR
    add((np.sin(ph)+.5*np.sin(2*ph))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.01),t0,g)
def rustle(t0,g=.4,d=.14):
    n=int(d*SR); x=R.randn(n); x=x-lp(x,.08); m=(R.rand(n//300+2)*1.0)[np.arange(n)//300]; add(x*m*env(n,.002,d*.5),t0,g)
out+=np.sin(2*np.pi*110*tt)*.003
def beep(t0,f,d=.09,g=.25):
    n=int(d*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*f*t))*.35*np.minimum(1,(d-t)/.02)+np.sin(2*np.pi*f*t)*.4,t0,g)
def whoosh(t0,d=.12,g=.3):
    n=int(d*SR); x=R.randn(n); x=lp(x,.04)-lp(x,.004); add(x*np.sin(np.pi*np.arange(n)/n)*3,t0,g)
def sweep(t0,f0,f1,d,g=.3):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(f0,f1,n); ph=2*np.pi*np.cumsum(fr)/SR
    add(np.sign(np.sin(ph))*.3*np.minimum(1,(d-t)/.03)+np.sin(ph)*.5*np.minimum(1,(d-t)/.03),t0,g)
# loop point: same hum + beep at start and at TBACK
for b in (0,TBACK):
    squeak(b+.15,180,150,.3,.14); beep(b+.55,330,.08,.16)
# sign ticks (seconds change)
for t0 in (.5,1.5,2.5): beep(t0,880,.05,.2)
# sprint steps then whoosh
for k in range(6): step(1.05+k*.11,.4)
whoosh(1.0,.4,.25)
# ram one and two: bonk + boing
for t0 in (1.72,2.1):
    thump(t0,.7,110); squeak(t0+.03,500,200,.22,.25)
# backing off, run-up steps
for k in range(4): step(2.62+k*.09,.4)
whoosh(2.85,.35,.3)
# KER-CHUNK: metal thud, rattle, slot gulp
thump(3.3,.9,60); add(lp(R.randn(int(.25*SR)),.5)*env(int(.25*SR),.001,.08),3.3,.5)
for k in range(5): add(bell(220+k*35,.12),3.34+k*.04,.12)
sweep(3.36,300,900,.18,.2)
# 12:00 chime: church-like bell
for k,f in enumerate([784,1047]): add(bell(f,.6),3.34+.05*k,.22)
add(bell(262,.8),3.34,.2)
# cheer sparkle
for k in range(8): add(bell(1568+90*k,.2),3.6+.05*k,.07)
# NEW HIGH SCORE jingle
for k,f in enumerate([523,659,784,1047,784,1047,1319]): add(bell(f,.28),TM+.1*k,.2)
add(bell(262,.9),TM,.2)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
