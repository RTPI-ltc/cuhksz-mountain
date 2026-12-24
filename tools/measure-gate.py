"""Reproject the Diligentia gate against two public panorama faces.

All image coordinates refer to the 'r' face rescaled to 746 px per side.
This is a visual consistency check. The camera positions and angle estimates
use the same landmarks, so these residuals are not independent survey errors.
Only the Python standard library is required. No photographs are downloaded.
"""

from math import cos, sin, radians, degrees, hypot
from pathlib import Path
from statistics import median
import re

SOURCE = Path(__file__).resolve().parent.parent / "src"
CARDS = (SOURCE / "reference-cards.js").read_text(encoding="utf8")
GATE = (SOURCE / "diligentia.js").read_text(encoding="utf8")
SIGNS = (SOURCE / "sign.js").read_text(encoding="utf8")
ANGLE = 1.13
HALF = 373


def eye(pano):
    values = re.search(r"faces\(" + str(pano) + r",[^\n]+?,\[([-\d.,]+)\]", CARDS)
    x, h, z, yaw, pitch, roll = map(float, values[1].split(","))
    x, z = x + 485.8, z + 184.34
    return (x*cos(ANGLE) + z*sin(ANGLE), z*cos(ANGLE) - x*sin(ANGLE),
            h - 82.27, radians(yaw - degrees(ANGLE)), radians(pitch), radians(roll))


def project(camera, point, face="r"):
    u, v, y, a, b, c = camera
    x, z, h = point[0] - u, point[1] - v, point[2] - y
    # Inverse of the YXZ camera rotation in reference-panel.js.
    x, z = cos(a)*x + sin(a)*z, cos(a)*z - sin(a)*x
    h, z = cos(b)*h + sin(b)*z, cos(b)*z - sin(b)*h
    x, h = cos(c)*x + sin(c)*h, cos(c)*h - sin(c)*x
    across, depth = (z, x) if face == "r" else (x, -z)
    assert depth > 0
    return HALF*(1 + across/depth), HALF*(1 - h/depth)


def report():
    out, inside = eye(69984247), eye(69984246)
    u, v = map(float, re.search(r"const U=([-\d.]+),V=([-\d.]+)", GATE).groups())
    small, large = map(float, re.search(r"inner=U\+([\d.]+)\*j,outer=U\+([\d.]+)", GATE).groups())
    sx, sz = map(float, re.search(r"postUV=\[([-\d.]+),([-\d.]+)\]", SIGNS).groups())
    errors = []

    def check(label, camera, p, pixel, face="r"):
        x, y = project(camera, p, face)
        d = hypot(x-pixel[0], y-pixel[1])
        errors.append(d)
        print(f"{label:25} {pixel[0]:3} {pixel[1]:3}   {x:5.1f} {y:5.1f}   {d:4.1f}")

    print("Landmark                  picked    model       error (px)")
    for j, x in enumerate([-large, -small, small, large]):
        face = .308 if abs(x) == large else .358
        check(f"Street / post {j+1}", out, (u+x, v+face, .09),
              [(351,396), (390,397), (490,399), (538,401)][j])
        if j < 2:
            check(f"Court / post {j+1}", inside, (u+x, v-face, .09),
                  [(491,399), (466,399)][j])
    check("Street / lintel bottom", out, (u,v+.318,5.62), (438,289))
    check("Street / lintel top", out, (u,v+.318,7.115), (439,261))
    check("Street / road sign", out, (sx,sz,.06), (605,449), "f")
    check("Street / C corner", out, (-6.8,1.2,.08), (271,405))
    check("Street / front pier", out, (7.31,-.89,.1), (645,416))
    check("Court / first pier", inside, (7.31,-15.82,.1), (398,412))
    check("Court / A corner", inside, (15.566,-16.2,.1), (175,418))
    check("Court / C corner", inside, (-6.8,-14.5,.1), (618,408))
    print(f"Median {median(errors):.1f} px, maximum {max(errors):.1f} px at 746 px")
    if median(errors) > 10 or max(errors) > 20:
        raise SystemExit("Inspect alignment against both source images.")


if __name__ == "__main__":
    report()
