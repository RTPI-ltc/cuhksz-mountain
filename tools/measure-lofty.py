"""VR 151. Reproject the two openings, tables, photographs and tea counter.
Run python3 -B tools/measure-lofty.py. Dimensions between views are inferred.
"""
from math import sin, cos, pi
from panorama import Alignment, eye, values

check = Alignment()
a, b, grid = values("site", r"lowerGrid=\[%,%,%\]")
level, = values("east", r"site\(k,lowerGrid,(?=59\.)%\)")
z0, = values("liwen-podium", r"upper=\.203,level=%")
x, z = values("lofty", r"room\(a,%,%,-pi/2\)")
u, v = values("lofty", r"room\(f,%,%,-pi/2\),\{k,q,post\}=s")
x, z = x+v, z-u
cam = eye(86404083, (a+x*cos(grid)-z*sin(grid), b+x*sin(grid)+z*cos(grid), grid-pi), level+z0)
L, R, F, B, C = values("lofty", "const L=%,R=%,F=%,B=%,C=%")
H, = values("lofty", "const H=%,door")


def pick(face, name, x, z, y, i, j):
    check.check(face+" "+name, cam, (x, z, y), (i, j), face, 439)


for face, x, z, i, j in [("b", R, F, 84, 134), ("r", L, F, 182, 156),
                          ("f", L, B, 105, 155), ("l", R, C, 160, 145)]:
    pick(face, "cornice", x, z, H, i, j)

first, last, h = values("lofty", r"service\.bar\(%,%,\.016,%,walnut")
for x, i, j, k in [(first, 380, 172, 277), (last, 431, 168, 281)]:
    pick("r", "service door top", x, F, h, i, j)
    pick("r", "service door foot", x, F, 0, i, k)
a, b, d, e = values("lofty", r"of \[\[%,%\],\[%,%\]\]\)\{\n    const m=")
h, = values("lofty", r"doorFrame\.bar\(a-\.063,b\+\.063,%,")
for face, z, i, j in [("b", a, 132, 170), ("b", b, 187, 164),
                       ("l", d, 106, 171), ("l", e, 159, 182)]:
    pick(face, "inner opening", R, z, h, i, j)

offset, = values("lofty-counter", r"f=room\(a,%,C,pi\)")
m, p, span, depth, h = values("lofty-counter", r"post\(%,%,%,%,\.899,%,linen,ivory\)")
for x, i, j, k in [(offset-m-span/2, 380, 262, 317), (offset+1.24, 209, 249, 284)]:
    pick("l", "stone top", x, C-p-depth/2, h, i, j)
    pick("l", "plinth", x, C+.085, .026, i, k)
w, _, y, Y = values("lofty-counter", r"post\(0,-\.107,%,%,%,%,0xb7a58f")
for x, i, j in [(offset+w/2, 161, 180), (offset-w/2, 431, 163)]:
    pick("l", "sign fascia", x, C, y, i, j)

a, b = values("lofty", r"of \[%,%\]\)crescent")
m, = values("lofty", r"crescent\(room\(s,%,z,pi\)")
dx, dz, w, d = values("lofty", r"stand\(f,%,%,%,%,true\)")
for face, z, i, j in [("f", b, 247, 291), ("r", a, 95, 282)]:
    pick(face, "table centre", m-dx, z-dz, .778, i, j)
one = values("lofty", r"of \[\[%,%,%,%,%\],\n    \[-\.0452")
two = values("lofty", r"\[%,%,%,%,%\],\n    \[\.254")
for face, (x, z, w, d, yaw), corners in [
        ("r", one, [(-1, -1, 240, 313), (1, -1, 325, 297), (-1, 1, 331, 399)]),
        ("l", two, [(-1, -1, 308, 424), (1, -1, 237, 322), (1, 1, 334, 315)])]:
    for r, s, i, j in corners:
        u, v = r*w/2, s*d/2
        pick(face, "aisle table", x+u*cos(yaw)-v*sin(yaw), z+u*sin(yaw)+v*cos(yaw), .778, i, j)

one, h1, w1, d1, two, h2, w2, d2, three, h3, w3, d3 = values("lofty", r"of \[\[%,%,%,%\],\[%,%,%,%\],\[%,%,%,%\],\n    \[-\.555")
for z, y, i, j in [(one, h1, 248, 171), (two, h2, 293, 173), (three, h3, 272, 215)]:
    pick("f", "picture", L+.106, z, y, i, j)

x, z, w, d = values("lofty-counter", r"marble\(s,%,%,%,%,1\.091\)")
for i, j, top in [(50, 291, .022), (50, 232, 1.108), (126, 229, 1.108)]:
    pick("b", "reception", x-w/2 if i==50 else x+w/2, z+d/2, top, i, j)
check.verify(4, 10)
