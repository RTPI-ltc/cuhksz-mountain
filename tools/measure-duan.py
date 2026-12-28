"""Register Duan College, its staff stop and the four rooftop signs.

Source pixels were hand-picked on the university's cube faces. Several
of these observations also constrained the reconstruction. This test
detects regressions in the rendered alignment, not surveying accuracy.
"""
from math import cos, sin, pi
from panorama import Alignment, eye, values, project
from photo_grade import ground, xy

checks = Alignment()
x, z, a = values("north", r"const northGrid=\[%,%,%\]")
shift, = values("duan-axis", r"westInset=%")
delta = -shift*cos(a), -shift*sin(a)
duan = x+delta[0], z+delta[1], a
gx, gz, yaw = values("duan-axis", r"staffAxis=\[%\+westX,%\+westZ,%\]")
road = gx+delta[0], gz+delta[1], yaw
level, = values("north-levels", "upperPlaza=%")
cam = eye(92721018, road, level)


def mark(name, pt, at, face="f", size=512):
    pixel = tuple(round(t*512/size) for t in at)
    checks.check(name, cam, pt, pixel, face, 512)


def street(name, p, h, at, face):
    mark(name, (*p, ground(*xy(road, *p))+h-level), at, face)


# VR 193. The freestanding inscription faces the street. The flower
# boxes, handrail and speed table lie on the local triangular mesh.
u, v = values("duan-street", r"const plate=.*?s\.p\(%,%\)")
base, width, height = values("duan-street", r"COLLEGE',0,0,%,%,%,")
for side, col in [(1, 83), (-1, 326)]:
    for h, row in [(base, 274), (base+height, 251)]:
        mark("Duan sign", (u+side*width/2, v, h), (col, row))
street("Lamp footing", (36.732, 1.139), .26, (449, 320), "f")
u,v,step = values("duan-street", r"const hump=%,end=%,pitch=%")
street("Speed table far", (u, v+19*step), .279, (126,341), "f")
street("Speed table near", (u, v), .279, (102,416), "l")
box = values("duan-street", r"\[36.184,-8.619\],\[%,%\],\[%,%\]")
w,d = values("duan-street", r"flowerTrough\(s,u,v,%,%,")
for i, edges in enumerate([[(20,391), (111,392)], [(278,396), (375,399)]]):
    for sign, pt in zip((-1,1), edges):
        p = box[2*i]+sign*w/2, box[2*i+1]+d/2
        street("Timber planter", p, .228, pt, "b")
curve = values("duan-street", r"const kerb=smooth\(\[" + ",".join([r"\[%,%\]"]*4))
for j,pix in enumerate([(373,454),(283,406),(205,363),(166,332)]):
    street("White curve", curve[2*j:2*j+2], .261, pix, "b")
u,v = values("duan-street", r"const x=i\?%:65.*\s+if\(i\)\{\s+const corner=%")
street("Parapet", (u,v), 1.106, (391,300), "b")
street("Handrail", (u,v), 2.305, (392,233), "b")
street("Manhole", (34.485, -6.414), .274, (299,316), "r")

# VR 194. The circle is elliptical in the camera view. Measure the
# extremal pixels of the visible projection, not world-space extrema.
bend = values("upper-crossings", r"bend=\[%,%,%\]")
cam = eye(69984681, bend, 0)
u, v, radius = values("upper-crossings", r"const x=%,z=%,R=%")
circle = []
for i in range(36):
    p = u+radius*cos(i*pi/18), v+radius*sin(i*pi/18)
    circle.append((*p, ground(*xy(bend, *p))+.285))
for axis, end, at in [(0,min,(201,322)), (0,max,(418,340)), (1,min,(280,300)), (1,max,(342,356))]:
    mark("Painted circle", end(circle, key=lambda p:project(cam,p,"f",512)[axis]), at)
frame = values("upper-crossings", r"function staffGantry.*\s+const k=.*s\.p\(%,%\),%\]")
w, = values("upper-crossings", r"steel=0x848891,w=%")
for j, pixels in [(-1,[(54,108),(54,284)]), (1,[(292,158),(292,274)])]:
    for h, at in zip((6.842,.347), pixels):
        p = xy(frame, j*w, .381)
        mark("Parking gantry", (*p,ground(*xy(bend, *frame[:2]))+h), at, "l")

# VR 287. The yellow court and the moon-window pavilion have their own
# rotations. Include corners further from the panorama centre.
cam = eye(92721431, duan, level)
court = values("north-gardens", r"badminton\(s,%,%,%,0xebe07b\)")
w, d = values("north-gardens", r"g\.patch\(0,0,%,%,c,\.18\)")
for face, pairs in [
        ("f", [((w/2,-d/2),(366,252)), ((-w/2,-d/2),(238,242)),
               ((3.046,1.984),(275,324)), ((2.578,1.984),(247,315))]),
        ("l", [((w/2,d/2),(71,382)), ((-w/2,d/2),(309,263)),
               ((3.046,6.714),(151,374)), ((3.046,5.939),(215,417)),
               ((2.578,5.939),(246,383)), ((2.578,6.714),(187,352))])]:
    for i, (p, at) in enumerate(pairs):
        mark("Court corner" if i<2 else "Line intersection", (*xy(court,*p),.18 if i<2 else .208), at, face, 434)
gazebo = values("north-gardens", r"const gazebo=.*s\.p\(%,%\),s\.angle\+%\]")
sz, sx = values("north-gardens", r"sx=swap\?%:%")
post, = values("north-gardens", r"g\.base\(arc\(%,")
rise, = values("north-gardens", r"const rise=%\*Math")
base, cap = values("north-gardens", r"const h=%\+[\s\S]*?q\(1,a,%\),q\(1,b,\.15")
window, = values("north-gardens", r"const b=i=>%\+i\*d")
for sign, face, left, right, eave in [(1,"b",(79,303),(40,278),(189,57)),(-1,"r",(310,290),(339,272),(213,58))]:
    for j, at in [(1,left), (-1,right)]:
        mark("Column foot", (*xy(gazebo,sign*post*sx,j*post*sz),.25), at, face,434)
    mark("Tile eave", (*xy(gazebo,sign*2.381,2.557),base+cap+rise), eave, face,434)
mark("Moon window", (*xy(gazebo,0,-sz*2.049),window), (401,229), "r",434)

# The two rows of gallery posts overlap on this particular sightline.
pier, = values("north-gardens", r"const pier=%\s+for\(const x")
for h, at in [(.141,(276,247)), (4.137,(276,161)), (6.064,(276,120)), (7.044,(276,99))]:
    mark("Gallery", (pier,34.43,h), at, "b",434)

# The same four letters in both aerial views, from opposite bearings.
towers = values("faculty", r"const dots=\[\s+" + r",\s*".join([r"\[%,%,%,%,%\]"]*4))
for pano, face, labels in [(92540878,"l",[(475,1338),(779,1313),(1027,1307),(1229,1302)]),
                           (92540879,"f",[(918,1186),(1274,1162),(1662,1158),(2081,1152)])]:
    cam = eye(pano,(0,0,0),0)
    for j,char in enumerate("CUHK"):
        x,z,w,d,a = towers[5*j:5*j+5]
        f = x,z,a
        datum = ground(*xy(f,0,d/2+10.374))+1.802 if j==3 else ground(x,z)
        h = datum+4.1+(23 if j else 22)*3.095+2.25+3.209
        mark("Staff Residence "+char, (*xy(f,.142,1.611),h), labels[j], face,2500)
checks.verify(4,12)
