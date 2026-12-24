"""Reproject the Diligentia gate against two public panorama faces.

All image coordinates refer to the 'r' face rescaled to 746 px per side.
This is a visual consistency check. The camera positions and angle estimates
use the same landmarks, so these residuals are not independent survey errors.
Only the Python standard library is required. No photographs are downloaded.
"""

import re
from panorama import SOURCE, Alignment, eye

GATE = (SOURCE / "diligentia.js").read_text(encoding="utf8")
SIGNS = (SOURCE / "sign.js").read_text(encoding="utf8")


def report():
    frame = (-485.8, -184.34, 1.13)
    out, inside = [eye(p, frame, 82.27) for p in (69984247, 69984246)]
    u, v = map(float, re.search(r"const U=([-\d.]+),V=([-\d.]+)", GATE).groups())
    small, large = map(float, re.search(r"inner=U\+([\d.]+)\*j,outer=U\+([\d.]+)", GATE).groups())
    sx, sz = map(float, re.search(r"postUV=\[([-\d.]+),([-\d.]+)\]", SIGNS).groups())
    alignment = Alignment()

    def check(label, camera, p, pixel, face="r"):
        alignment.check(label, camera, p, pixel, face, 746)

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
    alignment.verify(10, 20)


if __name__ == "__main__":
    report()
