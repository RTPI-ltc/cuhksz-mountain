"""Check painted lines, kerbs, uprights and steps in East Gate VR 3 and 4.

Measurements on 356 and 344 pixel cube faces. Coordinates in lowerGrid.
Some marks use the midpoint of a visible edge. Ground marks include the
model's terrain interpolation. Do not interpret this as a building survey.
"""
from panorama import eye, values, terrain, Alignment

grid = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=59\.)%\)")
stairs, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=58\.35)%")
grade = terrain(grid, base)
check = Alignment()


def mark(face, label, x, z, h, i, j):
    check.check(face+" "+label, cam, (x, z, h), (i, j), face, size)


def ground(face, label, x, z, h, i, j):
    mark(face, label, x, z, grade(x, z)+h, i, j)


def square(pattern):
    return values("east-square", pattern)


def road(pattern):
    return values("east-road", pattern)


def booth(pattern):
    return values("east-arrival", pattern)


cam, size = eye(69983774, grid, base), 356
for match, u, v in [(r"line=\[\[%,%\]", 211, 319),
                    (r"\[(?=823\.339)%,%\]", 194, 221),
                    (r"\[(?=825\.694)%,%\]", 157, 267)]:
    ground("f", "lane arrow", *road(match), .262, u, v)
x, z, w = booth(r"reader\(g,%,%,%\)")
for edge, pixel in [(z, 149), (z+w, 79)]:
    mark("f", "inner arm", x, edge, grade(x, z)+1.539, pixel, 171)
u, v, w = booth(r"reader\(g,%,(?=-25\.)%,%\)")
for edge, pixel in [(v, 278), (v+w, 216)]:
    mark("f", "outer arm", u, edge, grade(u, v)+1.539, pixel, 167)
for a, b, pix in [(x, z, 148), (u, v, 278)]:
    mark("f", "reader", a+.844, b, grade(a, b)+2.027, pix, 160)
for target, left, right in [("20", 157, 215), ("24", 240, 307)]:
    a, b = booth(r"lettering\(g,%,(?=-"+target+r"\.)%\)")
    for side, col in [(1, left), (-1, right)]:
        ground("f", "recognition paint", a+.753, b+side*1.437, .244, col, 201)
x, z, width, depth, h, H = booth(r"volume\(guard,%,%,%,%,%,%")
u, v, w, d, soffit, _ = booth(r"guard.post\(%,%,%,%,%,%,milk")
mark("f", "awning corner", u-w/2, v+d/2, grade(815, -29.93)+soffit, 284, 142)
x, z, side, end = road(r"z=south\?%:%,x=south\?%:%")
a, b, c, d = road(r"for\(const u of \[%,%\]\)bollard\(s,u,z\+\(south\?%:%\)")
for u, col, row in [(a, 181, 216), (b, 226, 220), (831.317, 266, 222), (832.803, 305, 225)]:
    ground("r", "short post", u, z+(d if u < 831 else -.575), .208, col, row)
for u, col, row in [(b, 154, 226), (a, 201, 221)]:
    ground("l", "short post", u, x+c, .208, col, row)
u, v, _, _, r, phase = road(r"plantedCorner\(g,%,%,%,%,%,%\)")
ground("l", "flowering tree", u, v, .528, 275, 195)
u, v = road(r"const x=%\+\.789\*i[\s\S]*?\[x,%\]")
ground("l", "mouth of lane", u, v, .267, 80, 323)
ground("l", "mouth of lane", u, -15.432, .267, 145, 237)
a, b, c, d = road(r"s\.stripe\(\[828\.712,%\],\[%,%\],%,milk")
ground("l", "stop line", 829.19, a-.033, .271, 119, 331)
u, v, pitch, w, d = road(r"s.patch\(%,%\+j\*%,%,%,milk")
for sign, row in [(1, 218), (-1, 247)]:
    ground("b", "crosswalk", u+w*sign/2, v+7*pitch, .244, 180, row)
u, v, w, d = road(r"x=(?=838\.734)%,X=%,z=%,Z=%")
ground("b", "yellow box", u, -20.3, .264, 192, 210)
ground("b", "yellow box", v, -20.3, .264, 192, 201)

cam, size = eye(70040611, grid, base), 344
z0, z1, z2, z3, x, height = square(r"for\(const z of \[%,%,%,%\]\)upright\(g,%,z,%")
for v, i, j in [(z0, 7, 194), (z1, 83, 192), (z2, 231, 190), (z3, 308, 190)]:
    ground("b", "gate upright", x, v, .208, i, j)
    ground("b", "stone finial", x, v, height, i, 64)
z, = square(r"\{k\}=g,z=%,base=site")
x, v, h = square(r"A=q\(%,%,%\)")
for a, col in [(z+v, 120), (z-v, 201)]:
    ground("b", "name slab", x, a, h, col, 176)
left, right = square(r"const left=%,right=%")
ground("b", "white edge line", left, 16.56, .274, 171, 244)
x, z, h = square(r"g.fill\(\[\[(?=805\.594)%,%\],\[[^]]+\],\[[^]]+\]\],white,%")
ground("b", "near arrow", x, z, h, 201, 222)
x, z, w, d = square(r"low.patch\((?=789\.853)%,%,%,%,")
mark("d", "granite change", x+w/2, 16.78, 54.24-base+.154, 149, 277)
for face, side, pixel in [("l", 18.165, 61), ("r", 14.938, 276)]:
    mark(face, "granite change", x+w/2, side, 54.24-base+.154, pixel, 344)
for direction, i, j in [(1, 181, 196), (-1, 161, 194)]:
    x, z = values("gate-planting", r"fixture\(s,%,%,"+str(direction)+r"\)")
    f = "l" if direction > 0 else "r"
    mark(f, "lamp foot", x, z, 54.24-base+.2, i, j)
    mark(f, "lamp head", x, z, 54.24-base+6.061, i, 99 if f == "l" else 119)
a, b, v = values("gate-planting", r"for\(const x of \[%,%\]\)standpipe\(s,x,%\)")
for u, pix in [(a, 211), (b, 197)]:
    mark("l", "standpipe", u, v, 54.24-base+1.243, pix, 181)
    mark("l", "standpipe foot", u, v, 54.24-base+.213, pix, 195)
u, pitch, extra, rise, drop = values("east", r"x=%\+%\*i\+\(i>10\?%:0\),t=%-\(i\+1\)\*%")
z, d = values("east", r"for\(const \[v,d\] of \[\[%,%\],\[\.987")
for step, pixels in [(24, [(83, 185), (267, 187)]), (0, [(127, 161), (226, 162)])]:
    for sign, (i, j) in zip([1, -1], pixels):
        mark("f", "stair end", u+pitch*step+(extra if step else 0),
             z+d*sign/2, stairs-base+rise-(step+1)*drop+.018, i, j)
u, w = values("east", r"bridge=volume\(s,%,mid,%,span")
z, = values("east", r"back=-27\.349,front=%")
a, b, h, H = values("east", r"bridge\[2\].sign\(%,%,%,%,")
for t, i, j in [(a, 67, 86), (b, 262, 88)]:
    mark("f", "welcome top", u+w/2+1.446, z-t, stairs-base+H, i, j)
    mark("f", "welcome hem", u+w/2+1.446, z-t, stairs-base+h, i, j+8)
check.verify(3, 8)
