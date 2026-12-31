# pack.py lang : one script file of clips for each place, plus a list of which place each line is in
import json,sys,os,hashlib,base64,glob
lang=sys.argv[1];R='/tmp/claude-0/s/069785961334/scratchpad/rec/';D='/home/user/nursery-scroll/natter/voices/';os.makedirs(D+lang,exist_ok=True)
T=json.load(open(R+'texts.json'))[lang]['o'];where={};miss={};J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
for p,l in T.items():
    rows=[]
    for t,w in l:
        f=R+f'clips/{lang}/'+hashlib.md5(t.encode()).hexdigest()[:16]+'.mp3'
        if os.path.exists(f): rows.append(J(t)+':"'+base64.b64encode(open(f,'rb').read()).decode()+'"');where[t]=p
        else: miss.setdefault(p,[]).append(t)
    if rows: open(D+f'{lang}/{p}.js','w').write(f"VOICES['{lang}/{p}'] = {{\n"+',\n'.join(rows)+'\n};\n')
open(D+lang+'.js','w').write(f"VOICES['{lang}'] = {J(where)};\n")
print(lang,len(where),'clips; missing',{k:len(v) for k,v in miss.items()},sum(os.path.getsize(f) for f in glob.glob(D+lang+'/*.js'))//1024,'KB')
