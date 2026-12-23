"""Reproject manually read floor contacts in CUHK-Shenzhen's cube panoramas.

No image data is used or downloaded. Each record stores its own reference
image width, since the same cube face may be inspected at different zooms.
Local X = right and local Z = back when facing a counter. Yaw is clockwise
from local -Z to the forward camera. A *flat* floor and level camera are
assumptions. The scene is reconstructed using these points, so residuals
measure the fit to the reconstruction, not errors against a survey.
"""
import argparse
from math import atan2, cos, degrees, hypot, radians, sin


def contact(face, size, x, y, yaw, height):
    half = size / 2
    if y <= half:
        raise ValueError("Only mark floor contacts below the horizon")
    angle = radians(yaw + dict(f=0, r=90, b=180, l=-90)[face])
    scale = height / (y - half)
    return (scale * (sin(angle)*half + cos(angle)*(x-half)),
            scale * (-cos(angle)*half + sin(angle)*(x-half)))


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


SCENES = {
    'gratia': (-91.9, 1.490, [
        ('till, near end', ('l', 530, 110, 504), gratia(12.512, -12.353)),
        ('screen return', ('l', 530, 211, 365), gratia(12.379, -9.79)),
        ('shelf wall', ('l', 530, 330, 304), gratia(9.32, -3.782)),
        ('left jamb', ('r', 530, 3, 410), gratia(8.643, -16.49)),
        ('right jamb', ('r', 530, 195, 418), gratia(10.659, -16.49)),
        ('scroll column, left', ('r', 530, 352, 470), gratia(11.9875, -15.765)),
        ('scroll column, right', ('r', 530, 455, 471), gratia(12.76, -15.765)),
        ('opposite column', ('f', 530, 392, 359), gratia(7.453, -15.765)),
        ('till, far end', ('b', 530, 334, 325), gratia(18.292, -12.353)),
        ('garden door A', ('b', 530, 247, 293), gratia(26.07, -15.08)),
        ('garden door B', ('b', 530, 274, 292), gratia(26.85, -13.51)),
    ]),
    'diligentia': (36.2, 1.565, [
        ('pizza plinth, right', pizza[1], (3.682, -3.634)),
        ('side door A', ('f', 628, 375, 376), (5.8465, -5.663)),
        ('side door B', ('f', 628, 426, 367), (7.8355, -5.663)),
        ('pillar, near corner', ('r', 703, 413, 478), (3.132, 3.0465)),
        ('pillar, far corner', ('r', 703, 488, 448), (3.132, 5.0895)),
        ('lane door A', ('b', 608, 81, 360), (-.0335, 10.068)),
        ('lane door B', ('b', 608, 159, 356), (-1.9485, 10.068)),
        ('tiled wall A', ('b', 608, 318, 417), (-2.378, 3.431)),
        ('tiled wall B', ('b', 608, 461, 383), (-5.679, 3.431)),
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
    if opts.height is not None:
        if opts.height <= 0:
            p.error('height must be positive')
        height = opts.height
    if opts.yaw is not None:
        yaw = opts.yaw
    if opts.scene == 'diligentia':
        print(f'Heading from pizza plinth alone {align(*pizza):.2f} degrees')
    print(f'{opts.scene}, yaw {yaw:g} deg, height {height:g} m')
    print('image contact             face    X(m)   Z(m)  fit(m)  shift for 2 px up(m)')
    for name, mark, model in points:
        x, z = contact(*mark, yaw, height)
        u, v = contact(*mark[:3], mark[3]-2, yaw, height)
        fit = f'{hypot(x-model[0], z-model[1]):.2f}' if model else '-'
        print(f'{name:26s}  {mark[0]}  {x:7.2f}{z:7.2f}  {fit:>5}   {hypot(u-x,v-z):6.2f}')


if __name__ == '__main__':
    main()
