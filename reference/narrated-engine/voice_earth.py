import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k = Kokoro("k.onnx", "v.bin"); sr=24000
BL = k.get_voice_style("af_heart")*0.6 + k.get_voice_style("af_nicole")*0.4
S = [
 (1,"This man measured the entire Earth."),(1,"With a stick."),
 (2,"Two thousand years ago, he worked in Egypt's great library."),(2,"One day, he read about a well far to the south."),
 (3,"At noon on midsummer day, sunlight reached the very bottom."),(3,"No shadow."),
 (4,"But in Alexandria, on that same day, another stick cast a small shadow."),(4,"Just one fiftieth of a circle."),
 (5,"Travelers estimated the distance between the two cities at five thousand stadia."),(5,"He multiplied by fifty."),(5,"Two hundred fifty thousand stadia."),
 (6,"Depending on the stadion, his estimate landed close to the real size."),(6,"Two cities."),(6,"One stick."),(6,"One shadow."),(6,"And the whole Earth, measured."),
]
spell = lambda s: s.replace("1968","nineteen sixty-eight")
out=[]; t=0.0; words=[]; clips=[]
def piece(txt, beat, pause_after):
    global t
    a,_=k.create(spell(txt), voice=BL, speed=1.2, lang="en-us")
    d=len(a)/sr
    ws=txt.replace(",", " ,").split(); ws=[w for w in re.findall(r"[A-Za-z0-9']+[.,]?", txt)]
    wt=[max(2,len(re.sub(r'[^A-Za-z0-9]','',w))+ (3 if w[-1] in '.,' else 0)) for w in ws]
    # trim leading/trailing silence of clip for tighter sync
    thr=0.004; nz=np.where(np.abs(a)>thr)[0]; a=a[nz[0]:nz[-1]+1] if len(nz) else a; d=len(a)/sr
    tot=sum(wt); c=t
    for w,x in zip(ws,wt):
        words.append({"w":w.rstrip('.,'),"t0":round(c,3),"t1":round(c+d*x/tot,3),"beat":beat,"punct":w[-1] if w[-1] in '.,' else ""}); c+=d*x/tot
    clips.append((beat,t,t+d,txt))
    out.append(a); out.append(np.zeros(int(pause_after*sr),dtype=np.float32)); t+=d+pause_after
for i,(b,s) in enumerate(S):
    # split sentence at commas into clauses
    parts=[p.strip() for p in re.split(r'(?<=,)\s+', s)]
    for j,p in enumerate(parts):
        last=(j==len(parts)-1)
        nxt=S[i+1][0] if i+1<len(S) else None
        pa = (0.14 if not last else (0.45 if (nxt is not None and nxt!=b) else 0.24 if nxt is not None else 0.0))
        piece(p,b,pa)
audio=np.concatenate(out); sf.write("voice.wav", audio, sr)
beats={}
for b,a,z,txt in clips: beats.setdefault(b,[a,z]); beats[b][1]=z
json.dump({"words":words,"clips":[{"beat":b,"t0":round(a,3),"t1":round(z,3),"text":x} for b,a,z,x in clips],"beats":{str(b):[round(v[0],2),round(v[1],2)] for b,v in beats.items()},"total":round(t,3)}, open("voice.json","w"), indent=1)
print(round(t,2),"s;", len(words),"words"); print({b:[round(v[0],2),round(v[1],2)] for b,v in beats.items()})
