"""Match visible exam desks, skylights and fixed edges to panorama 82486932.

Pixel checks in 411 and 431 px square faces test image alignment only.
Continuation beyond the visible places is a reconstruction, not a survey.
"""
from math import sin, cos
from panorama import Alignment, eye, values

check = Alignment()
frame = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("east", r"site\(k,lowerGrid,(?=59\.)%\)")
level, = values("liwen-shell", r"f=room\(s,0,0,0,%\)")
cam = eye(82486932, frame, base+level)


def pick(face, name, x, z, h, point, size=431):
    check.check(face + " " + name, cam, (x, z, h), point, face, size)


# Corners of the exam tables selected from the five faces around L11.
corners = [
    ("d", "L11", -1, 1, 21, 113), ("d", "L11", 1, 1, 134, 109),
    ("d", "M11", -1, 1, 307, 97), ("d", "L12", -1, -1, 27, 313),
    ("d", "L12", 1, -1, 137, 307), ("d", "M12", -1, -1, 314, 278),
    ("f", "L11", -1, -1, 45, 373), ("f", "L11", 1, -1, 139, 369),
    ("f", "M11", -1, -1, 285, 362), ("f", "M11", 1, -1, 369, 358),
    ("f", "L10", -1, 1, 121, 295), ("f", "L10", 1, 1, 170, 295),
    ("f", "L10", -1, -1, 142, 271), ("f", "L10", 1, -1, 178, 271),
    ("f", "M10", -1, 1, 258, 290), ("f", "M10", 1, 1, 304, 290),
    ("f", "M10", -1, -1, 241, 266), ("f", "M10", 1, -1, 277, 266),
    ("b", "L12", -1, 1, 335, 370), ("b", "L12", 1, 1, 255, 374),
    ("b", "L13", 1, 1, 222, 281), ("b", "L13", -1, 1, 260, 281),
    ("b", "L13", -1, -1, 281, 307), ("b", "L13", 1, -1, 231, 307),
    ("l", "K12", 1, 1, 65, 318), ("l", "K12", 1, -1, 148, 315),
    ("l", "K12", -1, 1, 91, 294), ("l", "K12", -1, -1, 156, 291),
    ("l", "K11", -1, 1, 231, 286), ("l", "K11", -1, -1, 288, 282),
    ("l", "K11", 1, -1, 313, 303), ("l", "K11", 1, 1, 241, 306),
    ("r", "N11", -1, -1, 71, 304), ("r", "N11", -1, 1, 144, 307),
    ("r", "N11", 1, -1, 104, 282), ("r", "N11", 1, 1, 159, 284),
    ("r", "N12", 1, -1, 222, 284), ("r", "N12", 1, 1, 275, 284),
    ("r", "N12", -1, 1, 297, 305), ("r", "N12", -1, -1, 229, 306),
]
width, depth, h = values("liwen-desks", r"s.post\(0,0,%,%,\.705,%")
for face, name, m, n, u, v in corners:
    x, z, a = values("liwen-desks", name+r":\[%,%,%\]")
    X, Z = depth*m/2, width*n/2
    pick(face, name, x+X*cos(a)-Z*sin(a), z+X*sin(a)+Z*cos(a), h, (u, v), 411)

# Centre of each luminous triangle, between the lower edge and the top.
sky = [
    [(108, 6), (204, 8), (300, 11)],
    [(55, 68), (151, 75), (248, 81), (345, 86)],
    [(95, 141), (194, 147), (294, 153)],
    [(38, 212), (138, 219), (240, 225), (341, 231)],
    [(79, 296), (183, 303), (288, 309)],
    [(18, 373), (124, 381), (232, 387), (339, 394)],
]
F, = values("liwen-roof", r",F=%,B=")
dx, dz = values("liwen-roof", r"dx=%,dz=%")
start, grid = values("liwen-roof", r"start=%,grid=%")
eaves, up, down = values("liwen-roof", r"ridge=z=>%\+Math.min\(F-z,F-crest\)\*%-Math.max\(0,crest-z\)\*%")
truss, = values("liwen-roof", r"ridge\(z\)-%")
mouth, tip = values("liwen-roof", r"opening=\[\[x-1.799,z-%\],\[x\+1.799,z-\.506\],\[x,z-%\]")
neck, apex = values("liwen-roof", r"P=\[\[x-2.762,z-%\],\[x\+2.762,z-\.207\],\[x,z-%\]")
ratio, = values("liwen-roof", r"v\+%\*\(spring")
lip, = values("liwen-roof", r"lower=open.*soffit\(z\)\+%")
offset = ((2*mouth+tip)*(1-ratio)+(2*neck+apex)*ratio)/3
for i, row in enumerate(sky, 2):
    z = grid-2*dz*i-offset
    y = eaves+min(F-z, 6*dz)*up-max(0, F-6*dz-z)*down
    for j, point in enumerate(row):
        x = start+(2.5+j*2+(i%2 == 0))*dx
        pick("u", "skylight", x, z, y-(truss-lip)*(1-ratio)-level, point)

posts = values("liwen-shell", r"bars=\[%,%,%,%,%\]")
front, = values("liwen-shell", r"b=right\+\.26,z=%")
for x, u in zip(posts[1:], [74, 148, 218, 287]):
    pick("f", "window pier", x, front, 2.17, (u, 205))

x1, x2, z = values("liwen-shell", r"of \[%,%\]\)\{\n    column\(f,x,%,\.615")
for x, u in [(x1, 351), (x2, 85)]:
    pick("b", "rear column", x, z, 4.127, (u, 191))
check.verify(2, 7.5)
