import numpy as np, wave
SR=44100; D=9.2; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(9)
T0,TM,TBACK=1.3,5.8,8.2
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
def step(t0,g=.4):
    n=int(.07*SR); add(lp(R.randn(n),.3)*env(n,.002,.02),t0,g)
def beep(t0,f=900,g=.35,d=.09):
    n=int(d*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)/.01)*np.minimum(1,t/.004),t0,g)
out+=np.sin(2*np.pi*100*tt)*.006
# lobby hum + urgent ticking while the doors close
for k,tc in enumerate(np.arange(1.3,2.7,.2)): beep(tc,800+k*60,.3,.05)
beep(.1,800,.4,.05); beep(TBACK+.1,800,.4,.05)
# run
for tf in np.arange(1.5,2.55,.15): step(tf,.38)
n=int(.3*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.3),1.4,.25)
# arm slam on the door, doors bounce open with a ding
n=int(.12*SR); add(lp(R.randn(n),.5)*env(n,.001,.04),2.65,.8)
n=int(.6*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.1)*np.sin(np.pi*t/.6)**1.2,2.8,.3)
add(bell(1319,.6),3.0,.5)
for tf in np.arange(3.3,3.85,.18): step(tf,.3)
# doors close, lift hum rising, ding, doors open
n=int(.6*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.1)*np.sin(np.pi*t/.6)**1.2,4.05,.3)
n=int(.45*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(90,150,n)*t)*np.sin(np.pi*t/.45)*.3,4.55,1.0)
add(bell(1319,.6),4.95,.5); add(bell(1047,.6),5.1,.4)
n=int(.6*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.1)*np.sin(np.pi*t/.6)**1.2,5.0,.3)
# MISSION PASSED + deadpan wah
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.55)]): add(bell(f,d*4 if k==3 else d*3),TM+k*.13,.5)
for k,(a,b,d) in enumerate([(247,233,.22),(233,220,.22),(220,196,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+.75+k*.24,.3)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
