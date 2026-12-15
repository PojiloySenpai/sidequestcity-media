import numpy as np, wave
SR=44100; D=9.5; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(5)
TSQ,TPOP,TON,TCL,TM,TB=3.25,3.45,3.7,4.15,4.4,8.4
def add(s,t,g=1.):
    i=int(t*SR); j=min(N,i+len(s))
    if i<N: out[i:j]+=g*s[:j-i]
def env(n,a=.005,r=.1): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def lp(x,k=.05):
    y=np.zeros_like(x); a=0.
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
def bell(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.2 for h in range(1,7)); return s*np.minimum(1,t/.02)*np.exp(-t/(dur*.6))
# fridge hum + night room tone (stops when lights come on, back at the loop)
hum=np.sin(2*np.pi*100*tt)*.5+np.sin(2*np.pi*50*tt)*.4+lp(R.randn(N),.01)*3
out+=hum*.07*np.where((tt<TON)|(tt>=TB),1,.35)
# tense ticking clock
for k in range(int(TON/.5)):
    n=int(.03*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*(1900 if k%2 else 1500)*t)*env(n,.0005,.008),k*.5+.05,.22)
# low tension drone rising
f=np.interp(tt,[0,TSQ],[70,110]); ph=2*np.pi*np.cumsum(f)/SR; out+=(np.sin(ph)+.4*np.sin(2*ph))*np.interp(tt,[0,.2,TSQ-.05,TSQ,TSQ+.02,D],[0,.12,.22,0,0,0])
# shush breath at the start
n=int(.5*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.3)*np.sin(np.pi*t/.5)*1.2,.35,.35)
# tiptoe floor creaks, nervous
for k,tk in enumerate(np.arange(1.45,TSQ-.1,.31)):
    n=int(.22*SR); t=np.arange(n)/SR; fr=np.geomspace(180+30*(k%3),320+40*(k%2),n)
    add((np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR))*.5+lp(R.randn(n),.2))*env(n,.01,.07)*.6,tk,.35)
# hop over the basket: soft thump
n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(140,60,n)*t)*env(n,.002,.06),2.35,.5)
# squeak x2 + startle
for k,tt0 in enumerate([TSQ,TSQ+.1]):
    n=int(.12*SR); t=np.arange(n)/SR; fr=np.geomspace(1300,2600,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*env(n,.002,.05),tt0,.7)
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(300,900,n)*t)*np.sin(np.pi*t/.3)*.3,TSQ+.02,.5)
# dome pops (boing) and flies
n=int(.35*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.cumsum(np.geomspace(250,700,n)*(1+.1*np.sin(t*60)))/SR)*env(n,.002,.12),TPOP,.5)
n=int(.4*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.2)*np.sin(np.pi*t/.4)*1.5,TPOP,.25)
# light switch clack + fluorescent flash
n=int(.04*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*700*t))*env(n,.0005,.01),TON-.04,.5)
n=int(.5*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*120*t)*env(n,.003,.15)*.3+np.sin(2*np.pi*2400*t)*env(n,.001,.05)*.1,TON,1.0)
# CLANG: inharmonic metal bounces
for k,(tc,g) in enumerate([(TCL,1.0),(TCL+.2,.5),(TCL+.33,.3)]):
    n=int(1.1*SR); t=np.arange(n)/SR
    s=sum(np.sin(2*np.pi*f0*t)*a for f0,a in [(520,1),(1170,.8),(1730,.6),(2490,.5),(3340,.35)]); add(s*env(n,.001,.35 if k==0 else .18)*.5,tc,g)
add(R.randn(int(.05*SR))*env(int(.05*SR),.0005,.01),TCL,.6)
# MISSION FAILED: sad trombone
def sad(f0,f1,dur,g):
    n=int(dur*SR); t=np.arange(n)/SR; fr=np.geomspace(f0,f1,n)*(1+.015*np.sin(2*np.pi*5.5*t)); ph=2*np.pi*np.cumsum(fr)/SR
    s=(np.sign(np.sin(ph))*.5+np.sin(ph)+.5*np.sin(2*ph)); s=lp(s,.12)*np.minimum(1,t/.03)*np.minimum(1,(dur-t)/.05); return s*g
for k,(a,b,d) in enumerate([(311,294,.28),(294,277,.28),(277,262,.28),(262,196,.9)]):
    add(sad(a,b,d,.55),TM+k*.3,1.0)
# end: light off click and back to the dark hum
n=int(.04*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*600*t))*env(n,.0005,.01),TB,.5)
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(300,90,n)*t)*env(n,.002,.1),TB,.25)
out*=np.minimum(1,(D-tt)/.3)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('ok')
