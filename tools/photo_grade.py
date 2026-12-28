"""Read the same terrain triangles as src/world.js for image registration."""
from bisect import bisect_right
from json import loads
from math import sin, cos
from struct import unpack_from
from panorama import SOURCE

DATA = SOURCE.parent / "data"
GRID = loads((DATA / "grid.json").read_text())
HEIGHT = (DATA / "surface.bin").read_bytes()


def xy(frame, u, v):
    x, z, a = frame
    return x + u*cos(a) - v*sin(a), z + u*sin(a) + v*cos(a)


def ground(x, z):
    def coord(axis, p):
        a, k = GRID[axis], GRID["knots"]
        i = bisect_right(a, p) - 1
        t = (p-a[i])/(a[i+1]-a[i])
        return (k[i]*(1-t)+k[i+1]*t)*GRID["size"]

    u, v = coord("x", x), coord("z", z)
    a, b = int(u), int(v)
    u, v = u-a, v-b

    def h(i, j):
        return unpack_from("<f", HEIGHT, 4*((b+j)*(GRID["size"]+1)+a+i))[0]

    if u+v <= 1:
        return (1-u-v)*h(0, 0)+u*h(1, 0)+v*h(0, 1)
    return (u+v-1)*h(1, 1)+(1-v)*h(1, 0)+(1-u)*h(0, 1)
