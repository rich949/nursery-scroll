# Our own alphabet, drawn for this game: infant letter shapes cut in straight strokes, like the pictures.
import math,sys
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
from shapely import affinity
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
def wob(a,b):
    q=math.sin(a*12.9898+b*78.233)*43758.5453; return q-math.floor(q)-.5
class Cut:
    def __init__(s,W,thin,flare): s.W=W;s.thin=thin;s.flare=flare
    def stroke(s,pts,w0=1,w1=None,closed=False):
        w1=w0 if w1 is None else w1;w0=1+(w0-1)*s.flare;w1=1+(w1-1)*s.flare;parts=[];n=len(pts)
        ws=[s.W*(w0+(w1-w0)*i/max(1,n-1)) for i in range(n)]
        for i in range(n-1):
            (x,y),(u,v)=pts[i],pts[i+1];d=math.hypot(u-x,v-y) or 1;nx,ny=-(v-y)/d,(u-x)/d;f=1-s.thin*((u-x)/d)**2;a,b=ws[i]/2*f,ws[i+1]/2*f
            parts.append(Polygon([(x+nx*a,y+ny*a),(u+nx*b,v+ny*b),(u-nx*b,v-ny*b),(x-nx*a,y-ny*a)]).buffer(.01))
        for i in range(n):
            if 0<i<n-1 or closed: parts.append(Point(pts[i]).buffer(ws[i]/2*(1-s.thin)*.99,quad_segs=4))
        return unary_union(parts)
def arc(cx,cy,rx,ry,a,b,n=14): return [(cx+math.cos(math.radians(a+(b-a)*i/n))*rx,cy+math.sin(math.radians(a+(b-a)*i/n))*ry) for i in range(n+1)]
def build(W,name,facet,jit,out,wide,thin=0,flare=1,alt=False,track=0):
    K=Cut(W,thin,flare);S=K.stroke;h=W/2
    XH,CAP,ASC,DSC=505,700,745,-205
    b,t,c,a,d=h,XH-h,CAP-h,ASC,DSC+h
    m=(b+t)/2; ry=(t-b)/2; rx=ry*.98+wide
    def bowl(x0=h,sq=1): cx=x0+rx; return S(arc(cx,m,rx,ry,90,450,22),closed=True),cx
    def leaf(x,y,r=1):  # a little leaf where other alphabets have a round dot
        q=max(W*.8,84)*r; return Polygon([(x-q*.6,y-q*.42),(x-q*.52,y+q*.3),(x+q*.3,y+q*.62),(x+q*.62,y+q*.46),(x+q*.5,y-q*.3),(x-q*.12,y-q*.6)])
    G={}
    def g(ch,shape,l='s',r='s'): G[ch]=(shape if not isinstance(shape,list) else unary_union(shape),l,r)
    o,cx=bowl(); R=h+2*rx
    g('o',o,'r','r')
    g('a',[o,S([(R,XH),(R+4,0)],1.02,1.1)],'r','s')
    g('d',[o,S([(R,a),(R+3,0)],.96,1.1)],'r','s')
    g('q',[o,S([(R,XH),(R,DSC+10),(R+W*.55,DSC+W*.55)],1.05,.8)],'r','d')
    g('g',[o,S([(R,XH),(R,40),(R-10,-70)]+arc(cx,d+75,rx-6,80,0,-150,8),1.02,.82)],'r','s')
    L=h
    g('b',[o,S([(L,a),(L-3,0)],.96,1.08)],'s','r'); g('p',[o,S([(L,XH),(L-2,DSC)],1,1.08)],'s','r')
    g('c',S(arc(cx,m,rx,ry,48,312,18),.92,.96),'r','d')
    g('e',[S([(h+W*.2,m-4),(R,m+8)],.72),S(arc(cx,m,rx,ry,2,318,20),1,.94)],'r','r')
    nx=h+rx*1.72
    def arch(x0,x1,foot=0): r=(x1-x0)/2; return [(x0,b+ry*.9)]+arc((x0+x1)/2,t-r*.62,r,r*.62+0,180,0,10)+[(x1,foot)]
    g('n',[S([(L,XH),(L-2,0)],1,1.08),S(arch(L,nx),.86,1.08)]); g('h',[S([(L,a),(L-2,0)],.96,1.08),S(arch(L,nx),.86,1.08)])
    mw=h+rx*1.42; g('m',[S([(L,XH),(L-2,0)],1,1.06),S(arch(L,mw),.84,1.04),S(arch(mw,2*mw-L),.84,1.06)])
    g('r',[S([(L,XH),(L-2,0)],1,1.08),S([(L,b+ry*.9)]+arc(L+rx*.72,t-rx*.42,rx*.72,rx*.44,178,52,8),.84,.98)],'s','d')
    ub=lambda x0,x1:[(x0,XH)]+arc((x0+x1)/2,b+(x1-x0)/2*.62,(x1-x0)/2,(x1-x0)/2*.62,180,360,10)
    g('u',[S(ub(L,nx)+[(nx,XH*.6)],1.06,.84),S([(nx,XH),(nx+3,0)],1,1.08)])
    tail=lambda x,top,w0=.96:S([(x,top),(x,b+62)]+arc(x+66,b+62,66,62,180,285,6),w0,.86)
    dt=XH+max(W*.74,95); g('i',[S([(L,XH),(L-2,0)],1,1.08),leaf(L,dt)]); g('l',tail(L,a),'s','d')
    jx=h+70; g('j',[S([(jx,XH),(jx,-40)]+arc(jx-85,d+72,85,74,0,-100,7),1,.82),leaf(jx,dt)],'d','s')
    g('t',[tail(h+50,XH+150,.92),S([(0,t+6),(h+50+120+h*.5,t+14)],.8,.9)],'d','d')
    g('f',[S(arc(h+50+105,ASC-h*.9-88,105,88,72,180,8)+[(h+48,0)],.86,1.08),S([(0,t+6),(h+50+110+h*.3,t+14)],.8,.9)],'d','d')
    kx=h+rx*1.62; g('k',[S([(L,a),(L-2,0)],.96,1.08),S([(kx,XH-h*.35),(L+h*.5,m-20)],.94,.84),S([(L+W*.72,m+18),(kx+18,h*.35)],.86,1.02)],'s','d')
    v=h+rx*1.72; g('v',[S([(h*.55,XH),(v/2+h*.3,h*.55)],1.06,.9),S([(v,XH),(v/2+h*.3,h*.55)],.94,.9),Polygon([(v/2+h*.3-h*.8,0),(v/2+h*.3+h*.8,0),(v/2+h*.3,W)])],'d','d')
    q=rx*1.22; g('w',[S([(h*.55,XH),(h*.55+q*.62,h*.5)],1.04,.88),S([(h*.55+q*.62,h*.5),(h*.55+q*1.24,XH*.86)],.84,.84),S([(h*.55+q*1.24,XH*.86),(h*.55+q*1.86,h*.5)],.84,.88),S([(h*.55+q*1.86,h*.5),(h*.55+q*2.48,XH)],.88,1)],'d','d')
    g('x',[S([(h*.6,XH-h*.3),(v,h*.3)],1.04,1.06),S([(v-6,XH-h*.3),(h*.5,h*.3)],.92,.98)],'d','d')
    g('y',[S([(h*.55,XH),(v/2+h*.5,h*.5)],1.04,.9),S([(v+4,XH),(h*.9,DSC+6)],.96,1.02)],'d','d')
    g('z',[S([(h*.5,t),(v-8,t+5)],.94),S([(v-h*.9,t),(h*1.1,b)],.9),S([(h*.4,b-3),(v+4,b)],.98)],'d','d')
    sr=ry/2; sx=h+rx*.78; g('s',S(arc(sx,t-sr,rx*.78,sr,42,255,10)+arc(sx,b+sr,rx*.8,sr,75,-138,10),.9,.94),'r','r')
    # capitals
    cw=wide; M=(b+c)/2;CR=(c-b)/2; ox=CR*.84+cw
    O=S(arc(h+ox,M,ox,CR,90,450,24),closed=True); g('O',O,'r','r'); g('Q',[O,S([(h+ox*1.15,b+ox*.5),(h+ox*2+10,-h*.3)],.9)],'r','d')
    g('C',S(arc(h+ox,M,ox,CR,50,312,18),.94,.98),'r','d'); g('G',[S(arc(h+ox,M,ox,CR,50,348,20),.94),S([(h+ox*1.12,M-24),(h+ox*2+h*.1,M-20)],.84),S([(h+ox*1.94,M-20),(h+ox*1.94,0)],.94)],'r','s')
    Hh=h+CR*1.46+cw; St=lambda x,w=1.04:S([(x,CAP),(x-1,0)],.98,w)
    g('H',[St(L),St(Hh),S([(L,M+6),(Hh,M+14)],.84)]); g('I',St(L)); g('T',[S([(0,c),(h*2+CR*1.34,c+6)],.94),S([(h+CR*.67,c),(h+CR*.67,0)],1,1.08)],'d','d')
    Ew=h+CR*1.16+cw; g('L',[St(L),S([(L,b),(Ew,b+4)],.96,.9)],'s','d'); g('E',[St(L),S([(L,b),(Ew+8,b+4)],.94,.9),S([(L,M+10),(Ew-26,M+14)],.84),S([(L,c),(Ew,c+5)],.94,.9)],'s','d'); g('F',[St(L),S([(L,M-4),(Ew-26,M)],.84),S([(L,c),(Ew,c+5)],.94,.9)],'s','d')
    pr=(c-M+10)/2; pw=CR*.96+cw
    def lobe(y0,y1,w): r=(y1-y0)/2; return [(L,y1)]+[(L+w-r*.9,y1)]+arc(L+w-r*.9,(y0+y1)/2,r*.95,r,88,-88,8)+[(L,y0)]
    g('P',[St(L),S(lobe(M-20,c,pw+pr*.4),.92)],'s','r'); g('R',[St(L),S(lobe(M-4,c,pw+pr*.4),.92),S([(L+pw*.45,M-4),(Hh,h*.3)],.94,1.06)],'s','d')
    g('B',[St(L),S(lobe(M+10,c,pw+pr*.28),.9),S(lobe(b,M+10,pw+pr*.5),.94)],'s','r'); g('D',[St(L),S([(L,c),(L+CR*.42+cw*.5,c)]+arc(L+CR*.42+cw*.5,M,CR*.98+cw*.4,CR,88,-88,14)+[(L,b)],.96)],'s','r')
    aw=CR*1.74+cw*1.4; g('A',[S([(aw/2+h*.5,CAP-h*.6),(h*.5,0)],.9,1.04),S([(aw/2+h*.5,CAP-h*.6),(aw+h*.5,0)],.9,1.08),S([(aw*.24+h*.5,b+CAP*.16),(aw*.78+h*.5,b+CAP*.16+4)],.78),Polygon([(aw/2+h*.5-h*.72,CAP),(aw/2+h*.5+h*.72,CAP),(aw/2+h*.5,CAP-W*1.2)])],'d','d')
    g('V',affinity.scale(unary_union([S([(aw/2+h*.5,CAP-h*.6),(h*.5,0)],.9,1),S([(aw/2+h*.5,CAP-h*.6),(aw+h*.5,0)],.9,1),Polygon([(aw/2+h*.5-h*.72,CAP),(aw/2+h*.5+h*.72,CAP),(aw/2+h*.5,CAP-W*1.2)])]),1,-1,origin=(0,CAP/2)),'d','d')
    wq=CR*.74+cw*.5; g('W',[S([(h*.5,CAP),(h*.5+wq,h*.5)],1.02,.9),S([(h*.5+wq,h*.5),(h*.5+wq*2,CAP*.84)],.84),S([(h*.5+wq*2,CAP*.84),(h*.5+wq*3,h*.5)],.84),S([(h*.5+wq*3,h*.5),(h*.5+wq*4,CAP)],.9,1)],'d','d')
    Mw=h+CR*1.9+cw*1.4; g('M',[St(L),St(Mw),S([(L+4,CAP-h*.5),((L+Mw)/2,b+CAP*.2)],.88),S([(Mw-4,CAP-h*.5),((L+Mw)/2,b+CAP*.2)],.88)]); g('N',[St(L,.98),St(Hh+10,.98),S([(L,CAP-h*.5),(Hh+10,h*.5)],.96)])
    g('U',S([(L,CAP)]+arc((L+Hh)/2,b+(Hh-L)*.44,(Hh-L)/2,(Hh-L)*.44,180,360,12)+[(Hh,CAP)],1.02,1)); g('J',S([(h+CR*1.02,CAP),(h+CR*1.02,b+CR*.5)]+arc(h+CR*.5,b+CR*.5,CR*.52,CR*.5,0,-155,9),1.02,.9),'d','s')
    g('K',[St(L),S([(Hh,CAP-h*.3),(L+h*.4,M-40)],.94,.86),S([(L+W*.8,M+10),(Hh+16,h*.3)],.9,1.06)],'s','d'); g('X',[S([(h*.6,CAP-h*.3),(Hh,h*.3)],1.02,1.06),S([(Hh-6,CAP-h*.3),(h*.5,h*.3)],.94,1)],'d','d')
    g('Y',[S([(h*.5,CAP-h*.2),(aw/2,M-10)],1,.92),S([(aw,CAP-h*.2),(aw/2,M-10)],.96,.92),S([(aw/2,M+h*.4),(aw/2,0)],.98,1.06)],'d','d'); g('Z',[S([(h*.4,c),(Hh-8,c+5)],.94),S([(Hh-h*.9,c),(h*1.1,b)],.9),S([(h*.3,b-3),(Hh+4,b)],.98)],'d','d')
    g('S',S(arc(h+CR*.66,c-CR*.47,CR*.64+cw*.4,CR*.47,40,255,11)+arc(h+CR*.66,b+CR*.53,CR*.68+cw*.4,CR*.53,75,-142,11),.94,.98),'r','r')
    # numbers
    nr=CR*.62+cw*.8; g('0',S(arc(h+nr,M,nr,CR,90,450,22),closed=True),'r','r'); g('1',[S([(h+70,CAP),(h+69,0)],1,1.08),S([(h*.4,CAP-130),(h+60,CAP-h*.5)],.84)],'d','s')
    g('2',S(arc(h+nr,c-nr*.86,nr,nr*.86,160,-28,10)+[(h*.95,b),(h+nr*2.05,b+3)],.92,.98),'r','d'); g('3',[S(arc(h+nr*.9,c-CR*.47,nr*.9,CR*.47,150,-82,10),.9),S(arc(h+nr*.92,b+CR*.53,nr*.98,CR*.53,82,-150,11),.94)],'r','r')
    g('4',[S([(h+nr*1.15,CAP),(h*.7,b+CR*.52),(h+nr*2.25,b+CR*.54)],.9),S([(h+nr*1.5,M+70),(h+nr*1.5,0)],.96,1.06)],'d','d'); g('5',[S([(h+nr*1.9,c),(L+20,c-4),(L+8,M+6)],.92,.84),S([(L+8,M-6)]+arc(h+nr*.86,b+CR*.55,nr*1.02,CR*.57,112,-150,12),.84,.94)],'r','r')
    g('6',[S(arc(h+nr,b+CR*.54,nr,CR*.54,90,450,18),closed=True),S([(h+nr*1.62,CAP-h*.2),(h+nr*.5,M+60),(h+4,b+CR*.55)],.9)],'r','r'); g('7',[S([(h*.3,c),(h+nr*1.95,c+4)],.94),S([(h+nr*1.8,c),(h+nr*.66,0)],.94,1.06)],'d','d')
    g('8',[S(arc(h+nr,c-CR*.46,nr*.86,CR*.46,90,450,18),.9,closed=True),S(arc(h+nr,b+CR*.53,nr,CR*.53,90,450,18),.94,closed=True)],'r','r'); g('9',affinity.rotate(G['6'][0],180,origin=(h+nr,CAP/2)),'r','r')
    # marks
    dq=max(W*.62,54); pt=lambda x,y:leaf(x,y,.84)
    g('.',pt(dq*.55,dq*.5)); g(':',[pt(dq*.55,dq*.5),pt(dq*.55,XH-dq*.6)]); g(',',S([(dq*.8,dq*1),(dq*.35,-dq*1.2)],1,.82)); g(';',[S([(dq*.8,dq*1),(dq*.35,-dq*1.2)],1,.82),pt(dq*.7,XH-dq*.6)])
    ap=S([(dq*.75,CAP+30),(dq*.5,CAP-185)],1,.84); g("'",ap); g('"',[ap,affinity.translate(ap,W*.9+40,0)]); g('!',[S([(dq*.65,CAP),(dq*.58,230)],1.12,.76),pt(dq*.58,dq*.5)])
    g('?',[S(arc(h+nr*.86,c-nr*.72,nr*.86,nr*.74,165,-62,9)+[(h+nr*.84,M-20),(h+nr*.82,215)],.92,.84),pt(h+nr*.82,dq*.5)],'r','r'); g('-',S([(0,m),(210,m+5)],.9)); g('(',S(arc(h+230,CAP/2,230,CAP*.62,128,232,8),.84),'r','d'); g(')',S(arc(-60,CAP/2,230,CAP*.62,52,-52,8),.84),'d','r')
    g('/',S([(h*.4,-60),(300,CAP+40)],.82),'d','d'); g('+',[S([(0,m),(330,m)],.84),S([(165,m-165),(165,m+165)],.84)]); g('=',[S([(0,m+W*.62),(330,m+W*.62)],.76),S([(0,m-W*.62),(330,m-W*.62)],.76)]); xx=130; g('\u00d7',[S([(0,m-xx),(2*xx,m+xx)],.84),S([(0,m+xx),(2*xx,m-xx)],.84)])
    g('&',S([(h+nr*2.3,h*.3),(h+nr*.55,c-nr*.9)]+arc(h+nr*.98,c-nr*.62,nr*.52,nr*.6,200,-20,8)+[(h+nr*.5,M-70)]+arc(h+nr*.85,b+nr*.72,nr*.84,nr*.72,150,345,8),.84),'r','d')
    # knife: fewer corners, then a small slip of the hand
    glyphs={};order=['.notdef','space'];cm={32:'space'};met={'.notdef':(400,0),'space':(int(215+W*.22),0)};SB={'s':46+W*.1+track,'r':30+W*.06+track,'d':12+W*.03+track}
    def draw(shape,seed):
        p=shape.buffer(facet*.25,join_style=2).buffer(-facet*.25,join_style=2).simplify(facet,preserve_topology=True); pen=TTGlyphPen(None)
        for poly in (p.geoms if hasattr(p,'geoms') else [p]):
            if poly.area<260: continue
            for k,ring in enumerate([poly.exterior,*poly.interiors]):
                if k and Polygon(ring).area<700: continue
                pts=[(round(x+wob(x+seed,y)*jit),round(y+wob(y,x+seed)*jit)) for x,y in list(ring.coords)[:-1]]; area=sum(x0*y1-x1*y0 for (x0,y0),(x1,y1) in zip(pts,pts[1:]+pts[:1]))
                if (area>0)==(k==0): pts=pts[::-1]
                pen.moveTo(pts[0]); [pen.lineTo(q) for q in pts[1:]]; pen.closePath()
        return pen.glyph()
    shapes={}
    for ch,(sh,l,r) in G.items():
        x0,_,x1,_=sh.bounds; sh=affinity.translate(sh,SB[l]-x0,0); n=f'u{ord(ch):04X}'; order.append(n);cm[ord(ch)]=n; glyphs[n]=draw(sh,ord(ch)*1.7); met[n]=(round(x1-x0+SB[l]+SB[r]),round(glyphs[n].xMin if hasattr(glyphs[n],'xMin') else SB[l])); shapes[ch]=(sh,x1-x0+SB[l]+SB[r])
        if alt and ch.isalpha():
            z=wob(ord(ch)*3.1,7)*2; q=affinity.translate(affinity.rotate(sh,(1.9 if z>0 else -1.9)),0,11*z); nb=n+'.b'; glyphs[nb]=draw(q,ord(ch)*5.3+400); order.append(nb); met[nb]=(met[n][0],0)
    for src,dst in [("'",'\u2019'),("'",'\u2018'),('"','\u201c'),('"','\u201d'),('-','\u2011')]: cm[ord(dst)]=f'u{ord(src):04X}'
    e=TTGlyphPen(None); glyphs['.notdef']=e.glyph(); glyphs['space']=TTGlyphPen(None).glyph()
    fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cm); fb.setupGlyf(glyphs); gl=fb.font['glyf']; fb.setupHorizontalMetrics({n:(met[n][0],getattr(gl[n],'xMin',0) or 0) for n in order}); fb.setupHorizontalHeader(ascent=880,descent=-250); wt=900 if W>110 else 400
    fb.setupNameTable({'familyName':'Nature Walk Cut','styleName':'Black' if wt==900 else 'Regular','fullName':name,'psName':name.replace(' ',''),'version':'Version 1.0','description':'Drawn for The Nature Walk'}); fb.setupOS2(sTypoAscender=880,sTypoDescender=-250,usWinAscent=900,usWinDescent=260,usWeightClass=wt,sxHeight=XH,sCapHeight=CAP); fb.setupPost()
    # spacing between pairs, by measuring the white gap
    def prof(sh,side):
        o=[]
        for i in range(12):
            y=-150+i*78; 
            from shapely.geometry import box
            s=sh.intersection(box(-500,y,3000,y+40)); o.append(None if s.is_empty else (s.bounds[0] if side=='l' else s.bounds[2]))
        return o
    import string
    left={c:prof(shapes[c][0],'l') for c in shapes};right={c:[None if v is None else shapes[c][1]-v for v in prof(shapes[c][0],'r')] for c in shapes}; want=(SB['s']*2)*.98; rule=[]
    for p in string.ascii_letters:
        for q in string.ascii_letters+".,'?!":
            g1=[min(x if x is not None else 150,150)+min(y if y is not None else 150,150) for x,y in zip(right[p],left[q]) if (x is not None or y is not None)]; z=[x+y for x,y in zip(right[p],left[q]) if x is not None and y is not None]; near=min(z) if z else 200; av=sum(min(v,want*2.1) for v in g1)/len(g1); k=round((want*1.22-av)*.62); k=max(k,round(W*.2+22-near)); k=max(-95,min(30,k))
            if abs(k)>6: rule.append(f'enum pos [u{ord(p):04X} u{ord(p):04X}.b] [u{ord(q):04X}{f" u{ord(q):04X}.b" if q.isalpha() else str()}] {k};' if alt else f'pos u{ord(p):04X} u{ord(q):04X} {k};')
    al=[f'u{ord(c):04X}' for c in string.ascii_letters]
    addOpenTypeFeaturesFromString(fb.font,(f'lookup S {{ sub [{" ".join(al)}] by [{" ".join(a+".b" for a in al)}]; }} S;\nfeature calt {{ sub [{" ".join(al)}] [{" ".join(al)}]\' lookup S; }} calt;\n' if alt else '')+'feature kern {\n lookup K useExtension {\n'+'\n'.join(rule)+'\n} K;\n} kern;'); fb.font.flavor='woff2'; fb.save(out); print(name,len(order),len(rule))
d=sys.argv[1]; build(158,'Nature Walk Cut Black',17,7,d+'/cut-900.woff2',14,.2,2.3,True,2); build(91,'Nature Walk Cut',4,2,d+'/cut-400.woff2',14,.06,1,False,9); build(122,'Nature Walk Cut Bold',5,3,d+'/cut-700.woff2',14,.1,1,False,7)
