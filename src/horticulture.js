// Flowering shrubs in timber troughs and freestanding pots. The individual
// sprays are two-sided cutouts, arranged in a volume round a woody stem.
import {beam} from './spatial.js'
import {pi,signs,arc} from './site.js'

export function spray(s,u,v,y,w,d,color,a,tilt=0){
  const q=(i,j)=>{
    const r=i*w*.5,h=j*d*.5
    return s.q(u+r*Math.cos(a)+h*Math.sin(tilt)*Math.sin(a),
      v+r*Math.sin(a)-h*Math.sin(tilt)*Math.cos(a),y+h*Math.cos(tilt))
  }
  s.k.art.put('sprig',[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],[[0,0],[1,0],[1,1],[0,1]],color)
}

export function flowers(s,u,v,width,depth,y,clusters=14,palette=[0xb31d51,0xd73269,0xf34272,0xe39ea8,0xffedf2]){
  const r=s.k.random
  const side=Math.min(width,depth)
  for(let i=0;i<clusters;i++){
    const a=i*2.39,b=r(),w=side*(.36+r()*.4)
    const x=u+(r()-.5)*width*.83,z=v+(r()-.5)*depth*.83
    spray(s,x,z,y-.012,w,w*.62,i%2?0x437d2b:0x527d36,a,b*1.52)
    spray(s,x,z,y+.046+r()*.098,w*.57,w*.53,palette[Math.floor(r()*palette.length)],a+.43,r()*1.61)
  }
}

export function flowerTrough(s,x,z,w=2.15,d=.6,base=.04,bloom){
  const wall=bloom?.dark?0x361f1b:0x5e3224,oak=bloom?.dark?0x44291e:0x79452e
  s.post(x,z,w,d,base+.057,base+.65,wall,0x3e3023)
  for(const i of signs){
    const n=Math.max(2,Math.round(w/.16))
    for(let k=0;k<n;k++){
      s.post(x-w*.5+w*(k+.5)/n,z+i*d*.5,w/n-.013,.041,base+.09,base+.6,k%3?oak:bloom?.dark?0x39211b:0x6b3829)
    }
    for(const j of signs)s.post(x+(w/2-.037)*i,z+(d*.5-.037)*j,.073,.101,base-.19,base+.69,wall)
    for(const h of [.071,.6]){
      s.post(x,z+i*d*.5,w+.076,.071,base+h,base+h+.068,wall,oak)
      s.post(x+i*w*.5,z,.064,d+.08,base+h,base+h+.068,wall,oak)
    }
  }
  flowers(s,x,z,w,d,base+.691,Math.ceil(w*d*(bloom?.density??25)),bloom?.colors)
}

export function azalea(s,x,z,size=1,pot=1){
  const {k}=s
  const bed=arc(x,z,.49*pot,.49*pot,0,pi*2,12)
  const base=arc(x,z,.329*pot,.329*pot,0,pi*2,12)
  k.sides(base.map(p=>s.p(...p)),s.y(x,z),s.y(x,z)+.48,0x7e6456,bed.map(p=>s.p(...p)))
  s.base(bed,.458,.56,0x8d7265,0x47382e)
  s.base(arc(x,z,.512*pot,.512*pot,0,pi*2,12),.441,.49,0x665349)
  s.post(x,z,.092,.082,.51,1.78*size,0x6c5444)
  for(let j=0;j<17;j++){
    const a=j*2.399,dx=Math.cos(a),dz=Math.sin(a),r=(.41+.48*k.random())*size*(1-.042*j)
    const u=x+r*dx,v=z+r*dz,h=(1.31+j*.115+.28*k.random())*size
    beam(k,s.q(x,z,(.67+j*.05)*size),s.q(u,v,h),.046,.039,0x694736,.018,.015)
    for(let t=0;t<6;t++){
      const w=(.51+k.random()*.46)*size
      const c=[0x537330,0x37582c,0x842757,0x972353,0xd6568b,0xaf3368][t]
      spray(s,u+dx*t*.037,v+dz*t*.043,h+.055*t,w,w*.78,c,a+t*1.97,k.random()*1.29)
    }
  }
}

export function clippedTree(s,u,v,size=1,base=.08){
  const {k}=s
  const r=size
  s.post(u,v,.85*r,.85*r,base-.08,base+.42*r,0xd2d2c8,0x655f51)
  for(const j of signs)for(let i=-3;i<=3;i++){
    s.post(u+j*.42*r,v+i*.116*r,.06*r,.076*r,base,base+.43*r,0xe6e4d8)
    s.post(u+i*.116*r,v+j*.42*r,.076*r,.06*r,base,base+.43*r,0xe6e4d8)
  }
  beam(k,s.q(u,v,base+.34*r),s.q(u-.066*r,v+.22*r,base+2.61*r),.117*r,.112*r,0x615345,.049,.049)
  for(const [x,z,H,w,h] of [[.073,.18,2.73,.72,.561],[-.467,-.108,1.86,.55,.32],[.42,-.14,1.21,.61,.414]]){
    const a=u+x*r,b=v+z*r,t=base+H*r
    beam(k,s.q(u,v,base+(H-.68)*r),s.q(a,b,t),.061,.072,0x655449,.027,.029)
    s.base(arc(a,b,w*r*.763,w*r*.763,0,pi*2,11),t-h*r*.45,t+h*r*.45,0x29472c,0x3a622b)
    for(let j=0;j<19;j++){
      const phi=j*2.39,D=(.389+.45*k.random())*r
      const m=w*(.85+k.random()*.53)*r
      spray(s,a+Math.cos(phi)*D*w,b+Math.sin(phi)*D*w,t+j/19*h*r-.36*h*r,m,m*.728,
        [0x34602b,0x2e512b,0x558037,0x41702c][j%4],phi+pi*.5,.15+j/19*1.03)
    }
  }
}

// Flowering street trees along Longfei Avenue. The thick trunk forks low,
// then branches carry individual groups of pink flowers outside the leaves.
export function floweringTree(s,x,z,r=1,phase=0,bloom=.427,leaves=1.028){
  const {k}=s,q=(u,v,h)=>s.q(x+u*r,z+v*r,h*r),brown=0x715c4c
  const rand=k.random
  beam(k,q(0,0,.02),q(-.06,.11,1.68),.48*r,.43*r,brown,.283*r,.28*r)
  beam(k,q(-.06,.11,1.68),q(.19,.12,3.89),.294*r,.26*r,0x927763,.091*r,.109*r)
  for(let j=0;j<18;j++){
    const a=j*2.398+phase,v=Math.cos(a),w=Math.sin(a)
    const length=(2.61-.085*j)*(.736+.41*rand()),b=j*.156+1.45
    const h=3.03+.173*j+.53*rand(),color=j%2?0x836858:brown
    const m=q(v*length*.54,w*length*.54,(b+h)*.486)
    beam(k,q(.06,.117,b),m,.107*r,.086*r,color,.074*r,.065*r)
    for(let i=-1;i<=1;i++){
      const u=v*length+i*.43*w,t=w*length-i*.43*v,H=h+rand()*.62
      beam(k,m,q(u,t,H),.059*r,.052*r,color,.016,.017)
      for(let d=0;d<6;d++){
        const A=a+d*2.05,f=d>2
        const c=f?[0xb03668,0xe75f9c,0xffabbd,0xd44b88,0xef91aa][(j+d+i)%5]:
          [0x548137,0x416432,0x384f29,0x91a55b][(j+d+i+1)%4]
        const size=(f?bloom:leaves)*(.53+.734*rand())*r
        spray(s,x+r*(u+.24*Math.sin(A)),z+r*(t+.28*Math.cos(A)),r*(H+.093*d),
          size,size*.89,c,A,.093+1.512*rand())
      }
    }
  }
}

// Compact clipped shrubs. The profile rounds under at the skirt and the
// last few branch tips interrupt the edge when viewed at walking height.
export function topiary(s,x,z,h=.911,r=.53,hue=0xd3e182){
  const {k,q}=s,n=13,rows=7
  const off=x*.341+z*.482
  const ring=(i,j)=>{
    const a=j*2*pi/n+off,t=(i/rows-.5)*pi
    const L=r*Math.cos(t)*(.964+.057*Math.sin(7*a+i))
    return q(x+Math.cos(a)*L,z+Math.sin(a)*L,h+r*.87*Math.sin(t))
  }
  for(let i=0;i<rows;i++){
    for(let j=0;j<n;j++){
      const u=j/6,v=(j+1)/6,a=i/rows,b=(i+1)/rows
      const sh=i>3?hue:i>1?0xb9d973:0x708537
      k.art.put('hedge',[ring(i,j),ring(i+1,j),ring(i+1,j+1),ring(i,j+1)],[[u,a],[u,b],[v,b],[v,a]],sh)
    }
  }
  for(let j=0;j<22;j++){
    const a=j*2.399+off,t=j/23*1.39-.23,L=r*Math.cos(t)
    spray(s,x+L*Math.cos(a),z+L*Math.sin(a),h+Math.sin(t)*r*.74,
      r*.387,r*.354,j%2?0x6e863a:0x58752b,a+pi/2,t)
  }
}

// Young street trees on the terraces and along the teaching promenade.
// The open crown shows the thin bifurcating limbs and does not hide the
// glazed entrances. A few foliage sprays break up each individual bough.
export function sapling(s,x,z,r=1,b=.121,phase=0){
  const {k}=s
  const p=(u,v,h)=>s.q(x+u*r,z+v*r,b+h*r)
  const ray=(a,w,h)=>p(w*Math.cos(a),w*Math.sin(a),h)
  const twig=(a,b,w,c=0x624839)=>beam(k,a,b,r*w,r*w,c,r*w*.61,r*w*.61)
  const random=()=>{
    phase+=1.43317
    const x=Math.sin(phase*17.13)*3126.124
    return x-Math.floor(x)
  }
  const start=phase,shift=1.75+random()*.887
  const t=p(.057,-.06,shift),u=ray(start,.174,shift+1.51)
  twig(p(0,0,-.084),t,.188)
  twig(t,u,.117,0x675044)
  twig(u,ray(start+.273,.35,shift+2.791),.06,0x735444)
  for(let i=0;i<12;i++){
    const a=i*2.398+start,d=1.503-.057*i
    const startP=i<6?t:u
    const Y=shift+.538+i*.223+.211*random()
    const m=ray(a,d*.661,Y)
    twig(startP,m,.064-i*.0019)
    for(const j of signs){
      const w=a+j*(.191+.218*random()),f=d*(.91+.34*random())
      const h=Y+.313+random()*.58
      const end=ray(w,f,h)
      twig(m,end,.031,0x836750)
      const mid=ray(w+j*.291,f*.901,h+.429)
      k.triangle(m,mid,ray(w+j*.302,f*.917,h+.429),0x805f4b)
      for(let l=0;l<4;l++){
        const yaw=w+j*.239+l*1.44,R=f*(.71+.37*random())
        const size=r*(.381+.406*random()),tone=[0x477139,0x647c32,0x5d822c,0x3b5e37,0x709536][(i+l+(j>0?1:0))%5]
        spray(s,x+r*R*Math.cos(w)+size*.257*Math.cos(yaw),z+r*R*Math.sin(w)+size*.228*Math.sin(yaw),
          b+r*(h+.351*l/4),size,size*.773,tone,yaw,.317+random())
      }
    }
  }
}
