"""Check the shared corridor, the Q Hair entrance and the laundry window.

Image observations are hand picks on three official panoramas and an
independent oblique photograph. They constrained the same model. The
unseen connecting turns and geographical positions are not surveyed.
"""
from math import pi
from panorama import Alignment, eye, to_frame, values
from photo_grade import xy

places = 'service-bay'
salon = 'salon-passage'
shop = 'north-cleaner'
grid = values('north', r'const northGrid=\[%,%,%\]')
inset, = values('north-levels', 'courtInset=%')
plaza, = values('north-levels', 'lowerPlaza=%')
floor, = values(places, 'serviceFloor=%')
base = plaza+floor
court = *xy(grid, -inset, 0), grid[2]
qx, qz = values(places, r'salonHall=\[%,%\]')
wx, wz = values(places, r'washHall=\[%,%\]')
q = *xy(court, qx, qz), grid[2]+pi/2
w = *xy(court, wx, wz), grid[2]+pi/2
vr, photo = Alignment(), Alignment()


def mark(name, pt, at, face='f', pixels=425):
    pixel = tuple(round(t*512/pixels) for t in at)
    vr.check(name, cam, pt, pixel, face, 512)


# The same four leaves seen in 274r and in the opposite direction
# in 275b. Measured in the second station's local coordinate system.
head, tail, left, right = values(salon, 'const head=%,tail=%,left=%,right=%')
portal, = values(salon, 'portal=%')
bottom, = values(salon, r'post\(mid,portal,right-left,\.164,%,')
top, = values(salon, r'post\(mid,portal,right-left,\.162,2.824,%,')
cam = eye(82486945, q, base)
for x, col in [(left, 200), (right, 257)]:
    for height, row in [(0, 281), (bottom,235), (top, 222)]:
        mark('Market glass', (x,portal,height), (col,row), 'r', 512)

cam = eye(82486946, q, base)
for x, col in [(left, 256), (right, 213)]:
    for height, row in [(0, 233), (bottom,198), (top, 191)]:
        mark('Glass from Q', (x,portal,height), (col,row), 'b')
mark('Return wall', (right,tail,0), (208,398), 'b')
front, end = values(salon, 'const qfront=%,qend=%')
mark('Q fascia', (front,head,2.811), (253,35))
mark('Q transom', (front,head,2.343), (253,93))
mark('Salon side jamb', (end,head,0), (46,367), 'r')
for u, col in [(7.836,168), (9.449,178)]:
    mark('Second entrance', (u,head,0), (col,251 if u<8 else 243), 'r')
x0, z0, x1 = values(salon, r'const b=edge\(s,\[%,%\],\[%,')
low, high = values(salon, r'post\(.281,.014,.561,.044,%,%,')
for u, col in [(x0,193), (x1,289)]:
    for h, row in [(low,369),(high,227)]:
        mark('Forecourt placard', (u,z0+.039,h), (col,row))
dx, dz = values(salon, r'interior\(s,left,22\.041,head,tail,high,\[%,%\]')
for x, z, col, row in [(dx,dz-.8,190,104),(dx+.8,dz-.8,304,104),(dx,dz,190,220)]:
    mark('Salon floor', (x,z,0), (col,row), 'd')

cam = eye(82486948, w, base)
height, corner, entry, line = values(shop, 'const ceiling=%,corner=%,entry=%,base=%')
a, b = values(shop, r'const e=edge\(s,\[%,base\],\[%,base\]\)')
for u, col, row, foot in [(a,139,238,308),(b,264,232,303)]:
    mark('Counter top', (u,line+.058,1.041), (col,row), 'f',413)
    mark('Counter base', (u,line,.026), (col,foot), 'f',413)
centre, recess, width, depth, low, high = values(shop, r'post\(%,entry-%,%,%,%,%,stainless')
for u, px in [(centre-width/2,(41,37)),(centre+width/2,(331,39))]:
    mark('Entry trim', (u,entry-recess+depth/2,high), px, 'f',413)
middle, recess, width, depth, low = values(shop, r'post\(%,entry-%,%,%,%,2.216,0x474243')
for u, px in [(middle-width/2,(67,83)),(middle+width/2,(309,76))]:
    mark('Entry return', (u,entry-recess+depth/2,low), px, 'f',413)
px, v, end, edge = values(shop, r'const stand=edge\(s,\[%,%\],\[%,%\]')
depth, low, high = values(shop, r'post\(.188,0,.374,%,%,%,handle')
for z,col in [(v,159),(edge,292)]:
    for h,row in [(low,411),(high,226)]:
        mark('Pink frame', (px-depth/2,z,h), (col,row), 'r',412)
for z, pos in [(1.536,(142,405)),(corner,(166,338))]:
    mark('Corner return', (.454,z,.014), pos, 'b',413)
x, z = values(shop, r'interior\(s,begin,glaze,entry,corner,height,\[%,%\]')
for u,v,col,row in [(x,z,149,217),(x+.8,z,252,217),(x,z-.8,150,116),(x+.8,z-.8,252,120)]:
    mark('Laundry floor', (u,v,0), (col,row), 'd',367)
for u,v,col,row in [(.639,.615,247,116),(-.452,1.619,133,11),(-.433,.611,135,120),(-.391,-.741,138,259)]:
    mark('Ceiling', (u,v,height-.027), (col,row), 'u',367)
vr.verify(5, 12)

# A different lens in the facilities directory. The hanging display,
# noticeboard and spring offer board differ between the two dates.
pose = values('reference-cards', r'\[%,%,%,%,%,%\],1269/714,%\)')
cam = to_frame(pose[:-1], w, base)
pane, = values(places, 'washSill=%')
for label, p, pixel in [
        ('Door left', (-.844,entry,2.351),(56,73)),
        ('Door right', (.676,entry,2.351),(262,89)),
        ('Inside left', (-.789,-1.093,2.163),(66,88)),
        ('Inside right', (.612,-1.11,2.16),(259,101)),
        ('Left foot', (a,line,.026),(80,320)),
        ('Right foot', (b,line,.026),(242,303)),
        ('Counter left', (a,line,1.041),(83,221)),
        ('Counter right', (b,line,1.041),(242,219)),
        ('First mullion', (pane-wz,-.243,.864),(357,291)),
        ('Second mullion', (pane-wz,.563,1.402),(471,214)),
        ('Open leaf', (.816,-.362,2.186),(335,73))]:
    pt = tuple(round(v*512/591) for v in pixel)
    photo.check(label,cam,p,pt,'f',512,1269/714,pose[-1])
photo.verify(7, 16)
