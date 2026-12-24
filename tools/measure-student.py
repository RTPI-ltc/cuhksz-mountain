"""Check the Student Centre against five published panorama cameras.

Run python3 -B tools/measure-student.py from the root. The observations
come from the stated square face sizes. Report image-plane distances at
512 px/face. These checks measure the fit, not independent survey accuracy.
"""
from ast import literal_eval
from math import sin, cos
import re
from panorama import Alignment, SOURCE, eye


def read(section, pattern):
    source = (SOURCE / ("student-" + section + ".js")).read_text(encoding="utf8")
    match = re.search(pattern, source)
    if not match:
        raise ValueError("Check Student Centre geometry for " + pattern)
    return literal_eval(match[1])


frame = (293.5, 287.5, -.8468)
levels = read("plan", r"levels=(\[.*?\])")
hall = read("plan", r"hallZ=([-\d.]+)")
upper = read("plan", r"upperHall=([-\d.]+)")
pitch = read("plan", r"flight=\[\s*(\[.*?\])")
tea = read("islands", r"teaFrame=(\[.*?\])")
soft = read("front", r"softU=([\d.]+)")
curtain = read("front", r"curtain=\[softU,([-\d.]+)\]")
line = read("line", r"offsets=(\[\[.*?\],\s*\[.*?\]\])")
z2, z1 = read("line", r"z=i\?([-\d.]+)"), read("line", r"z=i\?[-\d.]+:([-\d.]+)")
corners = read("plan", r"const openings=\[box\(([-\d.,]+)\)")
check = Alignment()


def face(scene, side, size, deck=0):
    camera = eye(scene, frame, 59.45+levels[deck])

    def point(label, xyz, xy):
        px = tuple(round(v*512/size) for v in xy)
        check.check(label, camera, xyz, px, side, 512)

    return point


# Upper corners of the 1F main windows and transom bars.
test = face(70008552, 'f', 509)
windows = read("front", r"\.\.\.gaps,([\d.]+,[\d.,]+)\]")
for k, (x, half, a, b) in enumerate(zip(windows, [.773, .773, .368],
                                        [102, 221, 386], [177, 299, 423])):
    test(f"H1 window {k+1} left", (x-half, hall, 4.092), (a, 125))
    test(f"H1 window {k+1} right", (x+half, hall, 4.092), (b, 125))
    test(f"H1 transom {k+1}", (x, hall, 3), ((a+b)/2, 178))


# The drink shop is oblique. Its counter, separate sign and the square
# pier behind the camera must agree with the same pose.
test = face(86404084, 'f', 392)
u, v, theta = tea


def drinks(x, z, h):
    return u + x*cos(theta) - z*sin(theta), v + x*sin(theta) + z*cos(theta), h


test("Tea movable sign", drinks(1.195, .727, 1.754), (282, 182))
test("Tea front plinth", drinks(0, .143, .004), (196, 291))
test("Tea front surface", drinks(0, .273, 1.006), (196, 224))
test("Tea fascia left", drinks(-2.012, .556, 3.409), (62, 69))
test("Tea fascia right", drinks(.114, .556, 3.409), (205, 69))
test = face(86404084, 'b', 392)
test("Tea pier left", (321.28, -59.122, .01), (186, 262))
test("Tea pier right", (320.366, -59.122, .01), (228, 267))
test("Tea door", (319.297, hall, .01), (293, 222))

# Use the actual fascia and pass elevations. Pixel positions correspond
# to the upper edge of each sign and the counter directly underneath it.
for i, pano, row, depth, top, picks in [
    (0, 86404085, line[0], z1, 2.935, [(3, 218, 232, 336), (4, 389, 232, 336), (5, 570, 233, 337)]),
    (1, 82486939, line[1], z2, 3.424, [(2, 210, 171, 341), (3, 403, 170, 341), (4, 601, 170, 341)])
]:
    test = face(pano, 'f', 615, i)
    for j, x, y, table in picks:
        centre = .5*(row[j]+row[j+1])
        test(f"H{i+1} bay {j+1} sign", (centre, depth+.29, top), (x, y))
        test(f"H{i+1} bay {j+1} pass", (centre, depth+.32, 1.01), (x, table))

test = face(70011957, 'l', 421, 1)
for x, dx, l, r in [(315.117, .7235, 119, 193), (317.037, .358, 237, 273)]:
    test("H2 window left", (x-dx, upper, .03), (l, 284))
    test("H2 window right", (x+dx, upper, .03), (r, 284))
test = face(70011957, 'r', 421, 1)
x, _, z, width = pitch
test("H2 stair left", (x+width/2, z, .03), (129, 277))
test("H2 stair right", (x-width/2, z, .03), (302, 277))
test = face(70011957, 'f', 421, 1)
for side, px in [(-1, 192), (1, 218)]:
    test("H2 curtain", (soft, curtain+side*.824, .023), (px, 234))
test = face(70011957, 'u', 448, 1)
xmin, xmax, vmin, vmax = corners
for x, ypx in [(xmin, 196), (xmax, 361)]:
    for v, xpx in [(vmin, 97), (vmax, 279)]:
        test("H2 skylight", (x, v, levels[-1]-levels[1]), (xpx, ypx))
check.verify(5, 12)
