"""Check the same facade from both the lawn and the pond.

Compare directions in a square 512 px face. Coordinates are relative
to the local garden datum. These picks constrain silhouettes and paving;
they do not establish surveyed floor or roof heights.
"""
from math import atan2, cos, sin
from panorama import eye, values, Alignment

frame = values('site',r"lowerGrid=\[%,%,%\]")
grade, = values('quad',r"const grade=%")
cameras = {i:eye(n,frame,grade) for i,n in [(15,70010815),(16,70010816),
                                         (17,70007953),(20,70009397)]}
check = Alignment()


def pick(n, face, size, point, label, x, y):
    pixel = round(512*x/size),round(512*y/size)
    check.check(str(n)+face+" "+label,cameras[n],point,pixel,face,512)


a,b,c,d,w,*rows = values('quad',r"coveredWalk\(k,\[%,%\],\[%,%\],%,\[%,%,%,%,%,%,%,%,%\],'library'")
angle = atan2(d-b,c-a)
rise,turn,top = values('quad',r'const rise=%,turn=%,top=%')
off, = values('quad',r'libraryWalk\(s,w,length,rows\)\{\n  const .*?off=w/2-%')


def at(u,v,h):
    return a+cos(angle)*u-sin(angle)*v,b+sin(angle)*u+cos(angle)*v,h


for row,side,x,y in [(4,-1,125,237),(3,-1,280,237),(5,1,35,227),(2,1,369,227)]:
    v=side*(w*.5-off)
    pick(17,'f',418,at(rows[row],v,.145),'column base',x,y)
    if side<0:
        pick(17,'f',418,at(rows[row],v,5.384),'pier wrap',x,142)
pick(17,'f',418,at(turn,-w/2-.314,12.036),'high fin',119,23)
pick(17,'f',418,at(turn,-w/2-.314,top),'step in screen',119,59)
x,z=values('quad-lawn',r'\[%,%\],\[387.218,12.041\]')
pick(17,'f',418,(x,z,.167),'corner of lawn',152,262)
for i,(x,z,px,py,face,size) in enumerate([
    (*values('quad-lawn',r'of \[\[%,%\],\[378'),156,273,'f',418),
    (*values('quad-lawn',r'6.057\],\[%,%\]'),201,207,'b',271)]):
    pick(17,face,size,(x,z,.198),'drain',px,py)
u,v=values('quad-lawn',r'seat\(s,%,%,pi,true\)')
pick(17,'b',271,(u,v,.186),'seat corner',42,168)
u,v=values('quad-lawn',r'seat\(s,%,%,pi/2,false')
pick(17,'r',271,(u,v,.186),'seat corner',79,165)
start,z0,end,z1,interval,rise = values('quad-garden',r'swag\(s,\[%,%\],\[%,%\],%,%')
span=(end-start)/round((end-start)/interval)
for i,(x,y) in enumerate([(260,270),(203,270),(145,269),(86,268),(27,268)]):
    pick(17,'l',512,(end-i*span,z1+.086,1.294+rise),'gold ribbon',x,y)
x,z=values('quad',r"coveredWalk\(k,\[%,%\],\[395")
alpha=atan2(-49.94-z,395.95-x)
L,R,y,Y=values('quad',r'const start=%,end=%,z=w/2\+\.306,y=%,top=%')
for u,px in [(L,23),(R,145)]:
    pick(17,'l',271,(x+cos(alpha)*u-sin(alpha)*3.81,z+sin(alpha)*u+cos(alpha)*3.81,Y),'plum banner',px,108)

# The glass overhangs have three distinct soffits. Check both sides
# of the central avenue to guard against a plausible but shifted roof.
caps=values('teaching',r'teachingCaps=\[\s*\[%,%,%,%\],\s*\[%,%,%,%\],\s*\[%,%,%,%\]')
height,=values('teaching-walk',r'y\+%,g,\.244,-\.101\)')
D,C,B=(caps[i:i+4] for i in [0,4,8])
for cap,name,views in [
    (D,'D',[(17,'r',271,[(266,58),(141,58),(266,86),(141,87)]),
            (20,'b',282,[(253,96),(180,102),(253,112),(180,116)])]),
    (C,'C',[(16,'f',248,[(216,45),None,(215,64)])]),
    (B,'B',[(15,'b',248,[(114,36),None,(114,61)]),
            (16,'l',248,[(158,20),(106,75),(158,50)])])
]:
    x,X,z,h=cap
    for n,face,size,obs in views:
        for i,pixel in enumerate(obs):
            if pixel:
                pick(n,face,size,((x,X)[i%2],z,h+(0 if i>=2 else height)),
                     'Teaching '+name+(' soffit' if i>=2 else ' roof'),*pixel)
x,X=values('teaching-walk',r'const mark=edge\(s,\[%,v-%\],\[345.083,v-')
low,high=values('teaching-walk',r'mark.bar\(0,mark.w,%,%,')
pick(17,'r',271,(x,30.16-X,high),'blue banner',140,93)
pick(17,'r',271,(345.083,30.16-X,low),'blue banner',266,101)
check.verify(6,18)
