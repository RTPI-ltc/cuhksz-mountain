"""Image registration checks for Ling College.

Picks in three panoramas and seven photographs. The camera solves and
building edits used these features, so the errors describe image fit,
not independent measurements in metres. Report at 512 px image width.
"""
from panorama import Alignment, eye, to_frame, values
from photo_grade import xy, ground

court = values('ling', r'grid=\[%,%,%\]')
street = values('streetscape', r'museFrame=\[%,%,%\]')
base, = values('ling', r'const s=site\(k,grid,%\)')
grass, bed, crest = values('ling-steps', r'grass=%,bed=%,crest=%')
lo, hi = values('ling-steps', r'lo=%,hi=%')
start, run = values('ling-steps', r'start=%,run=%')
west = values('ling-west', r'room\(site\(k,museFrame,82.1\),%,%,%\)')
gx, gz, ga = values('ling-gate', r'room\(s,%,%,%,bed\)')
gate = *xy(court, gx, gz), court[2] + ga
faces = Alignment()


def probe(cam, face, size, title, point, u, v):
    faces.check(title, cam, point, (round(u*512/size), round(v*512/size)), face, 512)


def lawn(point, u, v, face, name, width=366):
    probe(eye(69984768, court, base), face, width, '184 ' + name, point, u, v)


lawn((-17.072, 23.37, bed), 23, 225, 'f', 'door right')
lawn((-20.964, 23.37, bed), 108, 214, 'f', 'door left')
lawn((-30.381, 20.379, 2.31), 231, 128, 'f', 'parapet')
lawn((-22.587, 6.727, bed), 166, 219, 'r', 'ramp support')
lawn((-15.436, 5.297, bed), 354, 238, 'r', 'gallery pier 1')
lawn((-8.85, 5.297, bed), 162, 212, 'b', 'gallery pier 2')
lawn((-5.794, 7.477, bed), 227, 210, 'b', 'lamp 1')
lawn((start, lo, bed), 249, 202, 'b', 'north end of seats')
lawn((-8.651, 19.808, bed), 175, 215, 'l', 'lamp 2')
lawn((start, 11.984+3.661, bed), 42, 207, 'l', 'timber end')
lawn((start, hi, bed), 108, 198, 'l', 'south end of seats')
lawn((-11.032, 23.37, bed), 244, 211, 'l', 'glass right')
lawn((-14.428, 23.37, bed), 311, 220, 'l', 'glass left')
lawn((8.218, 21.8, 30.8), 87, 146, 'u', 'sky wall 1', 463)
lawn((13.646, .169, 30.8), 157, 42, 'u', 'sky wall 2', 463)


def rear(point, u, v, face, name):
    probe(eye(69984776, street, base), face, 356, '195 ' + name, point, u, v)


def lamp(p, u, v, face, name):
    x, z = values('upper-crossings', p)
    rear((x, z, ground(*xy(street, x, z))-base+.113), u, v, face, name)


width, = values('ling-west', 'W=%')
roof, cap = values('ling-west', r'parapet\(s,plan,%,silver,.296,%\)')
rear((*xy(west, 0, 0), roof+cap), 214.1, 36.23, 'f', 'west corner 1')
rear((*xy(west, 0, width), roof+cap), 60.72, 44.14, 'r', 'west corner 2')
px, pz, _ = values('upper-garden', r'bank=\[%,%,%\]')
ph, = values('upper-garden', r'site\(k,bank,%\)')
tip, = values('upper-garden', r',6.531,%,tile')
rear(to_frame((px, ph+tip, pz, 0, 0, 0), street, base)[:3], 101.57, 146.69, 'b', 'pavilion tip')
lamp(r'parking\(s,%,%,pi-.32', 106, 211, 'r', 'parking')
lamp(r'\[%,%,-.279\]', 267, 211, 'r', 'road light')
lamp(r'cameraPost\(s,%,%,2.091', 231, 201, 'f', 'camera')
lamp(r's\.p\(%,%\),s\.angle\+\.968', 294, 213, 'f', 'sign')
lamp(r's\.p\(%,%\),s\.angle\+1.215', 344, 216, 'f', 'bin')
lamp(r'light\(s,%,%,-1.471', 155, 191, 'f', 'light')
front, across, back = values('ling-east', r'face=%,across=%,far=%')
probe(eye(69984769, street, base), 'f', 512, '183 east parapet', (front, back, 28.64), 189.56, 60.36)
faces.verify(5, 21)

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
match('lingportal', gate, base+bed, 672, [
    ((-pier-.46, .407, .018), (221, 411)),
    ((pier+.46, .407, .018), (459, 409)),
    ((-pier+.427, .389, .018), (251, 406)),
    ((pier-.427, .389, .018), (426, 404)),
    ((-pier, .389, rise), (239, 247)), ((pier, .389, rise), (440, 247))])
match('lingbridge', court, base, 504, [
    ((-32.026, 7.32, grass), (306, 245)), ((-35.503, 20.28, grass), (244, 241)),
    ((-8.138, 20.28, grass), (206, 284)), ((-4.652, 7.32, grass), (378, 302)),
    ((-30.381, 20.379, 2.31), (236, 208)), ((-22.585, 6.894, -.095), (352, 218)),
    ((-8.651, 19.808, -1.458), (213, 246)), ((-5.794, 7.477, -1.443), (362, 253)),
    ((-22.587, 6.727, bed), (314, 248)), ((-23.194, 24.32, 9.527), (201, 168))])
right = values('ling-gate', r'lowerRight=\[%,%\]')
top_end = values('ling-gate', r'upperRight=\[%,%\]')
landing, = values('ling-gate', r'const landing=%')
match('linggarden', gate, base+bed, 474, [
    ((*right, .019), (266, 301)), ((*right, .678), (267, 243)),
    ((-13.214, 3.413, .023), (26, 214)), ((*top_end, landing), (286, 163)),
    ((-13.294, -7.725, 2.16), (244, 151)), ((-3.421, -2.916, .678), (410, 196)),
    ((-7.61, -31.24, 7.606), (367, 119)), ((-7.61, -31.24, 15.95), (365, 52))])
west_base = *xy(street, *west[:2]), street[2] + west[2]
sill, interval = values('ling-west', r'const x=%\+i\*%')
match('lingbikes', west_base, base, 504,
      [((-.685, sill+interval*(i+1), 2.284), uv) for i, uv in enumerate([
          (73, 126), (171, 133), (246, 139), (301, 143), (349, 148),
          (383, 150), (409, 153), (434, 154), (453, 157), (472, 157), (487, 159)])])
col_x, col_z, depth, width = values('ling-east', r'const pier=volume\(s,%,%,%,%,')
x, z, v = col_x+depth/2, col_z+width/2, col_z-width/2
letters, start, end = values('ling-east', r'const e=edge\(s,\[%,%\],\[40.298,%\]\)')
match('lingdoor', street, base, 454, [
    ((letters, start, .442), (184, 270)), ((letters, end, .442), (372, 270)),
    ((front, back, 28.64), (273, 14)), ((front, back, 12.048), (283, 122)),
    ((front, 88.158, 12.046), (152, 122)), ((front, back, 4.707), (289, 187)),
    ((x, z, .262), (69, 226)), ((x, v, .262), (94, 226)),
    ((x-depth, v, .262), (123, 223)), ((x, z, 12.04), (86, 128)),
    ((x, v, 12.04), (98, 128)), ((x-depth, v, 12.04), (122, 141))])
match('ling', street, base, 454, [
    ((16.91, 108.047, 7.656), (183, 154)), ((16.91, 89.871, 7.651), (381, 124)),
    ((16.91, 89.871, 10.55), (377, 85)), ((24.201, 88.105, 4.698), (441, 153)),
    ((x, z, .262), (272, 219)), ((x, v, .262), (295, 219)),
    ((x-depth, v, .262), (322, 212)), ((x, z, 12.04), (265, 62)),
    ((x, v, 12.04), (285, 59)), ((x-depth, v, 12.04), (311, 101))])
match('lingmurals', street, base, 454, [
    ((front, back, 28.64), (329, 58)), ((front, 88.293, 28.603), (257, 34)),
    ((front, back, 12.04), (334, 161)), ((front, 88.158, 12.062), (258, 162)),
    ((front, 88.158, 4.867), (258, 217)), ((front, back, 4.867), (335, 211)),
    ((34.291, 98.553, .221), (254, 296)), ((30.984, 87.009, .221), (325, 267)),
    ((28.894, 77.069, 1.371), (358, 238)), ((letters, start, 2.082), (451, 268))])
photos.verify(7, 31)
