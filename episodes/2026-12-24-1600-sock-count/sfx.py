import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
T0,TM,TBACK=1.3,5.6,8.0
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
def rustle(t0,d=.25,g=.35):
    n=int(d*SR); x=lp(R.randn(n),.5); a=np.hanning(n)*(1+.6*np.sign(np.sin(np.arange(n)/SR*90))); add(x*a,t0,g)
def whoosh(t0,d=.3,g=.4):
    n=int(d*SR); x=lp(R.randn(n),.08)*np.hanning(n); add(x,t0,g)
def thump(t0,g=.5,f=100):
    n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t*np.exp(-t*8))*np.exp(-t/.06)+lp(R.randn(n),.3)*np.exp(-t/.02)*.4,t0,g)
def nope(t0,g=.4):
    for k,f in enumerate([330,247]):
        n=int(.13*SR); t=np.arange(n)/SR; s=np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*t); add(lp(s,.25)*np.minimum(1,t/.01)*np.minimum(1,(.13-t)/.03),t0+k*.14,g)
def meow(t0,d=.35,g=.4):
    n=int(d*SR); t=np.arange(n)/SR; fr=(520+380*np.sin(np.pi*t/d))*(1+.02*np.sin(2*np.pi*35*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=(np.sin(ph)+.6*np.sin(2*ph)+.4*np.sin(3*ph))*np.sin(np.pi*t/d)**.7; add(lp(s,.35),t0,g)
def pat(t0,g=.3):
    n=int(.05*SR); add(lp(R.randn(n),.35)*env(n,.001,.012),t0,g)
out+=np.sin(2*np.pi*110*tt)*.003
# loop point: same rustle at the start and at TBACK
rustle(.1,.25,.3); rustle(TBACK+.1,.25,.3)
# digging in the pile
rustle(1.35,.5,.4); rustle(1.6,.3,.35)
# pull up candidate 1, compare, NOPE, toss
whoosh(1.85,.15,.3); nope(2.15,.4); whoosh(2.44,.3,.45)
# dig again
rustle(2.5,.3,.4); whoosh(2.72,.15,.3)
# cat: meow, leap, snatch, scamper
meow(2.55,.3,.35); whoosh(2.7,.3,.3); thump(3.05,.25,160)
add(bell(880,.1),2.88,.18)
for k in range(9): pat(3.1+k*.05,.3)
meow(3.2,.35,.3)
# dig, compare 3, NOPE, toss
rustle(3.3,.3,.4); whoosh(3.55,.15,.3); nope(3.95,.4); whoosh(4.0,.3,.45)
# the head scratch, the double take
rustle(4.1,.3,.3)
add(bell(660,.25),4.4,.2)
# WAIT... suspense: rising low tone
n=int(.5*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.cumsum(np.geomspace(180,260,n))/SR)*.25*np.hanning(n),4.55,1.)
# found it: little ding-ding
add(bell(1319,.4),4.95,.3); add(bell(1760,.5),5.05,.25)
# MISSION FAILED: sad descending trombone
for k,(f,d) in enumerate([(392,.22),(370,.22),(349,.22),(311,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; vib=1+(.02*np.sin(2*np.pi*6*t) if k==3 else 0); ph=2*np.pi*np.cumsum(f*vib*np.ones(n))/SR
    s=lp(np.sign(np.sin(ph))*.4+np.sin(ph),.25)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05); add(s,TM+k*.24,.4)
thump(TM,.4,70)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
