import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(26)
TM,TBACK=5.0,8.0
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
# countdown ticks 0:05 .. 0:00
for k,t0 in enumerate([.5,1.5,2.5,3.5]): beep(t0,700,.05,.2)
# stroking the lid
for t0 in (1.45,1.62,1.8): rustle(t0,.22,.12)
# fanning with the menu card
for k in range(8): whoosh(2.05+k*.12,.1,.3)
# two bows: creak + thump
for t0 in (3.15,3.58): squeak(t0,160,110,.2,.2); thump(t0+.12,.3,70)
# 100%! rise + sparkle
for k,f in enumerate([523,659,784,988,1319]): add(bell(f,.25),3.95+.06*k,.16)
for k in range(8): add(bell(2093+110*k,.2),4.1+.05*k,.06)
# RESTARTING: glitch burst + power-down sweep
add(lp(R.randn(int(.12*SR)),.5)*env(int(.12*SR),.002,.05),4.5,.5); sweep(4.52,900,70,.45,.3); thump(4.5,.6,55)
# MISSION FAILED: sad descending jingle
for k,(f,d) in enumerate([(392,.22),(370,.22),(349,.22),(311,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; s=lp(np.sign(np.sin(2*np.pi*f*t*(1+.02*np.sin(2*np.pi*6*t))))*.4+np.sin(2*np.pi*f*t),.25)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05); add(s,TM+k*.24,.4)
add(bell(131,1.0),TM+.72,.25)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
