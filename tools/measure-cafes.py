"""Check store landmarks in the six reference cameras.

Run python3 -B tools/measure-cafes.py. Points picked on 416 px squares are
reported on a 512 px square for consistency with the other campus checks.
This is a fit to the cited university panoramas, not a metric survey.
"""
from math import sqrt
import re
from panorama import Alignment, SOURCE, eye


def values(file, pattern):
    source = (SOURCE / (file + ".js")).read_text(encoding="utf8")
    match = re.search(pattern, source)
    if not match:
        raise ValueError("Missing " + pattern + " in " + file)
    return tuple(map(float, match.groups()))


frame = (293.5, 287.5, -.8468)
fit = Alignment()


def camera(scene, face, level):
    view = eye(scene, frame, level)

    def pick(label, point, pixel):
        fit.check(label, view, point, tuple(round(n*512/416) for n in pixel), face, 512)
    return pick


# Mark the edge of the wood, rather than a typeface-dependent glyph.
x0, z0 = values("coffee-bar", r"edge\(s,\[([\d.]+),([\d.]+)\]")
offset, = values("symposium", r"room\(e.l,([\d.]+),0\)")


def bar(u, v, h):
    return x0 - offset - u, z0 - v, h


p = camera(82486955, 'f', 58.45)
xl, face, xr, _, bot, top = values("symposium",
    r"panel\(\[(-?[\d.]+),([\d.]+)\],\[([\d.]+),([\d.]+)\],([\d.]+),([\d.]+),'timber'")
p('159 sign top left', bar(xl, face, top), (12, 64))
p('159 sign lower left', bar(xl, face, bot), (14, 136))
centre, spacing = values('symposium', r'const x=([.\d]+)\+i\*([.\d]+)')
z, h = values('symposium', r's\.diffuser\(x,(-?[\d.]+),([\d.]+),')
p('159 lamp 1', bar(centre-3*spacing, z, h), (91, 148))
p('159 lamp 3', bar(centre-spacing, z, h), (214, 146))
top, = values('symposium', r'const base=[.\d]+,top=([.\d]+)')
x, z, w, d = values('symposium', r'post\((-?[.\d]+),(-?[.\d]+),([.\d]+),([.\d]+),[.\d]+,top,black')
p('159 end of counter', bar(x+w/2, z+d/2, top), (382, 246))
p('159 start of counter', bar(x-w/2, z+d/2, top), (124, 247))
x, z, w, y = values('symposium', r'cafePanel\(s,([.\d]+),([.\d]+),([.\d]+),\[[.\d]+,([.\d]+)\],3\)')
p('159 poster on bar', bar(x-w/2, z, y), (269, 250))
p = camera(82486955, 'b', 58.45)
x, z, w, h, H = values("symposium", r"cafePanel\(s,(-?[\d.]+),([\d.]+),([\d.]+),\[([\d.]+),([\d.]+)\],5,true\)")
p('159 event top left', bar(x+w/2, z, H), (312, 157))
p('159 event lower right', bar(x-w/2, z, h), (376, 256))

# Both sides of the visitor entrance share the same physical jambs.
p = camera(70006043, 'f', 59.661)
right, v = values("tea-shop", r"right=([\d.]+),z=([\d.]+)")
l, r = values("tea-shop", r"const a=([\d.]+),b=([\d.]+)")
head, = values("tea-shop", r"post\([.\d]+,z,2\.026,[.\d]+,[.\d]+,([.\d]+),black\)")
base, = values("tea-shop", r"post\([.\d]+,z,2\.024,[.\d]+,-[.\d]+,([.\d]+),black,ash\)")
p('54 hinge left', (r, v, base), (135, 314))
p('54 hinge right', (l, v, base), (272, 314))
p('54 door head', (r, v, head), (135, 147))
ext, = values("tea-shop", r"edge\(s,\[right\+([.\d]+),z\]")
x, t, y, Y = values("tea-shop", r"cafePanel\(e.l,([.\d]+),([.\d]+),[.\d]+,\[([.\d]+),([.\d]+)\],12\)")
p('54 cup disk', (right+ext-x, v-t, (y+Y)/2), (205, 57))
x, h, t = values("tea-shop", r"e\.panel\(([.\d]+),w-[.\d]+,[.\d]+,([.\d]+),'timber',([.\d]+)")
p('54 fascia', (right+ext-x, v-t, h), (25, 7))
a0, = values("tea-shop", r"const a0=([.\d]+),a1")
p('54 poster lower left', (a0-.035, v-.165, .792), (292, 262))

p = camera(33712839, 'f', 59.661)
x, step = values("tea-shop", r"const x=([\d.]+)-j\*([\d.]+)")
z, w, d, y, Y = values("tea-shop", r"post\(x,([.\d]+),([.\d]+),([.\d]+),([.\d]+),([.\d]+),black\)")
for i, (px, py) in enumerate([(110, 43), (239, 45)]):
    u = x-i*step
    p('55 screen '+str(i+1)+' top', (u+w/2, z-d/2, Y), (px, py))
    p('55 screen '+str(i+1)+' base', (u-w/2, z-d/2, y), (px+119, py+79))
x, z, r = values('tea-shop', r"const tip=([\d.]+),front=([\d.]+),r=([.\d]+)")
d, top = values('tea-shop', r"s\.base\(outline\(([.\d]+)\),[.\d]+,([.\d]+),black")
p('55 counter bend', (x-r, z-d, top), (150, 321))

p = camera(70006042, 'f', 58.866)
b, L, R = values('lab-cafe', r"b=([\d.]+),L=([\d.]+),R=([\d.]+)")
x, = values('lab-cafe', r"panes,b-([\d.]+)\)")
span, = values('lab-cafe', r'const x=([\d.]+)\*m')
sill, = values('lab-cafe', r'post\(opening,0,[.\d]+,[.\d]+,-[.\d]+,([.\d]+),iron\)')
p('66 door foot left', (x+span, L, sill), (188, 232))
p('66 door foot right', (x-span, L, sill), (229, 232))
left, right, y, Y, t, d = values("lab-cafe",
    r"raised\(walk,name,([.\d]+),([.\d]+),([.\d]+),([.\d]+),([.\d]+),([.\d]+)")
p('66 wordmark', (b-(left+right)/2, L-t-d, (y+Y)/2), (208, 177))
u, v = values("lab-cafe", r"const head=edge\(s,\[([\d.]+),([\d.]+)\]")
x, h, r, t = values('lab-cafe', r"medallion\(head,([\d.]+),([\d.]+),([\d.]+),([\d.]+)\)")
p('66 roundel', (u-x, v-t, h), (206, 122))

p = camera(33712834, 'f', 58.866)
x, v = values('research-bar', r'room\(s,([\d.]+),([\d.]+),-pi\*\.75\)')


def diagonal(u, z, h):
    return x+(z-u)/sqrt(2), v-(z+u)/sqrt(2), h


cx, cz, width, floor, top = values("research-bar",
    r"pastry\(f,(-?[.\d]+),(-?[.\d]+),([.\d]+),([.\d]+),([.\d]+),panes")
# The front metal strip projects a little past the cabinet.
p('67 case lower right', diagonal(cx+width/2, cz+.045, floor), (116, 297))
p('67 case upper right', diagonal(cx+width/2, cz+.045, top), (116, 218))
boards = re.findall(r"menu\(f,(-?[.\d]+),(-?[.\d]+),([.\d]+),([.\d]+),([.\d]+),11\)",
                    (SOURCE / "research-bar.js").read_text(encoding="utf8"))
ax, az, y, w, h = map(float, boards[0])
p('67 first orange board', diagonal(ax-w/2, az+.0445, y+h), (6, 154))
ax, az, y, w, h = map(float, boards[-1])
p('67 last orange board', diagonal(ax+w/2, az+.0445, y), (118, 192))
x1, z1, x2, z2 = values("lab-cafe",
    r"for\(const \[x,z\] of \[\[([.\d]+),([.\d]+)\],\[([.\d]+),([.\d]+)\],\[[.\d]+,[.\d]+\]\]\)")
w, d = values("lab-cafe", r"post\(x,z,([.\d]+),([.\d]+),-[.\d]+,[.\d]+,cream\)")
p('67 pier left', (x1+w/2, z1+d/2, .007), (276, 301))
p('67 pier right', (x1+w/2, z1-d/2, .007), (327, 301))
z, = values('lab-cafe', r'panes,R-([\d.]+)\)')
p = camera(33712834, 'b', 58.866)
p('67 door foot left', (b, z-span, sill), (176, 286))
p('67 door foot right', (b, z+span, sill), (293, 286))
p('67 opposite pier', (x2-w/2, z2+d/2, .007), (137, 301))

p = camera(70009399, 'f', 58.866)
p('68 court door foot left', (b, z+span, sill), (184, 246))
p('68 court door foot right', (b, z-span, sill), (237, 246))
left, right, y, d, t = values("lab-cafe",
    r"plaza\.bar\((-?[.\d]+),([.\d]+),[.\d]+,([.\d]+),iron,([.\d]+),(-?[.\d]+)\)")
p('68 left edge', (b+d+t, R-left, y), (73, 149))
p('68 right edge', (b+d+t, R-right, y), (350, 149))
x, h, r, t = values('lab-cafe', r"medallion\(plaza,([\d.]+),([\d.]+),([\d.]+),([\d.]+)\)")
p('68 cup emblem', (b+t, R-x, h), (211, 149))
fit.verify(3.8, 9.5)
