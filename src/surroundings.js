// Buildings outside the university are context. Keep the more distant city
// inexpensive while preserving the openings and parapets visible from campus.
import {site,pi,signs,arc} from './site.js'
import {edge,frame,concrete,milk,metal,volume} from './envelope.js'
import {meshFence} from './upper-sports.js'
import {origin} from './streetscape.js'
import {beam} from './spatial.js'

export const stadiumIds=new Set([544137305,1144360437,544137307,544137309])
export function surroundings(k,o){
  const P=k.ring(o.pts),[x,z]=k.mid(P),y=k.at(x,z)
  const small=o.type==='guardhouse'||o.type==='yes'&&P.every(p=>k.dist(p,[x,z])<13)
  const t=small?4.34:o.height,b=o.minHeight||0
  const res=/dormitory|apartments/.test(o.type),shops=/commercial|retail/.test(o.type)
  const n=small?1:Math.max(1,Math.round(o.levels*(t-b)/t))
  const s=site(k,origin,y),wall=res?0xd6cabc:shops?0xc1c6c7:0xd1cec4
  const low=b||Math.min(-1,...P.map(p=>k.at(...p)-y-.85))
  const sector=z<-390?'North':z>520?'South':'East'
  k.art.area('Surroundings · '+sector)
  s.base(P,low,t,wall,shops?0x999999:0xb6b4af,!!b)
  if(o.type==='corridor')return
  for(let i=0;i<P.length;i++){
    const e=edge(s,P[i],P[(i+1)%P.length]),w=e.w
    if(w<2.15)continue
    const top=t-.64,a=small?.22:.52
    const repeats=Math.max(1,Math.round(w/(shops?1.98:3.81)))
    if(res&&w>8){
      k.art.skin('roomBay',[e.l.q(a,.09,b),e.l.q(w-a,.09,b),
        e.l.q(w-a,.09,top),e.l.q(a,.09,top)],repeats,n,0xddd5c9)
      if(w>20)e.panel(w*.77,w*.77+1.36,b,t,0xab7356,.21)
    }else if(shops){
      e.pane(.42,w-.42,b+.42,top,0xbbc4cf,.091,repeats,n)
      for(let f=1;f<n;f++){
        const h=b+(top-b)*f/n
        e.panel(.28,w-.28,h-.35,h+.33,metal,.17)
      }
    }else{
      for(let j=0;j<n;j++){
        const floor=(top-b)/n
        e.pane(a,w-a,b+floor*(j+.22),b+floor*(j+.846),0xdadbd7,.098,repeats)
      }
      if(w>16){
        for(let j=1;j<repeats;j+=3)e.panel(w*j/repeats-.16,w*j/repeats+.16,b,top,wall,.19)
      }
    }
    if(w>4)e.bar(0,w,t-.28,t+.41,concrete,.34,-.15)
  }
  if(!small&&P.length<=6){
    const a=Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0])
    const w=Math.min(13,k.dist(P[0],P[1])*.4),d=Math.min(6.31,k.dist(P[1],P[2])*.38)
    s.post(x,z,w,d,t,t+1.55,0x97938c,0xd1d1ca,a)
    s.post(x,z,w*.88,d*.81,t+1.55,t+1.84,0x717b7f,metal,a)
  }
}

// Looking south-west across the two concert halls (VR 162). The red and
// blue courts and the open oval stand are outside the music school fence.
export function districtSport(k,court){
  k.art.area('Longgang · outdoor courts')
  const y=55.08,s=site(k,origin,y)
  const g=site(k,origin)
  const fence=(a,b,h=4.4)=>meshFence(s,a,b,h,.23,4.28,0x354848)
  const blue=0x377ea3
  g.fill([[-414,640],[-414,583],[-379,574],[-320,541],[-292,547],
    [-280,571],[-272,634],[-251,673],[-366,746],[-395,728],[-416,695]],'redPavers',.099,0xb7c0ca)
  s.post(-360.7,613,55,34.55,-2.51,.16,metal,0x509fc0)
  for(let j=-1;j<=1;j++){
    const x=-360.7+j*18.33
    court(x,613,pi/2,y+.18).tennis(34,17,false,blue)
    fence([x-9.17,595.72],[x-9.17,630.28])
    for(const i of signs){
      fence([x-9.17,613+i*17.26],[x+9.17,613+i*17.26])
      if(j!==0)s.light(x+1.62*i,613+i*17.94,7.81)
    }
  }
  fence([-333.2,595.72],[-333.2,630.28])
  // The narrow pair of blue courts just behind the main bank.
  s.post(-351.87,582.94,34.8,19,-3.12,.16,metal,0x73c3c6)
  for(const i of signs){
    court(-351.87+i*8.7,582.94,pi/2,y+.18).tennis(18.62,15.4,false,0x43a3cb)
    fence([-351.87+i*17.4,573.45],[-351.87+i*17.4,592.43])
  }
  for(const z of [573.45,592.43])fence([-369.27,z],[-334.47,z])
  fence([-351.87,573.45],[-351.87,592.43])
  for(const [x,z,w,d,h] of [[-355,565,17.4,12.7,7.65],[-377.7,583.6,11.4,15.44,5.11],[-385.3,588,7,7,4.56]]){
    s.post(x,z,w,d,-4.93,h,0xd6d5ce,0xe8e4db)
    for(const i of signs)s.panel([x-w*.48,z+i*(d/2+.06)],[x+w*.48,z+i*(d/2+.06)],h-2.51,h-.83,frame)
    s.post(x+1,z,5.73,5.79,h,h+1.65,concrete,milk)
  }
  const W=17.61,L=32.34
  s.post(-306.9,595.6,2*W+.96,2*L+.67,-2.25,.16,metal,0x8a3a3c)
  for(const i of signs){
    for(const j of signs){
      const x=-306.9+i*W/2,z=595.6+j*L/2
      s.patch(x,z,14.67,27.98,0x385875,.178)
      court(x,z,pi/2,y+.19).basketball(L,W,false,0x426888)
      fence([x-W/2,z+j*L/2],[x+W/2,z+j*L/2])
      fence([x+i*W/2,z-L/2],[x+i*W/2,z+L/2])
      s.light(x+i*9.55,z,8.5)
    }
    if(i>0)for(let j=0;j<7;j++)s.tree(-330.56,573+j*8.51,2.16+k.random(),.84,2)
  }
  fence([-306.9,563.26],[-306.9,627.94],3.5)
  k.flush('Longgang · playing fields')
  districtStand(k,court,y)
}

function districtStand(k,court,y){
  const s=site(k,[-376.72,675.16,0],y)
  const P=(i,a,h)=>s.q((12+i)*Math.cos(a),(19+i)*Math.sin(a),h)
  const run=44
  s.base(arc(0,0,29,35,0,pi*2,run),-3,.19,metal,0x55978e)
  s.post(0,0,15.2,28.1,.18,.219,0x3b7d99)
  court(-376.72,675.16,pi/2,y+.23).tennis(28,15)
  for(let i=0;i<run;i++){
    const a=i*2*pi/run,b=(i+1)*2*pi/run
    const strip=(u,v,h,t,c)=>k.quad(P(u,a,h),P(u,b,h),P(v,b,t),P(v,a,t),c)
    strip(0,0,.19,2.16,0x5e6a70)
    for(let j=0;j<12;j++){
      const h=2.16+j*.68
      strip(j,j+1,h,h,i%5===0?metal:j>8?0xebe8e2:0xc0bcb8)
      strip(j+1,j+1,h,h+.68,j%4===0?0xbcb5a7:concrete)
    }
    strip(12,15.95,10.32,10.32,metal)
    strip(15.85,15.85,2.34,10.32,0x8e8d88)
    strip(15.93,15.93,1.04,3.61,0x424a51)
    strip(16,16,-3.76,1.04,concrete)
    beam(k,P(15.97,a,-3.6),P(15.97,a,11.26),.47,.51,concrete)
    if(i%2===0){
      beam(k,P(16,a,10.3),P(12.71,a,12.72),.18,.16,metal)
      beam(k,P(12.71,a,12.72),P(5,a,12.7),.15,.14,metal)
    }
    strip(4.94,13.64,12.71,12.74,i%4===0?0xbdbdb8:0xdad9d3)
  }
  const h=site(k,[-314.6,665.6,0],y)
  const E=volume(h,0,0,51.89,41.31,-4.1,16.3,0xe3e1db,'zinc')
  for(const e of E){
    e.pane(0,e.w,4.2,11.62,0xc3c3d0,.18,Math.round(e.w/2),2)
    e.panel(0,e.w,10.38,16.7,'zinc',.24,0xaaa9aa)
    e.bar(0,e.w,3.78,4.29,milk,.76)
    for(let x=1.93;x<e.w;x+=4.76)e.bar(x,x+.28,-.61,10.57,milk,.72)
  }
  h.post(0,0,52.42,42.43,16.26,16.94,0x676971,0xd6d3cc)
  for(let i=-9;i<=9;i++)h.post(i*2.64,0,.07,41.72,16.91,17.06,concrete)
  for(const i of signs){
    h.post(0,i*22.46,41,5.71,4.46,4.92,concrete,milk,0,true)
    for(let j=-4;j<=4;j++){
      h.post(j*4.85,i*24.36,.45,.45,-.26,4.5,milk)
      if(i<0)beam(k,h.q(j*4.85,-24.35,4.47),h.q(j*4.85,-20.7,14.42),.3,.49,milk)
    }
  }
  for(let i=0;i<9;i++)s.tree(-32.73,8*i-68,3.57,.45+k.random()*.5,2)
  k.flush('Longgang · open stand and sports hall')
}

// The exterior skyline is only visible at a distance. Map one repeated bay
// to each edge rather than building millions of unresolvable balcony faces.
// Group the silhouettes by horizon for frustum culling and export.
export function skyline(k,records){
  const groups=[[],[],[]]
  for(const m of records){
    const [x,z]=k.mid(m.pts)
    groups[z<-1270?2:x>1030?1:0].push(m)
  }
  for(const [n,group] of groups.entries()){
    const region='Horizon · '+['northwest','east','north'][n]
    k.art.area(region)
    for(const o of group){
      const [x,z]=k.mid(o.pts),P=k.ring(o.pts),height=o.height
      let h=Infinity
      for(const p of P)h=Math.min(h,k.at(...p))
      for(let j=0;j<12;j++){
        const a=j*pi/6
        h=Math.min(h,k.at(x+61*Math.cos(a),z+61*Math.sin(a)))
      }
      const s=site(k,origin,h),res=o.type==='apartments'||o.type==='dormitory'
      const palette=[0xd6c8b7,0xbcb3a8,0xb1afa7,0xbfc6ce,0xb5ad9d,0xe5ded0]
      s.base(P,-7,height,res?palette[o.osmId%6]:0x83909d,0xa6a49c)
      for(let i=0;i<P.length;i++){
        const e=edge(s,P[i],P[(i+1)%P.length]),w=e.w
        if(w<3.2)continue
        const a=Math.min(.79,w*.054),q=e.l.q,r=Math.round(w/3.286)
        const pts=[q(a,.122,3.62),q(w-a,.122,3.62),q(w-a,.122,height-.79),q(a,.122,height-.79)]
        k.art.skin(res?'roomBay':'glass',pts,r,Math.max(1,o.levels-1),res?0xbfc8cc:0xabb8c3)
      }
      s.post(x,z,8.53,5.227,height-.44,height+1.761,res?0xa7a5a1:0x888b8a,0xb9bbc1)
    }
    k.flush(region,false)
  }
}
