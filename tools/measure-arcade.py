"""Student Centre LG. Check fitted poses against independently picked
pixel locations on the university cube faces. This tests reprojection
at the photographed positions and is not a distance survey.
"""
from math import cos, sin, pi
from panorama import Alignment, eye, values

shops, display, office = "quadrangle-shops", "student-retail", "card-office"
a, b, angle = values("site", r"lowerGrid=\[%,%,%\]")
z0, = values(shops, "const front=%")
base, = values("sunken-garden", r",lg=%")
level, = values(shops, r"s.y\(\)\+%\)")
gift, width = values(shops, r"storefront\(s,%,%,[\d.]+,'foyerMarble'")
card, span = values(shops, r"storefront\(s,%,%,[\d.]+,'honedTile'")


def local(pano, x):
    return eye(pano, (a+x*cos(angle)-z0*sin(angle),
                      b+x*sin(angle)+z0*cos(angle), angle+pi), base+level)


cams = {132: local(25308214, gift), 133: local(25308216, gift),
        134: local(25181826, card)}
report = Alignment()


def point(n, face, pixels, label, x, z, h, i, j):
    scale = 512 / pixels
    report.check(str(n)+face+" "+label, cams[n], (x, z, h),
                 (round(i*scale), round(j*scale)), face, 512)


# Entrance, transoms, pots and sign. The three camera systems share a
# datum, so moving the card office also changes the view along the lane.
m, left, right = values(shops, r"jointDoor\(f,panes,'Gift Shop',%,%,%,")
w, H = values(shops, "const {k,q,post}=f,w=%,H=%")
for x, i, j, top, v in [(left,39,269,3.212,135), (m-w/2,170,268,H,163),
                        (m+w/2,249,266,H,162), (right,375,265,3.212,132)]:
    point(132, "f", 412, "jamb", x, 0, .018, i, j)
    point(132, "f", 412, "transom", x, 0, top, i, v)
pots = values(shops, r"\[%,%,%,%\]\)pot\(f,x,\.358")
for x, (i,j) in zip(pots, [(87,276),(132,275),(306,272),(373,270)]):
    point(132, "f", 412, "pot", x, .358, .016, i, j)
u, v, y, Y = values(shops, r"e.bar\(%,%,%,%,milk,\.125")
door, = values(shops, r"jointDoor\(f,panes,'Campus card centre',%,")
for x,i,j,h in [(door,382,297,.02),(door-w/2,369,292,.02),(door+w/2,397,301,.02),
                (u,359,197,Y),(v,475,135,Y),(v,475,202,y)]:
    point(132, "l", 510, "next shop", gift-card+x, .215 if h>1 else 0, h, i, j)
for x,z,i,j in [(333.572,-14.534,347,248),(328.921,-14.676,268,215)]:
    point(132, "r", 373, "gallery post",gift-x,z0-z,-level,i,j)
for x,z,i,j in [(342.611,-15.047,17,248),(352.412,-15.089,128,207)]:
    point(132, "l", 373, "gallery post",gift-x,z0-z,-level,i,j)

# VR 133 is behind the circular opening. Also check its apparent
# centre through the double doors on the exterior panorama.
x, z, y, radius = values(shops, r"post}=f,x=%,z=%,y=%,r=%")
point(132, "f", 412, "through the door", x,z,y,202,197)
for u,h,i,j in [(x,y,69,137),(x-radius,y,120,137),(x+radius,y,17,137),
                (x,y+radius,69,84),(x,y-radius,69,190)]:
    point(133, "l", 330, "round window",u,z-.079,h,i,j)
for d,i in [(1.218,166),(1.957,226)]:
    for h,j in [(.013,285),(3.016,41)]:
        point(133, "l", 330, "screen",x-d,z-.056,h,i,j)
l, r, pole = values(display, r"rack\(side,%,%,%,true")
wall, = values(display, r"const side=edge\(f,\[%,0\]")
offset, depth = values(display, r"post\(t,high\?%:\.279,\.035,high\?%:\.552,")
for v,i in [(l,71),(r,191)]:
    for h,j in [(.013,281),(3.016,51),(pole+.096,165)]:
        point(133,"f",330,"clothes rail",wall+offset+depth/2,-v,h,i,j)
L,W,D,T,B = values(display, "const L=%,W=%,D=%,H=%,B=%")
for i,u in enumerate([125,191,258,326]):
    for j,v in enumerate([227,201,175,151,125]):
        point(133,"r",330,"cubby",L+W*i,D+.023,B+(T-B)*j/4,u,v)
x,z,w,d,b = values(display, r"post\(%,%,%,%,%,y,oak,0xf2d59d")

h, = values(display,r"-2\.901\]\)\.l,y=%")
point(133,"b",330,"table far edge",x+w/2,z,h,181,221)
point(133,"b",330,"table near edge",x-w/2,z,h,209,313)

# Shared lobby. Compare adjacent walls, the sign, first counter, stools,
# end cabinets and the New Year installation from the same standing point.
wall, = values(office,r"const e=edge\(f,\[0,%\],\[9.906,")
L,R = values(office,r"\[%,%\]\]\)\{\n    const u=\(l\+r\)")
for u,i in [(L,41),(R,146)]:
    for h,j in [(2.625,123),(.865,182),(.043,207)]:
        point(134,"f",324,"counter window",u,wall,h,i,j)
X,Z,w,d = values(office,r"post\(%,%,%,%,\.013,3.365")
for u,i in [(X-w/2,192),(X+w/2,202)]:
    point(134,"f",324,"track pier",u,Z+d/2,.052,i,244)
wall, = values(office,r"const e=edge\(f,\[0,%\],\[18\.47,")
u,v,y,Y = values(office,r"e\.bar\(%,%,%,%,purple")
point(134,"f",324,"sign top",u,wall+.103,Y,249,115)
point(134,"f",324,"sign bottom",u,wall+.103,y,249,177)
L,W = values(office,r"const N=5,L=%,W=%")
z,d,h = values(office,r"post\(L,%,\.064,%,\.018,%,ivory")
for v,i in [(z-d/2,84),(z+d/2,137)]:
    point(134,"r",324,"desk end",L,v,.018,i,262)
    point(134,"r",324,"desk top",L,v,h,i,202)
point(134,"r",324,"wall return",span-.11,-.065,.018,223,189)
point(134,"r",324,"wall return",span-.11,-.065,3.12,223,138)
u,z = values(office,r"const e=edge\(f,\[%,%\],\[5.687")
for x,i in [(.601,176),(2.977,277)]:
    point(134,"b",324,"festival",u-x,z-.148,2.438,i,124)
u,z,w,d = values(office,r"post\(%,%,%,%,\.005,3.281")
point(134,"b",324,"portal reveal",u+w/2,z-d/2,.024,114,224)
u,z,w,d = values(office,r"post\(%,%,%,%,\.012,1.977")
for h,j in [(.012,207),(1.977,149)]:
    point(134,"l",324,"red kiosk",u+w/2,z,h,178,j)
u,z,w,d = values(office,r"post\(%,%,%,%,\.003,\.971")
point(134,"l",324,"island end",u+w/2,z+d/2,.022,293,291)
for u,i in [(1.913,112),(3.213,137)]:
    point(134,"l",324,"literature shelf",.365,-u,2.1,i,151)
report.verify(3.5,9)
