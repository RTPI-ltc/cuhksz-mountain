"""Reproject architectural and equipment details into the upper gym panorama."""
from math import cos, sin
from panorama import Alignment, eye, values

align = Alignment()
x, z, yaw = values("ling-grid", r"lingFrame=\[%,%,%\]")
base, = values("ling-grid", r"lingStreet=%")
bed, = values("ling-steps", r"bed=%")
u, v, H = values("ling-fitness", r"const x0=%,z0=%,H=%")
L, R, F, B = values("ling-fitness", r"const L=%,R=%,F=%,B=%")
origin = x+cos(yaw)*u-sin(yaw)*v, z+sin(yaw)*u+cos(yaw)*v, yaw
camera = eye(82486947, origin, base+bed)


def mark(side, name, point, a, b, size=454):
    pixel = round(512*a/size), round(512*b/size)
    align.check(side + " " + name, camera, point, pixel, side, 512)


# The relief on the first pier is stepped. Keep separate picks for the
# face pointing at the camera and the longer side behind the bin.
f = "ling-fitness"
d = "ling-desk"
m = "ling-machines"
a,b,w,h = values(d, r"of \[\[%,%,%,%\]")
right, left = a+w/2, a-w/2
front = b+h/2
mark("f", "pier left", (left,front,.011),394,359)
mark("f", "pier right", (right,front,.011),440,356)
mark("f", "pier top", (left,front,H),392,53)
mark("f", "notice", (a,front+.012,1.74),414,209)
c,z,r = values(d,r"column\(s,%,%,%,\.019")
mark("f", "bin", (c,z,.453),361,310)
j, width, lintel = values(f,r"emergency\(face,%-L,%,%\)")
mark("f", "exit left",(j-width/2,-7.961,lintel),17,200)
mark("f", "exit right",(j+width/2,-7.961,lintel),69,200)
mark("f", "exit threshold",(j+width/2,-7.961,.023),69,277)
mark("f", "mirror",(-4.244+.137,F+.171,2.381),113,209)
cx,cz = values(m,r"const c=room\(s,%,%\)")
mark("f", "machine base", (cx,cz,.114),208,258)
mark("f", "cable", (cx+1.413,cz,2.26),249,210)
x,z,y = values(m,r"seat\(room\(s,%,%,%\)")
mark("f", "leg", (x-.444*cos(y)-.524*sin(y),z-.444*sin(y)+.524*cos(y),.046),133,336)

# Reception faces the mirror column. The clock is on the east wall.
x,z = values(d,r"const f=room\(s,%,%,pi/2")
door, = values(f,r"const door=%")
mark("r", "desk", (x-.361,z-.988,.017),134,251)
mark("r", "desk tall end", (x-.387,z+1.018,1.146),169,227)
mark("r", "clock",(R-.078,door-3.061,2.59),157,205)
mark("r", "door lintel",(R-.086,door-.608,2.286),202,210)
mark("r", "inner jamb",(R-.086,door-.608,.033),202,246)
mark("r", "ceiling light",(2.982,-.951,H-.109),133,70)
mark("r", "far light",(5.421,-.951,H-.109),168,141)
series=values(m,r"const walk=\[\[%,%,%\],\[%,%,%\],\[%,%,%\],\[%,%,%\]")
for i,pixel in enumerate([(326,337),(294,309),(275,293)],1):
    x,z,a=series[3*i:3*i+3]
    mark("r","belt "+str(i),(x-.452*cos(a)-.02*sin(a),z-.452*sin(a)+.02*cos(a),.095),*pixel)

x,z,a=series[:3]
mark("b", "single display", (x,z+1.755,1.559),185,226)
mark("b", "left column", (1.563,B,.035),119,316)
mark("b", "wall socket", (R-15.452,B-.03,.437),259,289)
mark("b", "ceiling", (1.51,B,H),126,124)
mark("b", "rear wall", (-2.011,B,H),316,127)
mark("b", "left rail", (x+.398,z+1.029,1.132),125,272)

for j,(u,v) in enumerate([(3.023,155),(1.201,189)]):
    mark("l","double door "+str(j),(L+.126,u,2.413),v,216)
for j,(u,v) in enumerate([(-.51,219),(-2.461,252)]):
    mark("l","window top "+str(j),(L,u,3.38),v,198)
    mark("l","window base "+str(j),(L,u,.061),v,258)
mark("l","post foot",(-3.706,-2.882,.018),380,321)
mark("l","post head",(-3.706,-2.882,H),378,118)
mark("l","switch",(-4.16,-2.861,1.745),365,222)
mark("l","lamp",(-4.122,-.951,H-.109),259,129)
ax,az,lx,lz=values(f,r"of \[\[%,%,0\],\[%,%,0\]")
mark("l","air return",(lx,lz,H-.064),155,152)

mark("u","cassette",(ax,az,H-.064),184,53,325)
for j,(u,v,h) in enumerate([(-1.626,9,236),(.601,205,248)]):
    mark("u","strip "+str(j),(u,-.951,H-.109),v,h,325)
mark("u","sensor",(-.772,-1.603,H-.091),81,297,325)
mark("u","detector",(-1.721,.351,H-.091),9,119,325)
slope, = values(f,r"\[\[a\+%\*z,z\]")
a,b=values(f,r"strip\(%,%,F,B\)")
for i,(u,v,x,z) in enumerate([(a,-1.65,41,0),(b,-1.44,364,0),(a,1.57,302,453)]):
    mark("d","floor "+str(i),(u+slope*v,v,.014),x,z)
align.verify(5,16)
