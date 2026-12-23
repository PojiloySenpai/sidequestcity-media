import numpy as np, wave
SR=44100; D=9.5; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(7)
T0,TM,TBACK=1.3,6.0,8.5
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
    n=int(.07*SR); add(lp(R.randn(n),.3)*env(n,.002,.02),t0,g)
def thump(t0,g=.6,f=90):
    n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t*np.exp(-t*8))*np.exp(-t/.06)+lp(R.randn(n),.3)*np.exp(-t/.02)*.4,t0,g)
def squeak(t0,f0,f1,d,g=.4):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(f0,f1,n)*(1+.03*np.sin(2*np.pi*30*t)); ph=2*np.pi*np.cumsum(fr)/SR
    add((np.sin(ph)+.5*np.sin(2*ph))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.01),t0,g)
out+=np.sin(2*np.pi*120*tt)*.004
# loop point: same squeak at the start and at TBACK
squeak(.12,700,500,.12,.3); squeak(TBACK+.12,700,500,.12,.3)
# effort squeezes: squeaky pulses
for k in range(7): squeak(.35+k*.2,420+30*k,640,.13,.28)
for k in range(4): squeak(1.45+k*.18,500,760,.12,.3)
# throw + stomps (squelchy thud + squeak)
add(lp(R.randn(int(.25*SR)),.1)*np.hanning(int(.25*SR)),2.1,.25)
thump(2.4,.5,110)
for k,ts in enumerate([2.52,2.72,2.92]): thump(ts,.7,80); squeak(ts+.01,1100,300,.14,.35)
# steps to the sink
for tf in np.arange(2.98,3.35,.12): step(tf,.3)
# pick up + bang the tube on the sink (hollow clunks)
squeak(3.3,300,600,.15,.3)
for tb in [3.5,3.65,3.8]: thump(tb,.55,180); add(bell(520,.2),tb,.08)
# balloon inflate: rising whistle + wobble, then POP
n=int(.5*SR); t=np.arange(n)/SR; fr=np.geomspace(300,1500,n)*(1+.04*np.sin(2*np.pi*14*t)); ph=2*np.pi*np.cumsum(fr)/SR
add(np.sin(ph)*np.minimum(1,t/.02)*.35,3.95,1.)
n=int(.18*SR); add(lp(R.randn(n),.6)*env(n,.0005,.03),4.45,.9)
thump(4.45,.5,140)
# the dot: tiny plip + success ding
n=int(.08*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t/.02),4.58,.5)
add(bell(1319,.5),4.65,.3); add(bell(1760,.6),4.75,.22)
# cabinet door creak + handle click
squeak(5.12,180,420,.3,.3); thump(5.1,.2,300)
# six tubes clatter out (light plastic bounces)
for i in range(6):
    t0=5.3+i*.07
    for b,(dt,g) in enumerate([(.28,.4),(.42,.25),(.52,.14)]):
        n=int(.05*SR); tm=np.arange(n)/SR; add(np.sin(2*np.pi*(300+40*i)*tm)*np.exp(-tm/.012)+lp(R.randn(n),.4)*.3*np.exp(-tm/.01),t0+dt,g)
# MISSION PASSED: little rising fanfare
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; s=lp(np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t),.3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04); add(s,TM+k*.15,.4)
add(bell(1568,.8),TM+.45,.18)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
