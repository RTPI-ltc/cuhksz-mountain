"""Reproject the doorway, glazing and ceiling landmarks used to fit A106–114.

Coordinates below are manual readings on two downscaled sets of cube faces.
Report residuals at a common resolution. These are fitting points, not
independent measurements of a floor plan.
"""
from math import sin, cos, pi
import json
from panorama import SOURCE, Alignment, eye, values

reg = Alignment()
x, z, a = values("streetscape", r"museFrame=\[%,%,%\]")
h, = values("residences", r"const g=site\(k,museFrame\),s=site\(k,museFrame,%\)")
lift, = values("muse-a", r"s=room\(g,0,0,0,%\)")
ceiling, = values("muse-common", r"const ceiling=%")
setback, = values("muse-common", r"s.diffuser\(x,z,H-%,w,d,")
height, = values("harmonia-rooms", r"e.bar\(a-\.05,b\+\.047,2.242\+rise,%\+rise")
rise, = values("muse-common", r"rise=id==='A110'\?%:0")
panos = {106: 25412244, 107: 25412246, 109: 25412233, 110: 25412239,
         111: 25412247, 113: 25412249, 114: 25412240}
data = (SOURCE / "muse-a.js").read_text(encoding="utf8")
lenses, dims = {}, {}
for line in data.split("const rooms=[", 1)[1].split("\n]", 1)[0].splitlines():
    if not line.strip():
        continue
    n, _, u, v, rot, *edges = json.loads(line.split(" //")[0].strip().rstrip(",").replace("'", '"').replace(",pi,", ","+str(pi)+","))
    frame = (x + cos(a)*u - sin(a)*v, z + sin(a)*u + cos(a)*v, a + rot)
    lenses[n] = eye(panos[n], frame, h + lift)
    dims[n] = edges


def mark(n, side, label, point, pixel, size=224):
    target = tuple(round(v * 512 / size) for v in pixel)
    reg.check(str(n) + side + " " + label, lenses[n], point, target, side, 512)


for n, side, t, loc in [
    (106, "l", 1, (128, 86)), (107, "r", 1, (95, 84)),
    (109, "b", 1, (151, 68)), (110, "l", 1, (160, 77)),
    (111, "b", -1, (70, 18)), (113, "l", -1, (134, 66)),
]:
    _, R, _, B, m, width = dims[n]
    jamb = m + t*width/2
    mark(n, side, "opening", (R, jamb, height+rise) if n == 110 else (jamb, B, height), loc)

for n, loc in [(106, (129, 52)), (107, (87, 66))]:
    L, R, F, B, m, width = dims[n]
    if n == 106:
        off, dz, y = values("muse-workshops", r"analogClock\(edge\(s,\[L\+%,B\],\[L\+\.09,F\]\),B\+%,%,")
        p = (L+off+.048, -dz, y)
    else:
        off, dz, y = values("muse-workshops", r"analogClock\(edge\(s,\[R-%,F\],\[R-\.089,B\]\),%-F,%,")
        p = (R-off-.048, dz, y)
    mark(n, "f", "dial centre", p, loc)
u, v, rail = values("muse-workshops", r"front',L,F,R,F,\[%,%\],.+?sill:%,")
for col, loc in [(u, (109, 163)), (v, (129, 163))]:
    L, _, F, *_ = dims[106]
    mark(106, "r", "window foot", (L+col, F, rail), loc)
u, v, rail = values("muse-services", r"A111',L,F,R,F,\[%,%\],.+?rail:%,")
for col, loc in [(u, (90, 129)), (v, (134, 129))]:
    L, _, F, *_ = dims[111]
    mark(111, "f", "transom", (L+col, F, rail), loc)
u, v, w, rail = values("muse-instruments", r"windows\(s,id,L,F,R,F,\[\.183,%,%,%,4.135\].+?rail:%,")
for col, loc in [(u, (49, 138)), (v, (131, 138)), (w, (171, 138))]:
    L, _, F, *_ = dims[109]
    mark(109, "f", "transom", (L+col, F, rail), loc)
inset, tail, y, depth = values("muse-cinema", r"e.panel\(%,e.w-%,%,2.782,0xd4d5d0,%")
L, R, _, B, *_ = dims[110]
for u, loc in [(R-inset, (72, 121)), (L+tail, (128, 121))]:
    mark(110, "f", "screen", (u, B-depth, y), loc)
_, _, F, *_ = dims[114]
d2, = values("muse-instruments", r"d=j\?%:1.47,w=R-L")
b, h1, cap = values("muse-instruments", r"const y=%\+%\*j,.+\n    post\(.+,y\+%,common,")
# The front face shows the foot and top edge of the *upper* riser.
# The foreground level extends under the camera, out of frame.
for j, loc in enumerate([(112, 182), (112, 151)]):
    mark(114, "f", "step edge", (0, F+d2, b+h1*j+cap), loc)

lights = {106: [(0, 1, 70, 157), (1, 0, 189, 96), (0, 0, 189, 156), (1, 1, 69, 97)],
          107: [(0, 1, 47, 108), (1, 1, 47, 167), (0, 2, 136, 107), (1, 2, 137, 167), (0, 3, 196, 107)],
          109: [(0, 1, 82, 30), (1, 1, 142, 30), (0, 0, 82, 121), (1, 0, 142, 120)],
          111: [(0, 0, 74, 131), (1, 0, 134, 130)],
          113: [(0, 0, 111, 132), (1, 0, 111, 71)],
          114: [(1, 1, 66, 83), (2, 0, 187, 173), (2, 1, 187, 83)]}
for n, marks in lights.items():
    line = data.split("  "+str(n)+":[", 1)[1].split("\n")[0]
    U, V = json.loads(("["+line.rstrip(",")).replace("-.", "-0.").replace("[.", "[0.").replace(",.", ",0."))
    for i, j, x, y in marks:
        mark(n, "u", "light panel", (U[i], V[j], ceiling-setback), (x, y), 203)
reg.verify(6, 23)
