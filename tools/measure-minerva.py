"""Register the street arrival, stairs and two crossings to panorama 188.

Read the model's finished grade for each road mark. Reference coordinates
are hand-picked on the university's cube faces resized to 522 px square.
This measures screen alignment and does not establish survey accuracy.
"""
from bisect import bisect_right
from json import loads
from math import sin, cos
from struct import unpack_from
import re
from panorama import Alignment, SOURCE, eye

DATA = SOURCE.parent / "data"
GRID = loads((DATA / "grid.json").read_text())
HEIGHT = (DATA / "surface.bin").read_bytes()
NORTH = (-590, -364, -.456)
MUSE = (-546, -141, -.451)


def xy(frame, u, v):
    x, z, a = frame
    return x + u*cos(a) - v*sin(a), z + u*sin(a) + v*cos(a)


def ground(x, z):
    def coord(axis, p):
        a, k = GRID[axis], GRID["knots"]
        i = bisect_right(a, p) - 1
        t = (p-a[i])/(a[i+1]-a[i])
        return (k[i]*(1-t)+k[i+1]*t)*512

    u, v = coord("x", x), coord("z", z)
    a, b = int(u), int(v)
    u, v = u-a, v-b

    def h(i, j):
        return unpack_from("<f", HEIGHT, 4*((b+j)*513+a+i))[0]

    if u+v <= 1:
        return (1-u-v)*h(0, 0)+u*h(1, 0)+v*h(0, 1)
    return (u+v-1)*h(1, 1)+(1-v)*h(1, 0)+(1-u)*h(0, 1)


def report():
    camera = eye(69984771, (0, 0, 0), 0)
    result = Alignment()

    def measure(label, xy, h, pixel, face="f"):
        result.check(label, camera, (*xy, h), pixel, face, 522)

    def value(file, name):
        text = (SOURCE / file).read_text(encoding="utf-8")
        return float(re.search(name+r"=([-\d.]+)", text)[1])

    base = value("north-lift.js", "b3Level")
    for x, at in [(-17.304, (389, 237)), (-8.712, (449, 237))]:
        measure("B3 canopy", xy(NORTH, x, 51.968), base+3.677, at)
    for x, at in [(-17.191, (389, 217)), (-8.837, (450, 214))]:
        measure("B3 head wall", xy(NORTH, x, 50.104), base+7.727, at)
    # The planter follows the sloped fan between the B3 door and the stair.
    stair_y = value("north-ramp.js", "landingY")
    stair_z = value("north-ramp.js", "landingZ")
    x, z = -13.625, 58.91
    curb = 85.054 - .292*x
    end = ground(*xy(NORTH, x, curb))+.219
    left = base + (end-base)*(z-50)/(curb-50)
    right = base + (stair_y-base)*(z-50)/(stair_z-50)
    t = (x+16.6)/7.95
    fan = max(left+(right-left)*t*t*(3-2*t), ground(*xy(NORTH, x, z))+.183)
    measure("Curved kerb", xy(NORTH, x, z), fan+.059+.196, (428, 263))
    bank = (SOURCE / "north-bank.js").read_text(encoding="utf-8")
    for j, (h, pixel) in enumerate([(85.219, (272, 258)), (87.615, (350, 241)), (83.901, (18, 291))]):
        pattern = r"\[(-[\d.]+),([\d.]+),"+["6.643", "6.669", "8.993"][j]+r"\]"
        p = map(float, re.search(pattern, bank).groups())
        measure("Light on planted bank", xy(NORTH, *p), h, pixel)
    north = (SOURCE / "north.js").read_text(encoding="utf-8")
    start, bay = map(float, re.search(r"const x=([\d.]+)\+([\d.]+)\*i\s+facade.reveal", north).groups())
    for i, p in enumerate([(501, 188), (461, 191), (424, 193), (389, 196)]):
        x = -69.16+start+bay*(12-i)+1.153
        measure("Square window "+str(i+1), xy(NORTH, x, 44.059), 91.76+3.32, p)

    u = value("north-ramp.js", "const u")
    z = 85.054-.292*u-.457
    p = xy(NORTH, u, z)
    y = ground(*xy(NORTH, u, z+.457))+.219
    measure("Light base", p, y, (61, 327), "r")
    measure("Light head", xy((*p, NORTH[2]-.284), 0, 1.424), y+6.333, (107, 87), "r")
    measure("Bottom stair", xy(NORTH, 5.318, stair_z), stair_y, (157, 293), "r")
    slope = (SOURCE / "north-slope.js").read_text(encoding="utf-8")
    wall = float(re.search(r"const wall=\[\[5\.332,71\.869,([\d.]+)", slope)[1])
    measure("Retaining wall", xy(NORTH, 5.332, 71.869), wall, (139, 257), "r")
    south = north.split("function southBlock(k,s){", 1)[1]
    west, _, _, front = map(float, re.search(
        r"const west=([\d.]+),east=([\d.]+),north=([\d.]+),south=([\d.]+)", south).groups())
    base, interval, cap, fins = map(float, re.search(
        r"const start=([\d.]+),step=([\d.]+),H=start\+step\*4\+([\d.]+),screen=H\+([\d.]+)", south).groups())
    screen = value("north-levels.js", "upperPlaza") + base + 4*interval + cap + fins
    measure("South roof", xy(NORTH, west, front), screen, (57, 68), "r")
    road = (*xy(MUSE, 44.516, -126.214), MUSE[2]-.289)
    for name, p, rise, target, face in [
        ("Across to B3", road[:2], .266, (243, 309), "r"),
        ("Across to Muse", xy(MUSE, 36.832, -109.648), .266, (231, 306), "b"),
        ("Street map", xy(road, -4.067, 14.762), 1.953, (77, 262), "b"),
        ("Brown post", xy(road, -4.028, 11.959), 1.4, (35, 281), "b"),
        ("Pedestrian sign", xy(road, -7.342, 19.183), 2.512, (171, 242), "b"),
    ]:
        measure(name, p, ground(*p)+rise, target, face)
    result.verify(14, 32)


if __name__ == "__main__":
    report()
