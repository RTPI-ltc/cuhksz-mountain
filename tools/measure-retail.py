"""Reproject VR 135 / 155 / 156 onto their original cube faces.
Distances use scale priors. These are photographic checks, not a survey.
Run python3 -B tools/measure-retail.py from the project root.
"""
from math import atan2, cos, sin, pi
from panorama import Alignment, eye, values

a, b, angle = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("retail-arcade", "const lg=%")
check = Alignment()


def camera(pano, module, turn):
    u, v, rise = values(module, r"\.\.\.s\.p\(%,%\),s\.angle[+]pi[^]]*],s\.y\(\)[+]%")
    if module != "print-arcade":
        U, V = values("retail-arcade", r"const pivot=\[%,%\]")
        u, v = U-u, V-v
        turn += pi
    return eye(pano, (a+u*cos(angle)-v*sin(angle),
                      b+u*sin(angle)+v*cos(angle), angle+turn), base+rise)


def pick(face, name, x, z, y, i, j):
    check.check(face+" "+name, cam, (x, z, y), (i, j), face, size)


size, cam = 406, camera(82486940, "salon", pi/2)
door, = values("salon", r"signLight=0x\w+,door=%")
w, h, p, q = values("salon", r"panes,door,%,%,\[\[%,door-\.858,4],\[door\+\.858,%,3]")
for sign, i, j in [(-1, 148, 117), (1, 282, 322)]:
    x = door+sign*w/2
    pick("f", "hinge bottom", x, 0, 0, i, 326)
    pick("f", "hinge top", x, 0, h, i, 130)
    pick("f", "open leaf bottom", x, w/2-.056, .013, j, 381)
    pick("f", "open leaf top", x, w/2-.056, h-.034, j, 98)
for x, i in [(p+(door-w/2-p)*.75, 50), (door+w/2+(q-door-w/2)/3, 373)]:
    for y, j in [(.019, 326), (h, 130), (1.012, 249)]:
        pick("f", "salon window", x, 0, y, i, j)
top, = values("salon", r"\[-\.207,\.074,3\.257,%]")
low, = values("salon", r"door\+\.769,%,2\.904")
pick("f", "lit sign top", door, .234, top, 218, 43)
pick("f", "sign bottom", door, .252, low, 218, 93)
u, v = values("salon", r"s\.p\(%,%\),s\.angle\+pi/2")
U, V = values("salon", r"s\.p\(%,%\),s\.angle-pi/2")
m, = values("salon", r"const xDoor=%")
span, H, l, r = values("salon", r"panes,xDoor,%,%,\[\[%,xDoor-\.84,3],\[xDoor\+\.84,%,3]")
glass, = values("salon", r"H=place\?%:h")
for x, i in [(l, 76), (m-span/2, 171), (m+span/2, 229), (r, 318)]:
    for y, j in [(0, 255), (H, 175), (glass, 157)]:
        pick("b", "yellow frame", V-v-x, u-U, y, i, j)
plants = values("salon", r"\[%,%,%,%,11\.623\]\)pot\(f,x,\.428\)")
for x, i in zip(plants, [76, 149, 267, 338]):
    pick("b", "planter", V-v-x, u-U-.428, .008, i, 256)

# Independent links to the two adjoining courtyards. These are not
# free-standing props: read the very same flight checked from 138l.
X0, Z0 = values("retail-arcade", r"const pivot=\[%,%\]")
UL, VL = values("teaching", r"for\(const \[i,u,v\] of \[\[0,%,%\]")
ax, az = values("teaching", r"const axis=Math.atan2\(%,%\)")
dx, dz = values("teaching", r"p\(x\+%,z\+%\)")
UL += 26+dx
VL += 19.4+dz
axis = atan2(ax, az)
start, centre, end = values("family-mart", r"const A=run\(%,%,h,%,")
rise, mid, outer = values("family-mart", r"const h=%,m=%,landing=%")
for x, bottom, height, rl, rr, j, k in [(start, rise, 1.152, 136, 154, 213, 204),
                                         (end, mid, mid+1.116, 131, 146, 196, 188)]:
    for z, i in [(centre*2-outer, rl), (outer, rr)]:
        a1 = UL+x*cos(axis)-z*sin(axis)
        b1 = VL+x*sin(axis)+z*cos(axis)
        for y, py in [(bottom, j), (height, k)]:
            pick("l", "FamilyMart stair", Z0-b1-v, u-X0+a1, y-.044, i, py)
p1, p2, p3, z, width = values("retail-arcade", r"for\(const x of \[%,%,%\]\){\s+post\(x,%,%,\.689")
for a1, i in [(p1+.5*width, 94), (p2-width/2, 158), (p2+width/2, 170), (p3-width/2, 231)]:
    pick("l", "court opening", z-v, u-a1, 0, i, 229)
p, q, end = values("quadrangle-shops", r"shutter=edge\(s,\[%,%\],\[%,")
pick("r", "sunken plaza disc", Z0-q-v, u-X0+p+.583*(end-p), 2.19, 216, 201)
a1, b1 = values("salon", r"pier=edge\(s,\[%,%\],")
pick("r", "grey pier", b1-v, u-a1, 0, 90, 279)
p, q = values("salon", r"mural=edge\(s,\[%,%\]")
pick("r", "blue mural", q-v, u-p, .016, 106, 222)
p, q = values("salon", r"sign=edge\(s,\[%,%\],\[365\.314")
pick("r", "24-hour flag", q-v, u-p+.448, 2.545, 173, 191)
p, q = values("uchiyama", r"s\.p\(%,%\)")
corner, = values("uchiyama", r"const bookCorner=%")
F, = values("uchiyama", r"R=6.811,F=%,B=")
jamb, = values("uchiyama", r"\[front,0,%\]")
pick("r", "bookstore white pier", q-F-v, u-corner+jamb/2, 0, 295, 224)
x, z, w, d = values("retail-arcade", r"cover\(%,%,%,%,\.004,")
for face, i, j, sx, sz in [("r", 247, 290, -1, 1), ("r", 263, 322, -1, -1),
                             ("r", 370, 322, 1, -1)]:
    pick(face, "inset hatch", z+sz*d/2-v, u-x+sx*w/2, -.04, i, j)

size, cam = 512, camera(82703767, "uchiyama", pi)
shelf, cafe = "uchiyama-books", "uchiyama-coffee"
m, n, r = values(shelf, r"post}=f,x=%,z=%,r=%,n=26")
h, t = values(shelf, r"band\(g,j,%,%,\.017\)")
# Lower rim, lower edge of the exhibition, upper edge at six azimuths.
for A, i, k, l, j in [(-.47, 36, 343, 195, 143), (-.08, 72, 356, 184, 132),
                       (.276, 137, 357, 184, 125), (.741, 232, 347, 191, 137),
                       (1.093, 278, 333, 198, 151), (1.528, 300, 319, 205, 172)]:
    for y, py in [(0, k), (h, l), (t, j)]:
        pick("f", "ring", m+r*sin(A), n+r*cos(A), y, i, py)
end, = values(shelf, r"bookWall\(edge\(f,\[%,-11\.091]")
offset, = values(shelf, r"const e=edge\(g\.l,\[a,%],\[b,\.421\]\)")
lo, hi = values(shelf, r"i,b=%,t=%,d=\.02")
for z, i, j, k in [(-3.43, 186, 209, 174), (-1.25, 267, 205, 166),
                    (.96, 361, 202, 159), (3.1, 469, 197, 150)]:
    pick("r", "book wall lower", end-offset, z, lo, i, j)
    pick("r", "book wall upper", end-offset, z, hi, i, k)
L, R, F, B, A, T = values("uchiyama", r"const L=%,R=%,F=%,B=%,A=%,T=%")
d, = values("uchiyama", r"const door=%,side=")
w, H = values("uchiyama", r"post}=f,w=%,H=%")
for x, i in [(d-w/2, 218), (d+w/2, 198)]:
    pick("l", "front door top", x, F, H, i, 232)
pick("l", "front door foot", d, F, 0, 208, 302)
x, front, back = values(cafe, r"run=edge\(f,\[%,%],\[1\.576,%]")
lo, hi = values(cafe, r"e\.bar\(0,e\.w,%,%,light")
for z, i, j, k in [(front, 188, 147, 92), (back, 287, 229, 215)]:
    pick("b", "cafe lamp bottom", x, z, lo, i, j)
    pick("b", "cafe lamp top", x, z, hi, i, k)
pick("b", "terrace foot", A, T, 0, 399, 289)
pick("b", "terrace head", A, T, 3.412, 399, 217)

turn, = values("print-arcade", r"s\.angle\+pi/2\+%\*pi/180")
size, cam = 512, camera(82486952, "print-arcade", pi/2+turn*pi/180)
source = "print-arcade"
front, h, t = values(source, r"const front=%,H=%,T=%,L=")
rails = values(source, r"modules=\[L,"+",".join(["%"]*19)+r"\]")
R, = values(source, r",R=%,end=")
kick, = values(source, r"const kick=%")
for idx, (x, i, j, b, k) in enumerate(zip(rails[12:17], [136, 203, 264, 326, 394],
                                        [361, 359, 356, 354, 358],
                                        [194, 196, 196, 194, 192],
                                        [109, 113, 114, 111, 106])):
    z = front+max(x-R, 0)*sin(kick)
    x = x if x <= R else R+(x-R)*cos(kick)
    if idx != 3:  # no central stile below the toplight of an open doorway
        pick("f", "shop foot", x, z, 0, i, j)
    pick("f", "shop lintel", x, z, h, i, b)
    pick("f", "shop grid", x, z, t, i, k)
# In the left face x=343 is the tip of the open leaf. The hinge is at
# x=375. The adjoining leaf is closed at this distance.
mid, width = values(source, r"'GBC returns',%,%")
for x, z, i, j, k in [(mid-width/2+.042, front+width/2-.05, 343, 312, 223),
                       (rails[7], front, 375, 312, 218), (mid, front, 400, 322, 212),
                       (rails[9], front, 433, 334, 206)]:
    pick("l", "print shop foot", x, z, .047, i, j)
    pick("l", "print shop top", x, z, h-.037, i, k)
x, z, end = values(source, r"back=edge\(f,\[%,%],\[%,3\.038]")
d, w, h = values(source, r"closed\(back,%,%,%,blue")
fire, = values(source, r"cabinet\(back,%\)")
for u, i, j in [(x, 239, 385), (x-d, 261, 378), (x-d-w, 347, 368), (x-fire, 470, 358)]:
    pick("b", "blue door wall", u, z, 0, i, j)
    if i in (261, 347):
        pick("b", "blue door lintel", u, z, h, i, 166)
pick("l", "recess", end, z, 0, 86, 321)
x, z = values(source, r"far=edge\(f,\[%,%]")
d, w = values(source, r"closed\(far,%,%,2\.559")
for u, i, j in [(x-d, 24, 323), (x-d-w, 102, 319), (x-3.856, 163, 318)]:
    pick("b", "inset bay", u, z, 0, i, j)
p, q, m, n = values(source, r"edge\(f,\[%,%],\[10\.825,-\.086\]\),edge\(f,\[end,2\.896],\[%,%]")
for x, z, i, j, k in [(m, n, 363, 324, 144), (p, q, 55, 344, 125)]:
    pick("r", "angled bay foot", x, z, 0, i, j)
    pick("r", "angled bay head", x, z, t, i, k)
check.verify(3.5, 9)
