"""University Library VR alignment. Picks are pixel centres on square faces.

Run from the repository root with python3 -B tools/measure-library.py.
This checks the fit to a particular photograph, not survey accuracy. Both
the camera and the model were estimated using the photographs.
"""
from math import atan2, cos, sin
import re

from panorama import Alignment, SOURCE, eye


def values(part, expression):
    src = (SOURCE / ("library" + ("-" + part if part else "") + ".js")).read_text(encoding="utf8")
    match = re.search(expression, src)
    if not match:
        raise ValueError(f"Missing {expression} in {part}")
    return tuple(map(float, match.groups()))


fit = Alignment()
heights = values("plan", r"levels=\[" + ",".join([r"([-\d.]+)"] * 7) + r"\]")
grid = (293.5, 287.5, -.8468)
ex, ez, dv, du = values("", r"hinge=\[([\d.]+),(-[\d.]+)\],azimuth=Math.atan2\((-[\d.]+),([\d.]+)")
east = (ex, ez, atan2(dv, du))
wing = values("reading", r"g=inside\(f,(462\.813),(-[\d.]+),0,(-[\d.]+)\)")
winter = values("plan", r"winterOrigin=\[([\d.]+),(-[\d.]+),([\d.]+)\]")
gift = values("plan", r"giftOrigin=\[([\d.]+),(-[\d.]+),([\d.]+)\]")


def camera(scene, storey, face="f", side=384, frame=(0, 0, 0)):
    view = eye(scene, grid, 59.45 + heights[storey-1])
    x, z, angle = frame

    def point(label, u, v, h, px, py):
        p = (x + u*cos(angle) - v*sin(angle), z + u*sin(angle) + v*cos(angle), h)
        # Source previews range from 267 to 389 px. Compare distances
        # on a common 512 px cube face before taking the median.
        pixel = tuple(round(c*512/side) for c in (px, py))
        fit.check(label, view, p, pixel, face, 512)
    return point


at = camera(25181873, 1)
x, z = values("commons", r"const tv=edge\(g,\[([\d.]+),(-[\d.]+)\]")
at("1F screen foot", x, z, .04, 247, 244)
x, z = values("commons", r"const banner=inside\(g,([\d.]+),(-[\d.]+)")
at("1F purple board", x, z, .04, 68, 223)
x, z = values("commons", r"const s=inside\(g,([\d.]+),(-[\d.]+)\)")
at = camera(25181872, 1, frame=(x, z, 0))
u, v = values("commons", r"fiveSided\(s,([\d.]+),(-[\d.]+),pi/2")
at("1F nearest writing top", u, v, .764, 188, 252)
u, v = values("commons", r"s.post\((1\.618),(-[\d.]+),\.726")
at("1F red cushion end", u, v+.91, .405, 20, 318)

at = camera(25322348, 2, frame=east)
depth, start = values("stair", r"const len=([\d.]+),start=(-[\d.]+)")
x, w = values("stair", r"\[lobby,([\d.]+),([\d.]+),1\]")
rail, = values("stair", r"lobby.post\(([\d.]+),z,\.064")
at("2F central handrail", rail, start, .019, 51, 248)
at("2F terrace start", x+w/2, start, .025, 153, 256)
at("2F terrace top", x+w/2, start-depth, heights[2]-heights[1], 161, 146)
at = camera(25322342, 2, "r")
x, z = values("lobby", r"\[\[(433\.644),(-[\d.]+)\]")
at("2F column foot", x, z, .05, 204, 249)
x, z = values("lobby", r"const a=inside\(g,([\d.]+),(-[\d.]+),0,\.26\)")
at("2F Ask Us", x, z, 2.493, 259, 181)

at = camera(25181865, 3, "b", 320, winter)
x, = values("winter", r"const x=(-1\.087)")
v, = values("plan", r"terraceRim=\[\[-[\d.]+,(-[\d.]+)\]")
at("3F terrace threshold", x, v, .057, 129, 209)
at("3F terrace transom", x, v, 2.632, 129, 129)
at = camera(25181865, 3, "r", 320, winter)
x, z = values("winter", r"const a=inside\(g,(-[\d.]+),([\d.]+),0,-pi/2\)")
at("3F president plaque", x+.354, z, 2.807, 126, 138)
at = camera(25322347, 3, "r", 320)
x, z = values("hall", r"casework\(inside\(g,([\d.]+),(-[\d.]+),0,-pi/2")
at("3F Reference Books", x+.486, z+2.197, 2.742, 125, 142)
at("3F reference door", x+.193, z-2.539, 2.452, 213, 146)
at = camera(25322351, 3, "f", 326)
x, v = values("plan", r"westHole=.*?\],\[([\d.]+),(-[\d.]+)\],\[426")
at("3F right railing end", x, v, 1.116, 190, 165)
at("3F right railing base", x, v, .028, 190, 195)
x, z = values("plan", r"bridgeToe=\[([\d.]+),(-[\d.]+)\]")
at("3F left railing base", x, z, .028, 149, 195)

at = camera(25181868, 4, frame=gift)
a, b = values("gift", r"const l=(-[\d.]+),r=([\d.]+)")
x, y, h = values("gift", r"board\(\[q\(([\d.]+),l,([\d.]+)\),q\([\d.]+,r,[\d.]+\),q\([\d.]+,r,([\d.]+)\)")
at("4F plaque top left", x, a, h, 116, 157)
at("4F plaque bottom right", x, b, y, 313, 176)
at = camera(25406300, 4, "r", 354, wing)
x, z, w, length = values("stacks", r"span\?\.\(g,'case',([\d.]+),(-[\d.]+),([\d.]+),([\d.]+)")
at("4F returns case foot", x-w/2, z+length/2, .073, 236, 348)
at("4F returns case end", x-w/2, z-length/2, 1.109, 182, 192)
at = camera(25406300, 4, "f", 267, wing)
x, z = values("stacks", r"g.patch\((-[\d.]+),([\d.]+),\.136")
at("4F floor outlet", x, z, .029, 107, 256)

at = camera(25322350, 5, "r", 389)
x, z, u, v = values("plan", r"rareBridge=\[\[([\d.]+),(-[\d.]+)\],\[([\d.]+),(-[\d.]+)\]")
at("5F bridge near right", x, z, .029, 235, 266)
at("5F bridge far right", u, v, .029, 226, 214)
at = camera(25322350, 5, "f", 389)
x, z = values("study", r"\[(434\.138),(-[\d.]+)\]")
at("5F column", x, z, .03, 215, 233)
at = camera(25322340, 5, "f", 349, wing)
x, z = values("media", r"const g=inside\(wing,(-[\d.]+),(-[\d.]+)\)")
u, v = values("media", r"\[\[([\d.]+),(-[\d.]+),1.145\]")
at("5F shade hub", x+u, z+v, 2.132, 119, 142)
u, v = values("media", r"\[\[([\d.]+),(-[\d.]+)\],\[\.[\d]+,-\.736\]")
at("5F carpet socket", x+u, z+v, .036, 169, 335)

fit.verify(10, 30)
