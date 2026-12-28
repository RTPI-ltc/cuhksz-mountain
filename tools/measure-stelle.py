"""Check 400 px cube views against university panorama 82486934.

The floor grid provides a scale convention. Door depth outside the dining
area and the upper end of the internal stair are not measured here.
"""
from math import sin, cos
from panorama import Alignment, eye, values


def shell(pattern):
    return values("le-stelle", pattern)


def furniture(pattern):
    return values("stelle-room", pattern)


a, b, angle = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("teaching-a", r"s=site\(k,lowerGrid,%\),g=site")
court, = values("teaching-a", r"const court=%")
x, z = shell(r"lowerX=%,lowerZ=%")
inc, = shell(r"lowerZ,0,y\+%")
origin = a+x*cos(angle)-z*sin(angle), b+x*sin(angle)+z*cos(angle), angle
cam = eye(82486934, origin, base+court+inc)
check = Alignment()


def mark(face, title, x, z, y, u, v):
    check.check(face+" "+title, cam, (x, z, y), (u, v), face, 400)


# The counter is perpendicular to the first pair of dining tables.
top, door, gate = shell(r"top=%,glassZ=%.*gateX=%")
x, z, w, d = shell(r"post\(%,%,%,%,-\.108,3.434")
mark("f", "bar end", x+w/2, z-d/2, 0, 83, 312)
mark("f", "light cove", x+w/2, z-d/2, top, 83, 78)
x, z, X, Z = shell(r"ribbed\(s,\[(?=-5)%,%\],\[%,%\],2\)")
h, = shell(r"function ribbed\(s,a,b,n,h=%,")
mark("f", "ribbed partition", x, z, h, 248, 152)
mark("f", "ribbed partition", X, Z, h, 191, 150)
mark("f", "ribbed partition", X, Z, 0, 191, 247)
x, z, t, w, d = furniture(r"setting\(s,(?=-1\.)%,%,pi/2\+%,%,%,2\)")
y, = furniture(r"rim\(-1,j,%\)")
for i, u, v in [(1, 227, 273), (-1, 276, 332)]:
    mark("f", "linen corner", x-(w*sin(t)+d*cos(t)*i)/2,
         z+(w*cos(t)-d*sin(t)*i)/2, y, u, v)

x, z, w, d = shell(r"post\((?=-1\.413)%,%,%,%,-\.088")
mark("r", "stone return", x+w/2, z+d/2, 0, 143, 329)
x, z, X, Z = shell(r"ribbed\(s,\[(?=-2\.)%,%\],\[%,%\],3\)")
mark("r", "reed screen", X, Z, 0, 96, 334)
mark("r", "reed screen", X, Z, h, 97, 68)
y, = shell(r"d.post\(0,0,1.98,.189,%,2.743")
for i, u in [(-1, 174), (1, 222)]:
    mark("r", "court door", gate+i*.957, door, y, u, 160)
x, z, H = shell(r"ribbed\(s,\[(?=2\.184)%,%\],\[2.184,5.911\],7,%,true")
mark("b", "stair corner", x, z, 0, 258, 332)
mark("b", "stair light", x, z, H, 260, 67)
x, z, X, Z = shell(r"ribbed\(s,\[(?=2\.186)%,%\],\[%,%\],3,2.892,true")
mark("b", "stair side", x, z, 0, 74, 355)
mark("b", "stair side", X, Z, 2.892, 114, 124)
x, = shell(r"=>q\(%,z\+u,y\+v\)")
y, z, Y, Z = shell(r"of \[\[%,%,.218\],\[%,%,.137\]\]")
mark("b", "large circle", x, z, y, 191, 172)
mark("b", "small circle", x, Z, Y, 169, 209)
x, z = shell(r"bucket=room\(s,%,%\)")
mark("b", "bucket foot", x, z, 0, 33, 366)

x, z = furniture(r"f=room\(s,%,%,-pi/2\)")
left, right = furniture(r"const left=%,right=%,mid=")
offset, = furniture(r"casework=room\(f,0,%\)")
u, v, B, T = furniture(r"q\(left,%,%\),q\(right,\.014,\.555\),q\(right,%,%\)")
mark("l", "glass L", x+offset+u, z-left, v, 261, 270)
mark("l", "glass R", x+offset+u, z-right, v, 327, 312)
mark("l", "glass L", x+offset+B, z-left, T, 261, 219)
mark("l", "glass R", x+offset+B, z-right, T, 327, 232)
lip, = furniture(r"footprint=\[\[%,")
mark("l", "stone foot", x, z-lip, 0, 229, 310)
mark("l", "stone lip", x, z-lip, .543, 229, 270)
x, z = shell(r"of \[\[(?=-\.276)%,%\],")
mark("l", "extinguisher", x, z, 0, 180, 252)
x, z, X, Z = furniture(r"\[(?=1\.483)%,%,%,%,1\]")
mark("l", "picture", x, z, 1.598, 112, 197)
mark("l", "picture", X, Z, 2.317, 138, 172)

x, z, X, Z = shell(r"\[(?=\.305)%,%\],\[%,%\],\[2.922")
mark("u", "recessed lamp", x, z, 2.832, 294, 187)
mark("u", "recessed lamp", X, Z, 2.832, 309, 85)
x, = shell(r"post\(\(end\+%\)/2")
for z, u, v in [(.844, 97, 184), (.276, 178, 198), (-1.005, 360, 231)]:
    mark("u", "soffit boundary", x, z, 2.839, u, v)

x, z = shell(r"corners.map\(\(\[x,z\]\)=>\[x-%,z-%\]")
w, d, nx, nz = values("finishes", r"leStone:\[%,%,%,%,")
for i, points in enumerate([[(109, 102), (189, 87), (270, 72)], [(139, 264), (219, 250), (300, 236)]]):
    for j, p in enumerate(points):
        mark("d", "paving seam", x+w*(i-1)/nx, z+d*(1-j)/nz, .001, *p)
check.verify(3, 10)
