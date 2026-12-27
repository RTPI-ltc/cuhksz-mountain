"""Reproject Diligentia roof corners, the terrace and the ordering desk.

The roof picks were rectified at a trial height, then transformed back
to the original 512-pixel faces. The corners are shared by two air views.
These are registration checks on the control points, not survey accuracy.
"""
from math import sin, cos
from panorama import SOURCE, Alignment, eye
import re

grid = (-485.8, -184.34, 1.13)
air = [eye(scene, grid, 82.27) for scene in (92540878, 92540879)]


def values(module, pattern):
    path = SOURCE / (module + ".js")
    text = path.read_text(encoding="utf8")
    match = re.search(pattern.replace("%", r"([-\d.]+)"), text)
    if not match:
        raise ValueError(module + " no longer matches " + pattern)
    return tuple(map(float, match.groups()))


def roof():
    check = Alignment()
    top, = values("college-roofs", r"diliCoping=%")
    left, right = values("dili-b", r"const left=%,L=[^\n]+,right=%,center")
    far, end = values("dili-b", r"wing\(box\(left,%,right,%\),top,diliRoof")
    _, high, low = values("dili-b", r"wing\(box\(14,%,%,%\)")
    west, rear, east, _ = values("dili-c", r"wing\(box\(%,%,%,%\),top,diliRoof")
    _, back, heel, front = values("dili-c", r"wing\(box\(%,%,%,%\),12.62,diliRoof")
    x, z, _, v, x2, z2 = values("dili-a", r"const front=\[\[%,%\],\[%,%\],.*\[%,%\]\]")
    mid, = values("dili-a", r"const inner=\[%,")
    for label, point, a, b in [
        ("B / ridge", (left, far), ("f", 59, 450), ("b", 163, 381)),
        ("B / outer tip", (high, far), ("f", 170, 465), ("b", 255, 350)),
        ("B / inside tip", (high, low), ("f", 149, 499), ("b", 275, 358)),
        ("B / elbow", (right, low), ("f", 58, 484), ("b", 212, 382)),
        ("B / main court", (right, end), ("d", 24, 27), ("b", 242, 402)),
        ("B / side court", (left, end), ("l", 476, 494), ("b", 205, 421)),
        ("C / tea wing", (west, rear), ("l", 428, 429), ("b", 68, 487)),
        ("C / fountain flank", (east, rear), ("l", 445, 451), ("b", 137, 453)),
        ("C / elbow", (east, back), ("l", 368, 443), ("d", 305, 472)),
        ("C / garden", (heel, back), ("l", 385, 488), ("b", 285, 481)),
        ("C / low terrace", (heel, front), ("l", 343, 482), ("d", 175, 493)),
        ("C / couplet", (west, front), ("l", 330, 419), ("d", 311, 370)),
        ("A / inside corner", (x, v), ("d", 48, 126), ("b", 341, 431)),
        ("A / recess", (mid, v), ("d", 104, 134), ("b", 370, 405)),
        ("A / street end", (x2, z2), ("d", 122, 182), ("b", 426, 414)),
        ("A / gateway", (x, z), ("d", 41, 169), ("b", 394, 460)),
    ]:
        for camera, (face, u, w) in zip(air, [a, b]):
            check.check(label, camera, (*point, top), (u, w), face, 512)
    check.verify(6, 15)


def tea():
    check = Alignment()
    x, z, yaw, level = values("lai-en", r"const f=room\(s,%,%,%,%\)")
    X, Z, a = grid
    frame = X+x*cos(a)-z*sin(a), Z+x*sin(a)+z*cos(a), a+yaw
    cam = eye(92540950, frame, 82.27+level)
    depth, door = values("lai-en", r"const D=%,H=[^,]+,door=[^,]+,terraceDoor=%,")
    dx, dz = values("lai-en", r"const counter=\[%,%\]")
    u, v, _, w = values("lai-en", r"const side=edge\(f,\[%,%\],\[%,%\]\)")
    a, b = values("lai-en", r"\[%,%,-pi\*\.5\+")
    width, = values("lai-en", r"\[\[terraceDoor-north,%,")
    limit, _, _ = values("lai-en", r"const reveal=%,inset=%,stop=%")
    start, = values("lai-en", r"const main=edge\(f,\[%,")
    far, end = values("gratia", r"const e=edge\(f,\[%,%\],\[17.227")
    col, col_width = values("lai-en", r"of \[\[%,%\],\[12.374")
    wall, z_w, w_w, d_w = values("gratia", r"post\(%,%,%,%,0,2.927,0xf1e6cf")
    inside, glass = values("lai-en", r"\[north,-D\+%\],\[19.312,-D\+%")
    assert glass == inside
    y_door = -depth + glass
    x1, x2, x3 = values("lai-en-ceiling", r"const x of \[%,%,%\]")
    z3, z1, z2 = values("lai-en-ceiling", r"for\(const z of x>12\?\[%\]:\[%,%,")
    h3, h1 = values("lai-en-ceiling", r"const h=x>12\?%:%")
    for label, point, face, pixel in [
        ("Round table", (a,b,.761), "f", (216,321)),
        ("Timber column", (col+col_width/2,-depth+.725,0), "f", (374,343)),
        ("Glass door L", (door-width/2,y_door,.016), "r", (6,391)),
        ("Glass door R", (door+width/2,y_door,.016), "r", (185,395)),
        ("Pull bars", (door,y_door,1.851), "r", (89,203)),
        ("Bar / corner", (dx+u,dz+v,.02), "l", (107,481)),
        ("Bar / short return", (dx+u,dz+w,.02), "l", (183,371)),
        ("TV / wall return", (wall-w_w/2,z_w-d_w/2,.027), "l", (200,349)),
        ("Inset shelf", (dx+start-limit,dz+v-.003,.013), "b", (441,420)),
        ("Bar / far end", (far,end,.018), "b", (320,310)),
        ("Cassette / cafe", (x1,z1,h1-.018), "f", (221,184)),
        ("Cassette / queue", (x3,z3,h3-.018), "b", (296,181)),
        ("Cassette / wall", (x2,z2,h1-.018), "l", (300,179)),
    ]:
        check.check(label, cam, point, tuple(round(n*512/506) for n in pixel), face, 512)
    check.verify(8, 19)


if __name__ == "__main__":
    roof()
    tea()
