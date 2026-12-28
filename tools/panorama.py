"""Project scene landmarks onto the square cube faces in the reference panel."""

from math import cos, sin, radians, degrees, hypot, tan
from pathlib import Path
import re

SOURCE = Path(__file__).resolve().parent.parent / "src"
CARDS = (SOURCE / "reference-cards.js").read_text(encoding="utf8")


def eye(pano, frame, base):
    values = re.search(r"faces\(" + str(pano) + r",[^\n]+?,\[([-\d.,]+)\]", CARDS)
    return to_frame(map(float, values[1].split(',')), frame, base)


def to_frame(pose, frame, base):
    u, v, angle = frame
    x, h, z, yaw, pitch, roll = pose
    x, z = x - u, z - v
    return (x*cos(angle) + z*sin(angle), z*cos(angle) - x*sin(angle),
            h - base, radians(yaw - degrees(angle)), radians(pitch), radians(roll))


def project(camera, point, face, size):
    u, v, y, a, b, c = camera
    x, z, h = point[0] - u, point[1] - v, point[2] - y
    # Inverse of the YXZ camera rotation in reference-panel.js.
    x, z = cos(a)*x + sin(a)*z, cos(a)*z - sin(a)*x
    h, z = cos(b)*h + sin(b)*z, cos(b)*z - sin(b)*h
    x, h = cos(c)*x + sin(c)*h, cos(c)*h - sin(c)*x
    if face == "u":
        across, h, depth = x, z, h
    elif face == "d":
        across, h, depth = x, -z, -h
    else:
        across, depth = {"f": (x, -z), "r": (z, x), "b": (-x, z), "l": (-z, -x)}[face]
    assert depth > 0
    return size/2*(1 + across/depth), size/2*(1 - h/depth)


class Alignment:
    def __init__(self):
        self.errors = []
        print("Landmark                  picked    model       error (px)")

    def check(self, label, camera, point, pixel, face, size, aspect=1, fov=90):
        x, y = project(camera, point, face, size)
        if aspect != 1 or fov != 90:
            scale = 1 / (aspect * tan(radians(fov) / 2))
            x = size / 2 + scale * (x - size / 2)
            y = size / (2 * aspect) + scale * (y - size / 2)
        d = hypot(x-pixel[0], y-pixel[1])
        self.errors.append(d)
        print(f"{label:25} {pixel[0]:3} {pixel[1]:3}   {x:5.1f} {y:5.1f}   {d:4.1f}")

    def verify(self, max_median, max_px):
        from statistics import median
        agg, worst = median(self.errors), max(self.errors)
        print(f"{len(self.errors)} landmarks, median {agg:.1f} px, maximum {worst:.1f} px")
        if agg > max_median or worst > max_px:
            raise SystemExit("Inspect alignment against the source images.")


def values(module, pattern):
    path = SOURCE / (module + ".js")
    text = path.read_text(encoding="utf8")
    match = re.search(pattern.replace("%", r"([-\d.]+)"), text)
    if not match:
        raise ValueError(module + " no longer matches " + pattern)
    return tuple(map(float, match.groups()))

def terrain(frame, base):
    """Unmodified terrain height in a local frame (same diagonal as world.js).

    For landmarks that follow the terrain grid. A raised platform, the
    sports courts and sites with a local mesh refinement use their own datum.
    """
    import json
    from struct import unpack

    data = SOURCE.parent / "data"
    grid = json.loads((data / "grid.json").read_text())
    n = grid["size"]
    h = unpack(f"<{(n+1)**2}f", (data / "surface.bin").read_bytes())

    def cell(key, x):
        bounds, knots = grid[key], grid["knots"]
        for j, hi in enumerate(bounds[1:]):
            if bounds[j] <= x < hi:
                f = (x-bounds[j])/(hi-bounds[j])
                t = n*(knots[j] + f*(knots[j+1]-knots[j]))
                return int(t), t-int(t)
        raise ValueError("Outside terrain")

    def at(x, z):
        X, Z, a = frame
        i, u = cell("x", X+x*cos(a)-z*sin(a))
        j, v = cell("z", Z+z*cos(a)+x*sin(a))
        k = j*(n+1)+i
        if u+v <= 1:
            return h[k]*(1-u-v)+h[k+1]*u+h[k+n+1]*v-base
        return h[k+n+2]*(u+v-1)+h[k+n+1]*(1-u)+h[k+1]*(1-v)-base
    return at
