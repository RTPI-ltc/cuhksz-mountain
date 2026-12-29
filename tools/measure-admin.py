"""Check both Administration panoramas in their shared campus frame.

Visual picks use the width set for each cube face. Capturing local alignment
does not constrain hidden corridors, absolute elevation or the number of seats.
"""
from math import pi, sin, cos
from panorama import Alignment, eye, values

X, Z, a = values("site", r'lowerGrid=\[%,%,%\]')
level, = values("admin", r'const s=site\(k,lowerGrid,%\)')
fit = Alignment()


def camera(scene, offset, angle):
    x, z, h = offset
    frame = X+x*cos(a)-z*sin(a), Z+x*sin(a)+z*cos(a), a+angle
    return eye(scene, frame, level+h)


def west(pattern):
    return values("admin-west", pattern)


def lobby(pattern):
    return values("admin-interior", pattern)


def check(face, name, x, z, h, u, v):
    fit.check(face+' '+name, view, (x, z, h), (u, v), face, size)


view = camera(40416495, west(r'g=room\(s,%,%,pi,%\)'), pi)
level2, L, R, F, B, foot, turn, end = west(r'const H=%,L=%,R=%,F=%,B=%,first=%,second=%,last=%')
size = 358
x, X1, y = west(r'glassWall\(s,p,\[%,F\],\[%,F\],%,')
for u, j in ((x, 22), (X1, 306)):
    check('f', 'front glazing', u, F, y, j, 81)
    check('f', 'front sill', u, F, .02, j, 223)
m, w = west(r"\[%,%,'',glassPair\('Administration west lobby'")
h, = west(r'door\.bar\(1\.834,5\.998,2\.862,%,')
for sign, j in [(-1,130),(1,222)]:
    check('f', 'pair header', x+m+sign*w/2, F, h, j, 117)
    check('f', 'pair foot', x+m+sign*w/2, F, 0, j, 223)
_, z, d = lobby(r'wall\.panel\(0,wall.w,%,%,.banquetPiers.,%,')
u, v, b = lobby(r'const wall=edge\(s,\[%,%\],\[%,')
for p, i in [(u,112),(b,260)]:
    check('b', 'back panel', p, v-d, z, i, 133)
    check('b', 'skirting', p, v-d, 0, i, 207)
first, spacing = lobby(r'const u=%\+j\*%')
for j, i in enumerate([143,172,201,230]):
    check('b', 'motto plaque', u-first-j*spacing, v-.185, 3.09, i, 151)
x,z = lobby(r'const s=room\(g,%,%,pi/2')
w, D, h = lobby(r'post\(0,\.361,%,%,\.723,%,stone')
for height, j in [(h,209),(0,249)]:
    check('l', 'desk edge', x, z+w/2, height, 124, j)
check('l', 'counter wall', L, 2.648, 4.239, 95, 90)
check('l', 'counter wall', L, 2.648, .06, 95, 225)

size = 512
m, c, lo, hi = west(r'm=%,c=%,a=%,b=%,v=')
for z,j in [(lo,49),(hi,177)]:
    check('r','first tread',foot,z,.012,j,314)
for z,j in [(lo,139),(hi,209)]:
    check('r','turn',turn,z,m,j,227)
for z,h,i,j in [(-.383,m,245,228),(1.823,c,306,195),(3.004,c,338,195),(6.178,level2,425,153)]:
    check('r','flight edge',turn,z,h,i,j)
high = west(r'for\(const \[z,Z\] of \[\[%,%\],\[%,%\]\]\)')
for z,i in zip(high,[253,333,354,405]):
    check('r','high light',R,z,8.043,i,128)

size = 339
n, = lobby(r'const x0=%')
a1, a2 = lobby(r'const z of \[%,%,5\.148')
u1,u2 = lobby(r'const x of \[%,x0,%\]')
for v,j in [(a1,269),(a2,69)]:
    for x,i in [(u1,67),(n,147),(u2,226)]:
        check('u','downlight',x,v,4.224,i,j)
w, d, nw, nd = values('finishes',r'adminCalcite:\[%,%,%,%,')
for x,i in [(-1,79),(0,147),(1,215)]:
    for z,j in [(-1,38),(0,174),(1,308)]:
        check('d','marble joint',-.2+x*w/nw,.057+z*d/nd,0,i,j)

# W201. The local frame looks along the front-to-back axis of the desks.
def ab(pattern):
    return values("admin-centre",pattern)


def desk(pattern):
    return values("admin-tables",pattern)


view = camera(82486935, west(r'sinCentre\(room\(s,%,%,-pi/2,%\)'), -pi/2)
size = 457
L, R, F, B, ceiling = ab(r'const left=%,right=%,front=%,back=%,cap=%')
x, z = desk(r'const x=%,z=%')
a,b,lo,hi = ab(r'e\.panel\(%,%,%,%,.boardMaple')
for d,i in [(a,180),(b,270)]:
    check('f','maple corner',d,F+.151,hi,i,202)
u,h,w = ab(r'front\+\.135\],\[1,front\+\.135\]\),%,%,%\)')
check('f','crest',u,F+.24,h,226,216)
doors = ab(r"of \[\[%,%,'W201 left'\],\[%,%,'W201 right'\]\]")
h, = ab(r'pair\(s,id,x,front,0,w,%,')
for j,ij in enumerate([(16,55),(291,323)]):
    x0,w=doors[2*j:2*j+2]
    for m,i in zip([-1,1],ij):
        check('f','door top',x0+m*w/2,F,h-.103,i,219 if j==0 else 222)
a,b,c,d,v,w = ab(r'of \[\[%,%\],\[%,%\],\[%,%\]\]')
for u,h,i,j,X1,Y1 in [(a,b,28,65,70,242),(c,d,148,122,190,239),(v,w,346,65,386,237)]:
    check('b','window header',-u+.355,B-.035,h,i,j)
    check('b','window sill',-u-.355,B-.035,1.44,X1,Y1)
    check('b','blind',-u,B+.021,3.025,(i+X1)//2,148)
x0,z0,hi=ab(r'const f=room\(s,%,%,pi\)\s*for\(const m of signs\)f.post\(m\*\.351,0,\.038,\.53,%,')
check('b','projector shelf',x0,z0-.36,hi,210,97)
d, = ab(r'const centre=%')
r,_,y,_,=ab(r'cone\(%,%,%,%,tan\)')
check('f','ceiling ring near',x,d+r,y,224,18)
check('f','ceiling ring far',x,d-r,y,227,166)
# Each pair of nosings separates adjacent rows of high-back seating.
rise, = desk(r'back\[i\],h=%\*\(i\+1\)')
radii = desk(r'const back=\[%,%,%,%,%,%,%,%\]')
for i,r in enumerate(radii):
    h=(i+1)*rise
    face='d' if i<6 else 'b'
    check(face,'brass nosing',.01,z+r,h,229,[24,45,124,156,305,376,364,329][i])
fit.verify(2.0, 6.0)
