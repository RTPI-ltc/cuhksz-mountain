"""Check the B-wing panoramas and the exterior view of the north square.

The dots were read from the university gallery at the indicated image widths.
All distances reported here are image residuals on the same fitted views.
"""
from math import sin, cos, pi, hypot
import json
import re
from panorama import SOURCE, CARDS, Alignment, eye, values, to_frame

def local(frame, u, v, rot):
    x, z, a = frame
    return (x+cos(a)*u-sin(a)*v, z+sin(a)*u+cos(a)*v, a+rot)

reg = Alignment()
b = values("streetscape", r"museFrame=\[%,%,%\]")
t = local(b, *values("muse-b", r"const pod=s=>room\(s,%,%,%\)"))
base, = values("residences", r"const g=site\(k,museFrame\),s=site\(k,museFrame,%\)")
level, = values("muse-b", r",level=%,olive")
head, = values("harmonia-rooms", r"e.bar\(a-\.05,b\+\.047,2.242\+rise,%\+rise")
panos = {212: 25412245, 213: 25412243, 214: 25412237, 216: 25412238,
         218: 25412250, 0: 25412248, 219: 25412241}
data = (SOURCE / 'muse-b.js').read_text(encoding='utf8')
rooms = data.split("const rooms=[", 1)[1].split("\n]", 1)[0].splitlines()
for row in rooms:
    if not row.strip():
        continue
    row = row.split(" //")[0].strip().rstrip(',').replace("'", '"').replace("pi/2", str(pi/2))
    n, _, frame, u, v, yaw, *p = json.loads(row)
    lens = eye(panos[n], local(b if frame == 'b' else t, u, v, yaw), base+level)
    assert max(abs(lens[0]), abs(lens[1])) < .001

    def check(face, point, pixel, label, size=222):
        xy = tuple(round(k*512/size) for k in pixel)
        reg.check((str(n) if n else 'guest')+face+' '+label, lens, point, xy, face, 512)

    L, R, F, B, m, w, H = p
    if n == 212:
        y, = values("muse-study", r"post\(\(L\+R\)/2,-3\.159,R-L,\.037,\.18,%,")
        check('f', (L,-3.159,y), (49,158), 'step L')
        check('f', (R,-3.159,y), (170,158), 'step R')
        for x, u in [(-1.329,80), (-.688,93), (-.011,107), (1.295,132), (R,144)]:
            check('f', (x, F, H-.074), (u,89), 'window')
        raise_by, = values('muse-common', r"id==='B212'\?%:0")
        check('b', (m+w/2+.047,B-.097,head+raise_by), (126,42), 'door right')
        check('b', (m-w/2+.046,B-.012,2.242+raise_by), (209,53), 'near hinge')
    if n == 213:
        check('l', (L+.075, -1.856, 2.531), (119, 55), 'clock')
        check('l', (L+.324, F, H-.074), (148, 86), 'left jamb')
        check('r', (m+w/2+.047, B-.097, head), (33, 72), 'door right')
        check('r', (m-w/2-.05, B-.097, head), (77, 64), 'door left')
        check('f', (R-.12, -2.047, 1.624), (76, 107), 'board')
    if n == 214:
        angle, = values('muse-study', r'const angle=%,entry')
        def bay(x, z, h):
            return x*cos(angle)-z*sin(angle), x*sin(angle)+z*cos(angle), h
        check('b', bay(m+w/2+.047, B-.097, head), (158, 91), 'door right', 257)
        check('b', bay(m-w/2-.05, B-.097, head), (196, 93), 'door left', 257)
        check('l', bay(-2.836, -1.258, .011), (136, 190), 'short wall', 257)
        check('f', (1.759, -1.602, .017), (365, 452), 'column axis', 531)
    if n == 216:
        for x, y in [(-2.286, 65), (-.375, 106), (.322, 120), (1.726, 150), (R, 180)]:
            check('f', (x, F, H-.074), (y, 87), 'window')
        check('r', (R, m-w/2, head), (127, 86), 'door')
    if n == 218:
        check('b', (m-w/2, B, head), (109, 108), 'near door', 266)
        check('b', (m+w/2, B, head), (76, 108), 'far door', 266)
        check('b', (-2.301, B, H-.074), (201, 99), 'hall glass', 266)
        check('b', (-.013, .886, .884), (136, 230), 'pocket', 266)
        check('f', (-.474, -1.694, .638), (96, 201), 'tea table', 266)
    if not n:
        check('b', (m+w/2, B, head), (111, 92), 'door right', 274)
        check('b', (m-w/2, B, head), (170, 92), 'door left', 274)
        for z, x in [(.55, 44), (.119, 116), (-.764, 251)]:
            check('l', (L, z, 2.332), (x, 11), 'door casing', 274)
        check('f', (.649, F, 1.196), (158, 147), 'rail', 274)
    if n == 219:
        check('b', (R-.857, B-.171, .097), (154, 205), 'mirror right', 337)
        check('b', (L+1.273, B-.171, .097), (309, 205), 'mirror left', 337)
        check('f', (L+2.316, F+.162, 2.358), (116, 154), 'screen L', 337)
        check('f', (L+5.61, F+.162, 2.358), (177, 154), 'screen R', 337)
        check('f', (-1.908, -4.283, 2.405), (103, 140), 'projector', 337)
        check('l', (L, m+w/2, .026), (55, 209), 'veranda', 337)
        check('l', (L, m-w/2, .026), (95, 209), 'veranda', 337)

reg.verify(6, 17)

# image038 is a perspective photo rather than one of the square cube faces.
# Check both roof heights and the joint band from a single camera.
atlas = re.search(r"photograph\('mbplaza'.+?\[([-\d.,]+)\],3793/2896,([\d.]+)\)", CARDS, re.S)
camera = to_frame(map(float, atlas[1].split(',')), b, base)
fov = float(atlas[2])
wing = (SOURCE / 'muse-b.js').read_text(encoding='utf8')
P = json.loads(wing.split('upperOutline=', 1)[1].split('\n', 1)[0].replace('[-.', '[-0.'))
model = (SOURCE / 'residences.js').read_text(encoding='utf8')
C = json.loads(model.split('upperOutline:', 1)[1].lstrip().split('\n', 1)[0].strip())
hb, = values('residences', r"B\?%:30.91")
hc, = values('residences', r"const high=%")
band, = values('muse-b', r"linkTop=%")
reg = Alignment()

def bay(label, start, end, top, depth, roof, deck):
    dx, dz = end[0]-start[0], end[1]-start[1]
    scale = depth/hypot(dx, dz)
    for i, (u, v) in enumerate((start, end)):
        for y, pixels in [(top, roof), (band, deck)]:
            p = (u-dz*scale, v+dx*scale, y)
            xy = tuple(round(t*512/790) for t in pixels[i])
            reg.check(label + (' roof' if y == top else ' band') + str(i), camera, p,
                      xy, 'f', 512, 3793/2896, fov)

bay('B', P[1], P[2], hb, 1.56, [(64, 174), (398, 173)], [(31, 403), (403, 403)])
bay('C', C[3], C[4], hc+.313, .173, [(525, 152), (669, 152)], [(548, 402), (708, 402)])
reg.verify(9, 19)
