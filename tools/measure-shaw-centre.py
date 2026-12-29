"""Reproject picked points in the university's foyer and two stage panoramas.

All six directions of a room share one centre and one orientation. The
building and both halls use the same local frames as the walkable scene.
"""
from math import sin, cos, pi
from panorama import eye, values, Alignment

grid = values("site", r"lowerGrid=\[%,%,%\]")
ground, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=59\.)%\)")
datum, = values("shaw-centre", r"const datum=%")
u, v = values("shaw-centre", r"const hall=room\(s,%,%\)")
check = Alignment()


def frame(x=0, z=0, a=0):
    X, Z, yaw = grid
    return (X+cos(yaw)*(u+x)-sin(yaw)*(v+z),
            Z+sin(yaw)*(u+x)+cos(yaw)*(v+z), yaw+a)


def mark(f, name, x, z, h, i, j):
    check.check(f+' '+name, cam, (x, z, h), (i, j), f, size)


def lobby(pattern):
    return values("shaw-lobby", pattern)


cam, size = eye(25301777, frame(), ground+datum), 362
H, = lobby(r"const H=%,stone=")
west, east, wall = lobby(r"const west=%,east=%,wall=%,")
centre, _ = values("shaw-centre", r"const front=%,side=%")
_, door = values("shaw-centre", r"stairSide=%,door=%")
ceiling, = lobby(r"3\.227,%,H\+\.039")
for x, i, j, top in [(3, 131, 205, 14), (-3, 227, 204, 8), (-8.8, 323, 204, 3)]:
    mark("f", "pier", x, centre-v-1.26, 0, i, j)
    mark("f", "pier cap", x, centre-v-1.26, ceiling, i-1, top)
mark("f", "door", door-u, centre-v, 0, 185, 201)
mark("f", "door", door-u, centre-v, 3.146, 185, 152)

_, a, b, z = lobby(r"\[\[%,%,%,%\],\[2,-18")
low, = lobby(r"face\.w,(?=3\.424)%,H")
for pos, x in [(a, 116), (b, 300)]:
    mark("r", "reveal", west, pos, low, x, 134)
    mark("r", "reveal", west, pos, 0, x, 216)
side, = lobby(r"const side=%")
mark("r", "west pair", side, z, 0, 198, 208)
mark("r", "west pair", side, z, 3.409, 198, 141)

A, B, back = lobby(r"const a=%,b=%,back=%")
for x, i in [(A, 169), (B, 278)]:
    mark("b", "oak", x, back, 0, i, 197)
    mark("b", "oak", x, back, 11.997, i, 92)
x, h, w = lobby(r"plaque\(wall,%,%,%\)")
for m in [-1, 1]:
    mark("b", "ribbon", A+x+m*.45*w, back+.143, h-.31*w, 223+19*m, 149)
mark("b", "shield", A+x, back+.096, h+.364*w, 223, 121)
x, z, _, _, h = lobby(r"'Shaw stalls entrance',%,%,%,%,%")
mark("b", "sound lock", x, z, h, 157, 171)
mark("b", "sound lock", x, z, 0, 157, 196)

z, = lobby(r"cut=%,t=")
for t, i in [(z, 136), (-12.95, 193)]:
    mark("l", "door below stair", east, t, 3.123, i, 149)
    mark("l", "door below stair", east, t, 0, i, 219)
mark("l", "landing", east, -13.4, 6.254, 176, 73)
turn, = lobby(r'const turn=%,cut=')
mark("l", "landing", east, turn, 4.062, 74, 132)
for x, u0 in [(5.482, 71), (.296, 155), (-4.793, 237)]:
    mark("u", "downlight", x, -20.053, H-.089, u0, 71-(u0-71)//20)
for x, u0, v0 in [(5.482, 82, 248), (.296, 165, 243), (-4.793, 247, 238)]:
    mark("u", "downlight", x, -9.132, H-.089, u0, v0)


def house(pattern):
    return values("shaw-theatres", pattern)


size = 336
x, z = house(r"const s=room\(hall,%,%,pi/2")
cam = eye(81098624, frame(x, z, pi/2), ground+datum)
half, rear, apron, lip, stage = house(r"const half=%,back=%,apron=%,lip=%,stage=%")
first, pitch = house(r"const z=%\+%\*j\+")
spacing, = values("theatre-seating", r"type==='house'\?%:")
for i, x in [(8, 29), (4, 105), (1, 166), (0, 189), (-3, 260), (-5, 313)]:
    mark("f", "front backrest", spacing*i, first+.21, 1.131, x, 223+round((x-29)*.024))
z, = house(r"const balconyFront=%")
mark("f", "balcony soffit", 0, z, 4.238, 187, 150)
mark("f", "balcony front", 0, z, 6.172, 187, 127)
mark("f", "control window", 0, rear-.247, 2.825, 187, 166)
cloth, = house(r"cloth=%")
for m in [-5, -2, 0, 3, 5]:
    mark("b", "floor light", m*1.097-.15, -26.017, 1.177, 188+m*17, 190)
for m, f, i in [(-1, "r", 178), (1, "l", 197)]:
    mark(f, "apron stripe", m*9.843, lip, stage, i, 196)
screen, z0, _, _, bottom, screen_top = house(r"post\((?=12\.057)%\*m,%,%,%,%,%")
for x, f in [(-screen, "r"), (screen, "l")]:
    mark(f, "upper screen", x, z0, (bottom+screen_top)/2, 93 if x < 0 else 290, 82 if x < 0 else 77)
dx, dz = house(r'patch\(%,lip\+%,\.054')
mark("d", "blue tape", dx, lip+dz, stage+.021, 151, 113)


def music(pattern):
    return values("shaw-music", pattern)


x, z = music(r"const s=room\(hall,%,%\)")
cam = eye(81098625, frame(x, z), ground+datum)
stage, lip = music(r"const stage=%,lip=%")
first, = music(r"const first=%,top=")
spacing, = values("theatre-seating", r"type==='concert'\?%:")
for i, x in [(4.5, 31), (2.5, 94), (.5, 159), (-.5, 192), (-3.5, 291)]:
    mark("f", "upholstery", i*spacing, first+.21, 1.018, x, 237+round((x-31)*.011))
rail, = music(r"balcony=%")
xBank, zBank, wBank, hBank = music(r"batten\(s,%,%,%,%,bank.length")
for m, xL in [(1, 39), (-1, 329)]:
    mark("f", "light bank", xBank+m*wBank*.474, zBank-.212, hBank-.533, xL, 38 if m>0 else 31)
mark("f", "rail", 0, rail, 5.194, 174, 108)
mark("f", "soffit", 0, rail, 3.037, 174, 152)
_, z0, x0, h, w = music(r"shield=edge\(s,\[%,%\][\s\S]+?plaque\(shield,%,%,%\)")
mark("b", "shield", x0-5.52, z0+.096, h+.364*w, 170, 41)
for m in [-1, 1]:
    mark("b", "ribbon", m*w*.45+x0-5.52, z0+.143, h-.31*w, 170+29*m, 85)
mark("b", "panel joint", 0, -33.914, 3.526, 171, 135)
mark("b", "back wall", 0, -33.914, stage, 171, 212)
for m, f in [(-1, "r"), (1, "l")]:
    mark(f, "monitor", m*6.334, -29.326, 3.738, 225 if m < 0 else 121, 127)
    dx, dz = music(r'patch\(%\*m,%,\.431')
    mark(f, "floor box", m*dx, dz, stage+.018, 169 if m < 0 else 179, 242 if m < 0 else 250)
x, z, _, H = music(r"'Shaw music splay',%,%,pi/2\+\.256,%,%")
mark("r", "side door", x, z, H-.103, 155, 173)
mark("r", "side door", x, z, 0, 155, 220)
rows = music(r"const rows=\[%,%,%,%,%,%\]")
h, = music(r"ceiling=\(x,z\)=>%\+")
for v, j in zip(rows, [29, 107, 184, 261]):
    mark("u", "light slot", 0, v, h+.022*(v+27), 168, j)
mark("d", "stage edge", 0, lip, stage, 175, 102)
check.verify(3.5, 9)
