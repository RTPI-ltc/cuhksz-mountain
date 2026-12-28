"""Project picks on the two Shaw canteen panoramas. No online images required."""
from math import cos, sin
from panorama import Alignment, eye, values

check = Alignment()
x,z,angle = values("site", r"lowerGrid=\[%,%,%\]")
u,v,w,d,yaw = values("shaw", r"675768171:\['B',%,%,%,%,%\]")
frame = x+u*cos(angle)-v*sin(angle), z+u*sin(angle)+v*cos(angle), angle+yaw
height, = values("shaw-hall", r"g=room\(s,0,0,0,%\)")
ground, = values("shaw", r"west\?64.35:%\)")
main = eye(82486953, frame, ground+height)
side = eye(82486954, frame, ground+height)
hall = "shaw-hall"
cafe = "shaw-side"


def mark(cam, face, text, point, a, b, size=315):
    check.check(face+" "+text, cam, point, (round(a*512/size),round(b*512/size)), face, 512)


L,R,D,G = values(hall, r"const high=[^,]+,L=%,R=%,d=%,G=%")
# Main room. Lights, front edge of the tables, far window pairs.
start,pitch = values(hall, r"const x=%\+%\*i")
s,depth = values(hall, r"post\(x,z,%,%,3.261")
for x,a,b in [(start+2*pitch-s/2,119,76),(start+2*pitch+s/2,274,74),(start+3*pitch-s/2,447,71)]:
    mark(main,'f','light nearest',(x,-1.089+depth/2,3.261),a,b,512)
for x,a in [(start+2*pitch-s/2,182),(start+2*pitch+s/2,266),(start+3*pitch-s/2,357)]:
    mark(main,'f','light rear',(x,-1.089-depth/2,3.261),a,158,512)
a,b = values(hall, r"const x=%\+i\*%")
high,low = values(hall,r"const shift=i===2\?%:i===1\?%:")
for i,sign,h,px,py in [(1,1,low,78,440),(2,-1,high,447,462)]:
    mark(main,'f','table corner',(a+i*b+sign*.4065,-.716+2.07+h,.776),px,py,512)
edge,right = values(hall,r"const first=%,right=%")
for i,img in enumerate((90,160,232,301,373,441,511)):
    mark(main,'f','sash centre',(edge+(i+.5)*(right-edge)/8,-D,2.997),img,221,512)

# Long queue, end arches and the disinfection station.
a,step,z = values(hall,r"=>\[%\+i\*%,%\]")
for i,j,h in [(1,425,435),(2,358,364),(3,330,335),(4,312,314),(5,299,305)]:
    mark(main,'r','queue foot',(a+(i-1)*step,z,.018),j,h,512)
x,z,step = values(hall,r"hotLine\(s,%,%\+j\*%")
for i,j in [(-1,153),(0,201),(1,253)]:
    mark(main,'r','arch sign',(x-.377,z+i*step,2.34),j,243,512)
x,w = values(hall,r"const u=%,w=%")
mark(main,'b','counter end',(x,5.151-.166,.071),174,246)
mark(main,'b','tv upper left',(x+1.111,4.742,2.542),105,87)
mark(main,'b','tv lower right',(x+.196,4.742,2.034),164,121)
for x,z,name,j,h in [(3.878,4.879,'cabinet left',189,246),(3.068,4.879,'cabinet right',242,246)]:
    mark(main,'b',name,(x,z,.059),j,h)
x,z = values(hall,r"hanging\(s,%,%,'消毒餐具'")
mark(main,'b','light box',(x,z-.111,2.504),232,76)

x,z = values(hall,r"const f=edge\(s,\[%,d\],\[-2.043,%\]")
mid, = values(hall,r"const m=%")
for sign,j in [(-1,211),(1,266)]:
    mark(main,'l','door head',(x+.142,D-mid-sign*.641,2.227),j,245,549)
    mark(main,'l','door base',(x+.142,D-mid-sign*.641,.015),j,341,549)
mark(main,'l','wall turn',(x,z,3.329),355,191,549)
mark(main,'l','wall base',(x,z,.032),355,341,549)
mark(main,'l','air return',(x+.064,D-.236,3.318),47,186,549)

# Side room. The two ends of the tiled facade, carved boxes and mural.
x, = values(cafe,r"\[%,'秦味小站',5\]")
z, = values(cafe,r"hotLine\(s,x,%,0,label")
mark(side,'f','tile outer edge',(x+1.903,z+.201,.038),119,232)
mark(side,'f','tile top corner',(x+1.903,z+.201,1.008),119,182)
for x,j in [(-12.588,198),(-10.644,296)]:
    mark(side,'f','planter base',(x,-3.893+.185,.015),j,230)
    mark(side,'f','planter rim',(x,-3.893+.185,.619),j,199)
for x,j in [(-13.145,161),(-8.259,294)]:
    mark(side,'f','mural top',(x,-6.265,2.736),j,120)
    mark(side,'f','mural base',(x,-6.265,1.327),j,159)
# The wide plaque is over a pair of double doors. Measure the outside
# posts and a hinge on each side independently from the two sign corners.
A,B = values(hall,r"const A=%,B=%")
for z,j in [(-7.055,69),(A,169),(B,289),(3.197,381)]:
    mark(side,'r','post top',(G,z,3.358),j,216,549)
    mark(side,'r','post base',(G,z,.058),j,318,549)
for z,j in [(A,169),(B,289)]:
    mark(side,'r','door head',(G,z,2.357),j,247,549)
for x,j in [(-12.206,68),(-14.035,252)]:
    mark(side,'b','table centre',(x,1.351,.781),j,273,416)
x, = values("shaw-stair",r"const L=%,A")
v, = values("shaw-stair",r"const v=%,z")
blind, = values('shaw-stair',r'const blind=%')
mark(side,'b','blue header',(x,blind,2.884),253,98,416)
mark(side,'b','upper handrail',(x,v-.056,1.17),246,224,416)
mark(side,'b','overlook return',(-10.855,v-.22,.893),52,243,416)
mark(side,'b','WC corner',(-16.318,v-.401,.014),360,292,416)
for z,j in [(.107,124),(-.873,155),(-1.914,191)]:
    mark(side,'l','queue foot',(-18.141,z,.032),j,205)
mark(side,'l','window left',(L,-.483,3.294),151,126)
mark(side,'l','window right',(L,-3.77,3.294),207,127)
check.verify(6,18)
