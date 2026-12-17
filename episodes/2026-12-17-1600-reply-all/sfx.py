import numpy as np, wave
SR=44100; D=9.4; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(7)
T0,TOFF,TM,TBACK=1.3,3.35,4.75,8.4
PING=[1.5,1.8,2.1,2.4,2.7,3.0]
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
# office hum (stops at lights out, softer return)
hum=np.sin(2*np.pi*100*tt)*.5+np.sin(2*np.pi*200*tt)*.25
out+=hum*.035*np.where((tt<TOFF)|(tt>=TBACK),1,0)
# mail ping at the very start (and again at the loop point)
for tp in [.15,TBACK+.15]: add(bell(1319,.45),tp,.5); add(bell(1760,.5),tp+.1,.35)
# gasp-ish "oh no" slide
n=int(.4*SR); t=np.arange(n)/SR; fr=np.geomspace(400,180,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.4)*.35,.5,.45)
# SENT whoosh + click
n=int(.5*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.5)**1.5*1.3,T0-.05,.5); add(lp(R.randn(int(.03*SR)),.6)*1.5,T0,.7)
# sprint footsteps
for k,tf in enumerate(np.arange(T0+.1,TOFF-.1,.17)):
    n=int(.07*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.3)*env(n,.002,.02)*(1.1 if k%2 else .9),tf,.45)
# inbox dings (rising pitch per ping) + monitor whirr
for k,tp in enumerate(PING): add(bell(1047*2**(k/6),.35),tp,.5)
# lever clunk, power-down whine, thump
add(np.sin(2*np.pi*np.geomspace(120,50,int(.25*SR))*np.arange(int(.25*SR))/SR)*env(int(.25*SR),.002,.08)*1.2+lp(R.randn(int(.25*SR)),.2)*env(int(.25*SR),.002,.05),TOFF-.02,.9)
n=int(.9*SR); t=np.arange(n)/SR; fr=np.geomspace(900,40,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t/.4)*.5,TOFF,.5)
# phones buzz + pop per bubble
for i in range(5):
    tp=TOFF+.25+i*.15; n=int(.12*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*160*t))*.35*np.minimum(1,(.12-t)/.02),tp,.5)
    add(bell(880+60*i,.12),TOFF+.45+i*.15,.4)
# MISSION FAILED jingle: descending sad trombone
for k,(f,d) in enumerate([(392,.22),(370,.22),(349,.22),(311,.8)]):
    n=int(d*SR); t=np.arange(n)/SR; fr=f*(1+.015*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=lp(np.sign(np.sin(ph))*.5+np.sin(ph),.15)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05); add(s,TM+k*.24,.55)
add(bell(196,.5),TM,.35)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
