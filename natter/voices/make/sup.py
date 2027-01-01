import sys,glob,re
import os;sys.path.insert(0,os.environ.get('PK','/tmp/claude-0/s/069785961334/scratchpad/rec/pk3'))
import sherpa_onnx as so,numpy as np,soundfile as sf,json,time
R='/tmp/claude-0/s/069785961334/scratchpad/rec/';d=glob.glob(R+'s3/*/')[0]
def tts(th=2):
    m=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin')
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m,num_threads=th)))
def say(t,text,lang,sid,speed=1.0,steps=8):
    g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':lang};a=t.generate(text,g);return np.array(a.samples,'f4'),a.sample_rate
w='/tmp/claude-0/s/069785961334/scratchpad/vox/m/sherpa-onnx-whisper-small/';C={}
def hear(x,r,l,th=2):
    k=C.setdefault(l,so.OfflineRecognizer.from_whisper(encoder=w+'small-encoder.int8.onnx',decoder=w+'small-decoder.int8.onnx',tokens=w+'small-tokens.txt',language=l,num_threads=th,tail_paddings=400))
    st=k.create_stream();st.accept_waveform(r,np.concatenate([np.zeros(r//3,'f4'),x,np.zeros(r,'f4')]));k.decode_stream(st);return st.result.text
import unicodedata,difflib
def norm(s): s=''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c)); return re.sub(r'[^\w]','',s)
def near(a,b): return difflib.SequenceMatcher(None,norm(a),norm(b)).ratio()
