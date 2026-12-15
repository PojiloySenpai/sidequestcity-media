import numpy as np, wave, json
sr=44100; D=_W_TOTAL if False else 44.0
OB=[0,5.26,11.3,14.95,22.4,29.25,38.6]; import json as _j
_W=_j.load(open('/home/claude/story1/voice_new.json')); _wd=_W['words']
NS=[round(min(w['t0'] for w in _wd if w['beat']==b)-.22,2) for b in range(1,7)]+[round(_W['total']+1.5,1)]
SG=round([w['t0'] for w in _wd if w['w']=='worst'][-1]-.16,2)
def M(t):
    j=max(i for i in range(6) if t>=OB[i]) if t>=OB[0] else 0
    return NS[j]+(t-OB[j])*(NS[j+1]-NS[j])/(OB[j+1]-OB[j])
n=int(sr*D); rng=np.random.default_rng(7)
out=np.zeros(n)
def add(t,s,g=1.0,raw=False):
    t=t if raw else M(t); i=int(t*sr); s=s[:max(0,n-i)]; out[i:i+len(s)]+=s*g
def whoosh(d=.34):
    x=rng.standard_normal(int(sr*d)); k=np.hanning(len(x))
    f=np.cumsum(x); f-=np.convolve(f,np.ones(400)/400,'same'); return f/np.abs(f).max()*k
def thud(f0=120,d=.25):
    t=np.arange(int(sr*d))/sr; return np.sin(2*np.pi*f0*np.exp(-t*8)*t)*np.exp(-t*14)
def pop(f=900,d=.1):
    t=np.arange(int(sr*d))/sr; return np.sin(2*np.pi*(f+f*3*t)*t)*np.exp(-t*40)
def click(d=.03):
    x=rng.standard_normal(int(sr*d)); return x*np.exp(-np.arange(len(x))/sr*150)
for t in [5.0,11.05,14.7,22.15,29.0]: add(t,whoosh(),.5)
add(4.55,thud(),.5); add(6.2,thud(90),.45); add(10.5,click(.05),.7)
for t in [18.35+i*.62 for i in range(6)]: add(t,whoosh(.2),.2)
add(24.55,pop(500,.2),.3); add(26.3,click(.06),.6); add(28.0,whoosh(.25),.25)

for t in [29.8+ (i/90)**.8*4.3 for i in range(0,91,2)]: add(t,pop(700+int(rng.integers(0,500))),.12)
add(SG+.05,pop(1200,.15),.4,raw=True); add(SG+.05,thud(70,.4),.4,raw=True)
add(2.4,whoosh(.3),.4,raw=True)
for t in [2.6+i*.16 for i in range(12)]: add(t,pop(800+int(rng.integers(0,500))),.1,raw=True)
add(NS[0]-.19,whoosh(),.5,raw=True); add(SG+.4,click(.06),.7,raw=True); add(SG+.72,pop(500,.15),.5,raw=True)
# music bed: soft arpeggio
notes=[261.6,329.6,392,329.6,293.7,349.2,440,349.2]
for i in range(int(D/.3)):
    f=notes[(i//2)%8]*(1 if (i%2==0) else 2); t=np.arange(int(sr*.3))/sr
    add(i*.3,np.sin(2*np.pi*f*t)*np.exp(-t*7),.03,raw=True)
out/= max(1,np.abs(out).max()/0.9)
w=wave.open('sfx_new.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
