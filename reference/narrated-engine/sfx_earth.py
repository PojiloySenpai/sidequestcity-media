import numpy as np, soundfile as sf, json
sr=44100; VO=json.load(open('voice.json')); W=VO['words']
T=round(VO['total']+1.6,1)
def f(w,b=None,last=False):
    c=[x for x in W if x['w'].strip(',.').lower()==w.lower() and (b is None or x['beat']==b)]; return (c[-1] if last else c[0])['t0']
NB=[0]+[min(x['t0'] for x in W if x['beat']==b)-.22 for b in range(2,7)]
y=np.zeros(int(T*sr)+sr); rng=np.random.default_rng(3)
def add(t,s,g=1.0):
    i=int(t*sr); s=s*g; y[i:i+len(s)]+=s[:len(y)-i]
def tone(fr,d,a=.3,att=.01,dec=3):
    t=np.arange(int(d*sr))/sr; e=np.minimum(t/att,1)*np.exp(-dec*t); return a*e*(np.sin(2*np.pi*fr*t)+.3*np.sin(4*np.pi*fr*t))
def noise(d,lo,hi,a=.2):
    n=rng.standard_normal(int(d*sr)); F=np.fft.rfft(n); fr=np.fft.rfftfreq(len(n),1/sr); F[(fr<lo)|(fr>hi)]=0; x=np.fft.irfft(F,len(n)); x/=np.abs(x).max()+1e-9
    t=np.linspace(0,1,len(x)); return a*x*np.sin(np.pi*t)
# music bed: soft pad Am-F-C-G, 4.7s per chord
ch=[(220,261.6,329.6),(174.6,220,261.6),(261.6,329.6,392),(196,246.9,293.7)]
t=np.arange(int((T+1)*sr))/sr; pad=np.zeros_like(t)
for k in range(int(T/4.7)+2):
    a0=k*4.7; fr=ch[k%4]
    m=(t>=a0)&(t<a0+5.2); e=np.minimum((t-a0)/1.2,1)*np.clip((a0+5.2-t)/1.2,0,1)
    for q in fr: pad+=m*e*.028*np.sin(2*np.pi*q*t)*(1+.15*np.sin(2*np.pi*.2*t))
pad*=np.clip((T-t)/1.5,0,1); y+=pad
for b in NB[1:]: add(b-.18,noise(.5,300,3000,.16))          # whooshes
add(f('stick',1),tone(1568,1.2,.22,.004,3.5))                  # ding
add(NB[1]+.05,noise(.7,2500,8000,.05))                        # papyrus
add(NB[2]+.4,noise(2.0,200,900,.05)*np.linspace(0,1,int(2.0*sr)))
sh=f('shadow',3); y[int((sh-.5)*sr):int((sh+.7)*sr)]*=.15      # silence on "No shadow"
for k in range(3): add(f('shadow',4)+k*.12,tone(2200,.06,.18,.001,60))   # tick
add(f('five'),tone(660,.5,.14,.005,6)); add(f('multiplied'),tone(880,.25,.18,.002,14))
add(f('Two',5),tone(523,.9,.18,.003,4)); add(f('Two',5),tone(784,.9,.14,.003,4))
for q in (392,494,587,784): add(f('measured',6)+.0,tone(q,2.6,.07,.05,1.3))
y=np.clip(y*1.0,-.95,.95); sf.write('sfx.wav',y[:int(T*sr)],sr); print('sfx',T)
