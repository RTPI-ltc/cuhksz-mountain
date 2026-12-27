"""Check shared street and court coordinates against 512-pixel VR faces.

These are registration residuals on hand-picked evidence. They do not
represent independent dimensions, survey precision or positioning errors.
Run with the Python standard library, no downloads required.
"""
from math import cos, sin
import re

from panorama import SOURCE, Alignment, eye

grid = (-485.8, -184.34, 1.13)
court = eye(69984246, grid, 82.27)
gate = eye(69984247, grid, 82.27)
road = eye(69984769, grid, 82.27)
check = Alignment()
num = r"([-\d.]+)"


def find(name, pattern):
    text = (SOURCE / (name + ".js")).read_text(encoding="utf8")
    match = re.search(pattern.replace("%", num), text)
    if not match:
        raise ValueError(name + " no longer matches " + pattern)
    return tuple(map(float, match.groups()))


def observations(camera, face, pairs):
    for label, point, picked in pairs:
        check.check(label, camera, point, picked, face, 512)


def report():
    x, z = find("dili-a", r"const diagonal=\[%,%\]")
    a, level = find("dili-a", r"const angle=%,level=%")

    def wing(u, v, y):
        return (x + cos(a)*u - sin(a)*v, z + sin(a)*u + cos(a)*v, y)

    kx, kz, fx, fz = find("dili-court", r"courtKnot=\[%,%\],fork=\[%,%\]")
    piers = find("dili-court", r"porticoBays=\[%,%,%,%\]")
    start, side, end, corner = find("dili-a", r"const U=\[%,%\],V=\[%,%\]")
    left = find("dili-a", r"g.post\(%,%,.706,.691,")
    right = find("dili-a", r"g.post\(%,%,.403,.358,")
    tree = find("dili-square", r"sapling\(s,%,%,")
    observations(court, "l", [
        ("A / column foot", wing(*left, level), (247, 281)),
        ("A / left beam", wing(*left, level+5.778), (246, 130)),
        ("A / right beam", wing(*right, level+5.778), (462, 105)),
        ("A / glass return", wing(end, corner, level), (410, 281)),
        ("A / far jamb", wing(start, side, level), (309, 271)),
        ("Court / diagonal", (kx, kz, .128), (237, 335)),
        ("Court / tree", (*tree, .366), (67, 273)),
    ])
    seat = find("dili-a", r"room\(f,%,z,pi/2")[0]
    seats = find("dili-a", r"\[\[%,false\],\[%,false\],\[%,true\]\]")
    observations(court, "f", [
        ("Court / paving fork", (fx, fz, .128), (338, 308)),
        ("Court / chair 1", wing(seat, seats[0], .139), (253, 279)),
        ("Court / chair 2", wing(seat, seats[1], .139), (315, 279)),
        ("Court / white seat", wing(seat, seats[2], .139), (351, 280)),
        ("Gallery / edge", wing(17.83, 6.196, 12.62), (247, 81)),
        ("Gallery / base", wing(17.83, 6.196, .18), (245, 272)),
    ])
    observations(court, "b", [
        (f"Arcade / column {i+1}", (-6.93, v, .129), (u, y))
        for i, (v, u, y) in enumerate(zip(piers, [28, 104, 224, 274], [281, 280, 277, 275]))
    ])

    x, y = find("streetscape", r"const drainPairs=\[%,%\]")
    v = find("streetscape", r"of drainPairs\)for\(const z of \[%,")[0]
    u, w, h = find("streetscape", r"of \[\[%,%,%,0xcac9c9\]")
    observations(gate, "f", [
        ("Gate / grate west", (x, v, .083), (231, 353)),
        ("Gate / lamp head", (u, w, h), (300, 145)),
        ("Gate / lamp base", (u, w, .108), (297, 302)),
    ])
    observations(gate, "b", [("Gate / grate east", (y, v, .083), (364, 341))])

    ring = "college-junction"
    x, z, r = find(ring, r"circle=\[%,%\],radius=%")
    turn = find(ring, r"const x=%,z=%")
    lid = find(ring, r"accessCover=\[%,%\]")
    bar = find(ring, r"crossingSign\(g,%,%,")
    light = find(ring, r"lamp\(g,%,%,pi\)")
    small = find(ring, r"0xe1decf\],\[%,%,")
    observations(road, "f", [
        ("Junction / fingerpost", (*turn, .128), (201, 288)),
        ("Junction / lamp", (*light, .128), (224, 287)),
        ("Junction / stop line", (72.31, 26.267, .093), (308, 298)),
    ])
    observations(road, "r", [
        ("Junction / cast cover", (*lid, .112), (90, 452)),
        ("Junction / small cover", (*small, .112), (146, 341)),
        ("Junction / sign", (*bar, .137), (85, 298)),
    ])
    observations(road, "b", [("Junction / circle", (x, z-r, .097), (319, 315))])
    check.verify(7, 18)


if __name__ == "__main__":
    report()
