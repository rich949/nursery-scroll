# the two languages Supertonic doesn't speak: Mandarin with Kokoro, Welsh with Piper
from sup import *
V='/tmp/claude-0/s/069785961334/scratchpad/vox/m/'
def zh(th=1):
    k=V+'kokoro-multi-lang-v1_0/'
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=k+'model.onnx',voices=k+'voices.bin',tokens=k+'tokens.txt',data_dir=k+'espeak-ng-data',dict_dir=k+'dict',lexicon=k+'lexicon-us-en.txt,'+k+'lexicon-zh.txt'),num_threads=th),rule_fsts=','.join(k+f'{x}-zh.fst' for x in('phone','date','number'))))
def cy(th=1):
    k=V+'vits-piper-cy_GB-gwryw_gogleddol-medium/';m=glob.glob(k+'*.onnx')[0]
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=m,tokens=k+'tokens.txt',data_dir=k+'espeak-ng-data'),num_threads=th)))
def speak(t,text,sid,sp): a=t.generate(text,sid=sid,speed=sp);return np.array(a.samples,'f4'),a.sample_rate
if __name__=='__main__':
    T=json.load(open(R+'texts.json'));l=sys.argv[1];e={'zh':zh,'cy':cy}[l](2);print('speakers',e.num_speakers,e.sample_rate);tx=[t for x in T[l]['o'].values() for t,_ in x][7::120][:7]
    for sid in (range(45,53) if l=='zh' else [0]):
        q=time.time();cl=[speak(e,t if t[-1] in '.!?。？！' else t+('。' if l=='zh' else '.'),sid,.9) for t in tx];g=(time.time()-q)/len(tx);o=[hear(x,r,l) for x,r in cl];print(l,sid,'gen %.2f'%g,[round(near(a,t),2) for a,t in zip(o,tx)],(list(zip(tx,o)) if sid in (0,45) else ''),flush=True)
