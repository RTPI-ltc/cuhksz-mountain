"""Bake an original fair-weather sky to a latitude-longitude hemisphere.

A volumetric layer of sunlit cloud and a thinner streaky layer are integrated
offline. At runtime the sky costs one lookup, including in reflected views.
No aerial photographs, panorama textures or external image assets are used.
"""
from pathlib import Path
import math
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image

W,H=3072,768
N,M=704,38
pi=math.pi
rng=np.random.default_rng(20140321)

def field(n,size):
    """Tileable fractal field sampled at cell centres."""
    pos=(np.arange(size,dtype='f')+.5)*(n/size)
    x,y=np.meshgrid(pos,pos)
    a=rng.standard_normal((n,n)).astype('f')
    return map_coordinates(a,[y,x],order=3 if n<88 else 1,mode='grid-wrap')

def smooth(x):
    q=np.clip(x,0,1)
    return q*q*(3-2*q)

def layer():
    # Deep cells are less frequent than the low, slightly broken fair-weather
    # layer. The high-frequency air motion mainly erodes the edges.
    base=sum(field(n,N)*a for n,a in [(5,.64),(15,.69),(26,.37),(55,.31),
                                       (104,.22),(210,.16),(448,.08)])
    dry=field(19,N)*.078
    volume=np.empty((M,N,N),'f')
    for i in range(M):
        u=(i+.5)/M
        if i%7==0:
            low=field(90,N) if not i else high
            high=field(90,N)
        if i%3==0:
            fine=field(269,N) if not i else next_fine
            next_fine=field(269,N)
        ripple=.22*(low+(high-low)*smooth((i%7)/7))+.15*(fine+(next_fine-fine)*smooth((i%3)/3))
        billow=.87*abs((u-.29+dry)/(.22 if u<.29 else .52))**1.6
        rough=np.roll(base,(i//11,i//6),axis=(0,1))+ripple
        volume[i]=smooth((rough-.986-billow)*1.46)*smooth(u*6)*smooth(6*(1-u))
    # Optical thickness towards the sun. Its horizontal and vertical
    # components match the directional light used in the landscape.
    depth=np.zeros_like(volume)
    for i in range(M-2,-1,-1):
        j=M-i
        depth[i]=np.roll(depth[i+1]+volume[i+1],(1 if j%6==0 else 0,-(1 if j%5 else 0)),axis=(0,1))
    return volume,depth

def render():
    volume,depth=layer()
    sky=np.empty((H,W,3),'uint8')
    streak=sum(field(n,N)*a for n,a in [(11,.59),(26,.38),(57,.29),(114,.193),(268,.135),(513,.082)])
    for start in range(0,H,64):
        h=((np.arange(start,start+64,dtype='f')[:,None]+.5)/H)
        a=(np.arange(W,dtype='f')[None,:]+.5)/W*2*pi-pi
        y=np.cos(h*pi*.5)
        x=np.cos(a)*np.sin(h*pi*.5);z=np.sin(a)*np.sin(h*pi*.5)
        dot=np.clip((x*.798+y*.592-z*.128),0,1)
        f=np.exp(-3.91*y)
        t=np.exp(-21.3*y)
        # A cool blue vault with coastal haze low on the horizon.
        C=np.array([35,92,154],dtype='f')+f[:,:,None]*[124,107,83]+t[:,:,None]*[52,26,0]
        C=C+dot[:,:,None]**6.4*[30,26,17]
        X=x/np.maximum(.032,y);Z=z/np.maximum(.032,y)
        w=map_coordinates(streak,[(Z+.12*X+np.sin(7*X)*.025)*168,X*43],order=1,mode='grid-wrap')
        C+=(smooth((w+.48)*.53)*smooth((y-.024)*5.4))[:,:,None]*[37,27,17]
        white=np.zeros(x.shape,'f')
        trans=np.ones_like(white)
        gray=np.zeros_like(white)
        for i in range(M):
            u=(i+.5)/M
            mul=(1.38+.403*u)*N/12.7
            coords=[Z*mul+N*.463,X*mul+N*.574]
            den=map_coordinates(volume[i],coords,order=1,mode='grid-wrap')
            occlusion=map_coordinates(depth[i],coords,order=1,mode='grid-wrap')
            mass=1-np.exp(-den*.268/np.maximum(.056,y))
            sun=np.exp(-occlusion*.135)
            white+=mass*trans*(.463+.526*sun+.169*u+.073*dot**3)
            gray+=mass*trans
            trans*=1-mass
        if gray.max()>0:
            light=white/np.maximum(gray,.0001)
            cloud=np.minimum(255,np.array([89,111,145])[None,None,:]+light[:,:,None]*[197,171,137])
            cover=(gray*smooth((y-.037)/.185)*.86)[:,:,None]
            C=C*(1-cover)+cloud*cover
        C+=dot[:,:,None]**83*[45,38,24]+dot[:,:,None]**730*[76,74,68]
        C+=rng.uniform(-.58,.58,size=(64,W,1))
        sky[start:start+64]=C.clip(0,255).astype('uint8')
    Image.fromarray(sky).save(Path(__file__).resolve().parents[1]/'data'/'sky.jpg',quality=95,subsampling=0)

if __name__=='__main__':
    render()
