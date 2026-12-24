// Forecourt seen from the stone gateway, the elevated residences and
// the reverse of panorama 189. Coordinates follow the gateway, not north.
import {site,smooth,pi,signs,arc} from './site.js'
import {beam,column} from './spatial.js'
import {flowers} from './horticulture.js'
import {flax} from './border.js'

export function signal(s,u,v,a,arm,stop){
  const pole=site(s.k,[...s.p(u,v),s.angle+a],s.y(u,v))
  const steel=0x9a9e9e,body=0x333333
  column(pole,0,0,.162,.112,7.31,steel,9,.086)
  column(pole,0,0,.216,.053,.587,0x686c6c,9)
  pole.post(arm*.496,0,arm+.2,.132,6.52,6.67,steel)
  beam(s.k,pole.q(0,0,7.21),pole.q(arm*.49,0,6.66),.034,.034,steel)
  for(const x of [arm-.81,1.08]){
    pole.post(x,0,1.786,.23,6.093,6.947,0xb5b6ac)
    pole.post(x,.132,1.702,.18,6.167,6.873,body)
    for(let i=0;i<3;i++){
      const u=x+.518*(i-1)
      const hue=[stop?0xfb3933:0x693f39,0x695635,stop?0x33514b:0x2ac584][i]
      const lens=arc(u,6.512,.182,.182,0,pi*2,12)
      for(let j=0;j<12;j++){
        const q=([x,y],z)=>pole.q(x,z,y)
        s.k.triangle(pole.q(u,.241,6.512),q(lens[j],.241),q(lens[(j+1)%12],.241),hue)
        if(j<=5)s.k.quad(q(lens[j],.237),q(lens[j+1],.237),
          q(lens[j+1],.479),q(lens[j],.479),body)
      }
    }
  }
}

// A rounded planting bed with a continuous joint to the surrounding paving.
function bed(s,P,foliage=true){
  s.fill(P,'lawn',.336)
  for(let i=0;i<P.length;i++){
    const a=P[i],b=P[(i+1)%P.length]
    s.panel(a,b,.056,.369,0xa5a59f)
    s.kerb(a,b,.207,.306,.407,0xc7c6b8)
    if(foliage)s.panel(a,b,.39,.756,'hedge',0xb39e75)
  }
}

export function forecourt(g){
  const {k}=g
  k.art.area('Upper Gate · junction')
  const p=smooth([[0,-52],[0,-9],[0,7.43],[.72,11.13],[4.77,16.93],
    [9.03,21.4],[11.93,27.57],[14,34.81],[18.84,40.41]],4,false)
  const r=smooth([[-1.9,8.1],[-6.17,12.28],[-10.41,16.78],
    [-12.4,22.11],[-12.5,28.92],[-11.1,34.71]],4,false)
  g.path(p,15.56,'granite',.219)
  g.path(r,11.84,'granite',.212)
  g.path(p,10.91,'asphalt',.242)
  g.path(r,7.23,'asphalt',.233)
  g.fill([[-13.3,32.27],[-11.87,36.18],[-7.44,37.68],[-3.1,32.68],[-2,31.11],
    [-7.21,29.7],[-9.93,27.32]],'asphalt',.203)
  g.fill([[8.46,32.36],[9.28,37.03],[16.9,42.64],[24.87,41.17],[19.43,32.86]],'asphalt',.209)
  // The two arms flank a flower bed and a walk under shade trees.
  const q=smooth([[1.356,14.062],[-2.251,14.945],[-6.45,19.23],[-8.56,24.62],
    [-7.57,29.39],[-4.24,30.21],[5.97,32.47],[7.94,31.16],[5.71,24.11],
    [1.67,18.49]],4)
  g.fill(q,'granite',.248)
  const a=smooth([[1.433,14.481],[-.251,14.627],[-2.112,15.428],[-4.735,18.264],[-5.622,20.161],
    [-3.136,21.778],[1.725,22.723],[3.578,21.242],[2.776,18.272]],5)
  bed(g,a,false)
  g.fill(a,'lawn',.398)
  for(let j=0;j<a.length;j++){
    const [x,z]=a[j]
    const hue=[0x88265a,0xc34b75,0xd44280,0xd96895,0xf4bbde]
    if(z<14.944)flax(g,x,z+.331,.321,.476,0xa49437)
    else flowers(g,x*.886-.123,18.326+(z-18.326)*.911,1.196,1.26,.761,17,hue)
  }
  for(let i=0;i<14;i++)flax(g,-1.347+i*.217,14.944+.203*Math.cos(i*.513),.417,.411,0x9e9637)
  for(const [x,z,w] of [[-3.634,19.915,1.341],[-2.949,19.73,1.24],[-3.638,20.48,1.162]]){
    flowers(g,x,z,w*1.53,w*1.53,w+.106,31,[0x527735,0x6c9a56,0x91ac63])
  }
  const b=smooth([[-6.11,27.41],[-5.79,28.89],[4.44,31.27],[6.28,30.64],
    [5.38,27.96],[-4.6,25.82]],4)
  bed(g,b,false)
  g.tree(-3.41,27.77,4.167,.26,3)
  g.tree(3.36,29.23,4.55,.451,3)
  for(let j=0;j<7;j++){
    const u=-4.71+j*1.57
    g.post(u,28.47+.21*u,1.57,.42,.221,.957,0x526425,0x718735,.199)
  }
  // Bollards, wheel stops, directional paint and the two small signal heads.
  for(const u of [-7.74,-6.52,4.77,5.99]){
    column(g,u,23.83+.149*u,.084,.225,1.167,0xb4b3ab,8)
    column(g,u,23.83+.149*u,.091,.955,1.053,0xd7dbd5,8)
  }
  g.path([[5.18,6.24],[5.18,8.39],[6.94,11.73],[13.02,18.27],
    [16.56,25.31],[18.75,32.39]],.112,0xf6edc1,.263)
  g.path([[-5.18,6.24],[-5.18,7.9],[-8.48,10.64],[-13.35,15.93],
    [-15.88,22.16],[-15.93,29.37]],.116,0xf6edc1,.264)
  for(let i=0;i<3;i++){
    g.patch(13.4-i*1.66,28.19-i*4.3,.09,2.73,0xf0efe7,.269,-.371)
  }
  for(const [u,v,a] of [[8.66,24.25,-.432],[-12.5,25.74,pi]]){
    const s=site(k,[...g.p(u,v),g.angle+a])
    s.patch(0,0,.179,3.46,0xf3f2e6,.284)
    for(const j of signs)s.stripe([0,1.74],[j*.47,.647],.192,0xf3f2e6,.283)
  }
  for(const [u,v] of [[-10,31.71],[14.29,34.46]])g.patch(u,v,5.69,.24,0xf3f2e6,.271,.17)
  signal(g,4.46,47.83,pi+.304,6.43,true)
  signal(g,23.46,35.67,.22,5.84,false)
  // Low barrier and shrubs on the strip between the arterial and the slip.
  const fence=[[36.73,57.71],[4.26,47.99],[-7.37,45.28],[-21.92,42.4],[-38.41,38.91]]
  for(let j=1;j<fence.length;j++){
    const X=fence[j-1],Y=fence[j]
    g.rail(X,Y,.126,.821,0xb2b4af,2.66)
    const count=Math.ceil(k.dist(X,Y)/1.43)
    for(let i=0;i<count;i++){
      const t=(i+.5)/count
      const x=X[0]+(Y[0]-X[0])*t,v=X[1]+(Y[1]-X[1])*t-.767
      g.post(x,v,1.58,.697,-.286,.79,0x415e31,0x657843,.226)
    }
  }
  k.flush('Upper Gate · signal heads, paint, grass and kerbs')
}
