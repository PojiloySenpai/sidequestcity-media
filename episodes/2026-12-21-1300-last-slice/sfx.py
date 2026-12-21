import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(3)
T0,TM,TBACK=1.3,5.7,8.0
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
out+=np.sin(2*np.pi*100*tt)*.006
# tense standoff: low drone with a slow wobble, twang-ish pluck, heartbeat; same pluck at the loop point
n=int(2.4*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*55*t)*(.6+.4*np.sin(2*np.pi*1.2*t))*.25,.1,1)
for tb in (.12,TBACK+.12):
    n=int(.5*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*196*t+3*np.sin(2*np.pi*5*t))*env(n,.003,.25)*.5,tb,.6)
for k in range(6):
    for d in (0,.16): n=int(.12*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*60*t)*env(n,.002,.04),1.3+k*.4+d,.5)
# lunge sting
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(300,900,n)*t)*env(n,.002,.12)*.5,2.4,.6)
# tug: strained noise bursts
for k in range(7):
    n=int(.12*SR); add(lp(R.randn(n),.3)*env(n,.005,.05),2.6+k*.11,.4)
# slice flies: whoosh, lands: splat/thud
n=int(.5*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.15)*np.sin(np.pi*t/.5)**1.2,3.4,.35)
n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(180,60,n)*t)*env(n,.001,.07)+lp(R.randn(n),.3)*env(n,.001,.03),3.95,.9)
# sad trombone
for k,(a,b,d) in enumerate([(220,208,.3),(208,196,.3),(196,185,.3),(185,150,.9)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    add(lp(np.sign(np.sin(ph))*.5+np.sin(ph),.12)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05),3.55+k*.32,.35)
# mom steps, pick up, crunch bites
for tf in np.arange(3.95,4.7,.2): step(tf,.35)
n=int(.12*SR); add(lp(R.randn(n),.5)*env(n,.002,.04),4.95,.4)
for tb in (5.2,5.38):
    n=int(.1*SR); add(lp(R.randn(n),.8)*env(n,.001,.03),tb,.8)
add(bell(1568,.4),5.4,.35)
# MISSION PASSED + deadpan wah
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.55)]): add(bell(f,d*4 if k==3 else d*3),TM+k*.13,.5)
for k,(a,b,d) in enumerate([(247,233,.22),(233,220,.22),(220,196,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+.75+k*.24,.3)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
