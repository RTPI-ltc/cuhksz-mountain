"""Registration against the two university dining panoramas. Points were used in fitting."""
from math import sin, cos
from panorama import eye, values, Alignment

reg = Alignment()
x, z, a = values("streetscape", r"museFrame=\[%,%,%\]")
h, = values("residences", r"const g=site\(k,museFrame\),s=site\(k,museFrame,%\)")
u, v, lift = values("muse-hall", r"site\(k,\[\.\.\.g.p\(%,%\),g.angle\],g.y\([^)]+\)\+%")
ix, iz = values("muse-menu", r"lunaEye=\[%,%\]")


def view(scene, X, Z, size):
    lens = eye(scene, (x + cos(a)*X - sin(a)*Z, z + sin(a)*X + cos(a)*Z, a), h + lift)

    def mark(face, name, p, pixel):
        target = tuple(round(i * 512 / size) for i in pixel)
        reg.check(name, lens, p, target, face, 512)
    return mark


porch = view(33712848, u, v, 342)
for sign, (px, py) in zip((-1, 1), [(145, 220), (199, 220)]):
    jamb, = values("muse-hall", r"const x=j\*%")
    porch("f", "Glass jamb", (jamb*sign, 0, .009), (px, py))
for x1, pixel in zip(values("muse-hall", r"for\(const x of \[%,%\]\)lantern"),
                     ((12, 99), (217, 75))):
    porch("f", "Hanging lantern", (x1, .809, 3.284 if x1 < 0 else 3.853), pixel)
post, y, top = values("muse-apron", r"fascia=edge\(s,\[-[\d.]+,%\][^\n]*\n  fascia.bar\([^,]+,fascia.w,%,%,")
porch("f", "Nosing underneath", (0, post+.146, y), (173, 38))
# The top of the fascia is cropped on this face. Use the transom instead.
x1, = values("muse-hall", r"4.034:(3.569)")
y1, = values("muse-hall", r"for\(const y of \[2.499,%,3.714")
porch("f", "Transom end", (-x1, .041, y1+.032), (58, 119))
x1, v1 = values("muse-apron", r"bench\(s,%,%\)\n  bench\(s,-12")
porch("r", "Stone seat", (x1-1.538, v1, .005), (228, 204))
porch("r", "Tree by seat", (14.318, 10.495, .005), (236, 189))
z1, = values("muse-apron", r"patch\(x,%,1.996")
for d, pixel in zip((-.23, .23), (228, 286)):
    porch("d", "Drain lip", (-.071, z1+d, .034), (171, pixel))
X, Z, w = values("muse-apron", r"patch\(%,%,%,6.169")
porch("d", "Grey band", (X+w/2, 5.24, .018), (48, 171))
corner, back = values("residences", r"\[-53.18,-33.03\],\[%,%\]")
porch("u", "Loggia top", (corner-u, back-v+1.487, 30.86-lift), (153, 195))

inside = view(82486950, u+ix, v+iz, 310)
for pattern, face, p in [(r"globe\((1.204),%,%\)", "f", (175, 70)),
                          (r"globe\((-1.334),%,%\)", "b", (138, 83)),
                          (r"globe\((-.112),%,%\)", "u", (225, 125))]:
    inside(face, "White globe", values("muse-room", pattern), p)
X, Z, H = values("muse-room", r"post\(%,%,.385,.391,%,")
inside("u", "Square air grille", (X, Z, H), (158, 102))
X, Z, W, H = values("muse-room", r"post\(%,%,.117,%,%,")
for d, p in zip((-1, 1), ((25, 282), (231, 285))):
    inside("u", "Strip light", (X, Z+d*W/2, H), p)
X, Z = values("muse-room", r"rowTable\(s,%,%,i,true\)")
for d, p in zip((1, -1), ((122, 305), (270, 305))):
    inside("r", "White tabletop", (X+d*.723/2, Z-1.095, .776), p)
# The pixel pick lies at the bottom of the timber, not on the set-back foot.
za, wa, zb, wb, x0 = values("muse-room", r"of \[\[%,%\],\[%,%\]\]\)trough\(%,z,w")
depth, = values("muse-room", r"leafyDivider\(f,0,0,w,%")
bottom, = values("hall-furniture", r"post\(x,z,w,d,%,.986")
corner_view = view(82486950, u+ix, v+iz, 398)
for z0, pixel in [(zb-wb/2, (94, 386)), (za+wa/2, (267, 397))]:
    corner_view("b", "Timber lower corner", (x0+depth/2, z0, bottom), pixel)
reg.verify(10, 22)
