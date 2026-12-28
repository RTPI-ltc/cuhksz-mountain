"""Photographic cross-check of the Zhi Ren arcade and performance hall.
Read model dimensions and camera poses from source. Observations are pixels
on the university's square cube faces at the two indicated display sizes.
Run python3 -B tools/measure-capsule.py from the project root.
"""
from math import atan2, cos, hypot, sin
from panorama import Alignment, eye, values

check = Alignment()
outside, inside = "capsule-arcade", "capsule-stage"
a, b, grid = values("site", r"lowerGrid=\[%,%,%\]")
U, V, u, v = values("west", r"pairs=zhi\?\[\[%,%\],.*?,\[%,%\]\]:")
level, = values("west", r"const h=dao\?[-.\d]+:%")
width = hypot(U-u, V-v)
angle = grid+atan2(V-v, U-u)
x, z = a+u*cos(grid)-v*sin(grid), b+u*sin(grid)+v*cos(grid)
floor, door, wall, mouth, reach = values(outside, "const floor=%,door=%,wall=%,mouth=%,reach=%")
rise, gate, opening = values(outside, "const rise=%,gate=%,opening=%")
left, right, top = values(outside, "const west=%,east=%,top=%")
level += floor
size, cam = 427, eye(82486957, (x, z, angle), level)


def pick(face, name, u, v, h, i, j):
    check.check(face+" "+name, cam, (u, v, h), (i, j), face, size)


# Grid lines inferred independently from across the deck (VR 26).
bays, trim = values("start-zone", r"const bays=%,dx=\(e.w-%\)/bays")
offset, = values("start-zone", r"const u=%\+dx\*i\n    e.bar")
d, e, height, depth, base = values("start-zone", r"e\.bar\(u-%,u\+%,-\.17,%,milk,%,%\)")
for face, n, side, back, i, j in [
    ("b", 3, 1, 1, 92, 326), ("b", 3, -1, 1, 136, 326), ("b", 3, -1, 0, 154, 301),
    ("l", 2, 1, 0, 46, 286), ("l", 2, 1, 1, 79, 286), ("l", 2, -1, 1, 95, 277),
    ("r", 4, -1, 1, 294, 256), ("r", 4, -1, 0, 322, 256), ("r", 5, -1, 1, 263, 236)
]:
    pick(face, "pillar foot", offset+n*(width-trim)/bays+d*side, base if back else base+depth, 0, i, j)

for h, j in [(0, 265), (top, 120)]:
    pick("f", "corner", left, wall, h, 20, j)
lintel, arch = values(outside, r"gate,mouth-wall,%,%,brown")
door_h, = values(outside, r"door\+opening/2,%,top")
for sign, i, k in [(-1, 162, 182), (1, 268, 247)]:
    for h, j in [(0, 283), (lintel, 148), (arch, 128)]:
        pick("f", "projecting portal", door+sign*gate/2, mouth, h, i, j)
    for h, j in [(0, 263), (door_h, 166)]:
        pick("f", "inner door frame", door+sign*opening/2, wall, h, k, j)
l, r, low, high = values(outside, r"face\.bar\(%,%,%,%,ink,\.059\)")
for p, i in [(l, 365), (r, 421)]:
    for h, j in [(low, 208), (high, 176)]:
        pick("f", "foyer screen", p, wall+.059, h, i, j)
first, step = values(outside, r"const a=%\+i\*%\n    face.bar")
low, high = values(outside, r"face\.bar\(a,a\+\.697,%,%,brown")
for i, col in enumerate([69, 96, 121, 148]):
    for h, row in [(low, 258), (high, 155)]:
        pick("f", "folding panel", first+step*i, wall, h, col, row)
m, = values(outside, r"const \{post,k\}=f,x=%")
l, r, h = values(outside, r"g.bar\(%,%,\.011,%,0xad713f")
for a, i in [(l, 294), (r, 323)]:
    for b, j in [(0, 242), (h, 195)]:
        pick("l", "lift frame", m, -a, b, i, j)
l, r, h = values(outside, r"of \[\[%,%,%\],\[4\.52,")
for a, i in [(l, 184), (r, 204)]:
    for b, j in [(0, 243), (h, 195)]:
        pick("l", "service door", m, -a, b, i, j)
c, gap = values(outside, r"const z=%\+d\*%")
m, = values(outside, r"const x=%\+i\*2\.542")
w, d, h = values(outside, r"post\(x,z,%,%,\.722,%")
for side, i0, i1 in [(-1, 39, 92), (1, 184, 231)]:
    for s, i in [(-1, i0), (1, i1)]:
        pick("r", "oak table", m-w/2, c+side*gap+s*d/2, h, i, 253)

# The narrow acoustic opening behind the ramp must be the very same
# opening when viewed from the hall. Both stations share the building axes.
u, v = values(outside, r"blackBox\(site\(k,\[\.\.\.f.p\(%,%\)")
L, R, F, B, H = values(inside, "const L=%,R=%,F=%,B=%,H=%")
centre, w = values(inside, r"\[%,%,true\]\]\)\{")
high, = values(inside, r"back\.bar\(x-w/2-\.038,x\+w/2\+\.038,%,")
assert abs(u-centre-door) < .001 and abs(v+B-reach) < .001
for sign, i in [(-1, 194), (1, 235)]:
    for h, j in [(0, 254), (high, 180)]:
        pick("f", "acoustic opening", u-centre+sign*w/2, reach, h+rise, i, j)

size, cam = 418, eye(82486956, (x+u*cos(angle)-v*sin(angle), z+u*sin(angle)+v*cos(angle), angle), level+rise)
for sign, i in [(-1, 353), (1, 418)]:
    for h, j in [(0, 271), (high, 181)]:
        pick("b", "acoustic opening", -centre-sign*w/2, B, h, i, j)
for face, border, a0, a1 in [("r", R, 100, 333), ("l", L, 308, 73)]:
    for other, i in [(F, a0), (B, a1)]:
        for h, j in [(0, 248), (2.293, 187)]:
            pick(face, "wall ends", border, other, h, i, j)
start, end = values(inside, r"front.bar\(%,%,\.011,2\.051")
panel, = values(inside, r"front\.bar\(L,R,%,2\.308")
for a, i in [(start, 196), (end, 230)]:
    for h, j in [(0, 288), (panel, 182)]:
        pick("f", "middle bay", a, F, h, i, j)
a, = values(inside, r"of \[-6\.483,%,6\.695\]")
for h, w, d, j in [
        (*values(inside, r"grille\(front,x,%,%,%\);"), 115),
        (*values(inside, r";grille\(front,x,%,%,%\)"), 55)]:
    for sign, i in [(-1, 199), (1, 258)]:
        pick("f", "ventilation", a+sign*w/2, F+.076, h+d/2, i, j)
for axis, pos, cols in [
    ("front", F+.049, [(r"of \[%,5\.811\]", 144, 208), (r"of \[%,3\.497\]", 63, 208)]),
    ("back", B-.049, [(r"of \[%,[-.\d]+\]\)lettering\(back", 43, 203),
                        (r"of \[-3\.598,%\]", 203, 204), (r"lettering\(back,%,'square'", 124, 204)])]:
    for pattern, i, j in cols:
        a, = values(inside, pattern)
        pick(axis[0], "stencil", a if axis=="front" else -a, pos, 1.52, i, j)
m, = values(inside, r"control=edge\(f,\[%,0\]")
l, r, h, H = values(inside, r"control.bar\(%,%,%,%,plaster")
for a, i in [(l, 93), (r, 308)]:
    for b, j in [(h, 186), (H, 139)]:
        pick("l", "gallery", m, -a, b, i, j)
for a, i in zip(values(inside, r"of \[%,%\]\)grille\(stage"), [128, 278]):
    pick("r", "end wall ventilation", R-.076, a, 2.683, i, 174)

check.verify(3, 8)
