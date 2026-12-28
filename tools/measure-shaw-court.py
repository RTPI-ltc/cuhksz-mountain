"""Project the east podium, the two courts and the Tu arcade into four VR stops.

Source picks are square-face pixels at the indicated sizes. Reprojection
uses the actual shared campus frame and a 512 px square for the residuals.
"""
from math import sin, cos
from panorama import Alignment, eye, values

frame = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("shaw", r"s=site\(k,lowerGrid,%\)\n  // The entrance")
eyes = {n:eye(i, frame, base) for n,i in [(22,70040609),(23,70009398),
                                          (24,70040608),(69,70215343)]}
check = Alignment()


def pick(n, side, size, point, label, x, y):
    pt = (round(512*x/size), round(512*y/size))
    check.check(str(n)+side+" "+label, eyes[n], point, pt, side, 512)


def offset(x, z, yaw):
    return lambda u,v,h:(x+u*cos(yaw)-v*sin(yaw), z+u*sin(yaw)+v*cos(yaw), h)


c = offset(*values("colleges", r"room\(grid,%,%,%\)"))
x,z,w,d,yaw = values("shaw", r"675768172:\['A',%,%,%,%,%\]")
a = offset(x,z,yaw)
_,mid,_,_,rim = values("shaw-towers",r"const base=%,mid=%,top=%,deck=%,rim=%")
H,T,b,f,l,_ = values("shaw-portal",r"const H=%,T=%,b=%,a=%,x=%,X=%")
lo,hi = values("shaw-portal",r"const l=%,r=%")
end, = values("colleges",r"of \[\[-%,2\.52")
for u,h,label,i,j in [(b,.18,"portico base",419,273),(lo,H,"arch near",156,165),
                      (hi,H,"arch far",191,144),(f,H,"fins",209,128)]:
    pick(24,"f",476,c(l,u,h),label,i,j)
pick(24,"u",655,c(l,end,rim),"C roof",346,457)
pick(24,"u",655,c(l,b,T),"portico",505,564)
x,z,_,Z = values("shaw-portal",r"edge\(s,\[%,%\],\[%,%\]\)")
for v,i,j,m,n in [(z,250,214,243,262),(Z,380,204,380,273)]:
    pick(24,"f",476,c(x,v,3.056),"board top",i,j)
    pick(24,"f",476,c(x,v,.099),"board base",m,n)
for v,i,j in [(z+1.025,261,218),(Z-1.13,348,210)]:
    pick(24,"f",476,c(x+.027,v,2.889),"board title",i,j)
pots = values("shaw-walk",r"const pots=\[\[%,%\],\[%,%\],\[%,%\],\s*\[%,%\],\[%,%\]")
for j,xp,yp in [(3,23,211),(4,104,205)]:
    pick(24,"r",370,(*pots[2*j:2*j+2],.194),"planter",xp,yp)
pick(24,"r",370,(*values("shaw-walk",r"standard\(s,%,%,"),.19),"light pole",255,240)
pick(24,"b",379,(*values("shaw-walk",r"  marker\(s,%,%,"),.19),"sign",131,224)

left_a,r,X,_,_,B,_,Z = values("shaw-towers",r"const l=%,r=%,X=%,x=%\s*const z=%,b=%,v=%,Z=%")
for u,v,h,px,py in [(X,B,rim,398,279),(r,Z,rim,321,346),(X,Z,mid,358,354)]:
    pick(22,"u",504,a(u,v,h),"A silhouette",px,py)
for j,px,py in [(0,266,369),(1,366,372),(2,504,378)]:
    pick(22,"r",634,(*pots[2*j:2*j+2],.194),"planter",px,py)
pick(22,"b",467,(*values("quad-garden",r"s.post\(%,%,\.026,\.044"),.21),"yellow marker",401,304)
L,R,F,_,M,H = values("tu-exterior",r"const L=%,R=%,F=%,B=%,M=%,H=%")
for h,xp,yp in [(H,305,-8),(M,305,139),(14.116,304,174)]:
    pick(22,"l",529,(L,F,h+.06),"Tu north end",xp,yp)

x,_,z = values("athletics",r"732726602\?%:%,z=%")
deck, = values("athletics",r"s.angle\+pi/2,%\)\n      f.basketball")
deck -= base
for u,v,h,label,i,j in [(0,0,.024,"centre",194,288),(0,-1.8,.024,"circle",194,255),
        (0,-12.425,3.05,"north rim",191,176),(-2.45,-8.2,.052,"paint",151,222),
        (2.45,-8.2,.052,"paint",235,222),(0,-14.54,0,"stanchion",192,210)]:
    pick(23,"f",389,(x+u,z+v,deck+h),label,i,j)
for u,v,h,label,i,j in [(.893,12.802,3.999,"backboard",155,133),
        (-.893,12.802,3.999,"backboard",186,133),(0,12.425,3.05,"south rim",170,150),
        (0,14.54,0,"blue pad",172,199)]:
    pick(23,"b",350,(x+u,z+v,deck+h),label,i,j)
for pt,i,j in [(c(l,end,rim),236,116),(c(-l,end,rim),273,116),
               (a(left_a,Z,rim),355,107),(a(r,Z,rim),411,107),(a(X,Z,mid),426,158)]:
    pick(23,"f",436,pt,"Shaw silhouette",i,j)
for h,i,j in [(H,138,131),(M,139,182)]:
    pick(23,"r",455,(L,F,h+.06),"Tu corner",i,j)

left,right,near,far = values("tu-exterior",r"const L=%,R=%,F=%,B=%,C=")
for u,v,i,j in [(right,near,87,135),(left,far,281,284)]:
    pick(69,"u",364,(u,v,17.279),"beam end",i,j)
for v,j in zip(values("tu-exterior",r"F\+\.174,%,%,%,B-"),[173,205,245]):
    pick(69,"u",364,((left+right)/2,v,16.62),"beam",182,j)
u,v = values("campus-shops",r"const name=edge\(s,\[%,%\],")
for z,y,i,j in [(*values("campus-shops",r"涂辉龙楼',%,[.\d]+,[.\d]+,%,"),79,45),
                 (*values("campus-shops",r"H.L.Tu Building',[.\d]+,%,%,"),182,82)]:
    pick(69,"r",364,(u+.104,v-z,y+.05),"Tu sign",i,j)

check.verify(6,18)

# The Cheng Dao wall is less constrained. Keep its residuals separate
# from the four nearby stops and include the two independent directions.
corners = Alignment()
west,front,east,end = values("west",r"\[\[%,%\],\[%,%\],\[128.839,-83.481")
top, = values("west",r"const height=dao\?21.56:zhi\?28.72:%")
datum = 56.4-base
for i,face,size,marks in [
    (92540876,"b",576,[(west,front,top+.57,117,467),(east,end,top+.57,214,419),
                      (east,end,4.31,214,538)]),
    (70003414,"b",247,[(west,front,top+.57,190,38),(west,front,4.31,190,105)]),
    (70040608,"l",417,[(east,end,4.31,158,175),(west,front,4.31,114,186),
                      (west,front,top+.57,114,59)])
]:
    for x,z,y,px,py in marks:
        corners.check("Cheng Dao "+str(i)+face,eye(i,frame,base),(x,z,y+datum),
                      (round(512*px/size),round(512*py/size)),face,512)
corners.verify(33,49)
