# pack.py lang : join each place's clips into one file, with a list of where each starts
import json,sys,os,hashlib
lang=sys.argv[1];R='/tmp/claude-0/s/069785961334/scratchpad/rec/';D='/home/user/nursery-scroll/natter/voices/';os.makedirs(D+lang,exist_ok=True)
T=json.load(open(R+'texts.json'))[lang]['o'];out={};miss=[]
for p,l in T.items():
    b=b'';rows=[]
    for t,w in l:
        f=R+f'clips/{lang}/'+hashlib.md5(t.encode()).hexdigest()[:16]+'.mp3'
        if os.path.exists(f): d=open(f,'rb').read();rows.append([t,len(b),len(d)]);b+=d
        else: miss.append(t)
    if rows: out[p]=rows;open(D+f'{lang}/{p}.mp3','wb').write(b)
json.dump(out,open(D+lang+'.json','w'),ensure_ascii=False,separators=(',',':'))
print(lang,sum(map(len,out.values())),'clips',len(miss),'missing',sum(os.path.getsize(D+lang+'/'+f) for f in os.listdir(D+lang))//1024,'KB',os.path.getsize(D+lang+'.json')//1024,'KB list')
