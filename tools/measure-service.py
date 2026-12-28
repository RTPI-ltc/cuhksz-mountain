"""Reproject P-block landmarks into university VR faces (512 px).

Poses and dimensions use these observations. Residuals describe image
alignment only. The route between rooms is separate from this fit.
"""
from math import pi, cos, sin
from panorama import Alignment, eye, values

align = Alignment()
frame = values("muse-grid", r"museFrame=\[%,%,%\]")
court, = values("muse-steps", r"courtDatum=%")
garden, = values("residences", r"const g=site\(k,museFrame\),s=site\(k,museFrame,%\)")


def local(u, v, rot=0):
    x, z, a = frame
    return (x + cos(a)*u - sin(a)*v, z + sin(a)*u + cos(a)*v, a + rot)


def view(pano, origin, ground, width, title):
    cam = eye(pano, origin, ground)

    def check(face, point, pixel, name):
        px = tuple(round(k*512/width) for k in pixel)
        align.check(title + face + ' ' + name, cam, point, px, face, 512)
    return check


a, b, c, d = values("public-courts", r"const a=%,b=%,c=%,d=%")
wa, wb = values("public-courts", r"const widths=\[%,%\]")
deck, = values("public-courts", r"court\(r\[0\],r\[1\],r\[2\],%\)")
y = deck - court
u, v, w, depth = values("service-west", r"const plinth=volume\(s,%,%,%,%,")
X, Z, W, D = values("service-west", r"const center=\[%,%,%,%\]")
roof, = values("service-west", r"const roofH=%")
lane, = values("athletics", r",0,5.8\*k,%\*k,'acrylicCourt'")
pole, = values("sideline", r"pole=baseline\+dir\*%")
one = view(69984547, frame, court, 327, "C1")
two = view(69984548, frame, court, 321, "C2")
for j, px, py in [(-1,82,218),(1,261,221)]:
    one("f", (a+j*lane/2,b-8.2,y+.052), (px,py), "lane corner")
    one("f", (a+j*.893,b-12.802,y+3.999), (155 if j<0 else 188,121), "glass board")
one("f", (a,b-14-pole,y+.011), (171,186), "basket base")
one("f", (a,b-5.675,y+.028), (169,292), "3 pt arc")
north, near, _ = values("public-courts", r"\]:\[%,%,%\]\)mast")
for x,z in [(88,b+north),(237,b+near)]:
    one("r", (a+wa+.128,z,.254), (x,192), "light pole")
for j,x in [(-1,103),(1,286)]:
    one("r", (X-W/2,Z+j*D/2,roof), (x,106 if j<0 else 102), "roof corner")
for j,x in [(-1,106),(1,198)]:
    two("r", (c+j*lane/2,d-8.2,y+.052), (x,190), "lane corner")
two("r", (c,d-14-pole,y+.011), (154,177), "basket base")
two("b", (X-W/2,Z+D/2,roof), (150,4), "roof corner")
two("b", (X-W/2,Z+D/2,5.206), (151,100), "window band")
two("b", (c+wb+.128,d+.637,.258), (163,188), "light pole")
two("b", (u-w/2,v+depth/2,.286), (141,179), "P ground return")

# Pointing east toward the end of Muse C. The two net observations are
# on the earlier portable version in the panorama comparison.
x, z = values("public-tennis", r"tennisX=%,tennisZ=%")
net, = values("public-tennis", r"const R=%,c=")
cx, cz, ex, ez = values("residences", r"\[\[%,%\],\[%,%\],\[-23.969,-33.03\]")
h, = values("residences", r"const h=C\?%:B")
wall = h - 3.618 + garden - court
ten = view(69984549, frame, court, 371, "Net")
ten("f", (cx-.15,cz+8.1,wall), (58,27), "C window slot")
ten("f", (ex,ez,wall), (114,29), "C top floor")
ten("f", (x+net,z,.295), (274,247), "mobile net")
ten("f", (x+net,z,1.375), (272,203), "mobile net top")
ten("r", (x,z,.347), (176,290), "centre tape bottom")
ten("r", (x,z,1.193), (176,226), "centre tape top")

# The same building has a pale yellow roof wall visible from 267l.
A, E, front, cap = values("service-west", r"const A=%,B=%,V=%,H=%")
aperture, = values("service-west", r"face=edge\(s,\[A,V\],\[B,V\]\),h=%")
ten_left = view(69984549, frame, court, 2500, "Net")
ten_left("l", (A,front,cap), (1958,936), "yellow left")
ten_left("l", (E,front,cap), (2207,942), "yellow right")
ten_left("l", (A+5.959,front,aperture), (2110,1056), "cutout left")
ten_left("l", (A+9.047,front,aperture), (2189,1061), "cutout right")

# Gym. The mirror itself has a .171 m reveal.
gx, gz, gy = values("service-gym", r"const s=room\(g,%,%,0,%\)")
west, east, rear, front, H = values("service-gym", r"const L=%,R=%,B=%,F=%,H=%")
gym = view(25425763, local(gx,gz), court+gy, 396, "Gym")
for i,j in [(-3.067,256),(3.053,128)]:
    gym("f", (i,front,H), (j,144), "end pier")
    gym("f", (i,front,2.665), (j,173), "fanlight")
one_x,one_z,two_x,two_z = values("service-gym", r"of \[\[%,%\],\[%,%\]\]\)\{\s+post\(x,z,\.557")
for i,j,u in [(one_x,one_z,355),(two_x,two_z,24)]:
    gym("f", (i,j-.405,2.094), (u,161), "column pad")
gym("r", (west,3.45,2.52), (118,180), "roller blind")
gym("r", (west,-2.389,H), (241,151), "ceiling")
gym("b", (.527,rear+.175,2.931), (227,98), "clock")
side, = values("service-gym", r"finish\(e,%,2.407\)")
gym("b", (side,rear+.171,2.195), (37,152), "mirror corner")
gym("l", (east-.171,.95,1.979), (226,182), "small mirror")

# Lower forecourt. Each room has its own yaw, door axis and floor.
shopx, shopz, step = values("lawson", r"bay=\[%,%\],step=%")
left, right, back, height = values("lawson", r"const left=%,right=%,back=%,H=%")
law = view(92540951, local(shopx,shopz,-pi/2), step, 324, "Shop")
for i,j in [(1.029,104),(-1.029,166)]:
    law("r", (i,0,.034), (j,204), "glass door")
law("r", (left+.06,0,height), (241,117), "window corner")
ac, = values("lawson", r"aircon\(s,%,z,H-")
law("r", (ac,-3.461,height-.056), (72,43), "AC panel")
law("b", (left+.195,-6.431,2.192), (210,122), "staff door")
law("b", (left+.195,-5.405,2.192), (151,122), "door return")
law("b", (left+.381,-5.873,.036), (180,258), "small shelf")
law("f", (right-.769,-4.473,2.322), (206,128), "drinks header")
law("f", (right-.769,-4.473,.016), (206,218), "drinks base")
law("f", (3.241,-6.951,.016), (113,217), "shelf base")
ux, vz, length, deep = values("lawson", r"e.bar\(%,.065,.961,%,ice,%,%\)")
anchor, base = values("lawson", r"const e=edge\(s,\[%,%\],\[-1.609,-15.316")
law("l", (anchor+deep+length,base-ux,vz), (35,259), "hot counter")

cashz, = values("cash-room", r"const cashZ=%")
L, R, B, H = values("cash-room", r"const L=%,R=%,B=%,H=%")
cash = view(25428991, local(shopx, cashz,-pi/2), step, 281, "ATM")
for i,j in [(-1.169,244),(1.17,68)]:
    cash("b", (i,0,2.531), (j,65), "door head")
    cash("b", (i,0,.04), (j,251), "threshold")
cash("b", (0,-.149,2.639), (156,47), "exit lamp")
cash("f", (.802-.591,-3.957+.593,2.512), (143,47), "booth")
cash("f", (.802+.591,-3.957+.593,2.512), (249,47), "booth")
panel, = values('cash-room',r'const side=edge\(s,\[%,-3.824')
cash("f", (panel,-5.051,2.185), (46,109), "booth return")
cash("r", (R-.196,-2.361,1.461), (124,143), "screen")
cash("r", (R-.637,-1.579,.815), (151,170), "writing shelf")
cash("l", (L+.369,-1.232,2.042), (117,119), "fire cabinet")
cash("l", (L+.633,-2.769,.817), (178,168), "writing shelf")
align.verify(5,17)
