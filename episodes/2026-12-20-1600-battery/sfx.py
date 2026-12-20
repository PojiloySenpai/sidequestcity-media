import numpy as np, wave
SR=44100; D=9.9; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(5)
T0,TM,TBACK=1.3,6.3,8.9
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
def brass(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.2 for h in range(1,7)); return s*np.minimum(1,t/.02)*np.exp(-t/(dur*.6))
def step(t0,g=.4):
    n=int(.07*SR); add(lp(R.randn(n),.3)*env(n,.002,.02),t0,g)
def beep(t0,f=1500,g=.35,d=.09):
    n=int(d*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)/.01)*np.minimum(1,t/.004),t0,g)
def buzz(t0,f=140,g=.4,d=.3):
    n=int(d*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*f*t))*np.minimum(1,(d-t)/.05),t0,g)
out+=np.sin(2*np.pi*100*tt)*.006
# low-battery double beep at the loop point, start and TBACK (seamless)
for tb in (.12,TBACK+.12): beep(tb,1500,.4); beep(tb+.16,1500,.4)
# face shot: nervous breathing
for tb in (.3,.95): n=int(.4*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.25)*np.sin(np.pi*t/.4),tb,.25)
# runs: steps
for a,b in ((1.3,2.1),(2.8,3.4),(4.1,4.7)):
    for tf in np.arange(a+.05,b,.15): step(tf,.38)
    n=int(.3*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.3),a,.25)
# low battery warnings while running
for tb in (1.6,2.9,4.2): beep(tb,1500,.25); beep(tb+.14,1500,.25)
# socket 1: TAKEN buzz; socket 2: OUT OF ORDER buzz
buzz(2.2,150,.4); buzz(3.5,120,.4,.4)
# socket 3: plug click, spark zap, charging arpeggio, 100% ding
n=int(.05*SR); add(lp(R.randn(n),.6)*env(n,.001,.012),4.75,.9)
n=int(.25*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.7)*env(n,.001,.07)*1.0,4.78,.5)
for k,f in enumerate(np.geomspace(440,1760,9)): add(bell(f,.12),4.9+k*.08,.28)
add(bell(2093,.5),5.65,.45)
# screen dies: power-down slide, puff, deadpan blip
n=int(.5*SR); t=np.arange(n)/SR; fr=np.geomspace(900,70,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.5)**.5*.4,5.7,.6)
n=int(.4*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.15)*env(n,.01,.12),5.75,.35)
# MISSION PASSED jingle + deadpan wah
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.55)]): add(bell(f,d*4 if k==3 else d*3),TM+k*.13,.5)
for k,(a,b,d) in enumerate([(247,233,.22),(233,220,.22),(220,196,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+.75+k*.24,.3)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
