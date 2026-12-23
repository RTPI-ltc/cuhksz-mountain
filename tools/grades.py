"""Ease crossfalls and inclines on the modelled pavements.

The 30 m source data conflate many of the valleys and switchbacks with
their uphill banks. Use both triangles of the rendering grid, and adjust
only vertices within reach of the mapped paved surfaces. This is visual
grading, not an engineering survey or a claim about real accessibility.
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import maximum_filter, minimum_filter, gaussian_filter

def fit_surface(height, x, z):
    plan_path = Path(__file__).with_name('grade-plan.png')
    if not plan_path.exists():
        return
    plan = np.asarray(Image.open(plan_path).convert('RGB'), dtype=float)/255
    n = plan.shape[0]
    assert plan.shape == (n, n*2, 3) and height.shape == x.shape == z.shape
    offset = (len(x)-n-1)//2
    raw = height.ravel().astype('f8')
    # Triangle corners in exactly the order in src/grade.js.
    extent = plan.max(axis=-1).reshape(n,n,2).max(axis=-1)
    margin = np.repeat(maximum_filter(extent,3)>0,2,axis=1)
    # The unfenced trail cuts across the bank between switchbacks.
    nodes = np.s_[offset:offset+n,offset:offset+n]
    def approach(e,s):
        return (e>-242)&(e<-148)&(s>280)&(s<366)
    margin |= np.repeat(approach(x[nodes],z[nodes]),2,axis=1)
    i, j = np.where(margin)
    road, cycle, path = plan[i, j].T
    first = (i+offset)*len(x) + (j//2+offset)
    sign = 1-2*(j % 2)
    A = first + (j % 2)*(len(x)+1)
    B, C = A+sign, A+sign*len(x)
    dx, dz = np.abs(x.ravel()[B]-x.ravel()[A]), np.abs(z.ravel()[C]-z.ravel()[A])
    assert np.all(dx>5) and np.all(dz>5)
    # Preserve a natural bank behind the curb at tiny slivers of pavement.
    limit = np.where(road>0,.112,np.where(cycle>0,.172,.216))
    strength = np.where(road>0,1.,np.where(cycle>0,.91,.58))
    coverage = np.maximum.reduce([road,cycle,path])
    strength *= .42+.58*np.minimum(1,coverage*3.5)
    # The next cell is the supporting bank. Keep a moderate fall across
    # a hiking trail which approaches the street from above.
    verge = coverage==0
    limit[verge] = .596
    strength[verge] = .22
    trail = approach(x.ravel()[A],z.ravel()[A])
    limit[verge & trail] = .47
    strength[verge & trail] = .76
    reach, inv = np.unique(np.stack((A,B,C)),return_inverse=True)
    a,b,c = inv.reshape(3,-1)
    # Flat terraces, entrances and the lake must retain their common datum.
    delta = maximum_filter(height,3)-minimum_filter(height,3)
    horizontal = delta.ravel()[reach]<.238
    anchor = np.where(horizontal,.037,.00024)
    anchor += np.maximum(.0,1-delta.ravel()[reach]*.71)*.0036
    fixed = raw[reach]
    # The public basketball courts are one storey below Upper Road. A
    # triangle straddling the grass verge and narrow red walk must not
    # pull the driving lane down onto the court. Keep the upper road
    # edge as a soft anchor, with the drop confined to the planted strip.
    def court_grid(i):
        u,v=x.ravel()[i]+546,z.ravel()[i]+141
        return .900011*u-.435867*v,.435867*u+.900011*v
    u,v=court_grid(reach)
    shoulder=(u>-144)&(u<-91)&(v<-103)&(v>-121)
    anchor[shoulder]+=.019
    west=(u>-152)&(u<-138)&(v>=-103)&(v<-67)
    anchor[west]+=.005
    vergeU=(u[a]+u[b]+u[c])/3
    vergeV=(v[a]+v[b]+v[c])/3
    grass=(vergeU>-134)&(vergeU<-90)&(vergeV>-106.7)&(vergeV<-95)
    strength[grass & (road==0)]*=.045
    def exceed(v):
        p,q = (v[b]-v[a])/dx, (v[c]-v[a])/dz
        return np.hypot(p,q),p,q
    # Accelerated gradient projection on squared distance to the allowed
    # slope disc. Local gradients add up at shared vertices with bincount.
    old = fixed.copy()
    v = old.copy()
    lo = fixed-np.where(horizontal,.47,19.)
    hi = fixed+np.where(horizontal,.61,16.)
    pins = np.array(Image.open(plan_path.with_name('grade-anchors.png')),dtype=float)
    up = np.where(pins[:,:,0]<255,pins[:,:,0]*.01,12.)
    down = np.where(pins[:,:,1]<255,pins[:,:,1]*.01,18.)
    lo = np.maximum(lo,fixed-down.ravel()[reach])
    hi = np.minimum(hi,fixed+up.ravel()[reach])
    for t in range(258):
        norm,p,q = exceed(v)
        w = strength*np.maximum(0,1-limit/np.maximum(norm,1e-8))
        bp,cq = w*p/dx,w*q/dz
        grad = (np.bincount(b,bp,minlength=len(v))+np.bincount(c,cq,minlength=len(v))-
                np.bincount(a,bp+cq,minlength=len(v)))
        nxt = np.clip(v-2.07*(grad+anchor*(v-fixed)),lo,hi)
        v,old = nxt+((t+1)/(t+4))*(nxt-old),nxt
    # Resolve residual crossfalls on small slivers shared with the banks.
    # Keep the full pavement on one grade, subject to the same floor pins.
    targets = np.where(road>0,.188,.218)
    active = (road>0)|(cycle>0)
    for _ in range(395):
        norm,p,q = exceed(old)
        idx = np.where(active & (norm>targets))[0]
        if len(idx)==0:
            break
        w = 1-targets[idx]/norm[idx]
        bp,cq = w*p[idx]/dx[idx],w*q[idx]/dz[idx]
        grad = (np.bincount(b[idx],bp,minlength=len(v)) + np.bincount(c[idx],cq,minlength=len(v)) -
                np.bincount(a[idx],bp+cq,minlength=len(v)))
        old = np.clip(old-3.88*grad,lo,hi)
    changes = np.zeros_like(raw)
    changes[reach] = old-fixed
    changes = changes.reshape(height.shape)
    # Carry large cuts a short distance into the verge; leave summits and
    # level building platforms beyond this transition exactly where they were.
    hips = gaussian_filter(changes,.91,truncate=2.7)*.86
    hips[delta<.28] = 0
    hips.ravel()[reach] = changes.ravel()[reach]
    hips = np.clip(hips,-down,up)
    hips[(x<-1042)&(z>428)&(z<452)] = np.minimum(0,hips[(x<-1042)&(z>428)&(z<452)])
    hips[np.abs(hips)<.003] = 0
    height += hips
    print('Grade controls',len(reach),'nodes, old/new steep road triangles',
          int(np.sum((road>0)&(exceed(fixed)[0]>.206))),int(np.sum((road>0)&(exceed(old)[0]>.206))))
