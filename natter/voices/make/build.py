# build.py lang themSid youSid part parts : record every text, listen back, keep the clearest go. Resumes.
from sup import *
import os,subprocess,random
lang,them,you,part,parts=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
T=json.load(open(R+'texts.json'))[lang]['o'];O=R+f'clips/{lang}/';os.makedirs(O,exist_ok=True)
import hashlib
jobs=[(p,t,w) for p,l in T.items() for t,w in l];jobs=[j for i,j in enumerate(jobs) if i%parts==part]
eng=tts(2);log=open(O+f'log{part}.txt','a')
def trim(x,r):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');k=np.where(e>.01)[0]
    if not len(k): return x[:0]
    x=x[max(0,k[0]-int(.04*r)):k[-1]+int(.12*r)].copy();n=min(int(.03*r),len(x)//4);x[-n:]*=np.linspace(1,0,n);x[:200]*=np.linspace(0,1,min(200,len(x)));p=np.abs(x);return x/np.sqrt((x[p>.02]**2).mean()+1e-9)*.13
for p,t,w in jobs:
    f=O+hashlib.md5(t.encode()).hexdigest()[:16]
    if os.path.exists(f+'.mp3'): continue
    best=(-1,None,'');sid=you if w=='you' else them;txt=t.strip()
    if not re.search(r'[.!?;。？！।؟]$',txt): txt=re.sub(r'[,،、:]$','',txt)+('。' if lang in('ja','zh') else '।' if lang=='hi' else '.')
    for go in range(4 if w=='word' else 3):
        x,r=say(eng,txt,lang,sid,(.9,.85,.95,.8)[go],8 if go<2 else 12);x=trim(x,r)
        if len(x)<.15*r: continue
        got=hear(x,r,lang);n=near(got,t);dur=len(x)/r
        if dur>1.2+.22*len(t): n-=.3 # rambling
        if n>best[0]: best=(n,x,got)
        if n>=.93: break
    if best[1] is None: log.write(f'-1\t{p}\t{w}\t{t}\t\n');log.flush();continue
    sf.write(f+'.wav',np.clip(best[1],-.95,.95),44100)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.wav','-ar','24000','-ac','1','-b:a','40k','-write_xing','0','-id3v2_version','0',f+'.mp3'],check=True);os.remove(f+'.wav')
    log.write(f'{best[0]:.2f}\t{p}\t{w}\t{t}\t{best[2].strip()}\n');log.flush()
print('done')
