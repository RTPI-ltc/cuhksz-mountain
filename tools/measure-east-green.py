"""Reproject the models onto both sides of East Gate's inner lawn.

Pick positions are in pixels of the specified downscaled cube faces.
One camera for all six faces at a station. No per-face image warp.
"""
from panorama import eye, values, terrain, Alignment

grid = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=59\.)%\)")
school, = values("east", r"g=site\(k\),s=site\(k,lowerGrid,(?=58\.45)%")
hall, = values("shaw-centre", r"const datum=%")
office, = values("admin", r"const s=site\(k,lowerGrid,%")
grade = terrain(grid, base)
check = Alignment()


def mark(face, label, x, z, y, i, j):
    check.check(face+" "+label, cam, (x, z, y), (i, j), face, size)


def green(pattern):
    return values("east-lawn", pattern)


def door(pattern):
    return values("shaw-centre", pattern)


cam, size = eye(70040618, grid, base), 328
x, pitch, z, radius = values("green-gallery", r"column\(s,%\+j\*%,%,%,")
for col, pixel in [(1, 103), (0, 215)]:
    u = x+pitch*col
    mark("f", "round column", u, z-radius, school-base+12.076, pixel, 69)
    mark("f", "low column", u, z-radius, school-base+2, pixel, 163)
a, b = green(r"grating\(s,%,%,\.212")
mark("f", "grass grate", a, b, grade(a, b)+.221, 256, 208)
x, z, w, d = green(r"\[(?=713\.6)%,%,%,%,")
mark("f", "bed corner", x-w/2, z-d/2, grade(x-w/2, z-d/2)+.183, 174, 187)
x, z, w, d = green(r"\[(?=720\.09)%,%,%,%,")
mark("f", "bed corner", x-w/2, z-d/2, grade(x-w/2, z-d/2)+.183, 78, 188)
x, z, w, d = green(r"\[(?=714\.08)%,%,%,%,")
mark("b", "braced tree", x, z, grade(x, z)+.183, 187, 177)
x, z, w, d = green(r"\[(?=721\.38)%,%,%,%,")
mark("b", "braced tree", x, z, grade(x, z)+.183, 259, 178)
x, z = green(r"grating\(s,(?=708\.3)%,%,")
mark("r", "grass grate", x, z, grade(x, z)+.223, 198, 237)
x, z = green(r"grating\(s,(?=720\.)%,%,")
mark("l", "grass grate", x, z, grade(x, z)+.223, 154, 193)
x, z = green(r"access\(s,(?=703)%,%\)")
mark("r", "access slab", x, z, grade(x, z)+.208, 125, 191)
size = 379
for pattern, u, v in [(r"lamp\(s,(?=701)%,%", 340, 215), (r"lamp\(s,(?=694)%,%", 116, 203),
                      (r"lamp\(s,(?=691)%,%", 268, 201)]:
    x, z = green(pattern)
    mark("r", "lamp base", x, z, grade(x, z)+.129, u, v)
    if u == 340:
        height, = green(r"function lamp\(s,x,z,h=%")
        mark("r", "cap", x, z, grade(x, z)+height, u, 102)

x, z, w, d, y, h = values("east-towers", r"over=volume\(s,%,%,%,%,%,%,")
size = 456
for side, bottom, top in [(-1, 371, 335), (1, 38, 87)]:
    mark("u", "upper corner", x+side*w/2, z-d/2, h+school-base, top, 24+349)
    mark("u", "soffit", x+side*w/2, z-d/2, y+school-base, bottom, 73+349)
left, right, rear, front = values("li-wen", r"const left=%,right=%,back=%,front=%")
low, high, _, _, ceiling, top = values("li-wen", r"const a=%,b=%,bottom=%,ledge=%,soffit=%,top=%")
mark("l", "hall corner", left, front, top, 5, 25)
mark("l", "hall corner", right, front, top, 119, 128)
mark("l", "oak return", low, front, ceiling, 14, 61)
mark("l", "oak return", high, front, ceiling, 64, 101)
size = 464
mark("b", "hall rear", left, rear, top, 403, 83)

cam, size = eye(70040621, grid, base), 392
for side, pixel in [(-1, 241), (1, 139)]:
    mark("b", "raised hall", x+side*w/2, z-d/2, h+school-base, pixel, 103)
    mark("b", "soffit", x+side*w/2, z-d/2, y+school-base, pixel, 127)
mark("r", "shoulder", left, rear, top, 117, 24)
mark("r", "front corner", left, front, top, 193, 22)
v, pitch, _, lo, hi = values("li-wen", r"side.reveal\(%\+j\*%,%\+j\*1\.461,%,%,")
for i in [0, 3]:
    mark("r", "high slit", left, rear+v+pitch*i, hi, 147+7*i, 45)
    mark("r", "high slit", left, rear+v+pitch*i, lo, 147+7*i, 60)

# Measure the repeat of the actual guard posts on both sides. The plan
# starts at the wider landing on one side and at the front wall on the other.
wall, end, _, entrance = door(r"const front=%,side=%,stairSide=%,door=%")
L, R, start, deck = door(r"const L=%,R=%,start=%,deck=%")
pitch_l, pitch_r, first_l, first_r = door(r"run=west\?%:%,first=west\?%:%")
cap_l, cap_r, left_h, right_h = door(r"top=west\?%:%,stone=west\?%:%")
for face, x, begin, cap, h, coords in [
    ("r", R, wall, cap_r, right_h, [(51, 265), (120, 267), (189, 268), (259, 269), (329, 270)]),
    ("l", L, deck, cap_l, left_h, [(58, 259), (133, 259), (210, 260), (286, 262), (362, 263)]),
]:
    pitch, first = (pitch_r, first_r) if face == "r" else (pitch_l, first_l)
    for i, (u, v) in enumerate(coords):
        z = begin+first+(15+i-2 if face == 'r' else 4-i+2)*pitch
        mark(face, "upright", x, z, hall+h, u, v)
        mark(face, "handrail", x, z, hall+cap, u, round(206+i*1.75 if face == "r" else 190+i*1.5))
mark("f", "stone lip", L, deck, hall+left_h, 101, 232)
mark("f", "post", L, deck, hall+cap_l, 96, 197)
B, = door(r"const b=%,width=b-side")
_, lintel, = door(r"const low=%,hi=%")
seam, = door(r"const seam=%")
mark("f", "letter band", end+seam, wall+.239, hall+lintel, 1, 48)
mark("f", "letter band", B, wall+.239, hall+lintel, 186, 49)
mark("f", "vestibule", entrance, wall, hall, 114, 212)
x, d, bottom, X, _, _, _, _, y = door(r"print\(\[q\(%,%,%\),q\(%,%,%\),q\(%,%,%\)")
mark("f", "banner", B+x, wall+d, hall+y, 187, 15)
mark("f", "banner", B+X, wall+d, hall+y, 237, 17)
mark("f", "banner", B+X, wall+d, hall+bottom, 237, 210)
u, = door(r"const x=(?=719\.)%,end=")
_, _, lo, hi = door(r"face.bar\(%,(?=8\.666)%,%,%")
mark("f", "side roof", u, wall, hall+hi, 273, 93)
mark("f", "side transom", u, wall, hall+lo, 273, 142)

x, near, turn, stone, end = values("admin", r"const glass=%,near=%,turn=%,stone=%,end=%")
_, y, h = values(
    "admin", r"%,near-turn,%,%,graphite")
for z, i in [(near, 62), (turn, 153)]:
    mark("l", "glass", x, z, office-base+h, i, 72)
    mark("l", "glass", x, z, office-base+y, i, 160)
d, = values("admin-silk", r"const d=%,q=e.l.q")
a, b = values("admin-silk", r"pair=\[\[%,'.+?'\],\[%,'")
w, y, h = values("admin-silk", r"Shaw view . .\+text,a,a\+%,%,%")
for z, u, U in [(turn-a, 186, 204), (turn-b, 225, 242)]:
    mark("l", "scroll", stone+d, z, office-base+h, u, 78)
    mark("l", "scroll", stone+d, z-w, office-base+y, U, 174)
check.verify(3, 8)
