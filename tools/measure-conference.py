"""Street-level registration against three university panorama stations.

The samples are projections of model dimensions, not a survey. The rear
drive follows the same terrain mesh that is used for the walking tests.
"""
from math import cos, sin
from panorama import Alignment, eye, values, terrain

grid = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=59\.)%\)")
datum, street = values("meeting-shell", r"const datum=%,street=%-datum")
offset, = values("shaw-centre", r"const datum=%")
road = terrain(grid, base)
check = Alignment()


def mark(face, label, x, z, y, u, v):
    check.check(face+" "+label, cam, (x, z, y), (u, v), face, size)


def hall(pattern):
    return values("conference-walk", pattern)


def rear(pattern):
    return values("conference-drive", pattern)


cam, size = eye(70040623, grid, base), 378
z, _, x, end = hall(r"\[(?=-79\.)%,%,%,%\]\]")
bottom, height = hall(r"stop,v,%,%,")
mark("f", "balustrade", x, z, bottom, 251, 236)
mark("f", "rail", x, z, bottom+height, 247, 196)
mark("f", "rail return", end, z, bottom+height, 222, 195)
x, z = hall(r"const doors=edge\(s,\[%,%\]")
j, = hall(r"const jamb=x===16\.42\?x\+%")
bottom, top, _, d = hall(r"jamb\+\.303,%,%,0x928b80,%,%")
mark("f", "right jamb", x-d, z+16.42+j, bottom, 216, 215)
mark("f", "jamb top", x-d, z+16.42+j, top, 216, 146)
x, z = hall(r"const west=edge\(s,\[%,%\]")
h, = hall(r"west\.w\+\.03,%,")
mark("f", "stone lip", x, -81, h, 189, 37)
x, z = hall(r"\[%,%\]\)\n  face\.bar\(0,face\.w,\.18")
y, = hall(r"face\.w,4\.928,%,")
mark("b", "glazed corner", x, z, y, 250, 114)
a, b, t = hall(r"\[(?=23\.291)%,%,%\]")
for name, d, p in [("first fin", a, 150), ("last fin", b, 219)]:
    mark("b", name, x+.232, -55.97-d, t, p, 115)
x, z, _ = hall(r"\[%,%\],\[%,\-79\.694\],\.077")
X, Z = hall(r"\[%,%\],\[742\.636,-50")
mark("b", "drain junction", X, z, .243, 77, 304)
x, z = values("shaw-centre", r"const band=edge\(s,\[%,%\]")
first, step = values("shaw-centre", r"slots\.push\(%\+i\*%")
for i, u in enumerate([135, 214, 291, 369]):
    mark("b", "stone groove", x+.694, z-first-i*step, 1.719, u, 189)
X, Z = hall(r"column\(s,%,%,")
mark("l", "column foot", X, Z, street, 212, 197)

cam = eye(70040622, grid, base)
x, X, z = values("meeting-portal", r"const seam=%,out=%,nose=%")
_, t = values("meeting-portal", r"const inner=%,top=%")
mark("f", "brick jamb", x, z, street, 166, 226)
mark("f", "edge of stone", x, z, datum+t, 166, 113)
mark("f", "outer edge", X, z, street, 235, 223)
Z, = values("meeting-portal", r"curve=\[\[745\.162,%\]")
low, fall = values("meeting-portal", r"under=\(z,x=745\.162\)=>%-[\s\S]+?Math.min\(%,")
mark("f", "soffit", x, Z, datum+low-fall, 93, 84)
start, stop, n = values("meeting-shell", r"const start=%,stop=%,n=%")
m, w = values("meeting-shell", r"post\((?=738)%,z,%,")
mark("f", "first tread", m+w/2, start, street, 172, 233)
mark("f", "last nosing", m+w/2, stop+(start-stop)/n, datum-.014, 145, 192)
mark("l", "first tread", m-w/2, start, street, 153, 217)
xx, zz = values("meeting-portal", r"const cheek=edge\(s,\[%,%\]")
mark("l", "portal reveal", xx, zz, datum+low, 153, 34)
x, z = hall(r"column\(s,%,%,")
mark("r", "column base", x, z, street, 97, 230)
x, z = hall(r"const west=edge\(s,\[%,%\]")
H, = hall(r"h=a<21\?%:")
for name, block, u, v, U, V in [
    ("four lights", "9.408", 263, 67, 277, 91),
    ("two lights", "12.801", 283, 81, 295, 99),
    ("two casements", "18.791", 308, 100, 315, 115),
]:
    slot, h, n, pitch = hall(r"\[(?=" + block + r")%,%,%,%\]")
    mark("r", name, x, z+slot, h+H, u, v)
    mark("r", name, x, z+slot+n*pitch-.047, h, U, V)
x, z = values("shaw-centre", r"const endBay=edge\(s,\[%,%\],\[734\.116")
a, b, y, t = values("shaw-centre", r"endBay\.panel\((?=1\.133)%,%,%,%,")
mark("b", "rear slot", x, z-(a+b)/2, t+offset, 295, 92)
mark("b", "rear slot", x, z-(a+b)/2, y+offset, 295, 154)
X, Z = values("shaw-centre", r"const band=edge\(s,\[%,%\]")
# Only the two joints that reach the exposed plinth can be picked at
# both coordinates. The rest terminate behind the tall hedge in this view.
last, pitch = values('shaw-centre', r'slots\.push\((?=39\.)%\+i\*%')
for j, u in [(3, 181), (4, 219)]:
    mark("b", "wall joint", X+.694, Z-last-pitch*j, 1.225, u, 198)

cam, size = eye(70040612, grid, base), 405
x, end, _, z = values("meeting-rear", r"const west=%,east=%,front=%,back=%")
mark("f", "brick corner", x, z, road(x, z)+.218, 277, 230)
x, z = rear(r"const x=(?=683)%,z=%")
mark("f", "red hydrant", x, z, road(x, z)+.245, 208, 235)
mark("f", "hydrant top", x, z, road(x, z)+1.074, 208, 215)
x, z = rear(r"const u=(?=679)%,v=%")
mark("f", "drainage lid", x, z, road(x, z)+.25, 168, 283)
x, z = values("meeting-rear", r"const u=(?=705)%,z=%")
y, t = values("meeting-rear", r"bay\.bar\(0,w,%,%,stone,d,")
mark("f", "return bay", x, z, datum+y, 103, 171)
mark("f", "return bay", x, z, datum+t, 103, 91)
a, b, _, X = values("meeting-rear", r"n\.bar\((?=25\.483)%,%,%,%,stone")
z, = values("meeting-rear", r"front=-120\.401,back=%")
mark("f", "glass brow", end-a, z-.323, datum+X, 144, 190)
mark("f", "glass brow", end-b, z-.323, datum+X, 211, 180)
x, z, theta, r = rear(r"const \{k\}=g,x=%,z=%,a=%,r=%")
i, _, _, _, _, y = rear(r"s\.tree\(%,%,%,%,%,%\)")
mark("r", "fork tree", x+i*cos(theta), z+i*sin(theta), road(x, z)+y, 248, 218)
x, z, theta = rear(r"\.\.\.g\.p\(%,%\),g\.angle%\]")
a, _, _, _, _, y = rear(r"post\((?=\.757)%,%,%,%,%,%,")
mark("b", "reader top", x+a*cos(theta), z+a*sin(theta), road(x, z)+y, 210, 200)
mark("b", "gate motor", x, z, road(x, z)+1.431, 190, 214)
x, z, X, Z = rear(r"\[(?=673\.399)%,%\],\[%,%\]")
for i, (p, q) in enumerate([(91, 295), (225, 256), (291, 247), (332, 242)]):
    u, v = x+(X-x)*(i+1)/6, z+(Z-z)*(i+1)/6
    mark("l", "fence post", u, v+.14, road(u, v)+.217, p, q)
check.verify(3, 8)
