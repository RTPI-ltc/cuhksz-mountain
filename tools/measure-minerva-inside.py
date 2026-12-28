"""Reproject Minerva's interiors to university panorama images.

The observations are part of the fit. A pixel residual says how closely
the picture lines up; it cannot verify the unseen room, wing or access
route. Only the two room doors are visible from two different stations.
"""
from math import pi, cos, sin, atan2
from panorama import Alignment, eye, values

align = Alignment()
north = values("north", r"northGrid=\[%,%,%\]")
inset, = values("north-levels", r"courtInset=%")
high, = values("north-levels", r"upperPlaza=%")
datum, = values("north-rooms", r"datum=%")
x, z, X, Z = values("north", r"eastWing=residence\(k,court,\[%,%\],\[%,%\]")
n, s = values("minerva-north", r"north=%,south=%")
t, end, depth_a = values("minerva-arts", r",t=%,X=%,D=%")
start_g, = values("minerva-games", r"const X=%,hinge")
start_q, w, d, hq = values("minerva-quiet", r"retreat\(room\(s,%,0,pi\),glass,%,%,'C',%\)")
half_q, half, door_q, door = values("minerva-thresholds", r"half=one\?%:%,H=one\?%:%")
ca, = values("minerva-arts", r"W,D,%,'C105'")
cg, = values("minerva-games", r"W,D,%,'C104'")


def frame(base, a, b, yaw=0):
    x, z, t = base
    return x + a*cos(t) - b*sin(t), z + a*sin(t) + b*cos(t), t + yaw


wing = frame(north, (x+X)/2-inset, (z+Z)/2, atan2(Z-z, X-x))


def group(pano, origin, title, ground=high+datum):
    camera = eye(pano, origin, ground)

    def check(face, width, name, point, x, y):
        px = round(512*x/width), round(512*y/width)
        align.check(title + ' ' + face + ' ' + name, camera, point, px, face, 512)
    return check


a = group(81098632, frame(wing, t, n), 'C105')
g = group(81098633, frame(wing, start_g, s, pi), 'C104')
q = group(81098634, frame(wing, start_q, s, pi), 'Quiet')
# From each side, pick both the near jamb and the jamb visible through
# it across the corridor. Measure the centre of the door frame trim.
a('b', 428, 'hinge', (ca-half,.012,.018), 52,352)
a('b', 428, 'frame', (ca-half,.012,door), 51,136)
a('r', 428, 'hinge', (ca+half,.024,.018), 326,387)
a('r', 428, 'frame', (ca+half,.024,door), 326,125)
a('r', 428, 'across base', (start_g-t-cg+half,s-n-.094,.02),417,295)
a('r', 428, 'across head', (start_g-t-cg+half,s-n-.094,door),417,169)
a('b', 428, 'partition foot', (.088,-.649,.042),140,330)
a('b', 428, 'track', (.088,-.649,3.492),140,48)
a('u', 244, 'air cassette', (3.529,-2.634,3.446),94,186)
xc, zc = values("minerva-arts", r"const xc=%,zc=%")
a('l',241,'table corner', (xc-1.556,zc+.595,.769),31,199)
a('l',241,'rear corner', (xc-1.556,zc-.595,.769),83,160)
a('f',301,'front corner', (xc+1.556,zc+.595,.769),120,198)
a('f',301,'rear corner', (xc+1.556,zc-.595,.769),42,193)
u,v,y,b = values("minerva-arts", r"tv\(right.l,%,%,%,%,0,true")
screen = end-t-.066-v-.044
a('f',301,'screen top', (screen,u-depth_a-b/2,y+b*9/32),119,132)
a('f',301,'screen base', (screen,u-depth_a+b/2,y-b*9/32),194,177)
a('r',428,'case top', (4.304-1.455,-.576,2.176),207,111)
a('r',428,'case bottom', (4.304-1.455,-.576,.126),210,410)

g('b',428,'left hinge', (cg+half,.03,.023),258,326)
g('b',428,'left frame', (cg+half,.03,door),257,156)
g('b',428,'right frame', (cg-half,.03,door),339,157)
g('b',428,'right hinge', (cg-half,.03,.023),341,319)
g('b',428,'across base', (start_g-t-ca+half,s-n-.094,.021),310,269)
g('b',428,'across head', (start_g-t-ca+half,s-n-.094,door),310,183)
g('f',301,'left blind', (2.093,-5.336,3.367),103,38)
g('f',301,'right blind', (3.701,-5.336,3.367),191,47)
g('f',301,'blind skirting', (2.093,-5.58,.009),104,229)
dx,dz=values("minerva-games",r"darts\(s,%,%\)")
g('f',301,'dart cabinet', (dx-.284,dz+.196,2.113),154,117)
g('f',301,'foot', (dx+.304,dz+.266,.034),190,232)
g('u',244,'left disc', (2.205,-3.006,3.425),99,136)
g('u',244,'right disc', (3.849,-3.006,3.425),200,150)
g('u',244,'cassette', (3.003,-2.051,3.475),155,84)
g('l',303,'shelf left', (.485,-1.535,1.928),36,117)
g('l',303,'shelf right', (.485,-3.196,1.928),160,118)
g('l',303,'low cupboard', (.485,-1.535,.148),36,251)

q('b',232,'left corner', (w-.066,-.078,hq),40,34)
q('b',232,'right corner', (.066,-.078,hq),175,35)
q('b',232,'skirting', (.066,-.078,.017),175,175)
q('b',232,'jamb', (w/2+.068+half_q,-.088,door_q),85,80)
q('b',232,'threshold', (w/2+.068-half_q,-.086,.016),130,176)
q('f',301,'left window', (w/2-.778,-d+.04,2.288),111,105)
q('f',301,'window sill', (w/2+.778,-d+.04,.663),192,190)
q('r',234,'clock', (w-.132,-d*(1-.524),2.03),120,72)
q('r',234,'disc', (w-.116,-d*(1-.457),2.027),94,72)
q('l',234,'scroll', (.108,-d*.441,1.88),94,78)
q('l',234,'scroll', (.108,-d*.634,1.88),182,78)
q('f',311,'fourth scroll', (.105,-d*.819-.198,1.334),42,159)
q('u',244,'vent', (w/2+.117,-3.03,hq-.084),137,137)
for i in range(1,4):
    q('d',246,'rush mat '+str(i),(.063+(w-.225)*i/4,-1.268-(d-1.386)/3,.024),61+70*(i-1),131)

base,=values("upper-health",r"b2Level=%")
origin=values("upper-health",r"centre=\[%,%\]")
b=group(92540952,frame(north,*origin,pi/2),'Clinic',base)
z,=values("upper-health",r"const \{post\}=s,z=%")
b('f',317,'door near', (1.119,z,3.418),196,92)
b('f',317,'outer jamb', (2.78,z,3.418),249,90)
b('f',317,'transom', (1.95,z,2.317),221,127)
b('f',317,'threshold', (1.119,z,.02),197,201)
b('f',317,'clock', (.698,z+.07,2.096),184,133)
b('f',317,'frosted corner', (-.52,z,2.89),145,108)
b('f',317,'scales', (.032,-4.65,1.88),162,141)
b('b',317,'counter', (1.54,3.039-.113,.98),82,178)
b('b',317,'counter end', (-1.28,3.039-.113,.98),229,178)
b('b',317,'display', (1.53,2.93,2.914),82,77)
b('b',317,'display base', (-1.289,2.93,2.071),228,121)
b('b',317,'pharmacy', (-1.55,2.898,2.04),247,119)
b('r',317,'transom', (2.859,-1.207,2.548),96,90)
b('r',317,'double door', (2.859,.232,2.029),176,120)
b('r',317,'column', (2.68,.318,3.405),181,36)
b('r',317,'column toe', (2.68,1.392,.023),244,236)
b('r',317,'stripe bend', (1.501,-.417,.014),121,299)
b('l',317,'jamb corner', (-2.271,-.187,2.548),173,75)
b('l',317,'side door', (-2.271,-1.091,2.029),242,110)
b('l',317,'column front', (-2.146,.24,.021),143,257)
b('l',317,'column return', (-2.146,1.288,3.408),67,11)
b('d',271,'purple print', (.023,.582,.018),137,195)
align.verify(5,18)
