# fix.py lang them you part parts : retake clips that don't sound right, judged by sound and not spelling. Tries bare word, other punctuation, other speeds and a near-identical speaker.
from sup import *
import hashlib,subprocess,os
exec(open('build.py').read().split("def trim")[0].split("eng=")[0]) if 0 else None
lang,them,you,part,parts=sys.argv[1],*map(int,sys.argv[2:6]);O=R+f'clips/{lang}/'
def trim(x,r):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');k=np.where(e>.01)[0]
    if not len(k): return x[:0]
    x=x[max(0,k[0]-int(.04*r)):k[-1]+int(.12*r)].copy();n=min(int(.03*r),len(x)//4);x[-n:]*=np.linspace(1,0,n);x[:200]*=np.linspace(0,1,min(200,len(x)));p=np.abs(x);return x/np.sqrt((x[p>.02]**2).mean()+1e-9)*.13
NUM={'2':'δυο','3':'τρια','4':'τεσσερα','5':'πεντε','8':'οχτω','9':'εννια','10':'δεκα','12':'δωδεκα','13':'δεκατρια','20':'εικοσι','30':'τριαντα','50':'πενηντα'}
def snd(s):
    s=re.sub(r'\d+',lambda m:' '+NUM.get(m[0],m[0])+' ',s.lower());s=''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c));s=re.sub(r'[^\w]','',s).replace('ς','σ')
    if re.search('[a-z]',s):
        for a,b in (('th','δ'),('ch','χ'),('ps','ψ'),('ks','ξ')): s=s.replace(a,b)
        s=s.translate(str.maketrans('abvgdezikqlmnxoprstufyhcwj','αμβγδεζικκλμνξοπρστουιχκου'[:26].ljust(26,'ι')))
    for a,b in (('αι','ε'),('ει','ι'),('οι','ι'),('υι','ι'),('ου','U'),('αυ','αβ'),('ευ','εβ'),('η','ι'),('υ','ι'),('ω','ο'),('μπ','B'),('ντ','D'),('δ','δ'),('γκ','G'),('γγ','G'),('τζ','τσ'),('ξ','κσ'),('ψ','πσ')): s=s.replace(a,b)
    return re.sub(r'(.)\1','\\1',s)
sim=lambda a,b: difflib.SequenceMatcher(None,snd(a),snd(b)).ratio()
rows=[l.rstrip('\n').split('\t') for f in glob.glob(O+'log*.txt') for l in open(f)];rows=[r for r in rows if len(r)>4]
bad=[r for r in rows if float(r[0])<.93 and sim(r[4],r[3])<.86];print(len(rows),'clips',len(bad),'to redo',flush=True);eng=tts(2)
for i,(v,p,w,t,g) in enumerate(bad):
    if i%parts!=part: continue
    best=(sim(g,t),None,g);t0=re.sub(r'[,.;!]$','',t);main=you if w=='you' else them
    for txt,sid,sp in ((t0+'.',main,.8),(t0+'!',main,.9),(t0,main,.9),(t0+';',main,.85),(t0+'...',main,.85),('— '+t0+'.',main,.9),(t0+'.',0 if main==them else main,.85),(t0+'!',2 if main==them else main,.85)):
        x,r=say(eng,txt,lang,sid,sp,14);x=trim(x,r)
        if len(x)<.15*r or len(x)/r>1.2+.22*len(t): continue
        got=hear(x,r,lang);n=sim(got,t)
        if n>best[0]: best=(n,x,got)
        if n>=.95: break
    if best[1] is not None:
        f=O+hashlib.md5(t.encode()).hexdigest()[:16];sf.write(f+'.wav',np.clip(best[1],-.95,.95),44100);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.wav','-ar','24000','-ac','1','-b:a','40k','-write_xing','0','-id3v2_version','0',f+'.mp3'],check=True);os.remove(f+'.wav')
    print(f'{sim(g,t):.2f} > {best[0]:.2f}  {t} | {best[2].strip()}',flush=True)
