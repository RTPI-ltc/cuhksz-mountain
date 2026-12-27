"""Registration against all six square images of Diligentia VR 277.

These are image control points for the model, not held-out survey data.
The camera height and real-world length of a tile cannot be separately
recovered from a single panorama.
"""
from math import cos, sin, pi
from panorama import Alignment, eye, values

hall, windows = "diligentia-hall", "dili-windows"
tables, lights = "dili-tables", "dili-dining-ceiling"
ox, oz = values(hall, r"const ox=%,oz=%")
lg, = values("dili-square", r"export const LG=%")
t = 1.13
grid = (-485.8 + ox*cos(t) - oz*sin(t), -184.34 + ox*sin(t) + oz*cos(t), t+pi)
cam = eye(82486949, grid, 82.27+lg)
check = Alignment()


def contact(name, point, face, w, x, y):
    check.check(name, cam, point, (round(x*512/w), round(y*512/w)), face, 512)


# The green plinth, wood sign, side doors and warning triangle.
px, pz = values(hall, r"const p=room\(s,%,%\),e=edge")
mx, mz, width, depth = values(hall, r"p\.post\(%,%,%,%,\.012,\.981,pine")
contact("Plinth, right", (px+mx+width/2,pz+mz+depth/2,.012), "f", 628,370,413)
x, z = values(hall, r"p\.q\(%,d,%\),d>\.34")
contact("Pizza triangle", (px+x,pz+.36,z), "f", 440,50,88)
u, v = values(hall, r"const f=room\(s,%,%\),\{q,post\}=f")
a, b, _, _, c, w = values(hall, r"partition\(f,panes,\[%,%\],\[%,%\],3.699,\[\[%,%,''")
for j,(x,y) in enumerate([(375,376),(426,367)]):
    contact("Side door", (u+a+c+(j-.5)*w,v+b,.01), "f", 628,x,y)
x, z = values(windows, r"floorSign\(s,%,%,\.225")
shift, = values(hall, r"windows\(room\(f,0,%\)")
contact("Wet floor", (x,z+shift,.021), "l", 425,408,353)

# Column, poster and pedestal in front. The pillar is not square.
cx, = values(tables, r"const \[j,x\] of \[%,10\.457")
cz, = values(tables, r"const v=%\n    // The illustrated")
w, d = values(tables, r"post\(x,v,%,%,0,\.111")
for j,(x,y) in enumerate([(230,265),(270,252)]):
    contact("Column, plinth", (cx-w/2,cz+(j-.5)*d,0), "r",388,x,y)
contact("Column, top", (cx-.737,cz-.813,3.69), "r",388,230,96)
dx, z = values(tables, r"table\(room\(s,x\+%\+i\*1\.987,%,")
contact("Dining pedestal", (cx+dx,z,.018), "r",440,179,294)

# The rear glazing and the two sides of the shallow brick-wall return.
center, = values(windows, r"const center=%")
v, w = values(windows, r"partition\(s,panes,\[x,%\],\[-2.272,8.142\],3.761,\[\[x-center,%,")
for j,(x,y) in enumerate([(81,360),(159,356)]):
    contact("Lane door", (center+(.5-j)*w,v+shift,.018), "b",608,x,y)
a,b,c,d = values(windows, r"const face=edge\(s,\[%,%\],\[%,%\]\)")
contact("White wall, left", (a,b+shift,.014), "b",425,222,292)
contact("White wall, right", (c,d+shift,.014), "b",425,328,264)

# Brick column, check-number tables and the end of the deeper kitchen.
x, z, w, d = values(windows, r"s\.post\(%,%,%,%,\.021,3.771")
for j,(u,v) in enumerate([(188,158),(202,151),(243,159)]):
    contact("Pillar head", (x+(-.5 if j==0 else .5)*w,z+(-.5 if j==2 else .5)*d,3.673),
            "l",425,u,v)
x, z = values("dili-pickup", r"burgerBay=s=>room\(s,%,%,")
pitch, = values("dili-pickup", r"const pitch=%")
contact("Pickup pedestal", (x+1.398,z+4*pitch,.018), "l",425,25,266)
u, v = values("dili-pizza", r"post\(%,%,\.396,\.418,0,\.537")
contact("Bin", (u,v,.008), "l",425,394,262)

# Zenith and nadir. Distinct marker centres are much better constrained
# than the remote doors, which are only a few pixels below the horizon.
h, = values(lights, r"const H=%,trim")
x, z = values(lights, r"of \[\[%,%\],\[3\.009")
contact("Detector", (x,z,h-.105), "u",296,80,91)
z1,z2 = values(lights, r"of \[\[%,-6.749\],\[%,-6.708\],")
for z,u,v in [(z1,41,228),(z2,204,3)]:
    contact("Cassette", (-.55,z,h-.086), "u",296,u,v)
u, = values(lights, r"const x=%\s+patch\(x,z,\.223")
z, = values(lights, r"for\(const z of \[%,3.322")
contact("Direction arrow", (u,z,.013), "d",296,90,189)
x, z = values(lights, r"\[%,%,true\],\[3.51")
contact("Cream stripe", (x,z,.009), "d",296,170,247)
check.verify(6,18)
