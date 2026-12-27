"""Reproject manually read floor contacts in CUHK-Shenzhen's cube panoramas.

No image data is used or downloaded. Each record stores its own reference
image width, since the same cube face may be inspected at different zooms.
Local X = right and local Z = back when facing a counter. Yaw is clockwise
from local -Z to the forward camera. Assume a flat floor. A single
rotation levels all four cube faces for each panorama. The scene is reconstructed using these points, so residuals
measure the fit to the reconstruction, not errors against a survey.
"""
import argparse
from math import atan2, cos, degrees, hypot, radians, sin


def contact(face, size, x, y, yaw, height, pitch=0, roll=0):
    half = size / 2
    u, v = x - half, half - y
    x, z = dict(f=(u, -half), r=(half, u), b=(-u, half), l=(-half, -u))[face]
    a, b, c = map(radians, (yaw, pitch, roll))
    # Z roll followed by X pitch, in the forward cube frame. Rolling
    # each image separately would break alignment at the seams.
    x, y = x*cos(c) - v*sin(c), x*sin(c) + v*cos(c)
    y, z = y*cos(b) - z*sin(b), y*sin(b) + z*cos(b)
    if y >= 0:
        raise ValueError("Only mark floor contacts below the horizon")
    scale = -height / y
    return (scale * (x*cos(a) - z*sin(a)),
            scale * (x*sin(a) + z*cos(a)))


def align(a, b):
    """Yaw making a straight line across the front of the counter parallel to X."""
    x, z = contact(*a, 0, 1)
    u, v = contact(*b, 0, 1)
    return degrees(atan2(z-v, u-x))


# 82486949. Construction references in diligentia-hall, dili-windows,
# dili-pickup and dili-tables. The middle point on the pickup pedestals
# is ambiguous because the two rows overlap in the image.
pizza = [('f', 628, 0, 511), ('f', 628, 370, 413)]
# 92540950. VR eye in the shop frame, below the cassette between
# the bar, screen and shade rail. Coordinates in the scene table
# are relative to this eye, so the printed position uses (0, 0).
def gratia(x, z):
    return (x - 11.464, z + 13.870)


# Window frames, fascia, ceiling battens and floor joints identify
# the common rectilinear directions across the faces of 86404086.
TILT = {'wind': (-.112, 1.237), 'gratia': (-.704, -1.61), 'diligentia': (-.103, .146)}

SCENES = {
    'wind': (.112, 1.465, [
        ('noodle jamb A', ('f', 792, 21, 509), (-4.489, -4.739)),
        ('noodle jamb B', ('f', 792, 292, 517), (-1.234, -4.739)),
        ('Nanyang jamb A', ('f', 792, 350, 517), (-.528, -4.739)),
        ('Nanyang jamb B', ('f', 792, 697, 524), (3.686, -4.739)),
        ('left queue', ('f', 792, 259, 739), (-.531, -1.630)),
        ('right queue', ('f', 792, 585, 711), (.890, -1.812)),
        ('glazed queue A', ('r', 792, 152, 509), (5.433, -3.313)),
        ('glazed queue B', ('r', 792, 250, 487), (6.958, -2.468)),
        ('divider', ('r', 792, 444, 564), (3.66, .332)),
        ('snack bar left', ('l', 792, 201, 496), (-5.330, 2.594)),
        ('snack bar right', ('l', 792, 569, 561), (-3.314, -1.456)),
        ('rear of booth', ('b', 792, 324, 495), None),
    ]),
    'gratia': (-91.57, 1.490, [
        ('till, near end', ('l', 530, 110, 504), gratia(12.512, -12.136)),
        ('screen return', ('l', 530, 211, 365), gratia(12.521, -9.614)),
        ('shelf wall', ('l', 530, 330, 304), gratia(9.32, -3.782)),
        ('left jamb', ('r', 530, 3, 410), gratia(8.843, -16.324)),
        ('right jamb', ('r', 530, 195, 418), gratia(10.731, -16.324)),
        ('scroll column, left', ('r', 530, 352, 470), gratia(11.9875, -15.765)),
        ('scroll column, right', ('r', 530, 455, 471), gratia(12.76, -15.765)),
        ('opposite column', ('f', 530, 392, 359), gratia(7.453, -15.765)),
        ('till, far end', ('b', 530, 334, 325), gratia(18.549, -12.064)),
        ('garden door A', ('b', 530, 247, 293), gratia(26.445, -13.979)),
        ('garden door B', ('b', 530, 274, 292), gratia(27.308, -12.457)),
    ]),
    'diligentia': (36.004, 1.565, [
        ('pizza plinth, right', pizza[1], (3.6885, -3.6575)),
        ('side door A', ('f', 628, 375, 376), (5.857, -5.474)),
        ('side door B', ('f', 628, 426, 367), (7.995, -5.474)),
        ('pillar, near corner', ('r', 703, 413, 478), (3.013, 3.181)),
        ('pillar, far corner', ('r', 703, 488, 448), (3.013, 4.843)),
        ('lane door A', ('b', 608, 81, 360), (-.0335, 10.068)),
        ('lane door B', ('b', 608, 159, 356), (-1.9485, 10.068)),
        ('tiled wall A', ('b', 608, 318, 417), (-2.437, 3.208)),
        ('tiled wall B', ('b', 608, 461, 383), (-6.383, 3.208)),
        ('desk pedestal A', ('l', 608, 31, 380), None),
        ('desk pedestal B', ('l', 608, 198, 361), None),
    ]),
}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('scene', choices=SCENES, nargs='?', default='diligentia')
    p.add_argument('--height', type=float, help='camera height above floor in metres')
    p.add_argument('--yaw', type=float, help='heading of the forward cube face in degrees')
    opts = p.parse_args()
    yaw, height, points = SCENES[opts.scene]
    tilt = TILT.get(opts.scene, (0, 0))
    if opts.height is not None:
        if opts.height <= 0:
            p.error('height must be positive')
        height = opts.height
    if opts.yaw is not None:
        yaw = opts.yaw
    if opts.scene == 'diligentia':
        print(f'Heading from pizza plinth alone {align(*pizza):.2f} degrees')
    print(f'{opts.scene}, yaw {yaw:g} deg, height {height:g} m')
    if opts.scene in TILT:
        print(f'Forward pitch {tilt[0]:g} deg, roll {tilt[1]:g} deg')
    print('image contact             face    X(m)   Z(m)  fit(m)  shift for 2 px up(m)')
    for name, mark, model in points:
        x, z = contact(*mark, yaw, height, *tilt)
        u, v = contact(*mark[:3], mark[3]-2, yaw, height, *tilt)
        fit = f'{hypot(x-model[0], z-model[1]):.2f}' if model else '-'
        print(f'{name:26s}  {mark[0]}  {x:7.2f}{z:7.2f}  {fit:>5}   {hypot(u-x,v-z):6.2f}')


if __name__ == '__main__':
    main()
