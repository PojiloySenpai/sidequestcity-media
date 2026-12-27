import numpy as np, wave
SR=44100; D=9.0; N=int(SR*D); out=np.zeros(N); tt=np.arange(N)/SR; R=np.random.RandomState(27)
TM,TBACK=5.0,8.0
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
def thump(t0,g=.6,f=90):
    n=int(.2*SR); t=np.arange(n)/SR; add(np.sin(2*np.pi*f*t*np.exp(-t*8))*np.exp(-t/.06)+lp(R.randn(n),.3)*np.exp(-t/.02)*.4,t0,g)
def rustle(t0,g=.4,d=.14):
    n=int(d*SR); x=R.randn(n); x=x-lp(x,.08); m=(R.rand(n//300+2)*1.0)[np.arange(n)//300]; add(x*m*env(n,.002,d*.5),t0,g)
def whoosh(t0,d=.12,g=.3):
    n=int(d*SR); x=R.randn(n); x=lp(x,.04)-lp(x,.004); add(x*np.sin(np.pi*np.arange(n)/n)*3,t0,g)
def beep(t0,f,d=.09,g=.25):
    n=int(d*SR); t=np.arange(n)/SR; add(np.sign(np.sin(2*np.pi*f*t))*.35*np.minimum(1,(d-t)/.02)+np.sin(2*np.pi*f*t)*.4,t0,g)
out+=np.sin(2*np.pi*120*tt)*.003
# loop point: same airport ding + hum at start and at TBACK
for b in (0,TBACK):
    add(bell(784,.35),b+.05,.2); add(bell(622,.45),b+.35,.2)
# nervous ticks while the display shows 23.6
for t0 in (.6,.9): beep(t0,900,.04,.12)
# three items: grab rustle, stuff thump, display beep (lower tone each time)
for k,(a,f) in enumerate([(1.3,660),(2.0,620),(2.7,580)]):
    rustle(a+.05,.3,.15); whoosh(a+.3,.12,.2); rustle(a+.55,.3,.1); thump(a+.62,.3,70); beep(a+.7,f,.12,.25)
# still over: low wrong buzzer
for t0 in (3.4,3.52): beep(t0,180,.1,.3)
# idea chime
for k,f in enumerate([660,880,1175]): add(bell(f,.3),3.9+.07*k,.18)
# jackets fly in: six whooshes + soft landings
for i in range(6): whoosh(4.2+.06*i,.3,.28); thump(4.45+.06*i,.22,120-8*i)
# 22.9 OK: rising bell + tick
for k,f in enumerate([523,659,784,988,1319]): add(bell(f,.25),4.75+.06*k,.2)
for k in range(8): add(bell(2093+110*k,.2),4.9+.05*k,.06)
# MISSION PASSED jingle
for k,(f,d) in enumerate([(523,.18),(659,.18),(784,.18),(1047,.7)]):
    n=int(d*SR); t=np.arange(n)/SR; s=lp(np.sign(np.sin(2*np.pi*f*t))*.35+np.sin(2*np.pi*f*t),.3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05); add(s,TM+.05+k*.19,.4)
add(bell(262,1.2),TM+.8,.2)
out*=np.minimum(1,(D-tt)/.2)
out/=np.max(np.abs(out))*1.08
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
