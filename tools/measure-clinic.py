"""Three lower service court panoramas. All errors use a 512 px square.
The comparisons evaluate the model at the fitted pose, not a survey.
"""
from math import atan2, sin, cos
from panorama import Alignment, eye, values

x, z, a = values("site", r"lowerGrid=\[%,%,%\]")
u, v = values("teaching", r"for\(const \[i,u,v\] of \[\[0,%,%\]")
A, B = values("teaching", r"const axis=Math.atan2\(%,%\)")
dx, dz = values("teaching", r"p\(x\+%,z\+%\)")
u += 26+dx
v += 19.4+dz
frame = (x+u*cos(a)-v*sin(a), z+u*sin(a)+v*cos(a), a+atan2(A, B))
clinic, hall, shop, court = "health-station", "lower-clinic", "family-mart", "service-court"
level, rise = values(court, r"const level=%,rise=%")
camera = {n: eye(key, frame, level) for n, key in
          [(136,82486943), (137,82486944), (138,82486942)]}
report = Alignment()

def mark(n, face, what, u, v, h, i, j):
    scale = 512/{136:393, 137:430, 138:394}[n]
    report.check(str(n)+face+" "+what, camera[n], (u,v,h),
                 (round(i*scale),round(j*scale)),face,512)

H, = values(hall,r"ceiling=%")
y, = values(hall,r"base=%\n")
x,z,X,Z = values(hall,r"e=edge\(s,\[%,%\],\[%,%\]\),left=")
mark(136,"f","desk corner",X,Z,y,169,322)
mark(136,"f","ceiling return",X,Z,H,165,6)
for h,i in [(2.712,101),(1.919,167),(1.796,178),(1.222,224)]:
    mark(136,"f","window edge",x+4.636,z,h,146,i)
back,far = values(hall,r"const east=edge\(s,\[22.792,%\],\[%,")
for h,i,j in [(y,324,268),(H,325,83)]:
    mark(136,"f","end return",far,back,h,i,j)
for i,(x,z) in enumerate([(209,276),(281,275)]):
    mark(136,"f","bin corner",23.45-.1595+i*(3*.374+.319),.9175,y,x,z)
x,z = values(hall,r"const e=edge\(s,\[%,%\],\[25.814,front\]")
for u,i in [(2.061,14),(z,160)]:
    mark(136,"r","corridor",x,u,y,i,302)
    mark(136,"r","corridor head",x,u,H,i,20)
for u,i,j in [(-.042,142,351),(.657,213,349)]:
    mark(136,"r","kiosk base",x-.81,z+u,.072,i,j)
for u,i in [(.059,158),(.569,201)]:
    mark(136,"r","kiosk display",x-.48,z+u,1.941,i,159)
for u,i in [(1.105,244),(2.311,337)]:
    mark(136,"r","black screen",x-.118,z+u,2.693,i,106)
cx,F = values(clinic,r"cx=%,z=%")
w, = values(clinic,r"const w=%")
for u,i in [(cx-w,169),(cx,118),(cx+w,64)]:
    mark(136,"b","door foot",u,F,y,i,270)
    mark(136,"b","transom",u,F,2.51,i,145)
x,z,X,Z = values(hall,r"const e=edge\(s,\[%,%\],\[%,%\]\),\{k,q\}")
mark(136,"b","fire cabinet",x,z,2.595,185,135)
mark(136,"b","clock",x-1.067,z-.06,2.361,251,149)
mark(136,"b","skirting",x,z,.08,185,285)
x,z,X = values(hall,r"const a=\[%,%\],b=\[%,front")
mark(136,"l","diagonal glazing",x,z,H,285,113)
mark(136,"l","glazing corner",X,F,H,113,144)
mark(136,"l","door head",x,z,2.45,285,163)
x,p,z,t = values(hall,r"const x=%\+j\*%,z=%\+i\*%")
for j,i in enumerate([21,181,339]):
    for m,r in enumerate([3,159,316]):
        mark(136,"u","ceiling lamp",x+p*(j-1),z+t*(1-m),H-.046,i,r)
# Shared opening observed independently from the road.
for u,i in [(cx-2*w,175),(cx-w,197),(cx+w,238),(cx+2*w,261),(cx+3*w,283)]:
    mark(137,"f","jamb",u,F,.066,i,243)
    mark(137,"f","head",u,F,2.431,i,192)
for u,i in [(cx-2.037,175),(cx+3,283)]:
    mark(137,"f","station sign",u,F+.352,3.786,i,163)
    mark(137,"f","sign sill",u,F+.352,2.845,i,183)
x,z,W,D = values(court,r"const px=%,pz=%,w=%,d=%")
outer,inner = values(court,r"const low=m=>m>0\?%:%")
mark(137,"f","platform",x+W/2,z+D/2,rise+.011,138,62)
mark(137,"f","soffit",x+W/2,z+D/2,outer,138,103)
mark(137,"f","returning soffit",x+W/2,F,inner,170,143)
x,z = values("lecture-courts",r"const side=edge\(d,\[%,%\],\[35.213")
offset,pitch = values("lecture-courts",r"const u=%\+i\*%")
for i in range(7):
    mark(137,"f","window head",x+offset+i*pitch,z+.145,rise+3.204,187+37.5*i,60-i*1.03)
    mark(137,"f","window sill",x+offset+i*pitch,z+.145,rise+.557,187+37.5*i,117-i*.55)
x,z = values(clinic,r"s.base\(arc\(%,%,.347")
mark(137,"f","manhole",x,z,.079,84,269)
left,right,x,z = values(shop,r"const left=%,right=%,x=%,z=%")
w, = values(shop,r"const jamb=%")
for u,i in [(x-w,118),(x+w,215),(left,45)]:
    mark(138,"f","door/window foot",u,z,.049,i,274)
    mark(138,"f","door/window head",u,z,2.382,i,151)
for u,i,j in [(left,41,58),(left+.495,70,59),(left+1.784,139,60),(left+3.073,206,62),(left+4.362,269,64)]:
    mark(138,"f","fascia",u,z+.033,4.145,i,j)
x,z,W,D = values(shop,r"patch\(%,%,%,%,'ash'")
mark(138,"f","outer mat",x+W/2,z-D/2,.057,240,298)
mark(138,"f","outer mat",x+W/2,z+D/2,.057,283,374)
x,p,extra,z = values(court,r"const x=%\+i\*%\+\(i\?%:0\),v=%")
for n,f,l,r,b in [(0,"l",109,146,273),(1,"r",213,250,263)]:
    direction = 1-2*n
    for u,i in [(z-.367*direction,r),(z+.367*direction,l)]:
        mark(138,f,"arcade post",x+n*(p+extra)+.323*direction,u,.033,i,b)
x,z,X = values(shop,r"const A=run\(%,%,h,%,")
m,V = values(shop,r"const h=.036,m=%,landing=%")
mark(138,"l","stair foot",x,V,.036,239,226)
mark(138,"l","rail foot",x,V,1.152,239,207)
mark(138,"l","first flight",X,V,m,275,176)
mark(138,"l","first rail",X,V,m+1.116,275,137)
mark(138,"l","landing",X+2.256,V,m,327,155)
mark(138,"l","landing rail",X+2.256,V,m+1.116,327,112)
report.verify(3.5,9)
