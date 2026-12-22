import numpy as np, wave
SR=44100; D=9.5; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(4)
T0,TM,TBACK=1.3,5.9,8.5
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
def squeak(t0,f0,f1,d,g=.4):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(f0,f1,n)*(1+.03*np.sin(2*np.pi*30*t)); ph=2*np.pi*np.cumsum(fr)/SR
    add((np.sin(ph)+.5*np.sin(2*ph))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.01),t0,g)
out+=np.sin(2*np.pi*90*tt)*.006
# store clock ticks accelerating; same tick at the loop point
tk=[T0]; 
while tk[-1]<4.75: tk.append(tk[-1]+max(.1,.45-.09*(tk[-1]-T0)))
for k,tc in enumerate(tk): beep(tc,700+k*35,.3,.05)
beep(.1,700,.3,.05); beep(TBACK+.1,700,.3,.05)
# jingle-bells-ish shop music under the sprint (own tune)
for k,f in enumerate([659,659,659,659,659,659,659,784,523,587,659]): add(bell(f,.14),T0+k*.16,.12)
# run steps
for tf in np.arange(1.5,2.75,.15): step(tf,.38)
for tf in np.arange(3.6,4.3,.13): step(tf,.38)
# grab: boing + squeak
squeak(2.95,300,900,.25,.4); squeak(3.15,500,1100,.12,.3)
# shutter rattle descending (noise bursts, slowly), accelerates down
n=int(3.3*SR); t=np.arange(n)/SR; rat=(np.sin(2*np.pi*22*t)>0)*lp(R.randn(n),.25); add(rat*.18,T0,1.)
# slide bear onto sill
n=int(.3*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.15)*np.sin(np.pi*t/.3),4.3,.35)
# CRUSH: shutter slam, squeaky death, motor buzz and stall
n=int(.25*SR); add(lp(R.randn(n),.5)*env(n,.001,.05),4.7,.9)
squeak(4.68,1300,250,.45,.5)
n=int(1.0*SR); t=np.arange(n)/SR; buz=np.sign(np.sin(2*np.pi*(110-60*t)*t))*.15*np.exp(-t/.5); add(buz,4.75,.6)
# tug squeaks
for k in range(4): squeak(4.95+k*.23,500+60*k,300,.15,.3)
# sign drop
n=int(.15*SR); add(lp(R.randn(n),.4)*env(n,.001,.03),4.9,.5)
# MISSION FAILED: descending wah
for k,(a,b,d) in enumerate([(311,294,.25),(294,277,.25),(277,233,.8)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+k*.27,.4)
add(bell(196,.6),TM+.9,.3)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
