"""Compare modeled edges with CUHK-Shenzhen panorama 81098626 (Lakeview).

Coordinates are selected in the six 512 px square faces. This checks image
alignment only. Absolute dimensions and the foyer connection are estimated.
"""
from math import cos, sin
from panorama import Alignment, eye, values

check = Alignment()
a, b, theta = values("site", r"lowerGrid=\[%,%,%\]")
y, = values("east", r"site\(k,lowerGrid,(?=59\.)%\)")
h, = values("liwen-podium", r"upper=\.203,level=%")
u, v, x, z = values("lakeview", r"b=room\(a,%,%\),s=room\(b,%,%\)")
x, z = u + x, v + z
cam = eye(81098626, (a+x*cos(theta)-z*sin(theta), b+x*sin(theta)+z*cos(theta), theta), y+h)


def pick(face, name, x, z, height, i, j):
    check.check(face + " " + name, cam, (x, z, height), (i, j), face, 512)


def room(pattern):
    return values("lake-room", pattern)


# Square piers below the transverse beam, distinct from the flared trunks.
piers = room(r"of \[\[%,%,%,%,%\],\[%,%,%,%,%\]\]\)\{\n    const f=room\(s,x,z\)")
beam, = values("lake-lights", r"21\.636,\.58,%,4\.714")
for face, (x, z, w, d, height), points, side, gold in [
        ("r", piers[:5], [(-1, 1, 251, 112), (1, 1, 276, 93), (1, -1, 312, 105)], 1, (302, 221)),
        ("b", piers[5:], [(-1, -1, 340, 89), (-1, 1, 379, 65), (1, 1, 416, 88)], -1, (345, 211))]:
    for i, j, U, V in points:
        pick(face, "pier head", x+i*w/2, z+j*d/2, beam, U, V)
    pick(face, "gold balloon", x+side*(w/2+.018+.206), z-.016-side*.011, height+.011, *gold)

trunks = room(r"trumpet\(s,%,%\)\n  trumpet\(s,%,%\)\n  trumpet\(s,%,%\)\n  trumpet\(s,%,%\)")
for i, (face, U, V) in enumerate([("f", 246, 220), ("f", 175, 239),
                                  ("l", 362, 220), ("l", 481, 239)]):
    pick(face, "trumpet neck", *trunks[2*i:2*i+2], 2.465, U, V)

# Gables and the solid bay between the third and fourth seats.
centres = room(r"of \[%,%,%,%,%\]\.entries\(\)\)bay")
x, = room(r"f=room\(s,%,z,pi/2\)")
front, = room(r"post\(u,%,\.06,\.058")
peak, = room(r"h=2\.061,H=%")
for z, (U, V) in zip(centres, [(102, 226), (172, 230), (228, 231), (287, 235), (314, 235)]):
    pick("l", "window apex", x-front,z,peak,U,V)
x, = room(r"post\(%,z,1\.261,1\.129")
near, far = room(r"of \[-24\.244,-16\.782,%,%\]")
for z, U, V in [(near, 38, 182), (far, 260, 207)]:
    pick("l", "window pier", x,z,4.046,U,V)

# Table corners, the central planter and tissue boxes on both long rows.
x, z, skew = room(r"longTable\(s,%,%,4,'square',pi\*\.5-%\)")
pitch, = room(r"pitch=round\?\.654:%,w")
D, = room(r"post\(u,0,pitch\*2-\.006,%,")
for i, j, U, V in [(1,-1,202,373),(-1,-1,247,424),(-1,1,506,328),(1,1,451,317)]:
    pick("l", "joined tables", x+D*.5*i*cos(skew)+j*2*pitch*sin(skew),z+j*2*pitch*cos(skew)-D*.5*i*sin(skew),.777,U,V)
tables = room(r"longTable\(s,%,%,6,'wood'\)\n  longTable\(s,%,%,6,'ply'\)\n  longTable\(s,%,%,6,'ply'\)")
A, B, h = room(r"tissue\(f,%,%,%\)")
C, D, E = room(r"tissue\(f,%,x>0\?%:%")
for i, (face, sign, U, V) in enumerate([("f",-1,297,348),("r",1,350,358),("b",1,325,343)]):
    x, z = tables[2*i:2*i+2]
    pick(face, "tissue box lid", x-(B if sign<0 else D if x>0 else E),z+(A if sign<0 else C),h+.124,U,V)
x, z = room(r"function seasonal\(s\)\{\n  const f=room\(s,%,%\)")
pick("f","tree base",x,z,.039,51,327)
u,v = room(r"const t=room\(s,%,%,-\.253\)")
pick("f","seasonal stand",u,v,.837,129,293)

# Service front, island, registers, queue belts and doorway to kitchen.
x, pitch, first = values("lakeview", r"lineX=%,pitch=%,first=%")
dx, = values("lakeview", r"post\(0,%,w,\.073,2\.321")
for face, j, U, V in [("f", 3, 343, 237), ("r", 1, 203, 232)]:
    pick(face,"sign lower edge",x+dx,first+j*pitch,2.344,U,V)
z, = values("lakeview", r"room\(s,lineX,%,-pi/2\)")
pick("f","staff door",x+.724,z-.109,1.965,393,245)
a, b, c, d = values("lakeview", r"queue\(f,\[\[%,%\],\[1\.941,1\.041\],\[3\.067,1\.041\],\[%,%\]")
for a, b, U, V in [(a,b,68,325),(c,d,123,315)]:
    pick("r","queue foot",x+b,first+2*pitch-a,.021,U,V)
x,z = values("lakeview", r"R=11\.8,W=4\.871,x=%,z=%-R")
for h,U,V in [(3.42,141,216),(2.333,140,238),(1.003,139,269)]:
    pick("b","island centre",x,z+(.245 if h<2 else dx),h,U,V)
queue = values("lakeview", r"queue\(s,\[\[-4\.831,-18\.108\],\[%,%\],\[%,%\],\[%,%\]")
for i, (U, V) in enumerate([(48,300),(98,298),(149,294)]):
    pick("b","island queue",*queue[2*i:2*i+2],.021,U,V)

# Ends of the diffusers and suspended acoustic discs.
xx = values("lake-lights",r"const x of \[%,%,%\]\)\{\n    for\(let i=0;i<3")
z, = values("lake-lights",r"const z=%\+5\.923")
for x,U,V in [(xx[0],319,245),(xx[1],50,100)]:
    pick("u","round vent",x,z,4.021,U,V)
cx, step = values("lake-lights", r"const x=%\+%\*i\+")
cz, = values("lake-lights", r"const z=%-j\*3\.429")
h, change, rate = values("lake-lights", r"h=%\+%\*Math.sin\(i\*%\+j\)")
for i, (U, V) in enumerate([(165,101), (303,138)]):
    pick("b","ceiling disc",cx+step*i,cz,h+change*sin(rate*i),U,V)

# Joints in the short course, from the nadir face. The trim has
# four times as many joints as the long slabs.
x, z, skew = values("lakeview", r"paving=room\(s,%,%,%\)")
tw, td = values("finishes", r"lakeTravertine:\[%,%,3,6")
trim, = values("finishes", r"thin\?%:\.842")
for i, j, end, U, V in [(2,2,0,33,82), (-1,2,1,176,26), (-2,1,0,272,91), (-3,1,1,328,84),
                        (1,0,1,206,290), (-1,0,0,286,228), (0,-1,0,301,356), (1,-1,1,266,395)]:
    u, v = i*tw/12, (j-end*trim)*td/6
    pick("d", "floor joint", x+u*cos(skew)-v*sin(skew), z+v*cos(skew)+u*sin(skew), .018, U,V)
check.verify(4, 10)
