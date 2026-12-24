"""Bake an original fair-weather sky to a latitude-longitude hemisphere.

A volumetric layer of sunlit cloud and a thinner streaky layer are integrated
offline. At runtime the sky costs one lookup, including in reflected views.
No aerial photographs, panorama textures or external image assets are used.
"""
from pathlib import Path
import math
import numpy as np
from scipy.ndimage import map_coordinates
from PIL import Image

W,H=4096,1024
N,M=896,44
pi=math.pi
rng=np.random.default_rng(20140321)
# The vector from target to light in src/world.js, in the same X/Y/Z frame.
sun=np.array([1173+60,1673-35,502],dtype='f')
sun/=np.linalg.norm(sun)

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
    base=sum(field(n,N)*a for n,a in [(5,.51),(17,.65),(34,.47),(67,.29),
                                       (135,.221),(266,.14),(635,.104)])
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
        volume[i]=smooth((rough-1.466-billow)*1.46)*smooth(u*6)*smooth(6*(1-u))
    # Optical thickness towards the sun. Its horizontal and vertical
    # components match the directional light used in the landscape.
    depth=np.zeros_like(volume)
    for i in range(M-2,-1,-1):
        j=M-i
        depth[i]=np.roll(depth[i+1]+volume[i+1],(-(1 if j%3==0 else 0),-(1 if j%5 else 0)),axis=(0,1))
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
        dot=np.clip(x*sun[0]+y*sun[1]+z*sun[2],0,1)
        # Water vapour and suspended particles wash out the first few
        # degrees over the hillside. Use a single smooth horizon for all
        # azimuths. The same radiance map appears in windows and the pond.
        elevation=np.maximum(0.,y)
        haze=np.exp(-5.51*elevation)
        high=np.exp(-1.83*elevation)
        C=np.array([27,69,133],dtype='f')+high[:,:,None]*[71,67,73]+haze[:,:,None]*[104,82,28]
        C=C+dot[:,:,None]**4.1*[38,31,21]
        # Sample a thin cirrus sheet with a bent wind direction. The
        # high, distant frequencies fade out towards the horizon instead
        # of wrapping across the same row of sky.
        X=x/np.maximum(.029,y);Z=z/np.maximum(.029,y)
        w=map_coordinates(streak,[(Z+.41*X+.15*np.sin(1.9*X+Z))*75+N*.271,
                                  (X-.18*Z)*29+N*.416],order=1,mode='grid-wrap')
        C+=(smooth((w-.26)*.49)*smooth((y-.106)*3.3))[:,:,None]*[25,21,17]
        white=np.zeros(x.shape,'f')
        trans=np.ones_like(white)
        gray=np.zeros_like(white)
        for i in range(M):
            u=(i+.5)/M
            mul=(1.07+.213*u)*N/12.41
            coords=[Z*mul+N*.463,X*mul+N*.574]
            den=map_coordinates(volume[i],coords,order=1,mode='grid-wrap')
            occlusion=map_coordinates(depth[i],coords,order=1,mode='grid-wrap')
            mass=1-np.exp(-den*.268/np.maximum(.056,y))
            beam=np.exp(-occlusion*.143)
            white+=mass*trans*(.352+.423*beam+.242*u+.105*dot**3)
            gray+=mass*trans
            trans*=1-mass
        if gray.max()>0:
            light=white/np.maximum(gray,.0001)
            cloud=np.minimum(255,np.array([116,134,162])[None,None,:]+light[:,:,None]*[163,149,125])
            cover=(gray*smooth((y-.059)/.161)*(.68+.182*elevation))[:,:,None]
            C=C*(1-cover)+cloud*cover
        # Circumsolar aerosol glow, a soft halo and the visible disc.
        C+=dot[:,:,None]**22*[54,47,41]+dot[:,:,None]**197*[105,89,73]
        C+=dot[:,:,None]**2564*[102,109,123]
        C+=smooth((dot[:,:,None]-.99996)*33400)*[79,88,116]
        C+=rng.uniform(-.58,.58,size=(64,W,1))
        sky[start:start+64]=C.clip(0,255).astype('uint8')
    Image.fromarray(sky).save(Path(__file__).resolve().parents[1]/'data'/'sky.jpg',quality=95,subsampling=0)

if __name__=='__main__':
    render()
