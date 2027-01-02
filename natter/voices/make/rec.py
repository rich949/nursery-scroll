# Welsh needs the older sherpa-onnx (1.13.8): run it with PK set to where that's installed
# rec.py part parts lang... : record every line and word in each language, listen back, keep the clearest go. Picks up where it left off.
from sup import *
import os,subprocess,hashlib
part,parts=int(sys.argv[1]),int(sys.argv[2]);T=json.load(open(R+'texts.json'));eng={}
def sound(s,lang):
    if lang=='zh':
        sys.path.insert(0,R+'py');from pypinyin import lazy_pinyin;return ''.join(lazy_pinyin(re.sub(r'[^\w]','',s)))
    return norm(s)
def trim(x,r):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');k=np.where(e>.01)[0]
    if not len(k): return x[:0]
    x=x[max(0,k[0]-int(.04*r)):k[-1]+int(.12*r)].copy();n=min(int(.03*r),len(x)//4);x[-n:]*=np.linspace(1,0,n);x[:200]*=np.linspace(0,1,min(200,len(x)));p=np.abs(x);return x/np.sqrt((x[p>.02]**2).mean()+1e-9)*.13
def take(lang,txt,you,go):
    sp=(.9,.85,.95,.8,.9)[go]
    if lang in('zh','cy'):
        import zc
        if lang not in eng: eng[lang]=getattr(zc,lang)(1)
        x,r=zc.speak(eng[lang],txt,(50 if you else 47) if lang=='zh' else 0,sp*(1.05 if you else 1))
        if r!=24000: n=int(len(x)*24000/r);x=np.interp(np.arange(n)*r/24000,np.arange(len(x)),x).astype('f4');r=24000
        return x,r
    if 's' not in eng: eng['s']=tts(1)
    return say(eng['s'],txt,lang,5 if you else 4,sp,8 if go<2 else 14)
for lang in sys.argv[3:]:
    O=R+f'clips/{lang}/';os.makedirs(O,exist_ok=True);log=open(O+f'log{part}.txt','a');end={'ja':'。','zh':'。','hi':'।'}.get(lang,'.')
    per={'ja':.34,'zh':.5,'ko':.34}.get(lang,.22)
    for i,(t,w) in enumerate([(t,w) for l in T[lang]['o'].values() for t,w in l]):
        f=O+hashlib.md5(t.encode()).hexdigest()[:16]
        if i%parts!=part or os.path.exists(f+'.mp3'): continue
        best=(-1,None,'',1);bare=re.sub(r'[,،、:.]$','',t.strip());txt=bare if re.search(r'[!?;。？！।؟…]$',bare) else bare+end
        for go in range(5 if w=='word' else 4):
            x,r=take(lang,[txt,txt,txt,re.sub(r'[.。।]$','',txt)+('' if re.search('[?;？؟]',txt) else '!') if len(t)<16 else txt,txt][go],w=='you',go);x=trim(x,r)
            if len(x)<.15*r: continue
            got=hear(x,r,lang,1);n=difflib.SequenceMatcher(None,sound(got,lang),sound(t,lang)).ratio()
            if len(x)/r>1.2+per*len(t): n-=.5 # rambling
            if n>best[0]: best=(n,x,got,r)
            if n>=.93: break
        log.write(f'{best[0]:.2f}\t{w}\t{t}\t{best[2].strip()}\n');log.flush()
        if best[1] is None or best[0]<-.2: continue
        p=f+f'.{part}.wav';sf.write(p,np.clip(best[1],-.95,.95),best[3]);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ar','24000','-ac','1','-b:a','32k','-write_xing','0','-id3v2_version','0',f+'.tmp.mp3'],check=True);os.remove(p);os.replace(f+'.tmp.mp3',f+'.mp3')
    print('done',lang,flush=True)
