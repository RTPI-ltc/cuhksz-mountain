"""Bake local ground cover, planting points and a terrain mesh using the published grids."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import map_coordinates, gaussian_filter
import json

ROOT = Path(__file__).resolve().parents[1] / 'data'
dem = json.loads((ROOT / 'terrain.json').read_text())
features = json.loads((ROOT / 'campus.geojson').read_text())['features']
def xy(p):
    return (p[0]-114.203)*dem['metersPerLon'], (22.6915-p[1])*dem['metersPerLat']
def items(kind):
    for obj in features:
        p, g = obj['properties'], obj['geometry']
        if p['kind'] != kind: continue
        pts = g['coordinates']
        if g['type']=='Polygon': pts = pts[0]
        elif g['type']!='LineString': continue
        yield p, list(map(xy, pts))

# 75% of UV space covers the main campus and forest.
x0,z0 = xy((dem['west'],dem['north']))
x1,z1 = xy((dem['east'],dem['south']))
ix = [x0,-1620,1260,x1]
iz = [z0,-1260,1110,z1]
N = 4096
knots = np.array([0,1/8,7/8,1])
rng = np.random.default_rng(7136)
def uv(pts, n=N):
    x,z = np.array(pts).T
    return list(zip(np.interp(x,ix,knots)*n, np.interp(z,iz,knots)*n))
def noise(sz,n):
    return np.array(Image.fromarray(rng.standard_normal((sz,sz)).astype('f')).resize((n,n),Image.Resampling.BICUBIC))
def surface(u,v):
    x,z = np.interp(u,knots,ix), np.interp(v,knots,iz)
    return map_coordinates(np.array(dem['heights']).reshape(dem['rows'],dem['cols']),
        [(z-z0)/(z1-z0)*(dem['rows']-1),(x-x0)/(x1-x0)*(dem['cols']-1)], order=3)
M = 512
U,V = np.meshgrid(np.arange(M+1)/M,np.arange(M+1)/M)
height = surface(U,V)
height = gaussian_filter(height,0.8)
height += (noise(230,M+1)*.72+noise(100,M+1)*1.4)*np.clip((height-68)/42,0,1)
def elevation(pts):
    x,z = np.array(uv(pts,M)).T
    return float(np.median(map_coordinates(height,[z,x],order=1)))
def pad(pts,value,spread=2):
    coords = uv(pts,M)
    xs,zs = np.array(coords).T
    x0,z0 = max(0,int(min(xs))-15),max(0,int(min(zs))-15)
    w,h = int(max(xs))+16-x0,int(max(zs))+16-z0
    mask = Image.new('L',(w,h))
    contour = [(x-x0,z-z0) for x,z in coords]
    d = ImageDraw.Draw(mask)
    d.polygon(contour,fill=255)
    d.line(contour, fill=255,width=spread,joint='curve')
    a = height[z0:z0+h,x0:x0+w]
    wgt = np.minimum(1,gaussian_filter(np.array(mask,dtype='f')/255,.92)*1.45)[:len(a),:a.shape[1]]
    a += (value-a)*wgt
for p,pts in items('building'):
    if p.get('type')=='corridor' or p.get('part') or p.get('zone')=='context': continue
    value = elevation(pts)
    if p.get('zone')=='lower': value = np.clip(value,53,61)
    pad(pts,value)
for p,pts in items('pitch'): pad(pts,elevation(pts),3)
for p,pts in items('water'):
    pad(pts,63.5 if '神仙' in p.get('name','') else elevation(pts),3)
# Level the paved forecourt between A and C to prevent the DSM crest from
# cutting through the entrance. Leave the surrounding slopes untouched.
pad([(-508,-198),(-475,-214),(-460,-183),(-493,-166),(-508,-198)],82.10,2)
def yard(u,v): return (-485.80+.42666*u-.90441*v, -184.34+.90441*u+.42666*v)
pad([yard(-46,1),yard(34,1),yard(34,-69),yard(-46,-69),yard(-46,1)],82.10,3)
height = height.astype('<f4')
height.tofile(ROOT/'surface.bin')
(ROOT/'grid.json').write_text(json.dumps(dict(x=ix,z=iz,knots=knots.tolist(),size=M)))

# base colours in sRGB, plus hills, meadow clearings and canopied forest.
s = 1024
u,v=np.meshgrid((np.arange(s)+.5)/s,(np.arange(s)+.5)/s)
h=map_coordinates(height,[v*M,u*M],order=1)
vigor = noise(28,s)*.12+noise(105,s)*.08+noise(510,s)*.065
forest = np.clip((h-46)/40+vigor+.15,0,1)
base = np.array([154,180,104])-(forest[:,:,None]*[104,64,36])+vigor[:,:,None]*[73,53,27]
tex = Image.fromarray(base.clip(0,255).astype('uint8')).resize((N,N),Image.Resampling.BICUBIC)
mask = Image.new('L',(N,N),0)
draw,plant=ImageDraw.Draw(tex),ImageDraw.Draw(mask)
for p,pts in items('boundary'):
    draw.polygon(uv(pts),'#a9c575')
    plant.polygon(uv(pts),128)
for p,pts in items('surface'):
    t=p['type']
    draw.polygon(uv(pts),{'square':'#d3cab5','parking':'#959b91','garden':'#86ad5e','wood':'#5b884c'}.get(t,'#8db85a'))
    plant.polygon(uv(pts),0 if t=='wood' else 128 if t=='garden' else 255)
for p,pts in items('building'):
    if p.get('type')=='corridor':continue
    path=uv(pts)
    draw.line(path,'#cfc9ac',width=14,joint='curve')
    draw.polygon(path,'#a19c88')
    plant.polygon(path,255)
    plant.line(path,255,width=11,joint='curve')
for p,pts in items('water'):
    draw.line(uv(pts),'#d4ceac',width=6,joint='curve')
    draw.polygon(uv(pts),'#50a8af')
    plant.line(uv(pts),255,width=9)
    plant.polygon(uv(pts),255)
for p,pts in items('pitch'):
    draw.polygon(uv(pts),'#cb7250')
    plant.polygon(uv(pts),255)
    plant.line(uv(pts),255,width=7)
# Paved lower campus courtyards and the east embankment.
for plaza in [[(480,-79),(507,-112),(618,-100),(553,-23),(509,-14),(471,-48)],
              [(264,287),(302,317),(367,245),(329,210)]]:
    plant.polygon(uv(plaza),255)
    draw.line(uv(plaza+[plaza[0]]),'#ddd2bd',width=6)
plant.polygon(uv([(-623,460),(-627,358),(-578,262),(-553,285),(-588,386),(-595,470)]),255)
for passno in range(3):
    for p,pts in items('road'):
        if p.get('tunnel'): continue
        typ=p.get('type')
        walk=typ in ('path','pedestrian','footway','steps','cycleway','track','bridleway')
        width=max(3,round(p.get('width',5)*1.15))
        path=uv(pts)
        if passno==0:
            plant.line(path,255,width=width+6,joint='curve')
            draw.line(path,'#cfcab3',width=width+3,joint='curve')
        elif passno==1:
            draw.line(path,'#ede0bf' if walk else '#8c9188',width=width,joint='curve')
        elif width>8:
            draw.line(path,'#ebd8aa',width=1)
# Select planting by ground cover, with small crowns inside campus courtyards.
g = np.array(mask)
u,v=rng.random((2,168000))
x,z=np.interp(u,knots,ix), np.interp(v,knots,iz)
a=map_coordinates(height,[v*M,u*M],order=1)
p=g[(v*N).astype(int),(u*N).astype(int)]
r=rng.random(len(p))
park=p==128
keep = ((p==0)&(r < np.clip((a-52)/24,.26,1))) | (park & (r<.38))
far=np.maximum(abs(x+170)/1460,abs(z+75)/1185)
size=(rng.random(len(p))*.67+.63)*np.where(park,3.25,6.1)*np.clip(1+(far-1)*2.25,1,3.1)
t=np.stack([x,z,size,rng.random(len(p)),park],axis=1)[keep]
# Avenues have a regular roadside canopy. Omit segments outside the textured core.
rows=[]
for p,pts in items('road'):
    if p.get('name') not in ['龙翔大道','大学道'] or p.get('bridge'): continue
    for a,b in zip(pts,pts[1:]):
        vec=np.subtract(b,a)
        length=np.linalg.norm(vec)
        if length<1:continue
        normal=np.array([-vec[1],vec[0]])/length
        for u in np.arange(4,length,9):
            for sign in [-1,1]:
                X,Z=a+vec*(u/length)+normal*sign*(p['width']/2+3.25)
                if -1400<X<1070 and -800<Z<720:
                    rows.append([X,Z,3.6+rng.random(),.12+rng.random()*.8,1])
t=np.vstack([t,rows])
t=t[((t[:,0]+491)**2+(t[:,1]+187)**2)>22**2]
east,south=t[:,0]+485.8,t[:,1]+184.34
u,v=east*.42666+south*.90441,-east*.90441+south*.42666
t=t[~((u>-46)&(u<35)&(v>-68)&(v<6))]
np.round(t,3).astype('<f4').tofile(ROOT/'trees.bin')
print(len(t),'canopies')
# Paint slight contact occlusion so low-power clients can omit shadow maps.
ao=Image.new('L',(N,N),255)
shade=ImageDraw.Draw(ao)
for p,pts in items('building'):
    if p.get('type')!='corridor':
        shade.polygon(uv(pts),110)
        shade.line(uv(pts),162,width=4)
for (x,z),(X,Z,s,b,i) in zip(uv(t[:,:2]),t):
    rad=min(s*.80,7)
    shade.ellipse([x-rad,z-rad,x+rad,z+rad],fill=183)
from PIL import ImageFilter
val=np.array(ao.filter(ImageFilter.GaussianBlur(2.7)),dtype='f')/255
val+=noise(100,N)*.028+noise(510,N)*.022+rng.normal(0,.021,(N,N)).astype('f')
c=np.array(tex)
for i in range(3): c[:,:,i] = np.clip(c[:,:,i]*val,0,255)
Image.fromarray(c).save(ROOT/'ground.jpg',quality=91,subsampling=0)
