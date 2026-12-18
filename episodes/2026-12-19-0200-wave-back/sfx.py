import numpy as np, wave
SR=44100; D=10.8; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(7)
TM,TBACK=6.4,9.6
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
def whoosh(t0,dur=.3,g=.4):
    n=int(dur*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.25)*np.sin(np.pi*t/dur),t0,g)
def step(t0,g=.4):
    n=int(.07*SR); add(lp(R.randn(n),.3)*env(n,.002,.02),t0,g)
def ping(t0,f=1200,g=.4):  # "hey!" attention ping used for the stranger's wave AND to close the loop
    add(bell(f,.3),t0,g); add(bell(f*1.5,.25),t0+.09,g*.8)
def buzz(t0,f=140,g=.4):
    n=int(.3*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*f*t))*np.minimum(1,(.3-t)/.05),t0,g)
out+=(np.sin(2*np.pi*110*tt)*.5)*.008
# loop point: same attention ping at the very start and at TBACK (seamless)
ping(.08,1200,.5); ping(TBACK+.08,1200,.5)
# bird tweets / street tone
for tb in [1.6,4.9,8.0]:
    n=int(.12*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*(3200+800*np.sin(t*60))*t)*env(n,.005,.05),tb,.08)
# Dev scans: two quick looks, ticks (1.5, 1.8); risk meter rising blips 1.3-2.1
for k,tc in enumerate(np.linspace(1.3,2.1,8)): add(bell(500+k*90,.08),tc,.22)
# big wave: swoosh swoosh swoosh
for tw in np.arange(2.15,3.0,.12): whoosh(tw,.12,.3)
add(bell(1568,.3),2.1,.4)
# the man's footsteps from .8 to 3.6 (every .38 s), stranger's greeting ping
for tf in np.arange(.9,3.6,.38): step(tf,.3)
ping(1.0,1500,.25)
# reveal at 3.6: record scratch-ish descending + hug thud + cringe buzz
n=int(.35*SR); t=np.arange(n)/SR; fr=np.geomspace(900,120,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.35)*.3,3.55,.5)
n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(140,50,n)*t)*env(n,.002,.07),3.65,.7)
buzz(3.8,120,.4)
for k,f in enumerate([880,1175,1480]): add(bell(f,.4),3.9+k*.1,.2)   # sweet "aww" hug chimes (not for him)
# casual cover-ups: stretch "yawn" slide (4.45), scratch rub (5.15), turn + steps to hedge (6.0-6.5)
n=int(.55*SR); t=np.arange(n)/SR; fr=np.geomspace(300,520,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.55)*.25,4.5,.5)
for k in range(5):
    n=int(.06*SR); add(lp(R.randn(n),.35)*env(n,.002,.02),5.2+k*.09,.3)
buzz(5.3,150,.3)
for tf in np.arange(6.05,6.55,.17): step(tf,.45)
# hedge rustle + hit
n=int(.5*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.5)*env(n,.01,.18)*1.2,6.5,.5)
n=int(.15*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(200,70,n)*t)*env(n,.002,.05),6.55,.5)
# MISSION FAILED jingle: descending sad brass
for f,dt,du in [(523,0,.25),(494,.22,.25),(466,.44,.25),(392,.66,1.2)]: add(brass(f,du),TM+dt,.26)
for f in [330,392]: add(brass(f,1.3),TM+.7,.12)
out*=np.minimum(1,(D-tt)/.15)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
