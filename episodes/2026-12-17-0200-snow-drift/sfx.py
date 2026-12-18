import numpy as np, wave
SR=44100; D=8.9; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
T0,PER,NS,FLT=1.3,.25,8,.4; TFREE,TN,TM,TBACK=3.3,3.45,4.55,7.8; THIT=5.75
rel=lambda i:T0+PER*(i+.6)
def add(s,t,g=1.):
    i=int(t*SR); j=min(N,i+len(s))
    if i<N: out[i:j]+=g*s[:j-i]
def env(n,a=.005,r=.1): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def lp(x,k=.05):
    y=np.zeros_like(x); a=0.
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
def bell(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.3 for h in range(1,6)); return s*np.minimum(1,t/.01)*np.exp(-t/(dur*.45))
# cold wind bed (quieter after the loop point)
w=lp(R.randn(N),.02)*6; w*= (.6+.4*np.sin(2*np.pi*.35*tt)); out+=w*.10*np.where(tt<TBACK,1,.7)
# breath and a grumpy hmph in the face shot
for k,tb in enumerate([.25,.95]):
    n=int(.45*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.25)*np.sin(np.pi*t/.45)*1.2,tb,.3)
n=int(.22*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(150,110,n)*t)*np.sin(np.pi*t/.22)*.5,.55,.35)
# scoops: scrape, whoosh up, poof on landing
for i in range(NS):
    ts=T0+PER*i+.04
    n=int(.12*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.35)*env(n,.004,.05)*1.0,ts,.45)          # scrape
    n=int(.35*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.18)*np.sin(np.pi*t/.35)**1.5*1.4,rel(i)-.05,.4)   # whoosh
    tl=rel(i)+FLT; n=int(.28*SR); t=np.arange(n)/SR
    add(np.sin(2*np.pi*np.geomspace(150,55,n)*t)*env(n,.002,.07)*.9+lp(R.randn(n),.15)*env(n,.002,.09)*.9,tl,.55)   # pooof
# CAR FREE ding + sparkle
add(bell(1568,.6),TFREE,.55); add(bell(2093,.7),TFREE+.09,.4)
# neighbour crunching in the snow
for k,tf in enumerate(np.arange(TN,4.4,.19)):
    n=int(.09*SR); t=np.arange(n)/SR; add((lp(R.randn(n),.4)*env(n,.002,.025))*(1.2 if k%2 else 1.0),tf,.4)
# neighbour realises: little falling "uh-oh" slide + a tiny tuba plop
for k,(a,b) in enumerate([(520,430),(430,300)]):
    n=int(.22*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n); ph=2*np.pi*np.cumsum(fr)/SR
    add((np.sign(np.sin(ph))*.4+np.sin(ph))*lp(np.ones(n),.2)*np.sin(np.pi*t/.22)**.5*.5,3.95+k*.24,.35)
# MISSION PASSED jingle
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.55)]):
    add(bell(f,d*4 if k==3 else d*3),TM+k*.13,.55)
n=int(.5*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*196*t)+.5*np.sin(2*np.pi*392*t))*env(n,.01,.25)*.35,TM,.5)
# deadpan wah on the small line
for k,(a,b,d) in enumerate([(247,233,.22),(233,220,.22),(220,196,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+.75+k*.24,.32)
# she winds up, swings: whoosh, then WHACK + dizzy star chimes
n=int(.3*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.3)**1.5*1.3,THIT-.28,.5)
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(260,70,n)*t)*env(n,.001,.07)*1.1+lp(R.randn(n),.5)*env(n,.001,.05)*.9,THIT,.8)
for k in range(5): add(bell(1760*(1.12**(k%3)),.35),THIT+.2+k*.13,.28)
out*=np.minimum(1,(D-tt)/.25)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
