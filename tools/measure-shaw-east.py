"""Check the gate, studios and equipment on three Shaw A panoramas.

Measurements use the visible edges on the corresponding cube face. The
site transform and landmarks are read from the model. The eye positions
and the dimensions have been fitted together, so the result measures
agreement in image space, not the accuracy of surveyed coordinates.
"""
from math import cos, sin, pi
from panorama import Alignment, eye, values

check = Alignment()
x,z,angle = values("site", r"lowerGrid=\[%,%,%\]")
u,v,w,d,yaw = values("shaw", r"675768172:\['A',%,%,%,%,%\]")
x,z,angle = x+u*cos(angle)-v*sin(angle), z+u*sin(angle)+v*cos(angle), angle+yaw
i,j,h = values("shaw-east", r"room\(base,%,%,pi,%\)")
frame = x+i*cos(angle)-j*sin(angle), z+i*sin(angle)+j*cos(angle), angle+pi
ground, = values("shaw", r"west\?64.35:%\)")
eyes = [eye(p,frame,ground+h) for p in (25310393,25181844,25310400)]


def mark(n, face, name, u, v, y, a, b, size=None):
    size = size or (246 if n==91 else 255)
    check.check(f"{n}{face} {name}", eyes[n-91], (u,v,y),
                (round(a*512/size),round(b*512/size)), face,512)


hall,studio,band = 'shaw-foyer','shaw-dance','shaw-band'
l,r,H,door,side = values(hall, r"const L=%,R=%,H=%,door=%,side=%")
a,b,n,X,U = values(hall,r"const a=%,b=%,n=%,land=.*?X=%,U=%")
xl,wl=values(hall,r"post\(%,\-11.659,%,")
xr,wr=values(hall,r"post\(%,\-10.699,%,")
for i,u in [(74,xl+wl/2),(98,xr-wr/2)]:
    mark(91,'f','stair foot',u,a,.018,i,151)
x,z,w,d,y = values(hall,r"post\(%,%,%,%,\.011,%\,white\)")
mark(91,'f','vending machine',x,z+d/2,y,41,113)
mark(91,'f','vending base',x,z+d/2,.021,41,145)
x,z,w,d,f,h = values(hall,r"post\(%,%,%,%,%,%\,grey\)\n  post\(1\.706")
mark(91,'f','lift left',x-w/2,z+d/2,h,132,115)
mark(91,'f','lift right',x+w/2,z+d/2,f,149,139)
x,z,w,d,y = values(hall,r"post\(%,h%,%,%,%,top-")
v, = values(hall,r"aperture=\[[^]]+,%\]")
mark(91,'f','landing left',x-w/2,v+z+d/2,y,9,83)
mark(91,'f','landing right',x+w/2,v+z+d/2,y,99,83)
mark(91,'r','side door',r,side-.756,2.475,85,106)
mark(91,'r','side door',r,side+.756,0,108,146)
x,z = values(hall,r"const bench=room\(s,%,%,-pi/2\)")
mark(91,'r','green chair',x,z,1.216,146,126)
mark(91,'r','seat feet',x,z,.044,146,143)
mark(91,'b','glass corner',.381,0,3.797,118,58)
mark(91,'b','base of glass',.381,0,.04,118,157)
mark(91,'b','left jamb',door+.753,0,2.375,192,98)
mark(91,'b','right jamb',door-.753,0,.046,228,156)
a,b = values(hall,r"loungeWall.bar\(%,%,\.005")
mark(91,'b','fire cabinet',r-(a+b)/2,-.17,.861,83,135)
x,y,w,h = values(hall, r"picture\(art,%,%,%,%,")
for i,u,lo,hi in [(53,x-w/2,65,152),(181,x+w/2,65,152)]:
    mark(91,'l','collage top',l+.138,-.041-u,y+h/2,i,lo)
    mark(91,'l','collage foot',l+.138,-.041-u,y-h/2,i,hi)
left,right=values(hall,r"for\(const u of \[%,%,5.218")
for x,i in [(left,52),(right,229)]:
    mark(91,'u','air outlet',x,-3.744,3.767,i,66,247)

L,R,F,B,H = values(studio,r"const L=%,R=%,F=%,B=%,H=%")
for x,i in [(L,25),(R,240)]:
    mark(92,'f','bottom trim',x,F+.152,.043,i,177)
    mark(92,'f','top trim',x,F+.152,2.19,i,105)
x,z,w,d,y,Y = values(studio,r"post\(%,F\+%,%,%,%,%,0x141418")
mark(92,'f','screen left',x-w/2,F+z,Y,116,88)
mark(92,'f','screen right',x+w/2,F+z,y,143,104)
m,a,b = values(studio,r"const m=%,a=m-%,b=m\+%")
for z,i in [(m-a,8),(m+b,63)]:
    mark(92,'r','upper hinge',R,z,2.611,i,84)
    mark(92,'r','lower hinge',R,z,.032,i,183)
reveal,=values(studio,r"const reveal=%")
for i,px in enumerate([51,69,87,106,126,146,165,185,204]):
    mark(92,'b','glass mullion',R-reveal+(L+2*reveal-R)*i/8,B,2.531,px,102)
for x,i in [(L+reveal,204),(R-reveal,51)]:
    mark(92,'b','glass foot',x,B,.07,i,163)
x,z,w = values(studio,r"bar\(s,L\+%,%,%,pi/2,1.025")
for j,i in [(1,63),(-1,177)]:
    mark(92,'l','side bar foot',L+x,z+j*(w/2-.312),.031,i,200)

A,B,F,V,H,gate=values(band,r"const A=%,B=%,F=%,V=%,H=%,gate=%")
x,y,w,h=values(band,r"picture\(back,%,%,%,%,")
for u,i in [(x-w/2,35),(x+w/2,241)]:
    mark(93,'f','mural bottom',A+u,F+.103,y-h/2,i,181)
    mark(93,'f','mural top',A+u,F+.103,y+h/2,i,66)
u,v=values(band,r"cabinet\(s,%,%,\.124")
mark(93,'f','bass amp',u,v+.263,.083,65,204)
u,v=values(band,r"of \[\[%,%,1\.535")
mark(93,'f','mic foot',u,v,.061,86,233)
u,v=values(band,r"const piano=room\(s,%,%,-pi/2")
mark(93,'r','piano centre',u-.261,v,.874,111,171)
mark(93,'r','piano pedals',u-.205,v,.099,111,224)
u,v=values(band,r"of \[\[%,%,48\]")
mark(93,'r','curtain start',16.052,u,3.618,57,31)
mark(93,'r','curtain end',16.052,v,3.618,239,27)
x,=values(band,r"m=B-%")
for u,i in [(x+.473,95),(x-.473,120)]:
    mark(93,'b','piano doorway',u,V,2.297,i,108)
    mark(93,'b','door base',u,V,.041,i,171)
w,=values(band,r"u=V-gate,w=%")
pivot,turn=values(band,r"const leaf=room\(s,A\+%,gate\+j\*w/2,%\*j")
for j,i,p in [(1,98,69),(-1,151,176)]:
    mark(93,'l','door hinge',A,gate+j*w/2,2.727,i,82)
    mark(93,'l','jamb base',A,gate+j*w/2,.039,i,184)
    mark(93,'l','timber leaf',A+pivot+.736*cos(turn),gate+j*(w/2+.736*sin(turn)),.039,p,200)
check.verify(6,18)
