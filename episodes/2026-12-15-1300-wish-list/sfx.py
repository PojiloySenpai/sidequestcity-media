import numpy as np, wave, sys
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
T0,T1,TM=2.1,3.9,5.6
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
# winter wind bed
out+=lp(R.randn(N),.02)*6*np.interp(tt,[0,.3,D-.5,D],[0,.5,.4,0])*.25
# tense drone, rising to the cut
f=np.interp(tt,[0,1.2],[60,95]); ph=2*np.pi*np.cumsum(f)/SR; out+=(np.sin(ph)+.4*np.sin(2*ph))*np.interp(tt,[0,.15,1.15,1.25,D],[0,.14,.25,0,0])
# nervous heartbeat
for k in range(4):
    for o in (0,.16):
        n=int(.12*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*55*t)*env(n,.003,.05),.1+k*.3+o,.5)
# shovel wind-up creak + swing whoosh
n=int(.7*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.08)*np.sin(np.pi*t/.7)*2.2*np.linspace(.3,1,n),1.25,.35)
n=int(.2*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.25)*np.sin(np.pi*t/.2)*2.8,T0-.17,.7)
# THWACK + clang
n=int(.4*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(260,70,n)*t)*env(n,.001,.07)+.9*R.randn(n)*env(n,.001,.02),T0,1.0)
n=int(.9*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*740*t)+.6*np.sin(2*np.pi*1980*t)+.4*np.sin(2*np.pi*3300*t))*env(n,.001,.25),T0,.28)
# parcel whoosh across the whole flight, pitch drops (doppler-ish), sparkle trail
n=int((T1-T0)*SR); t=np.arange(n)/SR; sw=lp(R.randn(n),.12)*3*np.sin(np.pi*np.linspace(0,1,n)**.8); add(sw,T0,.32)
f=np.geomspace(1400,350,n); add(np.sin(2*np.pi*np.cumsum(f)/SR)*.25*np.sin(np.pi*np.linspace(0,1,n)),T0,.35)
notes=[1047,1175,1319,1568,1760,2093,2349,2637]
for k in range(34):
    tk=T0+.05+k/34*1.6; fq=notes[(k*3)%len(notes)]*(1+.002*R.randn()); n=int(.2*SR); t=np.arange(n)/SR
    add((np.sin(2*np.pi*fq*t)+.3*np.sin(2*np.pi*fq*2.76*t))*env(n,.001,.06),tk,.11)
# whistle of the fall just before the mat
n=int(.35*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.cumsum(np.geomspace(1500,600,n))/SR)*.2*np.sin(np.pi*t/.35),T1-.35,.35)
# soft THUNK on the mat + snow puff
n=int(.35*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(120,48,n)*t)*env(n,.002,.09)*1.2+lp(R.randn(n),.3)*env(n,.001,.05)*.9,T1,1.0)
n=int(.4*SR); add(lp(R.randn(n),.1)*env(n,.005,.14)*1.2,T1+.03,.4)
# porch light click + warm window glow chord
n=int(.05*SR); add(np.sign(np.sin(2*np.pi*900*np.arange(n)/SR))*env(n,.0005,.01),T1+.08,.35)
for fq in [262,330,392]: add(bell(fq,1.2),T1+.1,.08)
# the snowman's nod: two soft wood-blocks
for k,tn in enumerate([T1+.65+.45*k for k in range(2)]):
    n=int(.12*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*(520-60*k)*t)*env(n,.001,.03),tn,.35)
# socks pop out
for k in range(2):
    n=int(.15*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(300,900,n)*t)*env(n,.002,.05),T1+.22+.08*k,.35)
    n=int(.1*SR); add(lp(R.randn(n),.3)*env(n,.001,.03),T1+.22+.08*k+.9,.3)
# note paper crinkle
n=int(.25*SR); add(R.randn(n)*env(n,.01,.07)*np.interp(np.arange(n),[0,n],[1,.2])*.5,T1+.35,.35)
# mission jingle
for i,(f,dt,du) in enumerate([(392,0,.22),(523,.14,.22),(659,.28,.22),(784,.42,1.6)]): add(bell(f,du),TM+dt,.28)
for f in [523,659,784]: add(bell(f,1.6),TM+.42,.14)
for k in range(18):
    n=int(.06*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*R.uniform(4000,7000)*t)*env(n,.001,.02),TM+.4+k*.06,.12)
# loop-back sting at the cut to the face
n=int(.3*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(300,90,n)*t)*env(n,.002,.1),7.1,.3)
out*=np.minimum(1,(D-tt)/.4)
out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype(np.int16)
w=wave.open(sys.argv[1] if len(sys.argv)>1 else 'sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
