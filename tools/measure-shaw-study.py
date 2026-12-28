"""Check local fits to five Shaw panoramas. Pixel errors are in 512 px
cube faces. No original tour images are included in the distribution.
"""
from math import cos, sin, pi
from panorama import Alignment, eye, values

x,z,a = values("site",r"lowerGrid=\[%,%,%\]")
u,v,w,d,offset = values("shaw",r"\['D',%,%,%,%,pi/2\+%\]")
frame = (x+u*cos(a)-v*sin(a), z+u*sin(a)+v*cos(a), a+pi/2+offset)
base, = values("shaw",r"west=site\(k,lowerGrid,%\)")
lo, = values("shaw-commons",r"const floor=%")
rooms, gym, beds = "shaw-study","shaw-fitness","shaw-bunk"
up, high, door, cx = values(beds,r"const up=%,H=%,door=%,cx=%")
camera = {i:eye(key,frame,base+lo+(up if i==99 else 0)) for i,key in
          [(95,25310387),(96,25310394),(97,25310386),(98,25310389),(99,25310383)]}
report = Alignment()

def mark(i,f,label,x,z,y,a,b):
    size = {95:344,96:307,97:307,98:358,99:299}[i]
    report.check(str(i)+f+" "+label,camera[i],(x,z,y),
                 (round(a*512/size),round(b*512/size)),f,512)

H,top,glass,back = values(rooms,r"const H=%,top=%,glass=%,back=%")
tvL,tvR,poolL,poolR = values(rooms,r"const wallX=\[%,%,%,%\]")
sill,head = values(rooms,r"z=back,lo=%,hi=%")
# D307. The lower edge of the title board and two interior shelf grids.
sx,sz = values(rooms,r"const shelf=edge\(s,\[%,%\]")
pitch,step,shift = values(rooms,r"const dx=%,dh=%,n=12,shift=%")
for n,i in [(7,51),(8,119),(9,182),(10,250)]:
    mark(95,'f','bookcase',sx,sz+shift+n*pitch,2.024,i,96)
for n,j in [(1,306),(2,255),(3,202),(4,150)]:
    mark(95,'f','shelf',sx,sz+shift+9*pitch,.076+n*step,182,j)
ax,az = values(rooms,r"const e=edge\(s,\[%,%\],\[-13.487")
m, = values(rooms,r"const m=%\n  analogClock")
mark(95,'b','clock',ax+.105,az-m,2.342,222,139)
for i,x in [(192,m-.755),(253,m+.639)]:
    mark(95,'b','TV',ax+.277,az-x,1.315,i,179)
mark(95,'b','glass corner',tvL+.07,glass,H,118,100)
mark(95,'b','glass base',tvL+.07,glass,.023,118,227)
for u,i in [(-13.137,32),(-11.232,96),(-9.832,143),(-9.166,169),(-8.631,185),(-7.853,211)]:
    mark(95,'l','window',u,back+.044,sill,i,184)
mark(95,'r','glass base',-7.668,glass,.022,12,339)

# D305/306. Passage width and front / rear tables, behind the red band.
z1,D1 = values(rooms,r"table\(x-\.016,%,w,%,c,1\)")
z2,D2 = values(rooms,r"table\(x-\.183,%,w,%,c,-1\)")
for f,v,d,x,l,r,h in [('f',z1,D1,-.574,93,230,279),('b',z2,D2,-.741,110,164,197)]:
    j=1 if f=='f' else -1
    for m,i in [(1,l),(-1,r)]:
        mark(96,f,'table corner',x+m*j*.387,v-j*d/2,.753,i,h)
for u,i in [(-1.987,92),(-1.265,121),(-.799,144),(-.119,167)]:
    mark(96,'b','narrow light',u,back+.044,head,i,83)
for x,z,i,j in [(.591,-4.383,36,250),(-1.809,-4.383,291,250),(.591,-3.239,36,130),(-1.809,-3.494,291,157)]:
    mark(96,'d','divider',x,z,.023,i,j)
mark(96,'r','crossing',-3.496,-4.383,.023,201,225)

# D308. High openings into two rooms; floor changes and the desk side.
L,R = values(gym,r"const left=%,right=%")
for f,x,coords in [('r',L,[(5.478,89),(2.437,226)]),('l',R,[(2.274,74),(5.905,242)])]:
    for z,i in coords:
        mark(97,f,'jamb',x,z,.032,i,220 if f=='r' else 216)
        mark(97,f,'beam',x,z,3.353,i,65 if f=='r' else 58)
for u,i in [(2.622,43),(2.056,72),(-1.374,233),(-2.311,277)]:
    mark(97,'f','top sash',u,7.259,3.139,i,71)
for u,i in [(-.586,114),(.83,180)]:
    mark(97,'b','entry',u,.954,.025,i,225)
    mark(97,'b','transom',u,.954,2.445,i,104)

# D304. The short end is parallel to the wall clock. The long wall
# of windows is on the right of the player at the baulk end.
tx,tz = values(rooms,r"const x=%,z=%,cloth")
mark(98,'f','white ball',tx-.539,tz+.016,.847,180,221)
mark(98,'f','triangle',tx+.939,tz,.847,185,259)
for u,i in [(10.151,101),(10.896,141),(11.342,167),(12.061,208)]:
    mark(98,'r','window head',u,back+.044,head,i,82)
    mark(98,'r','window sill',u,back+.044,sill,i,199)
for z,i in [(glass,70),(-7.455+1.588,234)]:
    mark(98,'f','screen',poolL,z,H,i,117)
    mark(98,'f','partition',poolL,z,.031,i,231)
mark(98,'r','rear corner',poolR-.072,back+.112,.019,239,257)
mark(98,'l','top corner',poolR-.072,glass,H,116,78)
mark(98,'l','bottom corner',poolR-.072,glass,.031,116,258)
centre,z = values(rooms,r"const e=edge\(s,\[%,%\],\[12.677")
clock,cy = values(rooms,r"analogClock\(e,%,%,\.164\)")
mark(98,'b','clock',centre-.106,z+clock,cy,228,26)
p, = values(rooms,r"const poolDoor=%,")
for x,i in [(p-.656,329),(p+.656,260)]:
    mark(98,'l','door jamb',x,glass,.035,i,260)

# Model display of the undergraduate residence. Only relative positions
# in the room can be inferred from scene 25310383.
for x,i in [(-11.722,135),(-10.859,90)]:
    mark(99,'l','door jamb',x,door,2.093,i,112)
    mark(99,'l','threshold',x,door,.023,i,226)
for u,i in [(-12.918,113),(-12.347,135),(-11.718,159),(-11.122,181)]:
    mark(99,'r','window sill',u,-7.444,1.012,i,164)
for u,i in [(cx-.659,119),(cx+.558,174)]:
    mark(99,'r','bed post foot',u,-5.819-.652,.026,i,215)
offset,z = values(beds,r"cx\+%\*i,%,rot")
for u,i in [(cx-offset+.914,83),(cx+offset-1.097,201)]:
    mark(99,'r','stair post',u,z-.338,1.853,i,106)
for f,m in [('f',-1),('b',1)]:
    mark(99,f,'bed rail',cx+m*(1.641-.898),-3.238,2.067+.026,149,11)
report.verify(5,15)
