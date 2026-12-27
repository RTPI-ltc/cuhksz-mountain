"""Reproject points from the start-zone model onto university VR faces.

Coordinates were picked by hand on the indicated previews. This is an
image alignment regression test on the input views, not an independent
survey. All reported distances use a common 512-pixel cube face.
"""
from math import cos, sin
import re

from panorama import Alignment, SOURCE, eye


def values(name, exp):
    src = (SOURCE / (name + ".js")).read_text(encoding="utf8")
    m = re.search(exp, src)
    if not m:
        raise ValueError(name + " no longer matches " + exp)
    return tuple(float(v) for v in m.groups())


fit = Alignment()
grid = (293.5, 287.5, -.8468)


def camera(pano, face, size, base=56.4, frame=(0, 0, 0)):
    view = eye(pano, grid, base)
    x, z, yaw = frame

    def at(label, u, v, h, a, b):
        p = (x + u*cos(yaw) - v*sin(yaw), z + u*sin(yaw) + v*cos(yaw), h)
        xy = tuple(round(t*512/size) for t in (a, b))
        fit.check(label, view, p, xy, face, 512)
    return at


G = values("old-gate", r"\.p\((14\.07),(138\.12)\),lowerGrid\[2\]\+([.\d]+)")
inner, gap, H = values("old-gate", r"x=j\*\(([\d.]+)\+i\*([\d.]+)\),h=([\d.]+)")
at = camera(69983125, "f", 464, 52.73, G)
for n, (u, a, b, c, d) in enumerate([
        (-inner-gap, 92, 251, 92, 80), (-inner, 159, 253, 159, 77),
        (inner, 360, 254, 362, 68), (inner+gap, 436, 257, 438, 65)]):
    at(f"Gate {n+1} foot", u, 0, .103, a, b)
    at(f"Gate {n+1} cap", u, 0, H, c, d)

at = camera(70003500, "f", 411, 55.61)
x, z = values("dao-yuan", r"const e=edge\(s,\[(51\.82),([.\d]+)\]")
l, r = values("dao-yuan", r"const u=([.\d]+),v=([.\d]+)")
extension, H = values("dao-yuan", r"q\(v,([.\d]+),(6\.852)\)")
for name, u, pick in [("west", l, 64), ("east", r, 360)]:
    at("Dao Yuan " + name + " corner", x-extension, z+u, H, pick, 98)
    at("Dao Yuan " + name + " soffit", x-extension, z+u, 5.185, pick, 132)
hinge, = values("dao-yuan", r"e.door\(([\d.]+),4.176")
at("Dao Yuan doors", x-.202, z+hinge, .576, 214, 218)

H, drop = values("west", r"const height=([\d.]+),peak=height-([\d.]+)")
width, = values("west", r"crown=volume\(s,0,0,([\d.]+)")
for pano, face, x, z, a, b in [
        (70003414, "r", width/2, 0, 1531, 386),
        (70011956, "l", -width/2, 0, 1127, 561),
        (92540875, "l", 0, 0, 1263, 1235.5),
        (92540876, "f", 0, 0, 2492, 1331),
        (69983125, "f", 0, width/2, 1229, 721)]:
    camera(pano, face, 2500)("Tower from " + str(pano), x, z, H, a, b)
x, z, sep = values("west", r"stand\(s,([\d.]+),([\d.]+),3,19.716,([\d.]+)\)")
camera(92540876, "d", 665)("Flag base, overhead", x, z, .38, 279, 295)
camera(70003414, "f", 324)("Flag base, street", x, z, .415, 166, 177)
for i, (u, v, px, py) in enumerate([(68.263, -22.848, 579, 423), (87.487, -22.186, 516, 522)]):
    x, z = values("west", rf"\[({u}),({v})\]")
    camera(92540876, "d", 665)("Zhi Ren corner " + str(i+1), x, z, .19, px, py)

garden = values("start-garden", r"deckOrigin=\[([-.\d]+),([-.\d]+),([-.\d]+)\]")
at = camera(70357705, "f", 312, frame=garden)
v, delta, x = values("start-garden", r"z=i\*([.\d]+)-([.\d]+),x=([.\d]+)")
at("Planter L", x, -2*v-delta, .246, 78, 210)
at("Planter R", x, 2*v-delta, .246, 206, 210)
u, z = values("start-garden", r"const x=(-[\d.]+),z=dir\*([\d.]+)")
camera(70357705, "b", 312, frame=garden)("Exercise bench", u, -z, .664, 207, 177)

wing = values("le-tian", r"leTianFrame=\[([-.\d]+),([-.\d]+),([-.\d]+)\]")
one, two, three = values("le-tian", r"leTianLevels=\[([.\d]+),([.\d]+),([.\d]+)\]")
at = camera(70357704, "f", 502, frame=wing)
door, = values("le-tian", r"doors=\[[.\d]+,([.\d]+)")
at("Le Tian main doorway", door, .043, one, 318, 286)
left, right = values("le-tian", r"const u=x-([\d.]+),v=x\+([\d.]+)")
at("Le Tian hood L", door-left, 1.958, 4.885, 217, 163)
at("Le Tian hood R", door+right, 1.958, 4.885, 428, 163)
x, z = values("le-tian", r"\[(13\.199),([.\d]+)\]")
at("Manhole", x, z, .277, 234, 365)
x, w = values("le-tian", r"const x=(-[.\d]+)\+m\*([.\d]+)")
at = camera(70357704, "l", 502, frame=wing)
at("Left banner base", x, .283, 6.971, 393, 169)
at("Right banner base", x+w+2.443, .283, 6.971, 453, 140)

at = camera(25310401, "f", 328, base=56.4+three, frame=wing)
x, z = values("le-tian-cide", r"post\((40\.11),(-[.\d]+)")
at("Maker pier", x, z+.25, 0, 163, 212)
x, z, w, d = values("le-tian-cide", r"workIsland\(s,(36\.896),(-[.\d]+),([.\d]+),([.\d]+)")
at("Maker bench", x+w/2, z-d/2, .917, 102, 197)
at = camera(25310680, "b", 328, base=56.4+three, frame=wing)
lo, hi = values("le-tian-cide", r"width=[.\d]+,lo=([.\d]+),hi=([.\d]+)")
x, z = values("le-tian-cide", r"display\(s,(21\.892),(-[.\d]+)")
width, = values("le-tian-cide", r"const width=([\d.]+),lo=")
at("Screen top L", x+.078, z+width/2, hi, 113, 97)
at("Screen top R", x+.078, z-width/2, hi, 302, 97)
at("Screen bottom L", x+.078, z+width/2, lo, 113, 201)
x, z, radius = values("le-tian-cide", r"const cx=([.\d]+),cz=(-[.\d]+),r0=([.\d]+)")
camera(25310680, "f", 328, base=56.4+three, frame=wing)(
    "Front tier foot", x+radius, z, 0, 154, 211)
fit.verify(8, 26)
