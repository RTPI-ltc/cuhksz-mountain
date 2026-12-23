"""Build a reusable foliage atlas from 3D branches and individual leaf clusters.

This is a procedural asset. No site photo or stock artwork is required.
Run with pip install numpy Pillow scipy. RGB stores sunlit foliage on a neutral
background so the renderer can tint different species at instance level.
"""
from pathlib import Path
from math import sin, cos, pi
import random
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt

rng=random.Random(19950926)
rnd=rng.random
u=rng.uniform
res=512
S=res*2
atlas=Image.new('RGBA',(2*res,2*res))

def paint(slot,shoot=False,up=False):
    frame=Image.new('RGBA',(S,S))
    draw=ImageDraw.Draw(frame)
    def shade(light):
        b=min(253,max(49,light))
        return (min(255,int(b*(.87+u(.03,.21)))),int(b),int(b*.86))
    def branch(a,b,width,light=164):
        draw.line([a,b],(round(light*1.02),round(light*.75),round(light*.77)),max(1,round(width)))
    def leaf(x,y,ang,l,b,v):
        w,h=l*cos(ang),l*sin(ang)
        draw.polygon([(x,y),(x+w*.37-b*h,y+h*.37+b*w),(x+w*.63-b*h*.71,y+h*.63+b*w*.71),
                      (x+w,y+h),(x+w*.54+b*h,y+h*.54-b*w)],shade(v))
    def tip(x,y,a,l,lum):
        p,q=x+l*cos(a),y+l*sin(a)
        branch((x,y),(p,q),.035*l,148)
        for i in range(8):
            t=(i+1)/8
            angle=a+(-1 if i%2 else 1)*u(.52,1.77)
            leaf(x+(p-x)*t,y+(q-y)*t,angle,l*u(.26,.81),u(.135,.31),lum+u(-64,41)+t*26)
        leaf(p,q,a+.12,l*.62,.15,lum+29)
    def spray(x,y,a,l,lum,n=7):
        p=x+l*cos(a)
        q=y+l*sin(a)
        branch((x,y),(p,q),l*.038,126)
        for j in range(n):
            t=(j+1)/n*.88
            angle=a+(-1 if j%2 else 1)*u(.55,1.49)
            tip(x+(p-x)*t,y+(q-y)*t,angle,l*u(.32,.74),lum+u(-14,10)+16*t)
        tip(p,q,a+.21,l*.41,lum+22)
    def mass(x,y,r,lum,n=14):
        for j in range(n):
            a=j*2.39996
            l=r*u(.28,.74)
            spray(x,y,a,l,lum+u(-25,14)-sin(a)*26,6)
    if shoot:
        # A leaf spray seen from several directions through crossed planes.
        for i in range(12):
            a=i*2.39996
            x,y=(.49+.126*cos(a))*S,(.51+.145*sin(a))*S
            branch((.49*S,.51*S),(x,y),7,130)
            spray(x,y,a,u(.111,.186)*S,u(141,191))
            for j in range(5):
                d=j/5
                b=a+(-1 if j%2 else 1)*u(.45,1.35)
                spray(x+.156*d*S*cos(a),y+.156*d*S*sin(a),b,u(.058,.108)*S,173+d*38)
        mass(.48*S,.48*S,.15*S,170)
    else:
        X,Y=.5*S,(.512 if up else .497)*S
        if not up:
            base=(X-2,S*.988);elbow=(X-9,S*.81);fork=(X+4,S*.66)
            branch((elbow[0]+9,elbow[1]),(fork[0]+8,fork[1]),16,102)
            branch((base[0]+13,base[1]),(elbow[0]+9,elbow[1]),20,131)
            branch(base,elbow,24,157);branch(elbow,fork,21,142)
            branch(fork,(X+24,S*.31),15,129)
        clouds=[]
        for i in range(45 if up else 31):
            a=i*2.39996+.28
            t=i/(45 if up else 33)
            r=u(.236,.36)*(1-.79*t if up else 1-.39*t)
            x=X+r*S*cos(a)
            y=Y+r*S*sin(a) if up else (.57-.352*t+u(-.043,.062))*S
            depth=t+.15*sin(a) if up else sin(a)
            gain=(121+75*t+depth*18+u(-19,8) if up else 134+59*t+depth*16+u(-18,14))
            sz=u(.093,.133)*S
            bend=(X+(x-X)*.51,y*.49+S*(.301 if up else .304))
            if not up:
                branch((X+5,S*(.667-t*.258)),bend,u(6,13),u(99,156))
                branch(bend,(x,y),u(3,8),u(129,163))
            clouds.append((depth,x,y,gain,sz))
        for depth,x,y,gain,sz in sorted(clouds):
            mass(x,y,sz,gain-31,9)
            for j in range(5):
                a=j*2.39996
                x1,y1=x+cos(a)*sz*.53,y+sin(a)*sz*.53
                r=sz*u(.35,.659)
                branch((x,y),(x1,y1),u(2,5),137)
                mass(x1,y1,r,gain+u(-33,26)-24*sin(a),8)
            # Bright arching tips above partly occluded shoots remain
            # legible even in the small texture levels used across the lake.
            mass(x-sz*.05,y-sz*.198,sz*.567,gain+u(18,61),9)
        if not up:mass(X,S*.171,.136*S,213,22)
    # A small transparent gutter prevents mip levels from bleeding into
    # the neighbouring cell. Expand the colour under transparent texels.
    tile=Image.new('RGBA',(res,res))
    bounds=frame.getbbox()
    tile.paste(frame.crop(bounds).resize((res-14,res-14),Image.Resampling.LANCZOS),(7,7))
    a=np.array(tile)
    _,p=distance_transform_edt(a[:,:,3]<74,return_indices=True)
    a[:,:,:3]=a[p[0],p[1],:3]
    a[:,:,3]=(np.minimum(255,a[:,:,3].astype(float)*1.34)).astype('uint8')
    atlas.paste(Image.fromarray(a),slot)

paint((0,0),True)
paint((res,0),False,True)
paint((0,res))
paint((res,res))
atlas.save(Path(__file__).resolve().parents[1]/'data'/'foliage.png',optimize=True)
