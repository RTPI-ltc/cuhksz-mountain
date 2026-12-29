"""Bake local ground cover, planting points and a terrain mesh using the published grids."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import map_coordinates, gaussian_filter
import json
import sys
import precincts
import grades
from links import paving
from groves import understory, clearance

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
    # From the rear drive the pond is visible below the fence. The
    # elevation grid contains the crowns along its narrow inner bank.
    value = 56.22 if p.get('osmId') == 240776175 else (
        63.5 if '神仙' in p.get('name','') else elevation(pts))
    pad(pts,value,3)
precincts.grade(height, np.interp(U,knots,ix), np.interp(V,knots,iz))
# Level the paved forecourt between A and C to prevent the DSM crest from
# cutting through the entrance. Leave the surrounding slopes untouched.
pad([(-508,-198),(-475,-214),(-460,-183),(-493,-166),(-508,-198)],82.10,2)
def yard(u,v): return (-485.80+.42666*u-.90441*v, -184.34+.90441*u+.42666*v)
pad([yard(-46,1),yard(34,1),yard(34,-69),yard(-46,-69),yard(-46,1)],82.10,3)
precincts.contour_trails(height,np.interp(U,knots,ix),np.interp(V,knots,iz),items('road'))
if '--base' not in sys.argv:
    grades.fit_surface(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
precincts.indoor_beds(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
precincts.muse_terrace(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
precincts.ling_terrace(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
precincts.western_verge(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
precincts.shaw_terrace(height,np.interp(U,knots,ix),np.interp(V,knots,iz))
height = height.astype('<f4')
height.tofile(ROOT/'surface.bin')
(ROOT/'grid.json').write_text(json.dumps(dict(x=ix,z=iz,knots=knots.tolist(),size=M,paving=paving)))

if '--base' in sys.argv or '--surface-only' in sys.argv:
    sys.exit(0)
# base colours in sRGB, plus hills, meadow clearings and canopied forest.
s = 1024
u,v=np.meshgrid((np.arange(s)+.5)/s,(np.arange(s)+.5)/s)
h=map_coordinates(height,[v*M,u*M],order=1)
vigor = noise(28,s)*.12+noise(105,s)*.08+noise(510,s)*.065
forest = np.clip((h-46)/40+vigor+.15,0,1)
base = np.array([113,144,81])-(forest[:,:,None]*[64,47,25])+vigor[:,:,None]*[87,61,38]
tex = Image.fromarray(base.clip(0,255).astype('uint8')).resize((N,N),Image.Resampling.BICUBIC)
mask = Image.new('L',(N,N),0)
draw,plant=ImageDraw.Draw(tex),ImageDraw.Draw(mask)
for p,pts in items('boundary'):
    draw.polygon(uv(pts),'#77944f')
    plant.polygon(uv(pts),128)
for p,pts in items('surface'):
    t=p['type']
    draw.polygon(uv(pts),{'square':'#d3cab5','parking':'#959b91','garden':'#627f46','wood':'#486843'}.get(t,'#72904e'))
    plant.polygon(uv(pts),0 if t=='wood' else 128 if t=='garden' else 255)
for p,pts in items('building'):
    if p.get('type')=='corridor':continue
    path=uv(pts)
    if p.get('zone')=='context':
        draw.line(path,'#b1aa99',width=10,joint='curve')
        draw.polygon(path,'#948e81')
    plant.polygon(path,255)
    plant.line(path,255,width=11,joint='curve')
for p,pts in items('water'):
    if p.get('osmId') not in (51194164,1202300523) and p.get('zone')=='context':
        draw.line(uv(pts),'#d4ceac',width=6,joint='curve')
        draw.polygon(uv(pts),'#50a8af')
    plant.line(uv(pts),255,width=9)
    plant.polygon(uv(pts),255)
for p,pts in items('pitch'):
    if p.get('zone') == 'upper':
        # The built terraces use positions from the university's later aerials.
        continue
    if p.get('zone') == 'context' and p.get('osmId') not in (544137307,544137309):
        draw.polygon(uv(pts),'#a56550')
    plant.polygon(uv(pts),255)
    plant.line(uv(pts),255,width=7)
# Paved lower campus courtyards and the east embankment.
for plaza in [[(480,-79),(507,-112),(618,-100),(553,-23),(509,-14),(471,-48)],
              [(264,287),(302,317),(367,245),(329,210)]]:
    plant.polygon(uv(plaza),255)
plant.polygon(uv([(-623,460),(-627,358),(-578,262),(-553,285),(-588,386),(-595,470)]),255)
for passno in range(3):
    for p,pts in items('road'):
        if p.get('tunnel'): continue
        if p.get('bridge'):
            if not passno: plant.line(uv(pts),255,width=int(p.get('width',3)*1.18)+9,joint='curve')
            continue
        # The full road network at the university and the principal city
        # routes use terrain-clipped geometry. Don't bake a fuzzy second copy.
        if p.get('zone')!='context' or p['width']>=6 or p['osmId'] in paving or p['osmId'] in (1280431223,1280431246,1204078496,
                330013780,330013779,330013784,330013789,330013796,1202271522,
                255515881,1430761780):
            if not passno:
                plant.line(uv(pts),255,width=round(p['width']*1.21)+7,joint='curve')
            continue
        if p.get('osmId') in (330013770,330013772,330013775,330013777,330013778,330013782,
                               330013787,330013792,330013793,330013794,330013769,330013771,330013781,330013790,
                               1202271524,1202271526,356871563,1422038167,1422038168,1422038169,1493922029,
                               1493918682,1493918683,1493918684,1551643583,1551643584,
                               1202271533,1202271534,1202271535,1202271537,1202271538,1202271540,
                               1202271542,1202271543,1202271544,1202300522,1202300524,1202300525,1202300526,240371058,1204078536,1204078537,1204078538,
                               330064307,839257601,839257602,1202271541,1204078491,1204078492,
                               1300219506,1493919267,1493919268,1493919269,1493919266):
            if not passno:
                plant.line(uv(pts),255,width=(13 if p['type'] in ('unclassified','service') else 10),joint='curve')
            continue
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
t = understory(precincts.planting(t),items)
# Reserve the entire inclined retaining face and its planted crest. This
# rule also applies to procedural groves added after the DEM pass.
u,v=precincts.lower(*t[:,:2].T)
road=v+118.058-.01185*u
closed=((u>378)&(u<546)&(road>-18)&(road<13))
# The upper lane and the lower pedestrian ramp share the plantation's
# eastern edge. Leave the path and the width of its kerbs unobstructed.
closed |= (u>239.46)&(u<327.41)&(v>-26.99)&(v<-9.87)
closed |= (u>534)&(u<609)&(v>-83)&(v<-53)
# The new two-storey promenade wraps around the original mapped base.
# Conference II's western brick wall extends through the old tree line.
closed |= (u>681.91-t[:,2]*1.25)&(u<753)&(v>-159.17)&(v<-116)
# Remove scattered trunks from the actual fork and the narrow strip
# inside the metal fence. Keep the trees beyond the rear boundary.
closed |= (u>661.7)&(u<691)&(v>-166.54)&(v<-144)
closed |= (u>655.34)&(u<684.26)&(v>-150.43)&(v<-119.12)
fork = np.interp(v,[-164,-157.71,-150.8,-143.48,-127.61,-113.39,-90.13],
                    [667,664.06,661.17,658.73,656.697,650.39,634.44])
closed |= (np.abs(u-fork)<4.07+.34*t[:,2])&(v>-161.58)&(v<-110.39)
closed |= (u>667.47)&(u<684.08)&(v>-125.46)&(v<-103.59)
# Panorama 70040612 l looks between a few slender park trees
# towards open water. Thin the canopy down to the bank on both sides.
margin = np.interp(u,[639,648,660,671,689,705,714],[-152,-155,-162,-166,-166,-169,-170])
shore = (u>648)&(u<704)&(v<margin)&(v>-202)
closed |= shore & ((v>margin-17.8)|(t[:,3]<.82))
t[shore,2] = np.minimum(t[shore,2],2.3+t[shore,3]*1.79)
clump=(u>641)&(u<664)&(v<margin+1)&(v>-195)
closed |= clump & (t[:,3]<.51)
t[clump,2] = np.minimum(t[clump,2],2.4+t[clump,3]*2.41)
# Across the east avenue the park has a low canopy, not the forest scale
# on the mountain. Keep the stadium peaks legible from views 3, 4 and 6.
park=(u>838)&(u<993)&(v>-227)&(v<32)
t[park,2]=np.minimum(t[park,2],3.53+.734*np.sin(v[park]*.461))
closed |= (u>832.9)&(u<874.4)&(v>-49)&(v<36)
closed |= np.hypot(u-1115.46,v+97.39)<156
closed |= np.hypot(u-1399.21,v+355.68)<85
closed |= (u>1081)&(u<1194)&(v>-709)&(v<-515)
# The pond and the canopy trees at Qi Xian use the same local frame as
# the landing and the entrance garden in src/qi-xian.js.
a,b=precincts.local(u,v,-41.47,-59.24,.1147)
closed |= (a>-17.42)&(a<16.93)&(b>-30)&(b<8.98)
closed |= (a>-24.6)&(a<-12.2)&(b>-27.73)&(b<-19.98)
# The west parking ramp and pedestrian incline at Minerva flank a
# narrow median. All trees on these banks follow the raised geometry.
a,b=precincts.local(*t[:,:2].T,-590,-364,-.456)
closed |= (a>-63.4)&(a<5.9)&(b>44)&(b<85.08-.292*a)
# The Muse forecourt and service-centre bays have individually placed
# trees and tree grilles. Clear the older scattered park crowns here.
a,b=precincts.local(*t[:,:2].T,-546,-141,-.451)
closed |= (a>-32)&(a<48)&(b>-105)&(b<-53)
# Use the planted row along the raised baseline of the two mail courts.
# Terrain seedlings would otherwise grow up through the retaining wall.
closed |= (a>110.718)&(a<154.351)&(b>-135.6)&(b<-128.46)
t=t[~closed]
t=clearance(t,Path(__file__).with_name('planting-plan.png'))
# Longxiang Avenue in the old-gate view. The planting along the central
# reservation is low. Keep the isolated tall trees on the outer verge.
u,v=precincts.lower(*t[:,:2].T)
a,b=precincts.local(u,v,14.07,138.12,.061)
front=(abs(a)<102)&(b+.057*a>18)&(b+.057*a<49)
t[front,2]=np.minimum(t[front,2],np.where(b[front]+.057*a[front]<29,.39,.583))
row=(abs(a)<109)&(b+.057*a>=49)&(b+.057*a<77)
t[row,2]=np.minimum(t[row,2],np.where(np.sin(.397*a[row])>-.238,2.46,1.389))
# Move seeded trees clear of Dao Yuan's new curved retaining walls.
# The roadside row lies on the lower landing beside the old gate.
terrace=(u>=36.599)&(u<49.59)&(v>139.375)&(v<146.586)
r,s=np.cos(precincts.ANGLE),np.sin(precincts.ANGLE)
U,V=u[terrace]-5.167,v[terrace]+10.816
t[terrace,0]=293.5+r*U-s*V
t[terrace,1]=287.5+s*U+r*V
# Keep the seeded order of distant trees when relocating those in
# the C bicycle shelter and the approach to Ling's western portal.
a,b=precincts.local(t[:,0],t[:,1],-546,-141,-.451)
# The narrow bank immediately west of public court 1 has shrubs under
# the high rail (265l / 266f). The tall wood starts above the bend.
# Scale these crowns in place so distant specimens keep the same seed.
court_bank=(a>-133.3)&(a<-116.9)&(b>-73.4)&(b<-42.8)
t[court_bank,2]=np.minimum(t[court_bank,2],1.467+.627*np.sin(.379*b[court_bank]))
rear=(a>-62)&(a<-49)&(b>69)&(b<109)
gate=(a>-59)&(a<-43)&(b>138)&(b<160)
c,s=np.cos(-.451),np.sin(-.451)
a[rear]-=20.632
b[rear]+=8.472
a[gate]-=14.861
b[gate]-=7.062
move=gate|rear
t[move,0]=-546+c*a[move]-s*b[move]
t[move,1]=-141+s*a[move]+c*b[move]
# The K stair occupies the full width in front of the fourth lift core.
# Transplant the old seed to the verge instead of reseeding the mountain.
stair_k=(abs(t[:,0]+694.06)<.16)&(abs(t[:,1]+410.58)<.16)
t[stair_k,:2]=[-705.392,-406.673]
# Keep the climbing wall and its pads clear. The trees above its crest
# grow on the hillside beyond the covered third-floor teaching space.
u,v=precincts.lower(*t[:,:2].T)
above_f=(u>130)&(u<157)&(v<-195.481)&(v>-205.293)
t[above_f,0]-=11.4*np.sin(-precincts.ANGLE)
t[above_f,1]-=11.4*np.cos(precincts.ANGLE)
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
val+=noise(65,N)*.047+noise(185,N)*.038+noise(710,N)*.035+rng.normal(0,.027,(N,N)).astype('f')
c=np.array(tex)
for i in range(3): c[:,:,i] = np.clip(c[:,:,i]*val,0,255)
Image.fromarray(c).save(ROOT/'ground.jpg',quality=91,subsampling=0)
