"""Fit to campus VR 285 and the wide-angle photograph in the dining guide.

Control pixels are hand-picked in both sources. Read the coordinates back
from the model. All errors use a 512-pixel image width. There is no scale
reference in either image independent of the assumed eye height.
"""
from math import cos, sin
from panorama import Alignment, eye, to_frame, values

hall, line, seats, lid = 'wind-hall', 'wind-kitchen', 'wind-seats', 'wind-ceiling'
x, z, angle = values('north', r'const northGrid=\[%,%,%\]')
ox, oz = values(hall, r'const s=room\(f,%,%\)')
base, = values('north-levels', r'const lowerPlaza=%')
level, = values(hall, r'const f=room\(l,0,0,0,%')
grid = (x+ox*cos(angle)-oz*sin(angle), z+ox*sin(angle)+oz*cos(angle), angle)
cam = eye(86404086, grid, base+level)
vr = Alignment()


def mark(name, pt, face, w, u, v):
    vr.check(name, cam, pt, (round(u*512/w), round(v*512/w)), face, 512)


z, = values(line, r'const Z=%')
for name, title, endpoints in [
        ('Noodle', '尝碰面', [(21,509),(292,517)]),
        ('Nanyang', '南洋小筑', [(350,517),(697,524)])]:
    for x, (u,v) in zip(values(line, r"\[%,%,'" + title + "'"), endpoints):
        mark(name + ' jamb', (x,z,0), 'f',792,u,v)
left, near = values(line, r'\[-\.572,-2\.447\],\[%,%,1\]')
right, far = values(line, r'\[\.913,-2\.591,1\],\[%,%,1\]')
mark('Queue, left', (left,near,.023), 'f',428,140,403)
mark('Queue, right', (right,far,.023), 'f',428,315,387)
a, b = values(line, r'\[\[%,%\],\[5\.422')
mark('Cantonese rail', (a,b,.023), 'r',662,128,426)
a, b = values(line, r'\[%,%,1\],\[6\.946')
mark('Cantonese rail, end', (a,b,.023), 'r',662,212,407)
x, z, t = values(line, r'const f=room\(s,%,%,%\),\{q,post,sign\}')
width, = values(line, r'const w=%,r=\.576')
for m,u,v in [(-1,201,496),(1,569,561)]:
    mark('Round window jamb', (x+m*width/2*cos(t),z+m*width/2*sin(t),.017), 'l',792,u,v)
x, z, w = values(seats, r'divider\(s,%,%,%\)')
mark('Near partition', (x+w/2,z+.096,.941), 'r',662,358,370)
x, z = values(seats, r'pillar\(s,%,%\)\n')
w, d = values(seats, r'f.post\(0,0,%,%,\.011,3\.194')
for m,u in [(1,241),(-1,294)]:
    mark('Column head', (x+m*w/2,z-d/2,3.055), 'b',439,u,126)
for h,v in [(2.137,181),(1.793,200),(1.548,214)]:
    mark('Return sconce', (x,z-.505,h), 'b',439,271,v)
tx, tz = values(seats, r'paired\(s,%,%\)\n  post\(\.094')
for j,u,v in [(1,169,330),(-1,349,321)]:
    mark('First tables', (tx+.615*j,tz-.373,.753), 'b',439,u,v)
height, = values(lid, r'const H=%')
a, b = values(lid, r'z of \[-3\.025,%,%,')
u, = values(lid, r'-2\.087,%,2\.749')
for z,v in [(a,347),(b,108)]:
    mark('Strip, centre', (u,z,height-.026), 'u',386,236,v)
pitch, = values('finishes',r'windStone:\[%,')
x, z = values(lid,r'map\(\(\[x,z\]\)=>\[x\+%,z\+%')
for i,j,u,v in [(0,0,140,154),(1,0,247,154),(0,1,139,262),(1,1,247,261),(-1,-1,32,42)]:
    mark('Terrazzo crossing', (i*pitch/2-x,j*pitch/2-z,0), 'd',386,u,v)
vr.verify(3, 10)

# An independent viewpoint and a different lens on the same room.
data = values('reference-cards', r"photograph\('windphoto',[^\n]+\n\s+\[%,%,%,%,%,%\],%/%,%")
cam2 = to_frame(data[:6], grid, base+level)
rear = Alignment()


def back(label, pt, u, v):
    target = round(u*512/1091), round(v*512/1091)
    rear.check(label,cam2,pt,target,'f',512,data[6]/data[7],data[8])


xs, zs = values(seats, r'booth\(s,%,%,pi\)')
lx, lz = values(seats,r'lantern\(f,a\?%:-\.137,%,')
back('Rear lantern', (xs-lx,zs-lz,3.112),145,114)
back('Spindle top', (xs+1.141,zs,3.082),342,129)
back('Spindle foot', (xs+1.134,zs,.007),315,727)
tz, tx = values(seats, r'8\.617,%,14\.111\]\)paired\(s,%,z')
for i,j,u,v in [(-1,-1,514,552),(-1,1,523,605),(1,1,811,601),(1,-1,719,549)]:
    back('Marble pair', (tx+i*.615,tz+j*.373,.753),u,v)
px, pz = values(seats, r'pillar\(s,%,%,false\)')
back('Window pier', (px,pz+.45,1.793),716,409)
rx, rz = values(seats, r'disposal\(s,%,%\)')
back('Return cabinet', (rx-.336,rz+2.352,.052),700,531)
for z, u, v in [(10.007,618,213),(8.073,578,291),(5.946,556,328),(4.426,545,344),(2.589,537,357)]:
    back('Pendant row', (5.056,z,height-.026),u,v)
back('Service door', (4.592,-5.739,.014),513,462)
rear.verify(4, 11)
