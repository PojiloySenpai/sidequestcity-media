import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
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
# loop point: same grumpy hum + beep at start and at TBACK
for b in (0,TBACK):
    squeak(b+.15,180,150,.3,.16); beep(b+.55,330,.08,.18)
# bars flicker: low beeps
for t0,f in [(1.6,440),(1.85,300),(2.15,440),(2.4,300),(2.75,260)]: beep(t0,f,.1,.22)
for tf in np.arange(1.3,2.9,.22): step(tf,.38)
add(bell(520,.2),1.3,.08)
# chair step
thump(3.0,.35,120); beep(2.9,520,.1,.22)
beep(3.2,620,.1,.2)
# crouch + boing jump
squeak(3.4,200,120,.12,.25); squeak(3.5,150,700,.35,.3); beep(3.5,740,.1,.2)
thump(4.1,.55,80); rustle(4.1,.2,.15)
beep(3.9,820,.1,.22); beep(4.2,990,.1,.22)
# 5/5 ping rise
for k,f in enumerate([523,659,784,988,1319]): add(bell(f,.25),4.25+.06*k,.14)
for k in range(3): beep(4.75+.08*k,880,.05,.15)
# NEW HIGH SCORE: bright fanfare + coin sparkle
for k,(f,d) in enumerate([(392,.12),(494,.12),(587,.12),(784,.12),(988,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; s=lp(np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t),.3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04); add(s,TM+k*.13,.4)
add(bell(1568,.9),TM+.55,.2)
for k in range(5): add(bell(2093+150*k,.2),TM+.75+.07*k,.07)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
