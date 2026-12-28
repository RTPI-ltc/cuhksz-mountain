"""Check the shared street/court geometry and the three walls of F301.

Positions are visual estimates. The samples record visible marks in the
university panoramas, not surveyed distances. All errors use 512 px faces.
"""
from math import sin, cos
from panorama import Alignment, eye, values

frame = values("site", r"lowerGrid=\[%,%,%\]")
base, = values("shaw", r"west=site\(k,lowerGrid,%\)")
cams = {i: eye(scene, frame, base) for i,scene in [
    (25,70011958), (94,70008343), (100,25310398)]}


def pick(report, n, side, size, xyz, label, x, y):
    mark = (round(x*512/size), round(y*512/size))
    report.check(str(n)+side+" "+label, cams[n], xyz, mark, side, 512)


def pose(module, pattern):
    u,v,w,d,a = values(module, pattern)
    return w,d,lambda x,z,h:(u+x*cos(a)-z*sin(a), v+x*sin(a)+z*cos(a), h)


outside = Alignment()
w,d,e = pose("shaw", r"\['E',%,%,%,%,%\]")
y,roof = values("shaw", r"H=name==='D'\?%:name==='E'\?%")
# Roof corners of the D and E towers are common control points in two
# independent panoramas. Use the outer edge of the parapet, not the recess.
for n,size,start,end in [(25,443,(46,397),(202,397)),(94,523,(121,296),(316,302))]:
    for x,mark in [(-w/2,start),(w/2,end)]:
        pick(outside,n,'u',size,e(x,d/2,roof),"E eave",*mark)
x,z,W,D,a = values("shaw", r"\['D',%,%,%,%,pi/2\+%\]")
for n,size,b,mark in [(25,443,W/2,(262,269)),(94,523,W/2-3.13,(390,150)),
                      (94,523,-W/2,(388,338))]:
    wall=(x-D/2*cos(a)-b*sin(a),z+b*cos(a)-D/2*sin(a),y)
    pick(outside,n,'u',size,wall,"D eave",*mark)

u,v,h = values("shaw-gate", r"marquee\(s,%,%,%\)")
radius,half = values("shaw-gate",r"const w=%,H=%,depth")
for dx,dy,px,py in [(-radius,0,210,191),(-radius,half*2,210,147),
                    (.121*radius,half*2,232,147),(1.121*radius,half,251,169),
                    (.121*radius,0,232,191)]:
    pick(outside,25,'f',363,(u+dx,v,h+dy),"D bulbs",px,py)
mx,mz,my = values("shaw-gate",r"mirror\(s,%,%,%\)")
pick(outside,25,'f',363,(mx,mz,my-base+2.723),"mirror",151,151)
pick(outside,25,'f',363,(mx,mz,my-base),"pole base",150,216)
x0,z0,x1,z1,h = values("shaw-west",r"flight\(s,\[%,%\],\[%,%\],%,2.348")
pick(outside,25,'f',363,(x1,z1+1.052,2.348),"first landing",212,135)
pick(outside,25,'f',363,(x0,z0+1.052,h),"first tread",294,183)
width,side,gate = values("shaw-gate",r"post\(%,%,%,4.187")
top, = values("shaw-gate", r"top=%\n  // Keep")
for x,px in [(width-gate/2,217),(width+gate/2,355)]:
    pick(outside,25,'u',443,(x,side+4.187/2,top),"portal",px,368)

xs = values("shaw-west",r"const xs=\[%,%,%,%,%,%,%,%,%\]")
ribbon,offset = values('shaw-west',r'center\+pitch-.25,3.991,%,%,false')
for u,px in zip(xs[5:8],[46,209,368]):
    for h,py in [(.178,229),(ribbon,66)]:
        pick(outside,94,'f',376,e(u,d*.5+(offset if h>4 else .026),h),"painted pier",px,py)
for letter,l,r,b,t in [('E',111,135,209,174),('F',141,154,197,177)]:
    x,z,width,h = values("shaw-west",r"\['"+letter+r"',%,%,%,%\]")
    for u,v,px,py in [(x,.216,l,b),(x+width,h+.216,r,t)]:
        pick(outside,94,'f',376,e(u,z,v),letter+" edge",px,py)
for pattern,marks in [
    (r"flight\(s,\[%,%\],\[%,%\],4.494,6.492,%\)",[(264,172),(228,146)]),
    (r"flight\(s,\[%,%\],\[%,%\],6.492,8.495,%\)",[(203,146),(166,120)])]:
    x,z,u,v,width=values('shaw-west',pattern)
    lo,hi=(4.494,6.492) if '4.494' in pattern else (6.492,8.495)
    for pos,mark in [((x-width/2,z,lo+.179),marks[0]),((u-width/2,v,hi+.179),marks[1])]:
        pick(outside,94,'r',442,pos,"D outer stair",*mark)
x,z,Z = values("shaw-gate",r"const x=%,z=%,Z=%")
pick(outside,94,'b',428,(x,Z,top),"screen top",61,57)
pick(outside,94,'b',428,(x,Z,.185),"screen foot",60,228)
outside.verify(5,18)

room=Alignment()
x,z,y=values('shaw-function',r"const X=%,Z=%,Y=%")
L,R,B,T,H=values('shaw-function',r"const L=%,R=%,B=%,T=%,H=%")
def mark(direction,u,v,h,name,px,py):
    pick(room,100,direction,327,(x+u,z+v,y+h),name,px,py)

a,b=values("shaw-function",r"lights\(s,p,\[L,%\],\[L,%\],12")
for u,px in [(a,214),(b,41)]:
    mark('f',L,u,H,"court glazing",px,119)
    mark('f',L,u,3.166,"transom",px,132)
    mark('f',L,u,.044,"tile edge",px,197)
for mid,width,l,r,lo,hi,t,b in [(-5.144,2.093,55,93,.027,3.537,125,190),
                                  (-1.158,1.683,129,160,1.207,3.017,134,167),
                                  (1.616,1.642,181,211,1.207,3.017,134,167),
                                  (7.461,1.517,288,313,1.207,3.017,134,167)]:
    for pt,px in [(mid-width/2,l),(mid+width/2,r)]:
        mark('b',R,pt,hi,"east opening",px,t)
        mark('b',R,pt,lo,"east opening",px,b)
for u,px in [(L,240),(2.121,146)]:
    mark('l',u,T,.016,"south leaf",px,179)
    mark('l',u,T,H,"south head",px,142)
S,h=values("shaw-function",r"\{post\}=s,S=%,h=%")
for u,px in [(-6.055,34),(5.903,299)]:
    mark('r',u,S,.027,"stage base",px,198)
    mark('r',u,S,h,"stage edge",px,183)
for u,px in [(-4.531,84),(4.015,232)]:
    mark('r',u,-9.627,3.764,"curtain",px,130)
    mark('r',u,-9.627,h,"curtain",px,176)
for i,j,px,py in [(0,0,146,191),(0,-1,236,191),(-1,0,146,102),(1,0,146,280)]:
    mark('d',.248+.864*i,.167+.858*j,.021,"tile joint",px,py)
room.verify(5,11)
