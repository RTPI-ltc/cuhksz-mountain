"""Cross-check the Upper Gate from two aerials and the street panorama.

Run from the root with python3 -B tools/measure-upper-gate.py. Uses the
standard library and NumPy. Pixel picks are from the university panorama
faces at 2500 pixels per side (IDs 92540878 and 92540879). Local metric
scale comes from the Muse block, not from surveyed ground control.
"""
from math import hypot, sin, cos
from statistics import mean
import re
import numpy as np
from panorama import Alignment, SOURCE, eye

# Camera centres and rotations fitted to the two panoramas. U is the
# baseline. Camera and world vectors use right, up, back, in that order.
# This small check starts at the fitted extrinsics, not at feature matching.
C = np.array([56.86465816, 119.13887774, 68.15688969])
U = np.array([-6.02329957, -34.33233309, -150.68220502])
R = np.array([
    [[.14698715, -.00187831, -.98913662],
     [.00373499, .99999212, -.00134390],
     [.98913135, -.00349688, .14699301]],
    [[.67703015, .00144965, .73595385],
     [.00136602, .99999386, -.00322639],
     [-.73595401, .00318969, .67702402]],
])

# First image is always mobile_l. The last three columns give the
# second face, x and y. Do not use the hidden foot to infer a height.
PICKS = [
    ("Outer cap", 2008, 1951.333, "r", 1464, 2090.5),
    ("Inner right cap", 2023.333, 1952, "r", 1502, 2085),
    ("Inner left cap", 2055.667, 1983.667, "r", 1586.5, 2126.5),
    ("Outer foot", 2008.333, 1998, "r", 1464, 2168.5),
    ("Inner right foot", 2023.333, 2015, "r", 1502, 2192),
    ("Hidden foot", 2056.333, 2021, "r", 1586, 2239.5),
    ("B3 threshold", 1344.667, 1861.333, "d", 2106.053, 245.084),
    ("Left stair", 1386.667, 1926.667, "d", 1971.417, 548.796),
    ("Right stair", 1448, 1942.667, "d", 2043.432, 680.301),
    ("Left curb", 1228.667, 1961.333, "d", 1551.856, 425.120),
    ("Right curb", 1455.333, 1966.667, "d", 1993.335, 760.142),
    ("Crossing A", 1378, 1970, "d", 1819.561, 663.080),
    ("Crossing B", 1358.667, 1990, "d", 1720.933, 695.956),
    ("Terrace edge", 1880.807, 1864.518, "r", 1289.565, 2041.703),
    ("Terrace doorway", 1763.763, 1811.914, "r", 1047.029, 2021.229),
    ("Court corner", 2092.382, 2063.460, "r", 1745.6, 2270),
    ("Court paint", 2092.382, 2082.716, "r", 1780.8, 2319.6),
    ("Court mast base", 1959.014, 2076.297, "r", 1690.4, 2490),
]


def ray(i, face, u, v):
    x, y = u / 1250 - 1, 1 - v / 1250
    local = {"l": (-1, y, -x), "r": (1, y, x), "d": (x, -1, -y)}
    return R[i] @ local[face]


def triangulate(x, y, face, u, v):
    p, q = ray(0, "l", x, y), ray(1, face, u, v)
    t, r = np.linalg.lstsq(np.stack([p, -q], axis=1), U, rcond=None)[0]
    if min(t, r) <= 0:
        raise ValueError("Intersection behind a camera")
    a, b = C+t*p, C+U+r*q
    return (a+b)/2, np.linalg.norm(a-b)


def aerial():
    keep = {}
    print("Anchor                    gap (m)    height above Muse (m)")
    for name, *pick in PICKS:
        point, gap = triangulate(*pick)
        if gap <= .65:
            keep[name] = point
        print(f"{name:24} {gap:7.3f}    {point[1]:8.2f}" + ("   excluded" if gap > .65 else ""))
    assert "Hidden foot" not in keep
    a = keep["Inner left cap"] - keep["Inner right cap"]
    b = keep["Outer cap"] - keep["Inner right cap"]
    half = hypot(a[0], a[2])/2
    level = mean(keep[n][1] for n in ["Outer foot", "Inner right foot"])
    print(f"Post centres from axis: {half:.2f}, {half+hypot(b[0], b[2]):.2f} m")
    outer = keep["Outer cap"][1]-keep["Outer foot"][1]
    inner = keep["Inner right cap"][1]-keep["Inner right foot"][1]
    print(f"Shafts including caps: {inner:.2f}, {outer:.2f} m")
    for name in ("B3 threshold", "Crossing A", "Crossing B", "Court corner", "Terrace edge"):
        print(f"{name} above gate: {keep[name][1]-level:.2f} m")
    return keep, level


def street():
    portal = (SOURCE / "stone-gate.js").read_text(encoding="utf-8")
    frame = tuple(map(float, re.search(r"gateFrame=\[([^]]+)\]", portal)[1].split(",")))
    h = float(re.search(r"gateLevel=([.\d]+)", portal)[1])
    camera = eye(69983711, frame, h)
    check = Alignment()
    print()
    # Do not report the fitting residuals alone. Check the lintel courses,
    # cabinet frames and tablet corners against the finished mesh as well.
    def mark(name, p, pixel, face="f"):
        check.check(name, camera, p, pixel, face, 580)

    shafts = re.findall(r"ashlar\(s,([.\d]+)\*j,([.\d]+),", portal)
    for i, ((u, y), a, b) in enumerate(zip(shafts, [(195, 122), (116, 167)], [(354, 123), (431, 169)])):
        mark("Cap left", (-float(u), 0, float(y)+.043), a)
        mark("Cap right", (float(u), 0, float(y)+.043), b)
        mark("Foot left", (-float(u), .514, .329), (196, 317) if not i else (116, 317))
    mark("Foot right", (float(shafts[0][0]), .514, .329), (355, 317))
    mark("Lintel crown", (0, .377, 9.365), (276, 145))
    mark("Lintel base", (0, .377, 5.581), (276, 214))
    mark("Left wing", (-6.823, .377, 6.867), (152, 190))
    mark("Right wing", (6.823, .377, 6.867), (401, 191))
    locker = (SOURCE / "gate-lockers.js").read_text(encoding="utf-8")
    a, x, z = map(float, re.search(r"a=([-.\d]+),grid=\[\.\.\.g.p\(([-.\d]+),([-.\d]+)\)", locker).groups())
    for i, pixels in enumerate([(83, 267), (126, 269), (158, 270), (182, 270)]):
        mark("Locker canopy", (x+i*3.015*cos(a), z+i*3.015*sin(a), 2.655), pixels)
    mark("Tablet left", (12.40, 3.696, 2.955), (548, 256))
    mark("Tablet right", (19.31, 4.346, 2.955), (91, 265), "r")
    mark("Tablet base", (19.31, 4.346, .522), (90, 302), "r")
    check.verify(9, 22)


if __name__ == "__main__":
    aerial()
    street()
