"""Shared-room registration for Harmonia. Pixel picks used in the fit."""
from math import cos, sin, radians
from panorama import Alignment, eye, values

frame = values('streetscape', r'harmoniaFrame=\[%,%,%\]')
x, z, a = frame
grade, = values('residences', r'a=site\(k,harmoniaFrame,%\)')
floor, = values('harmonia-a', r'const s=room\(a,0,0,0,%\)')
front, rear = values('harmonia-a', r'const front=%,rear=%')
reg = Alignment()


def camera(n, uid, base, origin, width):
    u, v = origin
    x, z, a = frame
    f = x+cos(a)*u-sin(a)*v, z+sin(a)*u+cos(a)*v, a
    cam = eye(uid, f, base)

    def check(side, points):
        for i, (p, obs) in enumerate(points):
            pixels = tuple(round(p*512/width) for p in obs)
            reg.check(f'{n}{side} · {i+1}', cam, p, pixels, side, 512)

    return check


def a_room(n, uid, number, width=297):
    u, v, left, right, door, turn = values('harmonia-a', r"\[" + str(number) + r",'[^']+',%,%,%,%,%,%\]")
    pos = camera(n, uid, grade+floor, (u, v), width)
    # The hinge is inset by 46 mm from the jamb on the right.
    x, z, phi = door-u+1.109/2-.046, rear-v-.012, radians(turn)
    return pos, front-v, (x, z), (x-1.017*cos(phi), z+1.017*sin(phi))


a, window, hinge, tip = a_room(196, 25193744, 105)
a('f', [
    ((-2.328, window, 2.901), (76, 103)), ((2.674, window, 2.901), (228, 103)),
    ((-3.337, -4.31, 1.054), (21, 167)), ((2.992, -4.31, 1.054), (239, 164)),
    ((-.141, -.895, .951), (119, 244)), ((.215, -2.132, .556), (161, 216))])
a('r', [((*hinge, .032), (228, 228)), ((*hinge, 2.242), (228, 114)),
        ((*tip, .032), (178, 226)), ((*tip, 2.242), (178, 114))])
a('l', [((-4.575, .109, .026), (143, 198)), ((-4.575, -3.574, .026), (261, 198))])
a('d', [((-.695, -.891, .017), (84, 60)), ((-.157, -.891, .017), (133, 60))])

b, _, _, _ = a_room(207, 33712846, 105)
b('f', [((-4.575, .647, 1.96), (116, 127)), ((-3.486, -.08, .771), (132, 209)),
        ((-3.486, -2.054, .771), (275, 209))])
b('r', [((-2.328, window, 2.901), (132, 100)), ((-4.063, -4.158, .039), (60, 209)),
        ((-3.337, -4.31, 1.054), (84, 167)), ((-.695, -3.304, .884), (212, 192))])
b('b', [((*tip, .032), (202, 203)), ((*hinge, .032), (245, 207)),
        ((2.315, -1.047, .156), (146, 205)), ((2.315, -2.795, .156), (76, 205))])

c, g, pin, leaf = a_room(197, 25433010, 110, 246)
c('f', [((-2.679, g, .041), (48, 167)), ((3.047, g, .04), (228, 172)),
        ((-2.679, g, 2.348), (48, 97)), ((3.047, g, 2.382), (228, 98)),
        ((-.953, -3.409, .776), (93, 153)), ((.953, -3.409, .776), (159, 155))])
c('b', [((*pin, .032), (98, 194)), ((*pin, 2.242), (98, 87)),
        ((*leaf, .032), (38, 213)), ((pin[0]-1.017, pin[1], .03), (149, 196))])
d, g, pin, leaf = a_room(202, 25433006, 107, 246)
d('f', [((-3.113, g, 1.023), (30, 139)), ((-.481, g, 1.023), (105, 139)),
        ((.31, g, 1.023), (126, 139)), ((3.037, g, 1.023), (201, 139)),
        ((-.854, -3.197, .161), (88, 185)), ((1.529, -3.197, .161), (185, 184))])
d('r', [((*pin, .032), (218, 191)), ((*leaf, .032), (175, 187)),
        ((2.903, -1.79, 1.544), (46, 119)), ((2.903, -.226, .619), (111, 157))])
d('d', [((-.52, -.803, .449), (66, 37)), ((.128, -.803, .449), (138, 37))])
reg.verify(12, 32)
