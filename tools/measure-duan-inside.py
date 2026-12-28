"""Visible edges of Duan Family College, matched against the six cube faces.

These are picks on the university panorama, independent of the rendered
image resolution. The reported pixel errors are in-sample reprojections,
not a validation of the unseen parts of either building or of metric size.
"""
from math import pi, cos, sin, atan2, hypot
from panorama import Alignment, eye, values

align = Alignment()
north = values("north", r"northGrid=\[%,%,%\]")
inset, = values("north-levels", r"courtInset=%")
west, = values("duan-axis", r"westInset=%")
high, = values("north-levels", r"upperPlaza=%")
datum, = values("north-rooms", r"datum=%")
x, z, X, Z = values("north", r"Y=residence\(k,west,\[%,%\],\[%,%\]")
cx, cz, cX, cZ = values("north", r"C=residence\(k,court,\[%,%\],\[%,%\]")


def frame(base, a, b, yaw=0):
    u, v, t = base
    return u + a*cos(t) - b*sin(t), v + a*sin(t) + b*cos(t), t + yaw


def group(pano, origin, title, width, ground=high+datum):
    camera = eye(pano, origin, ground)

    def check(face, name, point, x, y):
        px = round(512*x/width), round(512*y/width)
        align.check(title + ' ' + face + ' ' + name, camera, point, px, face, 512)
    return check


A = frame(north, (x+X)/2-west, (z+Z)/2, atan2(Z-z, X-x))
C = frame(north, (cx+cX)/2-inset, (cz+cZ)/2, atan2(cZ-cz, cX-cx))
shift, = values("duan-c", r"room\(C.s,0,%,0,datum")
C = frame(C, 0, shift)
ha, xa, za = values("duan-reception", r"H=%,x0=%,z0=%")
hs, xs, zs = values("duan-seminar", r"H=%,x0=%,z0=%")
a = group(86404082, A, 'West', 340)
c = group(86404080, C, 'East', 341)
v = group(92721581, frame(A, xa, za, pi), 'A105', 292)
s = group(92721619, frame(A, xs, zs, -pi/2), 'A103', 292)

# The two south-facing lobbies have different setbacks. Register
# the desk ends, gate noses, clocks and glazing as well as the ceiling.
L, R, h = values("duan-a", r"const L=%,R=%,H=%")
entry, = values("duan-a", r"post,k,q\}=s,z=%")
u, w = values("duan-a", r"\[\[%,%,'永平书院  A 栋'")
g, = values("duan-a", r"const g=%")
_, left_lane, right_lane = values('duan-a',r'of \[%,%,%\]\)floorReader')
a('f','gate left', (g-.83, left_lane, 1.045), 81,233)
a('f','gate right', (g-.83, right_lane, 1.045), 192,221)
tx, tz = values("duan-a", r"kiosk\(s,%,%,pi")
a('f','kiosk left', (tx-.36, tz-.319, .014), 275,263)
a('f','kiosk right', (tx-.36, tz+.319, .014), 308,256)
a('r','lintel L', (R+u+w/2, entry, 2.398), 31,121)
a('r','lintel R', (R+u-w/2, entry, 2.398), 118,128)
a('r','threshold L', (R+u+w/2, entry, .021), 32,237)
a('r','threshold R', (R+u-w/2, entry, .021), 119,224)
px, pz, py, w = values("duan-a", r"tv\(s,%,%,%,%,-pi")
a('b','TV left top', (px+.044, pz+w/2, py+w*9/32), 87,144)
a('b','TV right foot', (px+.044, pz-w/2, py-w*9/32), 181,197)
cx, cy = values("duan-a", r"analogClock\(wall,%,%,")
a('l','clock', (R+cx,-.64,cy),97,90)
ux, uz, w = values("duan-a", r"desk\(s,%,%,%\)")
a('l','desk corner', (ux+w/2,uz+.525,1.076),170,197)
a('l','desk kick', (ux+w/2,uz+.525,.026),171,288)
_, ac, ar, _, az, az2, _ = values('duan-a', r'of \[%,%,%\]\)for\(const v of \[%,%,%,%\]\)lamp')
a('u','disc 1', (ac,az,h-.158),128,132)
a('u','disc 2', (ac,az2,h-.158),286,196)
a('u','disc 3', (ar,az,h-.158),63,295)
a('u','vent', (*values("duan-a",r"airReturn\(s,%,%,H,pi"),h-.047),56,51)

end, start, h, _, rear = values("duan-c", r"end=%,west=%,H=%,Z=%,rear=%")
entry, axis = values("duan-c", r"post,q\}=s,z=%,axis=%")
u, w = values("duan-c", r"\[\[%-axis,%,'永平书院  C 栋'")
px, pz = values("duan-c", r"vending\(s,%,%,pi")
c('f','copier L', (px-.4,pz-.931-.347,.021),155,263)
c('f','copier R', (px-.4,pz-.931+.347,.021),195,263)
c('f','cooler foot', (px-.456,pz+.417,.023),266,262)
c('f','second top', (px-.456,pz+.849+.417,2.012),318,132)
c('r','lintel L', (u+w/2,entry,2.277),119,142)
c('r','lintel R', (u-w/2,entry,2.277),162,141)
c('r','palm', (*values("duan-c",r"palm\(s,%,%,\.921"),.013),205,273)
c('r','palm wall', (*values("duan-c",r"palm\(s,%,%,1.008"),.013),38,238)
ux, uz, w = values("duan-c", r"desk\(s,%,%,%,-pi")
c('b','desk corner', (ux+.525,uz+w/2,1.076),47,215)
cx, cy = values("duan-c", r"analogClock\(first,%,%,")
c('b','clock', (start+.143,-1.182-cx,cy),199,84)
for (d, sx) in zip(values("duan-c",r"of \[\[%,%\],\[%,%\]\]"), (32,113,217,309)):
    c('l','jamb '+str(sx),(start+d,rear,h),sx,50)
px, pz, py, w = values("duan-c",r"tv\(s,%,%,%,%\)")
c('l','TV left top', (px-w/2,pz+.044,py+w*9/32),126,77)
c('l','TV right foot', (px+w/2,pz+.044,py-w*9/32),208,125)
c('u','disc', (16.037,-2.887,h-.158),185,179)
c('u','vent', (16.046,-1.789,h-.04),279,175)

# Seen in reverse from A105. The two outside picks sit at the foot
# of the visitor window. The study sill is obscured by planting.
street = group(92721018,A,'Street',1024)
xv, Xv = values("duan-visitor",r"\[%,%,'VISITOR")
xs0, Xs = values("duan-visitor",r"\[%,%,'STUDY")
f, = values("duan-visitor",r"e=edge\(s,\[X,%\]")
street('f','visitor L',(Xv,f,.254),921,534)
street('f','visitor R',(xv,f,.254),959,535)
for u in [Xs,xs0]:
    street('r','study bar',(u,f,2.49),99 if u==Xs else 146,478)
    street('r','study top',(u,f,3.717),99 if u==Xs else 146,443)
px, pz, py, w = values("duan-reception",r"tv\(s,%,%,%,%,")
v('f','TV top', (px-w/2,pz+.044,py+w*9/32),102,126)
v('f','TV foot', (px+w/2,pz+.044,py-w*9/32),180,171)
v('f','cart end', (px+.551,-3.414,.066),161,207)
door = xa-R
v('r','door jamb', (door,.884,2.683),218,54)
v('r','blade', (door,-.372,2.683),119,52)
v('b','window L', (xa-xv,2.09,2.558),142,69)
v('b','window R', (xa-Xv,2.09,2.558),259,69)
v('b','dim switch', (door-.592,2.077,1.494),51,145)
v('l','lamp', (*values('duan-reception', r'column\(s,%,%,\.159'),1.152),108,169)
v('l','table', values('duan-reception',r'roundBrass\(s,%,%,\.381,%\)'),110,200)
v('u','lamp 1', (-1.376,1.075,ha-.073),51,72)
v('u','lamp 2', (1.055,1.075,ha-.073),225,76)
v('u','lamp 3', (-.128,.43,ha-.061),137,118)
v('u','AC', (*values("duan-reception",r"cassette\(s,%,%,H"),ha-.081),106,203)

j = -hypot(X-x, Z-z)/2-xs+.085+.087
l, r = values("duan-seminar",r"const x=%,X=%,z=start")
s('f','shade L', (l,j+.124,2.51),52,107)
s('f','shade R', (r,j+.124,2.51),180,107)
s('f','sill', ((l+r)/2,j,.044),119,209)
s('f','camera', (*values('duan-seminar',r'column\(f,%,%,\.073'),3.803),59,32)
s('f','plant', (-1.427,-2.827,.018),68,228)
s('f','table', (*values('duan-seminar',r'roundBrass\(f,%,%,' ),.744),214,222)
u, z0 = values("duan-seminar",r"n=room\(f,%,%,pi")
bottom, top = values('duan-seminar',r'2.674,\.068,%,%,')
s('r','board top', (u-.041,z0-1.337,top),179,78)
s('r','board foot', (u-.041,z0-1.337,bottom),179,205)
s('r','bin', (1.474,-.416,.517),104,243)
px, pz, py, w = values("duan-seminar",r"tv\(f,%,%,%,%,")
s('b','TV top', (px+w/2,pz-.044,py+w*9/32),146,131)
s('b','TV foot', (px-w/2,pz-.044,py-w*9/32),206,166)
s('b','jamb', (.868+.596,L-xs,2.599),101,108)
ux, uz = values("duan-seminar",r"room\(f,%,%,-pi")
s('l','shelf L',(ux+.191,uz+.891,2.384),144,101)
s('l','shelf R',(ux+.191,uz-.891,2.384),248,101)
s('u','AC', (*values("duan-seminar",r"cassette\(f,%,%,H"),hs-.08),88,126)
s('u','spot', (.844,.346,hs-.086),195,125)
align.verify(6,18)
