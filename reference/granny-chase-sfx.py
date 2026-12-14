import numpy as np, wave
SR=44100; D=9.9; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(3)
def add(s,t,g=1.):
    t=t+4.0; i=int(t*SR); j=min(N,i+len(s)); out[i:j]+=g*s[:j-i]
def env(n,a=.005,r=.1): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def lp(x,k=.05):
    y=np.zeros_like(x); a=0
    for i in range(0,len(x)): a+=k*(x[i]-a); y[i]=a
    return y
# engine: saw-ish with rising rpm, cut after 2.2 (handbrake)
rpm=np.interp(tt-4,[-4,-2.3,-2.2,-1.5,0,1.7,2.2,2.3,3,D],[60,75,45,70,72,75,80,40,30,25]); ph=2*np.pi*np.cumsum(rpm)/SR
eng=(np.sin(ph)+.5*np.sin(2*ph)+.3*np.sign(np.sin(3*ph)))*np.interp(tt-4,[-4,-3.8,2.2,2.6,D],[.0,.35,.35,.12,.08])
out+=eng
# siren wee-woo, gets louder, cuts at crash
sf=np.where((tt*2.2)%1<.5,960,720); sph=2*np.pi*np.cumsum(sf)/SR
out+=np.sin(sph)*np.interp(tt-4,[-4,1.5,2.7,2.8,D],[.10,.16,.18,0,0])
# bump at 1.72
n=int(.25*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*np.geomspace(120,45,n)*t)+.5*R.randn(n)*np.exp(-t/.02))*env(n,.001,.08),1.72,.9)
# screech 2.22-2.75
n=int(.6*SR); t=np.arange(n)/SR; scr=np.sin(2*np.pi*(2300+250*np.sin(2*np.pi*13*t))*t)+.4*R.randn(n)
add(scr*np.minimum(1,t/.03)*np.exp(-np.maximum(0,t-.4)/.08)*.45,2.22)
# drift screech + whooshes past traffic
n=int(1.0*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*(2100+300*np.sin(2*np.pi*11*t))*t)+.4*R.randn(n))*np.minimum(1,t/.03)*np.exp(-np.maximum(0,t-.6)/.12)*.4,-2.25)
for tp in [-4.6,-2.95,-.98]:
    n=int(.7*SR); t=np.arange(n)/SR; wh=lp(R.randn(n),.08)*np.sin(np.pi*t/.7)**2; add(wh*3.0,tp-.35); 
    m=int(.5*SR); u=np.arange(m)/SR; add(np.sign(np.sin(2*np.pi*np.where(u<.25,420,380)*u))*.18*env(m,.01,.3),tp+.05)
# crashes
for tc,g in [(2.76,1.0),(2.92,.9)]:
    n=int(.9*SR); t=np.arange(n)/SR; noise=R.randn(n)
    s=noise*np.exp(-t/.25)*.8+np.sin(2*np.pi*np.geomspace(90,35,n)*t)*np.exp(-t/.15)
    for k in range(12):  # glass/metal tinkles
        i=int(R.uniform(.02,.6)*SR); m=int(.08*SR); f=R.uniform(2500,6000); s[i:i+m]+=.3*np.sin(2*np.pi*f*np.arange(m)/SR)*env(m,.001,.02)
    add(s,tc,g)
# fruit bounces
for k in range(14):
    tb=2.85+R.uniform(0,1.6); n=int(.08*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*R.uniform(180,320)*t)*env(n,.001,.025),tb,.35)
# mission passed jingle at 2.97: bright brass-like chord arpeggio
def brass(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.2 for h in range(1,7)); return s*np.minimum(1,t/.02)*np.exp(-t/(dur*.6))
for i,(f,dt,du) in enumerate([(392,0,.22),(523,.14,.22),(659,.28,.22),(784,.42,1.6)]):
    add(brass(f,du),2.97+dt,.28)
for f in [523,659,784]: add(brass(f,1.6),3.39,.14)
out*=np.minimum(1,(D-tt)/.5)
out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype(np.int16)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
