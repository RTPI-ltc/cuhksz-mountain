"""Visual check against Muse entrance and garden panorama cube faces.

The street is measured on the back face at 660 px. The other three faces
are 560 px square. These are registration residuals, not survey accuracies.
"""
import re
from math import cos, sin
from panorama import Alignment, SOURCE, eye


def report():
    court = (SOURCE / "muse-court.js").read_text(encoding="utf8")
    entry = (SOURCE / "muse-fronts.js").read_text(encoding="utf8")
    frame = (-546, -141, -.451)
    out, inside = [eye(p, frame, 82.10) for p in (69984401, 69984403)]
    alignment = Alignment()

    def street(label, p, pixel):
        alignment.check(label, out, p, pixel, "b", 660)

    def lawn(label, p, pixel, face="f"):
        alignment.check(label, inside, p, pixel, face, 560)

    rear, x, width, y = map(float, re.search(
        r"\[([\d.]+),([\d.]+)\]\)post\(x,z,\.271,([\d.]+),6.681,([\d.]+)", entry).groups())
    for side, pixel in zip((1, -1), ((279, 239), (468, 239))):
        street(f"High canopy {side:+}", (x+.135, 15.226+side*width/2, y), pixel)
    for z, pixel in zip((18.982, 11.525), ((312, 352), (427, 352))):
        street(f"Pier {z}", (34.486+.418, z, .16), pixel)
    street("A end", (39.437, 26.013, .16), (148, 361))
    street("B end", (40.147, 4.268, .16), (619, 368))
    x, cy = map(float, re.search(r"facadeShield\(e,([\d.]+),([\d.]+),", entry).groups())
    street("Shield", (24.19+x, 4.268+.231, cy), (559, 116))
    street("Lettering", (13.664, 17.847-2.911, .867), (371, 340))
    lawn("Corner of C", (-53.18, -30.22, 30.86), (284, 126))
    a = float(re.search(r"const angle=([-\d.]+)", court)[1])
    x, z = map(float, re.search(r"pathOrigin=\[([-\d.]+),([-\d.]+)\]", court).groups())

    def walk(u, v, h):
        return (x+cos(a)*u-sin(a)*v, z+cos(a)*v+sin(a)*u, h)

    lawn("Standard base", walk(-1.91, -1.928, .16), (266, 354))
    lawn("Standard head", walk(-1.91, -1.928, 4.517), (267, 142))
    lawn("Stone seat", walk(1.543, 1.416, .16), (56, 419), "r")
    lawn("Winter tree", (1.337, -10.827, .16), (382, 323), "r")
    lawn("Brown hare", (-2.982, -3.371, .16), (55, 383), "b")
    lawn("Gate reverse", (rear-.135, 15.226-width/2, y), (218, 236), "b")
    alignment.verify(10, 20)


if __name__ == "__main__":
    report()
