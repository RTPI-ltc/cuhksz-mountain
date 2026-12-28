"""Projection checks for Duan C101–103 and the public kitchen.
Pixels are observations on the campus tour, independent of model
rendering. They are used for alignment, not withheld survey data.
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

bx,bz,bX,bZ = values("north", r"D=residence\(k,west,\[%,%\],\[%,%\]")
B = frame(north,(bx+bX)/2-west,(bz+bZ)/2,atan2(bZ-bz,bX-bx))
floor, = values("duan-b",r"high=%")
mx,mz,mh = values("duan-music",r"const x0=%,z0=%,H=%")
gx,gz,gh,gd = values("duan-games",r"const x0=%,z0=%,H=%,door=%")
ux,uz,uh,ud = values("duan-studio",r"const x0=%,z0=%,H=%,door=%")
kx,kz,kh,kd,kr = values("duan-kitchen",r"const x0=%,z0=%,H=%,Z=%,reveal=%")
threshold,rear = values("duan-acoustics",r"threshold=%,rear=%")
music=frame(C,mx,mz)
games=frame(C,gx,gz,-pi/2)
studio=frame(C,ux,uz)
kitchen=frame(B,kx,kz)
m=group(86404079,music,'C101',300)
l=group(86404079,music,'C101',283)
g=group(86404077,games,'C102',271)
a=group(92721288,studio,'C103',335)
k=group(86404081,kitchen,'B211',352,high+floor)

# C101. The recess in front of the door is distinct from the plane
# carrying the switches. The piano and clock are on the same wall.
x,X,d,u,v,top,rail = values("duan-music",r"shell\(g,glass,%,%,'C101','音乐室',%,\[\[%,%,%,%\]")
w, = values("duan-acoustics",r"width=id==='C101'\?%:")
m('f','mid rail',(x+(u+v)/2-mx,rear-mz,rail),142,113)
m('f','sill',(x+(u+v)/2-mx,rear-mz,.068),142,200)
m('f','shade top',(x+u-mx,rear-mz,top),118,66)
m('f','shade end',(x+v-mx,rear-mz,top),178,66)
m('b','left lintel',(d-mx+w/2,threshold-mz,2.398),149,90)
m('b','right lintel',(d-mx-w/2,threshold-mz,2.398),245,90)
m('b','door L',(d-mx+w/2,threshold-mz,.039),149,243)
m('b','door R',(d-mx-w/2,threshold-mz,.039),245,243)
cu,cy = values("duan-music",r"\.057\)\},%,%,\.168")
l('l','clock',(x-mx+.105,threshold-mz-cu,cy),221,88)
px,pz=values('duan-music',r'keyboard\(room\(s,%,%,-pi')
l('l','piano top',(px+.251,pz+.793,1.285),147,159)
l('l','keyboard',(px+.372+values("duan-music",r"extension:%")[0],pz+.661,.749),169,231)
m('u','AC',(*values('duan-music',r'cassette\(s,%,%,'),mh-.142),112,224)
for j,(x,z,u,v) in enumerate([(-.431,.759,122,100),(-.431,-.588,122,188),(.983,-.177,214,162),(-.981,-.181,87,164)]):
    m('u','stroke '+str(j),(x,z,mh-.247),u,v)
m('u','spot L',(-1.175,.727,mh-.069),74,103)
m('u','spot R',(.668,.727,mh-.069),194,103)

# C102. Door and high window are on opposite sides of the playing surface.
x,X,u,v,top,rail,y=values("duan-games",r"shell\(g,panes,%,%,'C102','休闲游戏室',door,\[\[%,%,%,%,%\]")
for j,p in enumerate([85,129,174]):
    g('f','print '+str(j),(-3.118+1.638+1.365*j,-4.021,2.092),p,116)
cx,cz=values("duan-games",r"room\(g,%,%\),\{post,k,q\}")
g('f','pocket L',(cx-1.554,cz-.793,.894),46,172)
g('f','far centre',(cx,cz-.793,.894),132,172)
g('f','pocket R',(cx+1.554,cz-.793,.894),214,172)
g('f','near centre',(cx,cz+.793,.894),125,238)
g('r','window bar',(gz-rear,x+(u+v)/2-gx,top),41,90)
g('r','window R',(gz-rear,x+v-gx,top),78,92)
g('r','recess foot',(1.975,.166,.081),148,239)
g('l','jamb',(gz-threshold,gd-gx+.71,2.315),220,99)
g('l','switch',(gz-threshold+.15,X-gx-2.247,2.055),101,111)
g('l','clock',(gz-threshold+.251,X-gx-4.33,2.307),189,101)
g('l','cue L',(-2.936,.342,1.53),122,131)
g('l','cue R',(-2.936,.867,1.558),100,131)
left,d,z = values('duan-games',r'const left=%,d=%,z=%')
g('b','case L',(left+9*d,z-.217,2.506),45,85)
g('b','case R',(left,z-.217,2.506),254,85)
g('b','desk edge',(-.118,1.527-.379,.768),146,222)
gu=group(86404077,games,'C102',193)
gu('u','AC',(*values('duan-games',r'cassette\(s,%,%,'),gh-.191),76,85)

# C103. Both window bars are visible above the folding seats.
x,X,u,v,h,r,U,V = values("duan-studio",r"shell\(g,panes,%,%,'C103','活动室',door,\[\[%,%,%,%\],\[%,%,")
for t,p in zip((u,v,U,V),(24,114,209,295)):
    a('f','rail '+str(p),(x-ux+t,rear-uz,r),p,114)
a('f','central plant',(*values('duan-studio',r'\{post,k,q\}=room\(s,%,%\)'),.023),198,328)
tx,tz,ty,w = values("duan-studio",r"tv\(s,%,%,%,%,pi")
a('r','TV L',(tx-.044,tz-w/2,ty+w*9/32),70,142)
a('r','TV R',(tx-.044,tz+w/2,ty-w*9/32),159,194)
a('b','jamb L',(ud-ux+.71,threshold-uz,2.398),239,121)
a('b','jamb R',(ud-ux-.71,threshold-uz,2.398),310,122)
a('b','door foot',(ud-ux+.71,threshold-uz,.039),239,248)
for j,p in enumerate([54,91,122,155]):
    a('b','picture '+str(j),(X-ux-1.609-.603*j,threshold-uz-.121,1.924),p,144)
a('b','round table',(*values("duan-studio",r"cafe\(s,%,%\)"),.724),181,235)
for j,p in enumerate([94,163,228]):
    a('l','art '+str(j),(x-ux+.121,threshold-uz-1.646-j*1.451,2.108),p,141)
ac=group(92721288,studio,'C103',193)
ac('u','AC',(*values("duan-studio",r"cassette\(s,%,%,"),uh-.103),94,104)
ac('u','panel L',(-1.966+1.2275,1.2595,uh-.102),68,39)
ac('u','panel R',(1.9-1.2275,-2.1555,uh-.102),124,181)

# B211. Measure the sides of the plaster reveals separately from glazing.
for j,u in enumerate([-1.873+.773,1.136-.773,1.136+.773],1):
    k('f','jamb '+str(j),(u,kr,2.367),[0,94,201,315][j],110)
k('f','air return',(1.136-.018,kr+.264,kh-.318-values('duan-kitchen',r'acGap=%')[0]),267,95)
k('f','bar corner',(.118-2.437/2,-1.552+.424,1.038),2,247)
k('f','bar edge',(.118-2.437/2,-1.552-.394,1.038),70,217)
X=1.5*hypot(bX-bx,bZ-bz)/13-kx-values('duan-kitchen',r'lining=%')[0]
k('r','dispenser',(X-.618,-2.28+.304,1.669),45,167)
k('r','table end',(X-.75,-2.28+4.0775,.798),292,229)
k('r','ceiling',(X,0,kh),174,96)
dx,=values('duan-kitchen',r'const doorX=%')
k('b','lintel L',(dx+.787,kd,2.319),251,131)
k('b','lintel R',(dx-.787,kd,2.319),337,131)
k('b','hinge foot',(dx+.787,kd,.018),253,257)
k('b','clock',(1.31,kd-.063,1.88),103,153)
k('b','prep table',(.352,kd-.74,.798),152,228)
x=-.5*hypot(bX-bx,bZ-bz)/13-kx
k('l','hob edge',(x+.747,-1.925,.91),274,208)
k('l','toe kick',(x+.64,-1.925,.031),274,251)
k('l','cabinet',(x+.48,-1.925,2.567),266,123)
k('l','hood',(x+.574,-1.021,1.886),224,159)
align.verify(6,18)
