"""Measure Conference II against the four campus cube panoramas.

All picks are in pixels at the sizes below. A panorama has a single eye,
including when a separate, unobstructed walking start is necessary. These
are angular checks on visible details, not survey accuracy or capacity.
"""
from math import sin, cos
from panorama import eye, values, Alignment

grid = values('site', r'lowerGrid=\[%,%,%\]')
ground, = values('east', r'g=site\(k\),s=site\(k,lowerGrid,(?=59\.)%\)')
datum, = values('meeting-shell', r'const datum=%')
floor, = values('meeting-rooms', r'const s=room\(base,0,0,0,%\)')
check = Alignment()


def board(pattern):
    return values('meeting-boards', pattern)


def hall(pattern):
    return values('meeting-rooms', pattern)


def theatre(pattern):
    return values('meeting-auditorium', pattern)


def frame(x, z):
    u, v, yaw = grid
    return (u + x*cos(yaw) - z*sin(yaw), v + x*sin(yaw) + z*cos(yaw), yaw)


def mark(f, label, x, z, h, u, v):
    check.check(f+' '+label, cam, (x, z, h), (u, v), f, size)


for pano, pattern, size in [
    (81098640, r'const rooms=\[\s*\[%,%,%,%,%,%\]', 341),
    (81098623, r'\[%,%,4\.8,%,%,%\]', 321)
]:
    long_room = pano == 81098640
    v = board(pattern)
    x, z, elevation, r, d, height = v if long_room else (*v[:2], 4.8, *v[2:])
    cam = eye(pano, frame(x, z), ground+datum+floor+elevation)
    face, = board(r'const face=round\?%:')
    face = r if long_room else face
    # Side-wall junctions, curtain wall and the column beside each door.
    if long_room:
        for m, f, u, top, foot, edge in [(1,'l',99,102,237,107), (-1,'r',243,109,229,255)]:
            mark(f, 'door corner', r, m*d, 0, u, foot)
            mark(f, 'door soffit', r, m*d, height, u, top)
            mark('f', 'end corner', -r, m*d, height, edge, 144)
        u, v = board(r'analogClock\(plane,r-%,%,')
        mark('r', 'clock', -u, -d, v, 21, 128)
        a, b = board(r'\]\]:\[\[%,%\]\]')
        for z, u in [(d-a,152),(d-b,238)]:
            mark('f', 'blind', -r+.138, z, height-.078, u, 145)
            mark('f', 'blind hem', -r+.138, z, height-.723, u, 157)
        mark('b', 'crest', r-.22, .029, 1.842, 150, 98)
        mark('b', 'socket', r-.15, .041, .37, 151, 285)
        slot, = board(r'const table=room\(s,0,%\)')
        length, = board(r'bar\(\.004,0,%,')
        for z, u in [(slot+.061,170),(slot-.061,191)]:
            mark('f', 'socket channel', length/2+.004, z, .757, u, 279)
        # The two bright battens lie on either side of the same slat bay.
        pitch, row, cross, shift = values('meeting-ceilings',
            r'const x=%\*j-%\s*for.+\{\s*const z=%\*i\+%')
        for z, u in [(cross*2+shift,30),(shift,199)]:
            for m, v in [(1,107),(-1,245)]:
                mark('u', 'light end', 2*pitch-row+m*.529, z, height-.072, u, v)
    else:
        for m, f, u, top, foot, a in [(1,'l',138,128,200,65),(-1,'r',224,125,201,311)]:
            mark(f, 'door return', face, d*m, 0, u, foot)
            mark(f, 'soffit', face, d*m, height, u, top)
            mark('f', 'end corner', -r, d*m, height, a, 137 if m>0 else 133)
        mark('f', 'clock', -r+.073, .461, 2.119, 169, 143)
        mark('b', 'crest', r-.208, .011, 1.955, 179, 117)
        mark('b', 'socket', r-.15, 0, .31, 177, 232)
        a, w, y, Y = board(r'post\(%,0,\.013,%,%,%,0x171419')
        for z, u in [(w/2,157),(-w/2,203)]:
            mark('f', 'monitor upper edge', a, z, Y, u, 191)
            mark('f', 'monitor lower edge', a, z, y, u, 217)
        x, z = board(r'const desk=room\(s,%,%,')
        mark('r', 'lectern toe', x+.058, z+.291, .012, 201, 266)
        a, b = board(r'post\(%\+dx,%\+dz,\.088')
        mark('l', 'brass sockets', a+.047, b+.066, .008, 121, 309)
        x, z, y = values('meeting-ceilings', r'if\(round\)projector\(s,%,%,H\+%')
        mark('f', 'projector lens', x+.171, z+.046, height+y-.363, 179, 34)

# Banquet hall. Face letters are relative to the image looking at the stage.
cam, size = eye(81098621, grid, ground+datum+floor), 356
center, front, H, north, side = hall(r'const center=%,front=%,ceiling=%,north=%,returnWall=%')
a, step = hall(r'const x=%\+j\*%')
width, = hall(r'pier.bar\(0,%,0,ceiling')
for j, i, k, y in [(3,26,77,43), (4,98,147,46), (5,165,213,50), (6,230,274,54), (7,292,334,56)]:
    mark('r', 'pier left', a+step*j, north, H, i, y)
    mark('r', 'pier right', a+step*j+width, north, H, k, y)
stage, z = hall(r'const stage=edge\(s,\[%,%\]')
a, b, y, top = hall(r'stage.bar\(%,%,%,%,0x100e13')
for v, i, h in [(z-a,112,128), (z-b,220,130)]:
    mark('f', 'screen top', stage+.263, v, top, i, h)
    mark('f', 'screen foot', stage+.263, v, y, i, 191)
mark('f', 'plaster junction', stage, north, H, 257, 115)
mark('f', 'side junction', stage, side, H, 70, 111)
mark('f', 'small door', stage+.17, z-12.521, 2.049, 242, 167)
x, z, w, d, _, y = hall(r'post\(%,center\+%,%,%,%,%,0x541c1e')
mark('f', 'lectern top', x, center+z, y, 109, 174)
rear, end = hall(r'const e=edge\(s,\[%,%\],\[723\.853')
door, = hall(r'const door=%')
mark('b', 'panel corner', rear-.128, north, H, 19, 70)
mark('b', 'end of screen', rear-.128, -152.312+.845*6, H, 134, 74)
mark('b', 'soffit', rear-.128, side, H, 306, 80)
mark('b', 'door head', rear-.145, door-.653, 2.073, 160, 162)
mark('b', 'door bottom', rear-.145, door+.653, .014, 187, 205)
start, pitch = hall(r'const u=%\+j\*%')
for v, i in [(end+start,219),(end+start+pitch*4,296)]:
    mark('b', 'booth top', rear-.143, v, 2.328, i, 157)
    mark('b', 'booth sill', rear-.143, v, 1.084, i, 184)
for X, i in [(716.135,143),(709.25,315)]:
    mark('l', 'beam junction', X, side, H, i, 54 if i==143 else 59)
mark('l', 'glazing', 717.82, front-.21, 2.65, 120, 154)
for i, j, x, z in [(0,0,181,173),(0,1,101,169),(1,0,188,89),(-1,0,179,250),(1,-1,269,94)]:
    mark('u', 'coffer lamp', 715.423+i*2.198, -145.611+j*2.2, H-.053, x, z)

# 401. The three front walls, lip and the two short side returns are
# visible from the stage, while the same eye looks up at the projector.
height, = hall(r'auditorium\(room\(s,0,0,0,%\)')
cam = eye(81098622, grid, ground+datum+height)
left, right, front, back = theatre(r'const left=%,right=%,front=%,back=%')
lip, first, _, _, flat = theatre(r'const lip=%,first=%,second=%,spacing=%,flat=%')
mark('l', 'red return', right-.35, lip, 3.007, 193, 140)
mark('l', 'red lower edge', right+.041-.126, lip+.014-.101, 0, 193, 219)
mark('l', 'edge under grid', right-.35, lip, 6.095, 193, 62)
mark('r', 'ivory return', left, lip, 3.364, 173, 125)
mark('r', 'return foot', left-.612+1.471/2, lip+.014-.101, 0, 173, 215)
mark('r', 'edge under grid', left, lip-.52, 6.084, 185, 59)
x, = theatre(r'const e=edge\(s,\[%,back\]')
u, v, y, H = theatre(r'e.bar\(%,%,%,%,0x734b35')
mark('l', 'booth corner', x-.154, back+u, H, 104, 156)
mark('l', 'booth corner', x-.154, back+v, y, 144, 187)
mark('l', 'small door', x-.112, back+2.198, 2.116, 150, 162)
mark('l', 'small door', x-.112, back+3.099, .001, 170, 214)
x, z, w, _, y, H = theatre(r'post\(%,%,%,%,%,%,0xbd895b')
for side, i in [(-1,119),(1,275)]:
    mark('b', 'projection top', x+side*w/2, z, H, i, 88)
    mark('b', 'projection sill', x+side*w/2, z, y, i, 175)
mark('b', 'screen seam', x-w/2, z, 2.373, 119, 125)
mark('d', 'apron edge', 715.331, lip, flat, 180, 102)
mark('d', 'apron foot', 715.331, lip-.052, 0, 180, 120)
x, z, _, _, y, _ = theatre(r'post\(%,%,%,%,%,%,dark,dark,0,true')
mark('u', 'projector', x, z, y, 193, 282)
check.verify(3.25, 7.8)
