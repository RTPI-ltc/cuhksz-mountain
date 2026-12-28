"""Reproject observed room details into the six C-wing panoramas.

Wall positions and camera poses are fitted to these observations. These are
image-space residuals, not a survey of floor levels or adjacency.
"""
from math import sin, cos, pi
import json
from panorama import SOURCE, Alignment, eye, values

def local(frame, u, v, rot):
    x, z, a = frame
    return (x+cos(a)*u-sin(a)*v, z+sin(a)*u+cos(a)*v, a+rot)

reg = Alignment()
b = values("streetscape", r"museFrame=\[%,%,%\]")
t = local(b, *values("muse-c", r"const pod=s=>room\(s,%,%,%\)"))
base, = values("residences", r"const g=site\(k,museFrame\),s=site\(k,museFrame,%\)")
level, = values("muse-c", r"const level=%,low")
head, = values("harmonia-rooms", r"e.bar\(a-\.05,b\+\.047,2.242\+rise,%\+rise")
panos = {0: 25412232, 207: 25412236, 208: 25412234, 209: 25188719, 210: 25188725, 211: 25188717}
data = (SOURCE / "muse-c.js").read_text(encoding="utf8")
rooms = data.split("const rooms=[", 1)[1].split("\n]", 1)[0].splitlines()
for line in rooms:
    if not line.strip():
        continue
    row = line.split(" //")[0].strip().rstrip(',').replace("'", '"')
    row = row.replace("pi/2", str(pi/2)).replace(",pi,", "," + str(pi) + ",")
    n, _, _, u, v, a, L, R, F, B, m, w, H = json.loads(row)
    lens = eye(panos[n], local(t, u, v, a), base + level)
    assert max(abs(lens[0]), abs(lens[1])) < .001

    def check(face, point, pixel, label):
        xy = tuple(round(k*512/(277 if n <= 208 else 306)) for k in pixel)
        reg.check((str(n) if n else 'D')+face+' '+label, lens, point, xy, face, 512)

    if n == 0:
        first, = values("muse-practice", r"id,%,F,R,F,\[\.665")
        for offset, x in [(0,39),(.665,78),(1.335,116),(2.55,191),(3.282,232)]:
            check('f', (first+offset,F,H-.074), (x,65), 'frame')
        check('r', (R-.067,F,.014), (28,210), 'wall bottom')
        check('l', (m-w/2+.046,B-.012,head), (90,101), 'hinge')
        check('l', (m-w/2+.046,B-.012,.017), (92,206), 'threshold')
    elif n in (207,208):
        left,right,header,x1,x2,y = {
            207: (-1.353,1.13,39,17,235,183), 208: (-1.314,.665,26,16,205,186)
        }[n]
        for x,px in [(left,x1),(right,x2)]:
            check('f',(x,F,1.051),(px,y),'rail')
            check('f',(x,F,2.694 if n==207 else 2.711),(px,header),'upper rail')
        for x,px in [(m+w/2,161 if n==207 else 51),(m-w/2,236 if n==207 else 121)]:
            check('b',(x,B,head),(px,75 if n==207 else 84),'door header')
            check('b',(x,B,.017),(px,246 if n==207 else 237),'door foot')
        if n == 207:
            check('l',(L+.056+.048,-.167,2.415),(150,62),'clock')
        else:
            check('b',(-.451,B-.058-.048,2.429),(171,77),'clock')
    elif n == 209:
        check('f',(L,F,.019),(44,209),'corner')
        left, = values('muse-dance',r'const front=plain\(s,L,F,%,F,H')
        check('f',(left,F,.019),(85,211),'deck door')
        check('f',(1.045,F,.211),(201,206),'sill')
        start, bay, bar = values('muse-dance',r"railWindow\(s,id,%,F,1\.045,F,\[%\],H,\.211,%")
        check('f',(start+bay,F,bar),(165,176),'rail')
        check('l',(L,2.361,H-.074),(47,86),'return')
        check('l',(L,-2.033,H-.074),(267,86),'casement')
        check('b',(2.129,2.952,.016),(56,228),'pier')
        check('b',(-1.541,2.991,.016),(244,234),'pier')
    elif n == 210:
        check('f',(L,F,.03),(11,239),'glazed corner')
        check('f',(1.904,F,H-.093),(277,68),'mirror lintel')
        check('b',(-1.477,B-.183,.013),(249,237),'recess')
        inner, outer, low, high = values('muse-dance',r"\[1\.432,%,%,4\.783\],H,\.18,%,false,%")
        check('l',(L,B-inner,high),(155,88),'cross rail')
        check('l',(L,B-outer,low),(199,187),'cross rail')
        check('r',(R,m-w/2,head),(220,124),'door frame')
        check('r',(R,m+w/2,.021),(258,208),'door foot')
        x,z = values('muse-dance',r'vertical\(s,%,%\)')
        check('f',(x,z,.017),(206,271),'barre foot')
    else:
        p, q = values('muse-play',r'const e=edge\(s,\[%,F\],\[%,F\]\)')
        check('f',(p,F+.2,.031),(83,203),'TV return')
        check('f',(q,F+.2,.031),(203,202),'TV return')
        check('f',(p+1.046,F+.239,1.823),(117,145),'screen')
        check('f',(p+2.763,F+.239,.781),(171,178),'screen')
        check('l',(L,m+w/2,head),(136,117),'door header')
        check('l',(L,m-w/2,head),(179,117),'door header')
        check('l',(L,B,.017),(52,218),'corner')
        check('r',(R,-.518,.196),(121,217),'sill')
        check('r',(R,B,H-.074),(239,91),'high transom')

reg.verify(5, 12)
