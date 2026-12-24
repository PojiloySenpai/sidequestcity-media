import numpy as np, wave
SR=44100; D=9.2; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
TM,TBACK=5.2,8.2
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
# loop point: same plastic rustle at the start and at TBACK
rustle(.08,.35,.2); rustle(TBACK+.08,.35,.2)
# hero face: grumpy low hum + tiny bell
squeak(.4,180,150,.35,.18); squeak(.95,200,170,.2,.12)
# 14 grabs: rustle + rising ping (counter)
for i in range(14):
    t0=1.5+i*.08+.1; rustle(t0,.3,.1); add(bell(520+38*i,.12),t0,.10)
thump(2.62,.25,150)
# turn + heavy waddle: steps with rustle
for k,tf in enumerate(np.arange(3.1,3.95,.17)): step(tf,.45); thump(tf,.22,70); rustle(tf+.02,.14,.09)
squeak(3.8,300,520,.3,.25)
# bow: strained descending groan
squeak(3.85,340,170,.35,.28)
# lever: metal clunk + latch click at 4.22
thump(4.22,.5,200); add(bell(900,.12),4.22,.14); add(bell(1500,.08),4.25,.08)
# door creak opens, warm swell, bags sway rustle
squeak(4.38,160,430,.55,.32); squeak(4.42,240,640,.5,.12)
n=int(.6*SR); t=np.arange(n)/SR
add((np.sin(2*np.pi*262*t)+np.sin(2*np.pi*330*t)+np.sin(2*np.pi*392*t))*np.sin(np.pi*t/.6)*.09,4.5)
for k in range(4): rustle(4.7+.15*k,.18,.1)
thump(5.05,.35,90)
for tf in np.arange(5.95,7.9,.24): step(tf,.4); thump(tf,.18,70); rustle(tf+.02,.12,.09)
# NEW HIGH SCORE: bright fanfare + coin sparkle
for k,(f,d) in enumerate([(392,.12),(494,.12),(587,.12),(784,.12),(988,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; s=lp(np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t),.3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04); add(s,TM+k*.13,.4)
add(bell(1568,.9),TM+.55,.2)
for k in range(5): add(bell(2093+150*k,.2),TM+.75+.07*k,.07)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
