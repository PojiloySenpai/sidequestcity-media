import numpy as np, wave
SR=44100; D=9.4; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(11)
TM,TBACK,DOOR=4.9,8.4,3.0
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
def brass(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*h*t)/h**1.2 for h in range(1,7)); return s*np.minimum(1,t/.02)*np.exp(-t/(dur*.6))
def keys(t0,g=.5):  # jingling keys: bright metallic clinks
    for k in range(9):
        f=R.uniform(3000,6500); n=int(.09*SR); t=np.arange(n)/SR
        add(np.sin(2*np.pi*f*t)*env(n,.001,.03),t0+k*.055+R.uniform(0,.02),g*R.uniform(.5,1))
# room tone
out+=(np.sin(2*np.pi*120*tt)*.5)*.012
# keys at the very start and at the loop point (identical, seamless loop)
keys(.12,.55); keys(TBACK+.12,.55)
# gasp slide
n=int(.35*SR); t=np.arange(n)/SR; fr=np.geomspace(500,260,n); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.35)*.3,.55,.45)
# footsteps for each sprint (1.3-1.45 / 1.85-2.2 / 2.4-2.9)
for a,b in [(1.3,1.5),(1.8,2.15),(2.4,2.9),(3.2,3.55)]:
    for tf in np.arange(a,b,.15):
        n=int(.07*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.3)*env(n,.002,.02),tf,.4)
# wrong-spot buzzers (couch, plant) and a hopeful ding (book)
for tp in [1.5,2.2]:
    n=int(.3*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*140*t))*.3*np.minimum(1,(.3-t)/.05),tp,.5)
add(bell(1319,.35),2.97,.45); add(bell(1760,.4),3.05,.35)
# slide into book: soft paper whoosh + fwump
n=int(.25*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.25)*np.sin(np.pi*t/.25)*1.2,2.95,.4)
# tension: keys at the door, door creak, door swing
keys(2.55,.5)
n=int(.4*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*(380+120*t/.4)*t)*.4+lp(R.randn(n),.1)*.5)*np.sin(np.pi*t/.4),DOOR,.4)
# Dad's heavy steps
for tf in np.arange(3.25,3.95,.2):
    n=int(.09*SR); t=np.arange(n)/SR; add((np.sin(2*np.pi*70*t)+lp(R.randn(n),.2))*env(n,.002,.03),tf,.6)
# book pulled off shelf: scrape + thump
n=int(.2*SR); t=np.arange(n)/SR; add(lp(R.randn(n),.15)*np.sin(np.pi*t/.2),4.05,.5)
n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*np.geomspace(150,55,n)*t)*env(n,.002,.07),4.3,.8)
# proud sparkle arpeggio + "hm!" + bubble pop
for k,f in enumerate([1047,1319,1568,2093]): add(bell(f,.4),4.5+k*.07,.4)
add(bell(880,.15),4.6,.5)
# MISSION PASSED jingle
for f,dt,du in [(392,0,.22),(523,.14,.22),(659,.28,.22),(784,.42,1.4)]: add(brass(f,du),TM+dt,.28)
for f in [523,659,784]: add(brass(f,1.4),TM+.5,.14)
out*=np.minimum(1,(D-tt)/.15)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
