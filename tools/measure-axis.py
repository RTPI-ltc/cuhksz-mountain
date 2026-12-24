"""Reproject the main walk into the official virtual tour (512 px cube faces).

Run python3 -B tools/measure-axis.py from the repository root. Model points
come from the procedural layout. Pixel coordinates are visual picks on the
reference faces. These are fit residuals, not independent survey accuracy.
"""
from math import sin, cos, hypot
from panorama import Alignment, SOURCE, eye
import re


def values(file, pattern):
    source = (SOURCE / (file + ".js")).read_text(encoding="utf8")
    match = re.search(pattern, source)
    if not match:
        raise ValueError("Missing " + pattern + " in " + file)
    return tuple(map(float, match.groups()))


fit = Alignment()


def camera(scene, face):
    view = eye(scene, (293.5, 287.5, -.8468), 59.45)

    def pick(label, point, pixel):
        fit.check(label, view, point, pixel, face, 512)
    return pick


sky = camera(92540875, "d")
u, v = values("avenue", r"const u=([\d.]+),v=([\d.]+)\n  patch\(u,v,30")
d, = values("flower-basket", r"stoneLamp\(s,u\+i\*([\d.]+),v")
sky("basket base", (u, v, .62), (254, 256))
for i, j, px, py in [(-1, -1, 236, 234), (-1, 1, 236, 277),
                    (1, -1, 272, 234), (1, 1, 272, 277)]:
    sky("square stone lamp", (u+i*d, v+j*d, 1.006), (px, py))

band, = values("avenue", r"inlay\(a,u,v\+j\*([\d.]+)")
side, = values("avenue", r"inlay\(a,u\+j\*\(([\d.]+)")
for i, j, px, py in [(-1, -1, 192, 214), (-1, 1, 192, 298),
                    (1, -1, 318, 214), (1, 1, 318, 298)]:
    sky("stone key border", (u+i*side, v+j*band, .13), (px, py))
pole, w = values("avenue", r"stand\(a,u,([\d.]+),7,[\d.]+,([\d.]+),true")
sky("flag stand west", (u-(w+.973)/2, pole-1.304, .402), (218, 359))
sky("flag stand east", (u+(w+.973)/2, pole-1.304, .402), (292, 359))

admin = camera(70008852, "f")
cx, cz, w, length = values("admin", r"west=volume\(s,([\d.]+),(-[\d.]+),([\d.]+),([\d.]+)")
a, b = values("admin-silk", r"\[1,([\d.]+),([\d.]+)\]\]\)\{")
span, y0, y1 = values("admin-silk", r"x\+([\d.]+),([\d.]+),([\d.]+),256")
off, = values("admin-silk", r"const d=([\d.]+),q=e.l.q")
for tag, dist, left, right in [("west script", a, 77, 97), ("east script", b, 176, 195)]:
    x, z = cx-w/2+dist, cz+length/2+off
    admin(tag+" TL", (x, z, y1), (left, 142))
    admin(tag+" BR", (x+span, z, y0), (right, 220))

cx, cz, w, length = values("admin", r"east=volume\(s,([\d.]+),(-[\d.]+),([\d.]+),([\d.]+)")
a, b, y0, y1 = values("admin-silk", r"一腔熱血',([\d.]+),([\d.]+),([\d.]+),([\d.]+)")
admin("wide banner TL", (cx-w/2-off, cz-length/2+a, y1), (382, 164))
admin("wide banner BR", (cx-w/2-off, cz-length/2+b, y0), (415, 218))
cx, cz, w, length = values("admin", r"upper=volume\(s,([\d.]+),(-[\d.]+),([\d.]+),([\d.]+)")
h, = values("admin", r"const top=([\d.]+),base")
admin("upper bar TL", (cx-w/2, cz+length/2, h), (103, 95))
admin("upper bar TR", (cx+w/2, cz+length/2, h), (477, 93))
flowers = camera(70008852, "r")
flowers("near stone lamp", (u-d, v+d, 1.006), (218, 286))
flowers("far stone lamp", (u+d, v+d, 1.006), (239, 272))
flowers("basket hoop", (u, v, 3.943), (124, 173))

garden = camera(70040625, "b")
x, z = values("admin-garden", r"const gx=([\d.]+),gz=(-[\d.]+)")
deck, = values("admin-garden", r"gazebo=([\d.]+)")
garden("pavilion finial", (x, z, deck+5.381), (277, 109))
garden("pavilion centre base", (x, z, deck), (280, 262))

portrait = camera(70040613, "l")
x, z, end = values("admin-terrace", r"wall=edge\(s,\[([\d.]+),(-[\d.]+)\],\[[\d.]+,(-[\d.]+)\]")
h, = values("admin-terrace", r"const top=([\d.]+)")
for edge, base, cap in [(z, (320, 285), (320, 246)), (end, (504, 302), (504, 241))]:
    portrait("portrait wall base", (x, edge, h+.06), base)
    portrait("portrait wall cap", (x, edge, h+.06+19*(end-z)/60), cap)

drive = camera(70040614, "r")
x, z = values("library-drive", r"hornSign\(g,([\d.]+),(-[\d.]+)")
h, = values("library-drive", r"const radius=[\d.]+,y=([\d.]+)")
# Local grade from data/surface.bin at the post, relative to the avenue.
drive("horn sign centre", (x, z, .5603+h), (92, 171))
drive("horn sign foot", (x, z, .5603), (93, 329))

first, last = values("hillside", r"first=([\d.]+),last=([\d.]+)")
offset, angle = values("hillside", r"a.p\(0,(-[\d.]+)\),a.angle\+([\d.]+)")


def stair(p, t):
    q = -4.43-7.13*t
    grade = -.2+(p-262)*.00167+1.152*max(0, min(1, (p-484)/22))
    return p*cos(angle)-q*sin(angle), offset+p*sin(angle)+q*cos(angle), grade+.231+6.12*t


mural = camera(70009400, "f")
mural("mural stair foot", stair(first, 0), (170, 296))
mural("mural stair crest", stair(first, 1), (169, 180))
bend = camera(70040614, "f")
bend("far stair foot", stair(last, 0), (256, 250))
bend("far stair crest", stair(last, 1), (258, 233))

pond = camera(70009397, "f")
xc, zc, k = values("student-plan", r"pondBank=z=>\[([\d.]+)\+\(-z-([\d.]+)\)\*([\d.]+)")
front, back = values("student-plan", r"pondPortal=\{front:(-[\d.]+),back:(-[\d.]+)")
near, far = values("student-plan", r"pondLoggia=\{front:(-[\d.]+),back:(-[\d.]+)")
course, = values("student-skin", r"const A=-[\d.]+,R=(-[\d.]+)")


def jamb(z, h):
    return xc+(-z-zc)*k, z, h


for z, base, cap in [(front, (36, 272), (36, 165)), (back, (87, 270), (87, 182))]:
    pond("yellow jamb base", jamb(z, .212), base)
    pond("yellow jamb top", jamb(z, 10.529), cap)
pond("recess closer", jamb(near, 15.10), (194, 191))
pond("recess farther", jamb(far, 15.10), (217, 201))
pond("red screen", jamb(course, 15.269), (142, 163))
x, h = values("lotus", r"const x=([\d.]+),r=[\d.]+,h=([\d.]+)")
z, = values("lotus", r"const z=(-[\d.]+),D")
pond("garden moon gate", (x, z, h), (428, 260))

gallery = camera(70040610, "b")
a, b, c, d, width, other_span, span = values("quad", r"coveredWalk\(k,\[([\d.]+),([\d.]+)\],\[([\d.]+),(-[\d.]+)\],([\d.]+),\[(?:[\d.]+,){3}([\d.]+),([\d.]+)")
length = hypot(c-a, d-b)
ux, uz = (c-a)/length, (d-b)/length
for side, pixel in [(-1, (59, 374)), (1, (441, 372))]:
    v = side*(width/2-.774)
    gallery("column base", (a+ux*span-uz*v, b+uz*span+ux*v, .145), pixel)
other = camera(70040610, "f")
span = other_span
for side, pixel in [(1, (136, 333)), (-1, (388, 333))]:
    v = side*(width/2-.774)
    other("column return", (a+ux*span-uz*v, b+uz*span+ux*v, .145), pixel)
fit.verify(6, 18)
