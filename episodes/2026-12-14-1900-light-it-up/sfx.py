import numpy as np, wave, sys
SR=44100; D=8.8; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(7)
TP,TB,TM=1.10,3.05,5.2
def add(s,t,g=1.):
    i=int(t*SR); j=min(N,i+len(s)); 
    if i<N: out[i:j]+=g*s[:j-i]
def env(n,a=.005,r=.1): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def lp(x,k=.05):
    y=np.zeros_like(x); a=0.
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
# winter wind bed, dips after blackout
wind=lp(R.randn(N),.02)*6*np.interp(tt,[0,.3,D-.5,D],[0,.5,.4,0]); out+=wind*.25
# suspense drone before the plug, rising
f=np.interp(tt,[0,TP],[55,80]); ph=2*np.pi*np.cumsum(f)/SR; out+=(np.sin(ph)+.4*np.sin(2*ph))*np.interp(tt,[0,.2,TP-.05,TP+.05,D],[0,.12,.22,0,0])
# plastic scrape wiggles while aiming
for tw in [.35,.72,.9]:
    n=int(.12*SR); add(lp(R.randn(n),.3)*env(n,.01,.05),tw,.5)
# plug clunk + zap
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(180,60,n)*t)*env(n,.001,.06)+.6*R.randn(n)*env(n,.001,.015),TP,1.0)
n=int(.35*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*(120+80*R.rand(n))*t))*R.randn(n)*.5*env(n,.002,.1),TP+.01,.5)
# power-up whoosh rising
n=int(1.3*SR); t=np.arange(n)/SR; f=np.geomspace(80,900,n); add((np.sin(2*np.pi*np.cumsum(f)/SR)*.5+lp(R.randn(n),.15)*2)*np.sin(np.pi*t/1.3)**1.5,TP+.05,.35)
# bulb tinks: an ascending sparkle as the wave goes
notes=[523,587,659,784,880,1047,1175,1319,1568,1760,2093]
for k in range(46):
    tk=TP+.06+k/46*1.2; fq=notes[min(len(notes)-1,int(k/46*len(notes)))]*(1+.003*R.randn()); n=int(.25*SR); t=np.arange(n)/SR
    add((np.sin(2*np.pi*fq*t)+.3*np.sin(2*np.pi*fq*2.76*t))*env(n,.001,.07),tk,.13)
# mains hum swelling while she admires it, cut at the bang
h=np.sin(2*np.pi*50*tt)+.5*np.sin(2*np.pi*100*tt)+.25*np.sign(np.sin(2*np.pi*150*tt)); out+=h*np.interp(tt,[0,TP+.3,2.4,TB-.02,TB,TB+.3,D],[0,0,.08,.16,0,.05,.05])
# transformer bang + crackle
n=int(1.4*SR); t=np.arange(n)/SR; s=R.randn(n)*np.exp(-t/.3)*.9+np.sin(2*np.pi*np.geomspace(70,30,n)*t)*np.exp(-t/.4)*1.2
for k in range(40):
    i=int(R.uniform(0,1.0)*SR); m=int(.03*SR); s[i:i+m]+=R.randn(m)*env(m,.001,.008)*.8
add(s,TB,1.0)
# the street dies: power-down thunks, each lower, plus lamp buzz-outs
for k,td in enumerate(np.linspace(TB+.2,TB+1.3,9)):
    n=int(.45*SR); t=np.arange(n)/SR; f0=300*(.92**k); add(np.sin(2*np.pi*np.cumsum(np.geomspace(f0,f0*.25,n))/SR)*env(n,.005,.15),td,.32)
    n=int(.12*SR); add(np.sign(np.sin(2*np.pi*120*np.arange(n)/SR))*env(n,.003,.04)*.3,td+.05,.6)
# mission jingle
def bell(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.2 for h in range(1,7)); return s*np.minimum(1,t/.02)*np.exp(-t/(dur*.6))
for i,(f,dt,du) in enumerate([(392,0,.22),(523,.14,.22),(659,.28,.22),(784,.42,1.6)]): add(bell(f,du),TM+dt,.28)
for f in [523,659,784]: add(bell(f,1.6),TM+.42,.14)
# sleigh-bell shimmer on the title
for k in range(18):
    n=int(.06*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*R.uniform(4000,7000)*t)*env(n,.001,.02),TM+.4+k*.06,.12)
out*=np.minimum(1,(D-tt)/.5)
out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype(np.int16)
w=wave.open(sys.argv[1] if len(sys.argv)>1 else 'sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
