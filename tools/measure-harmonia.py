"""Picks on the A forecourt and C terrace, and four college stills.

These are residuals on the landmarks used for fitting. They measure image
registration at 512 pixels wide, not survey accuracy on the ground.
"""
from panorama import Alignment, eye, to_frame, values

grid = values('streetscape', r'harmoniaFrame=\[%,%,%\]')
lower, upper = values('residences', r'a=site\(k,harmoniaFrame,%\),c=site\(k,harmoniaFrame,%\)')
cx, cz = values('residences', r'lower=room\(c,%,%\)')
a = eye(69984513, grid, lower)
c = eye(25193762, grid, upper)
faces = Alignment()


def probe(cam, side, width, label, point, u, v):
    faces.check(label, cam, point, (round(u*512/width), round(v*512/width)), side, 512)


def plaza(side, label, point, u, v, width=378):
    probe(a, side, width, '185 ' + label, point, u, v)


def deck(side, label, point, u, v):
    x, z, y = point
    probe(c, side, 309, '198 ' + label, (cx+x, cz+z, y), u, v)


columns = values('harmonia-front', r'for\(const x of \[-16.972,%,%,%,10.444,17.349')
z, = values('harmonia-front', r'post\(x,%,.677,.736,.163,3.813,wall\)')
for i, (x, (u, v)) in enumerate(zip(columns, [(58, 217), (172, 215), (278, 214)])):
    plaza('f', 'A pier '+str(i+1), (x, z, .313), u, v)
plaza('f', 'door left', (-9.954, -37.812, .376), 89, 210)
plaza('f', 'door right', (-3.543, -37.812, .376), 166, 210)
plaza('f', 'shaft sill', (3.773, -33.86, 3.907), 281, 158)
plaza('u', 'roof left', (-10.337, -33.86, 26.397), 141, 297, 407)
plaza('u', 'roof right', (-4.794, -33.86, 28.226), 194, 292, 407)
lamps = values('harmonia-garden', r'\[\[%,%\],\[%,%\],\[%,%\],\[-4.511')
for i, (side, u, v) in enumerate([('l', 255, 210), ('r', 75, 219), ('r', 306, 215)]):
    plaza(side, 'post '+str(i+1), (*lamps[i*2:i*2+2], .146), u, v)
x0, z0 = values('haroma', r'const f=room\(s,%,%,pi\)')
length, = values('haroma', r'f.post\(3.962,.105,%,.56,.153')
east, west, edge = x0-3.962+length/2, x0-3.962-length/2, z0-.226
plaza('b', 'wordmark start', (east, edge, .164), 317, 245)
plaza('l', 'wordmark end', (west, edge, .164), 96, 220)
plaza('b', 'B corner', (8.627, -4.871, .161), 37, 206)
plaza('b', 'pot', (-4.414, -14.63, .168), 206, 229)
plaza('b', 'sign', (-5.223, -15.412, .17), 242, 228)
door, p = values('harmonia', r'const hall=edge\(s,\[%,%\],\[')
decal, = values('harmonia', r'hall.door\(%,2.456')
deck('f', 'entry', (door, p-decal, .244), 165, 167)
deck('f', 'left wing', (-21.758, 61.934, .172), 38, 166)
deck('f', 'gallery edge', (-21.758, 34.926, .172), 244, 169)
deck('f', 'lime box', (-19.213, 30.542, .246), 296, 170)
deck('r', 'C pier', (-7.756, 34.298, .172), 79, 181)
deck('r', 'B corner', (8.627-cx, 35.513-cz, .17), 268, 168)
deck('l', 'pergola edge', (-8.332, 61.765, .172), 232, 169)
deck('l', 'flowerpot', (-.28, 47.43, .17), 73, 228)
deck('l', 'drain corner', (-.917, 47.211, .213), 95, 226)
deck('b', 'table', (2.93, 46.844, .167), 246, 202)
deck('b', 'display board', (13.757, 31.613, .189), 56, 169)
deck('b', 'B far corner', (34.027-cx, 38.22-cz, .16), 102, 162)
faces.verify(8, 21)

photos = Alignment()


def match(key, local, elevation, size, landmarks):
    fields = values('reference-cards',
                    r"photograph\('" + key + r"(?: [^'\n]+)?'.*?\n  \[%,%,%,%,%,%\],%/%,%\)")
    camera = to_frame(fields[:6], local, elevation)
    for i, (point, pixel) in enumerate(landmarks):
        uv = tuple(round(p*512/size) for p in pixel)
        photos.check(f'{key} {i+1}', camera, point, uv, 'f', 512,
                     fields[6]/fields[7], fields[8])


pier, rise = values('ling-gate', r'const u=i\*%[\s\S]*?post\(u,0,.854,.777,-.557,%')


match('haroma', grid, lower, 524, [
    ((west, edge, .25), (502, 282)), ((east, edge, .25), (278, 288)),
    ((-7.024, -17.863, 1.682), (300, 246)), ((-13.996, -17.857, 1.775), (481, 245)),
    ((-4.414, -14.63, .14), (204, 277)), ((-5.223, -15.412, .177), (241, 279)),
    ((-5.223, -15.412, 3.296), (241, 201)), ((-9.807, 36.754, 32.509), (213, 42)),
    ((-36.937, 36.754, 32.509), (381, 55)), ((1.575, 36.54, 3.544), (140, 216)),
    ((1.575, 38.096, .174), (137, 243)), ((3.618, 37.46, 2.058), (116, 228))])
match('hletter', grid, lower, 512, [
    ((east, edge, .153), (53, 262)), ((west, edge, .158), (428, 272)),
    ((east, edge, .363), (55, 248)), ((west, edge, .363), (430, 254)),
    ((-7.71, -17.907, 1.351), (103, 206)), ((-13.934, -17.907, 1.35), (373, 211)),
    ((-5.223, -15.412, .169), (32, 245)), ((1.575, 36.443, 3.517), (227, 138)),
    ((1.575, 38.097, .179), (223, 185))])
sx, sz = values('harmonia-garden', r'const court=room\(a,%,%\)')
w, d = values('harmonia-garden', r'patch\(0,0,%,%,0x407964')
match('hmat', grid, lower, 455, [
    ((7.703, -4.871, 31.52), (148, 42)), ((7.667, .72, 8.012), (175, 173)),
    ((7.697, .72, 19.885), (176, 106)), ((7.697, 6.587, 19.885), (212, 94)),
    ((7.74, 6.577, 7.568), (211, 169)), ((7.735, 28.918, 19.663), (393, 57)),
    ((8.891, 10.821, .16), (236, 237)), ((8.891, 17.112, .19), (280, 241)),
    ((8.891, 23.592, .19), (334, 245)), ((8.891, 30.263, .15), (400, 252)),
    ((sx-w/2, sz-d/2, .186), (48, 261)), ((sx-w/2, sz+d/2, .186), (333, 303)),
    ((sx+w/2, sz+d/2, .186), (380, 271)), ((sx+w/2, sz-d/2, .186), (160, 244))])
dx, dz = values('haroma', r'haromaShift=\[%,%\]')
x, inset = values('haroma', r'const e=edge\(s,\[%,front%\],\[4.964')
height, front = values('haroma', r'floor=%,doorX=3.945,front=%')


def point(u, v, y):
    return dx+x-u, dz+front+inset-v, height+y


match('hboard', grid, lower, 398, [
    (point(0, .378, .017), (11, 240)), (point(.694, .378, .017), (85, 240)),
    (point(2.925, .319, .016), (302, 236)), (point(3.373, .319, .007), (344, 236)),
    (point(.142, .152, 2.213), (29, 23)), (point(3.274, .121, 1.864), (335, 61)),
    (point(.756, .085, 1.536), (95, 88)), (point(2.941, .085, .459), (298, 195)),
    (point(1.432, .095, 1.409), (156, 98)), (point(2.259, .095, .764), (238, 158))])
photos.verify(8, 35)
