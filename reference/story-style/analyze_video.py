import cv2, numpy as np, sys, csv, os
from multiprocessing import Pool
def run(p):
    cap = cv2.VideoCapture(p); rows=[]; prev=None; prevg=None; n=0
    win = cv2.createHanningWindow((180,320), cv2.CV_32F)
    while True:
        ok, fr = cap.read()
        if not ok: break
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        sharp = cv2.Laplacian(g, cv2.CV_64F).var()
        sm = cv2.resize(fr, (180,320), interpolation=cv2.INTER_AREA)
        gs = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY)
        hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV)
        bright = float(gs.mean()); contrast=float(gs.std()); sat=float(hsv[...,1].mean()/255*100)
        b,gr,r = [float(sm[...,i].mean()) for i in range(3)]
        dx=dy=0.0; diff=0.0
        if prevg is not None:
            diff = float(cv2.absdiff(gs, prevg).mean())
            (sx, sy), resp = cv2.phaseCorrelate(prevg.astype(np.float32), gs.astype(np.float32), win)
            dx, dy = sx*4, sy*4   # back to 720x1280 px
        rows.append((n, round(bright,2), round(contrast,2), round(sat,2), round(r-b,2), round(sharp,1), round(diff,3), round(dx,2), round(dy,2)))
        prevg = gs; n+=1
    return os.path.basename(p), rows
if __name__=="__main__":
    files = sorted(f for f in os.listdir('/tmp/shorts') if f.endswith('.mp4'))
    with Pool(2) as pool:
        res = pool.map(run, ['/tmp/shorts/'+f for f in files])
    with open('frames.csv','w',newline='') as fh:
        w=csv.writer(fh); w.writerow(['video','frame','bright','contrast','sat','warm_rb','sharp','diff','dx','dy'])
        for name, rows in res:
            for r in rows: w.writerow([name[:-4]]+list(r))
    print(sum(len(r) for _,r in res), 'frames')
