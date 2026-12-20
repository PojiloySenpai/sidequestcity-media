import numpy as np, wave
SR=44100; D=9.5; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(9)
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
out+=np.sin(2*np.pi*100*tt)*.006
# countdown ticks, rising pitch; same tick at the loop point
for k,tc in enumerate([1.3,2.05,2.8,3.55,4.3]): beep(tc,700+k*140,.4)
beep(.1,700,.4); beep(TBACK+.1,700,.4)
# cheesy ad jingle under the countdown
for k,f in enumerate([523,659,784,659,523,659,784,1047]): add(bell(f,.16),T0+k*.26,.12)
# run
for tf in np.arange(1.5,3.55,.15): step(tf,.38)
n=int(.3*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.3),1.4,.25)
# dive whoosh + slide + grab click
n=int(.5*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.5)**1.5,3.6,.45)
n=int(.12*SR); add(lp(R.randn(n),.6)*env(n,.001,.03),4.35,.7)
# SKIP: button click, zap, victory ding
n=int(.04*SR); add(lp(R.randn(n),.6)*env(n,.001,.01),4.95,.9)
add(bell(1568,.3),5.0,.45); add(bell(2093,.5),5.1,.4)
# next ad loads: cheesy jingle again + descending sad slide
for k,f in enumerate([523,659,784,1047]): add(bell(f,.14),5.3+k*.1,.28)
n=int(.4*SR); t=np.arange(n)/SR; fr=np.geomspace(500,120,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.4)**.5*.3,5.5,.5)
# MISSION PASSED + deadpan wah
for k,(f,d) in enumerate([(392,.14),(494,.14),(587,.14),(784,.55)]): add(bell(f,d*4 if k==3 else d*3),TM+k*.13,.5)
for k,(a,b,d) in enumerate([(247,233,.22),(233,220,.22),(220,196,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=np.geomspace(a,b,n)*(1+.012*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+.75+k*.24,.3)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
