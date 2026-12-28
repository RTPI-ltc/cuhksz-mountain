"""Screen-space checks on four university panoramas, VR 190–192 and 274.

Coordinates are hand-picked on the square faces. Heights and depths are
estimates. This guards against drift when editing the buildings and the
registration of the two plaza levels. It is not an independent survey.
"""
from math import cos, sin, atan2
from panorama import Alignment, eye, values

x, z, a = values('north', r'const northGrid=\[%,%,%\]')
shift, = values('north-levels', 'courtInset=%')
high, = values('north-levels', 'upperPlaza=%')
low, = values('north-levels', 'lowerPlaza=%')
street = x,z,a
court = x-shift*cos(a),z-shift*sin(a),a
top = high-low+.124
checks = Alignment()


def mark(label, cam, point, width, u, v, face='f'):
    pixel = (round(u*512/width), round(v*512/width))
    checks.check(label, cam, point, pixel, face, 512)


# The front and side of the same plaza tie B's foyer to the passage in A.
u, v, U, V, depth = values('north', r'const spine=residence\(k,s,\[%,%\],\[%,%\],%')
m, n, t = .5*(u+U),.5*(v+V),a+atan2(V-v,U-u)
cam = eye(69984772, (x+m*cos(a)-n*sin(a),z+m*sin(a)+n*cos(a),t), high)
for j,(p,q) in enumerate([(-8.173,150),(-16.253,316),(-20.126,395)]):
    for y,at in [(4.623,151),(.126,249)]:
        mark(f'B pier {j+1}',cam,(p,-depth*.5-.353,y),433,q,at)
m,n = values('north',r'const a=site\(k,\[\.\.\.s.p\(%,%\)')
cam = eye(69984772, (x+m*cos(a)-n*sin(a),z+m*sin(a)+n*cos(a),a),high)
for j,(p,q) in enumerate([(-5.235,187),(-11.971,270)]):
    mark(f'A passage {j+1}',cam,(p,-9.981,3.94),433,q,187,'r')
    mark(f'A planter {j+1}',cam,(p,-10.287,.154),433,q,237,'r')
west, east, north, south = values('north',r'const west=%,east=%,north=%,south=%')
start, step = values('north',r'const start=%,step=%,H=start')
split, margin = values('north',r'split=W-%\s+ribbon\(edge\(rear.l,\[split\+\.01,0\],\[W-%,0\]')
cam = eye(69984772,street,high)
for i,u in [(0,206),(2,292),(5,423)]:
    p=west+split-.01-(i+.5)*(split-.01-margin)/6
    for j,v in [(0,153),(2,66)]:
        mark('A window',cam,(p,north-.154,start+step*(j+.5)),433,u,v,'r')

# Residence 5 is on a different bearing. Check the canopy and two
# successive rows of balcony edges from the top of the stair.
frame = values('faculty',r'function fifth\(k\)\{\s+const s=site\(k,\[%,%,%\]')
W, D, pitch, first = values('faculty',r'const w=%,d=%,n=15,dy=%,first=%')
cam=eye(69984773,frame,high)
m,n,w,d,base,h=values('faculty',r'const canopy=volume\(s,%,%,%,%,%,%,')
mark('5 canopy west',cam,(m-w/2,n+d/2,h),404,14,156)
mark('5 facing joint',cam,(m-w/2+8.819,n+d/2,h),404,94,157)
for u,p,q in [(-14.037,20,215),(-7.467,90,214),(.964,160,215),(7.029,221,215),(16.192,309,218)]:
    mark('Canopy support',cam,(u,9.547+1.531/2,.13),404,p,q)
for j in [0,1]:
    for i in [0,4]:
        X=W*(i/4-.5)
        Z=D*.5+1.581+(.539 if not j else -.539)
        mark('Wave balcony',cam,(X,Z,first+pitch*j),404,[[26,295],[35,291]][j][i//4],[[144,145],[118,118]][j][i//4])

# Shared stair, two rail caps, upper landing and east podium.
cam=eye(69984774,court,low)
u,v,w,run,landing=values('north-plaza',r'const x0=%,z0=%,wide=%,run=%,landing=%')
cheek,=values('north-plaza',r'cheek=%')
end=v-35*run-3*landing
mark('Stair right, foot',cam,(u+w/2,v,.09),404,163,233)
mark('Outer pier, foot',cam,(u+w/2+cheek,v,1.471),404,178,204)
for side,q,p in [(-1,40,80),(1,112,106)]:
    mark('Rail cap',cam,(u+side*1.229,v,1.113),404,q,210)
    mark('Rail at crest',cam,(u+side*1.229,end,top+1.032),404,p,159)
x1,z1,y1,rise = values('north-plaza',r'lamp\(l,%,%,%,%\)')
mark('Right tree light',cam,(x1,z1,y1+4.19+rise),404,195,147)
mark('Granite frame',cam,(10.922,26.637,10.123),365,93,36,'b')
mark('Arcade brow',cam,(10.922,26.637,3.548),365,93,145,'b')
for j,p in [(1,324),(2,324)]:
    cam_a=eye(69984774,street,high)
    X=west+margin+(split-.01-margin)/12
    mark('West bay above B1',cam_a,(X,north-.154,start+step*(j+.5)),2500,
         978+p*1089/639,[240,120][j-1]*1089/639,'r')

# Glass-door pivots, leading edges, stall and the grid over the arcade.
cam=eye(82486945,court,low)
u, = values('north-shops', 'const door=%')
z,H = values('north-market',r'const Z=%,H=%')
for side,p,q in [(-1,115,141),(1,280,257)]:
    mark('Door leading corner',cam,(u+side*.916,z+.863,.171),404,p,338)
    mark('Door leading top',cam,(u+side*.916,z+.863,2.455),404,p,128)
    mark('Transom',cam,(u+side*.96,z,2.477),404,q,152)
    mark('Threshold',cam,(u+side*.96,z,.177),404,q,303)
m,n=values('north-market',r'function promotion\([\s\S]*?const x=%,z=%')
mark('Striped stand, leg',cam,(m-.706,n+.453,.154),404,297,345)
mark('Striped stand, top',cam,(m-.717,n+.443,1.036),404,288,254)
mark('Column at window',cam,(25.419,z,H),404,270,95)
lens = values('north-market',r'for\(const \[x,z,h\] of \[\[%,%,%\]')
mark('Camera by doorway',cam,lens,404,18,42)
checks.verify(10,27)
