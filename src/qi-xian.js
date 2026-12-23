// Qi Xian · university aerial 0 and the entrance photograph on event/5526.
// The downhill window bands and circular roof opening are visible from above.
// The trees hide the uphill plan. Its paths and pool outline are estimates.
import {site,signs,arc,pi,smooth,rectCorners,between} from './site.js'
import {volume,parapet,concrete} from './envelope.js'
import {piercedPlan} from './slab.js'
import {column,beam} from './spatial.js'
import {groundcover,flax} from './border.js'
import {sapling,topiary} from './horticulture.js'
import {randomStream} from './random.js'

const white=0xeceeea,trim=0xbcbfbd,iron=0x343f42,teal=0x316762
const blue=0x283345,slate=0x485365,stone=0xb3b7b9
const W=24.51,D=16.92,top=21.22,dy=3.412
function lights(f,x,z){
  const s=site(f.k,[...f.p(0,0),f.angle],f.y(0,0)+.324)
  const {post}=s
  post(x,z,.021,.021,2.891,3.138,iron)
  for(const j of signs){
    const y=2.685+.18*j
    column(s,x,z,j<0?.123:.285,y-.077,y+.077,0xc6251c,14,j<0?.285:.123)
    column(s,x,z,.123,y+.098*j-.03,y+.098*j+.03,0xe1a537,12)
  }
  column(s,x,z,.285,2.579,2.792,0xe13825,14)
  column(s,x,z,.013,2.226,2.398,0xf3a835,6)
  column(s,x,z,.049,2.135,2.241,0xad251e,8,.022)
}
function ribbon(e,uphill){
  const {w,bar,panel,reveal}=e,m=w/2
  for(const j of signs){
    const x=m+3.739*j
    bar(x-.426,x+.426,.041,22.72,white,1.071,-.086)
    panel(x-.178,x+.178,.186,21.39,'porcelain',.996,0xf8faf6)
  }
  for(let i=0;i<6;i++){
    const b=.168+i*dy,y=b+.448,Y=b+2.743
    for(const j of signs){
      const x=m+j*8.113,a=x-3.851,c=x+3.851,u=x-3.143*j
      const l=j<0?a:u+.631,r=j<0?u-.631:c
      // Aluminium shadow gaps, green spandrel and the ventilation bay
      // against the projecting pier occur even at garden level.
      bar(a-.101,c+.101,b+.236,b+.436,trim,.333,.013)
      reveal(l,r,y,Y,.178,i%2?0x58b789:0x69b08c,trim,4,.082)
      for(let k=1;k<4;k++){
        const t=l+(r-l)*k/4
        panel(t-.036,t+.036,y,Y,trim,.193)
      }
      panel(l,r,y+.721,y+.791,trim,.205)
      panel(u-.637,u+.637,y,Y,'louver',.134,0x999e9d)
      for(const z of [u-.642,u+.642])bar(z-.041,z+.041,y,Y,trim,.14,.1)
      if(i<5){
        panel(a,c,Y+.056,Y+1.019,teal,.094)
        panel(l,r,Y+.166,Y+.884,0x30605e,.101)
        bar(a-.084,c+.084,Y-.035,Y+.149,trim,.278,.026)
      }
    }
    if(uphill&&!i)continue
    if(i===5){
      reveal(m-3.067,m+3.067,y,Y,.208,0x85cbb8,trim,4,.095)
      panel(m-3.073,m+3.073,y+.718,y+.793,trim,.197)
    }else{
      for(const j of signs){
        const x=m+1.872*j
        reveal(x-1.06,x+1.06,y,Y,.157,0x8fc1a3,iron,2,.081)
        panel(x-1.073,x+1.073,y+.703,y+.778,trim,.211)
      }
      panel(m-.732,m+.732,y,Y,'louver',.093,0x9c9e9a)
      bar(m-.753,m+.753,y+1.35,y+1.492,white,.23)
    }
  }
  for(const j of signs){
    const c=m+j*8.104
    bar(c-3.899,c+3.899,19.96,20.449,white,.476,-.034)
    panel(c-3.766,c+3.766,20.497,21.263,'louver',.164,0x938e89)
  }
  if(!uphill)return
  e.door(m,3.626,2.77,.302,4,.222,false)
  bar(m-2.933,m+2.933,3.43,3.693,white,3.592,0,concrete,true)
  bar(m-2.956,m+2.956,3.685,3.774,trim,3.658,-.01)
  for(const j of signs){
    const x=m+j*2.521
    e.reveal(x-.31,x+.31,1.853,2.661,.129,0x7eaaa2,iron,1,.055)
    for(const z of [.572,2.467])column(e.l,x,z,.132,3.398,3.434,0xffe9c3,9)
  }
  lights(e.l,m,1.107)
  bar(m+2.112,m+3.065,1.214,1.572,0x91897c,.106)
  e.sign(m+2.145,m+3.036,1.24,1.547,'齊賢樓','QI XIAN BUILDING',{fg:'#342f28',bg:'#cbc4b6',serif:true},.12)
}
function crown(s){
  const {post}=s
  parapet(s,rectCorners(0,0,W-.19,D-.18),top,concrete,.216,.337)
  for(const j of signs){
    const x=j*8.149
    post(x,0,7.49,16.469,top+.041,top+.284,0x97938f,0xaaa599)
    for(let i=0;i<6;i++){
      const z=(i-2.5)*2.722
      post(x,z,7.962,.273,top+.226,top+.672,trim,white)
    }
    for(const v of [-6.63,-3.13,3.52,8.21])
      post(3.762*j,v,.813,.573,top-.117,23.364,white)
  }
  // This is an open oculus in a second roof above the centre, not a decal.
  post(0,-6.33,8.273,4.42,top-.045,23.834,white,0xaaa8a0)
  s.patch(0,-6.288,7.969,4.246,'roof',23.86)
  post(0,-7.26,8.54,2.186,23.82,24.17,concrete,trim)
  const outline=rectCorners(0,2.337,8.472,13.122)
  const hole=arc(0,3.032,2.418,2.418,0,2*pi,36)
  piercedPlan(s,outline,[hole],23.494,'roof',.352,white,0xe7e2dc)
  for(let i=0;i<hole.length;i++){
    const p=hole[i],r=hole[(i+1)%hole.length]
    s.kerb(p,r,.125,23.493,23.639,concrete,white)
  }
  for(const j of signs)post(j*4.15,2.337,.176,13.36,23.452,23.684,trim,white)
  post(0,8.847,8.39,.215,23.452,23.666,white)
}

function pavilion(s){
  const {k,post}=s
  const x=6.07,z=12.197,d=2.347
  // Stone-set supports emerge from the pool. Access is from the north walk.
  for(const i of signs)for(const j of signs){
    const u=x+i*1.859,v=z+j*1.827
    column(s,u,v,.448,-.363,.304,0x747064,10)
    post(u,v,.526,.53,.331,3.432,blue)
    for(const side of signs){
      s.panel([u-.264,v+.269*side],[u+.264,v+.269*side],.306,3.474,'guideBrick',0x465978)
      s.panel([u+.269*side,v-.264],[u+.269*side,v+.264],.306,3.474,'guideBrick',0x465978)
    }
  }
  post(x,z,2*d,2*d,.162,.341,0x6a6c70,stone,0,true)
  post(x,z+2.771,3.613,1.145,-.137,.283,stone)
  s.patch(x,z,2*d-.038,2*d-.036,'polished',.356,0xe5dfd9)
  for(const j of signs){
    const u=x+j*1.921
    for(const t of [-1.1,1.1])post(u,z+t,.394,.237,.34,.754,stone)
    post(u,z,.511,3.171,.707,.816,stone,0xe1e3de)
  }
  const r=2.83,y=3.59
  post(x,z,5.66,5.66,y-.214,y,slate,blue,0,true)
  post(x,z,5.153,5.153,y-.289,y-.199,0xbcc1bf,white,0,true)
  const apex=s.q(x,z,4.72)
  const P=rectCorners(x,z,2*r,2*r)
  for(let j=0;j<P.length;j++){
    const a=P[j],b=P[(j+1)%4]
    k.triangle(s.q(...a,y),s.q(...b,y),apex,blue)
    beam(k,s.q(...a,y+.052),apex,.155,.137,slate)
    for(let i=1;i<23;i++){
      const p=between(a,b,i/23),q=between(p,[x,z],1-Math.abs(i/11.5-1))
      beam(k,s.q(...p,y+.03),s.q(...q,4.75-1.13*Math.abs(i/11.5-1)),.063,.056,i%2?0x394760:0x3b4754)
    }
  }
}
function bank(s){
  const rng=randomStream(54541)
  const pond=smooth([[2.415,8.012],[3.52,6.28],[6.18,5.08],[8.47,5.48],[10.118,7.42],
    [10.426,9.919],[9.154,11.798],[7.345,12.473],[4.802,12.832],[2.53,12.31],[1.75,10.56]],5)
  s.base(pond,-.428,.023,0x56493e)
  s.fill(pond,'reflection',.047,0xff9852)
  // The exposed bank alternates small and large river stones. The edge
  // beneath the pavilion stays open rather than enclosing the supports.
  const colors=[0x877a6c,0x5c534f,0xa99f8c,0x665f5a,0x6f665d,0x524f4d]
  for(let i=0;i<pond.length;i++){
    const a=pond[i],b=pond[(i+1)%pond.length]
    if([a,b].some(([u,v])=>v>9.641&&u>3.432&&u<8.709))continue
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    const h=a[1]>11?.29:.388
    s.kerb(a,b,.163,-.322,h-.055,0x494338)
    for(let j=0;j<3;j++){
      const n=Math.ceil(s.k.dist(a,b)/.244)
      for(let k=0;k<n;k++){
        const [x,z]=between(a,b,(k+.794-.238*(j%2))/n)
        const r=.146+.078*rng(),y=.067+(h-.061)*j*.51
        // Two short conical bands per cobble.
        const tint=colors[Math.floor(rng()*colors.length)]
        column(s,x,z,r*.576,y-.101,y,tint,5,r)
        column(s,x,z,r,y,y+.106,tint,5,.047)
      }
    }
    if(i%4===1&&a[0]>2.585&&a[1]<11.23){
      const p=s.k.point(...a,0,-.38,angle)
      flax(s,...p,.211,.441+.39*rng())
    }
  }
  for(const [x,z,r] of [[1.7,8.901,.13],[1.42,9.931,.096],[1.344,10.88,.096],[1.843,12.063,.13]]){
    column(s,x,z,r,-.11,.696,stone,9)
    column(s,x,z,r*1.31,.676,.748,0xb5babc,9)
    for(let i=-3;i<3;i++){
      const radius=j=>r*1.34*Math.cos(j*pi/6)
      column(s,x,z,radius(i),.885+r*1.34*Math.sin(i*pi/6),.885+r*1.34*Math.sin((i+1)*pi/6),0xc1c5c4,9,radius(i+1))
    }
  }
  for(const [a,b] of [[[1.7,8.901],[1.42,9.931]],[[1.42,9.931],[1.344,10.88]],[[1.344,10.88],[1.843,12.063]]])
    s.kerb(a,b,.073,.284,.672,0xb7bbba)
  pavilion(s)
}

function garden(s,g){
  const {post,k,q}=s
  const walk=smooth([[0,.217],[0,3.65],[.276,5.568],[-.265,8.342],[-.423,11.574],
    [.19,14.722],[2.71,16.3],[6.57,16.451],[11.63,16.338]],3,false)
  const exit=[[10.93,16.37],[13.803,16.318],[15.8,16.133],[18.652,15.632],[20.09,15.414]]
  s.base([[-4.12,-1.234],[-4.12,17.994],[11.717,17.934],[12.007,12.76],
    [11.854,4.258],[10.41,-1.416]],-1.26,.012,0x837a6b)
  s.patch(3.65,8.507,15.516,18.588,'lawn',.034,0xc9daaf)
  s.path(walk,2.683,'slate',.137,false,0xb2c0c7)
  g.path(exit,2.759,'slate',.129,false,0xb2c0c7)
  g.path([[11.25,16.16],[12.302,15.117],[12.854,12.751],[13.493,9.723],[13.516,3.24]],1.639,'ash',.112)
  s.patch(6.067,15.253,3.233,1.176,'ash',.149)
  s.stripe([-11.23,2.361],[.155,2.361],1.889,'ash',.124)
  s.stripe([-.584,2.361],[12.459,2.361],1.889,'ash',.133)
  post(0,1.095,5.46,2.235,.08,.297,0x9f9c98,0xd9dad6)
  s.patch(0,1.095,5.42,2.217,'granite',.316)
  s.patch(0,2.741,5.41,1.327,'ash',.142)
  for(const j of signs){
    const x=j*5.66
    post(x,3.911,7.488,.566,-.11,.531,0x31522a)
    s.patch(x,3.911,7.488,.566,'hedge',.545)
    groundcover(s,x,3.921,7.547,.366,.329,38,.23)
  }
  for(const [x,z,r,shade] of [[-9.378,4.924,4.227,.147],[-5.416,5.228,3.427,.337],[-2.647,7.412,3.892,.628],
    [-5.172,11.868,3.392,.387],[-3.78,16.853,4.13,.37],[-9.841,13.472,4.108,.19],
    [4.105,4.676,3.717,.393],[10.243,4.759,3.646,.584],[11.557,8.271,3.264,.231],
    [1.821,13.167,3.969,.314],[11.378,13.173,3.416,.627],[7.116,19.055,4.687,.514],
    [.933,20.428,4.229,.381],[-6.782,20.256,3.328,.548],[-13.932,8.654,4.467,.625]]){
    if(x>9&&z<15)sapling(s,x,z,r*.393,.037,shade*4)
    else g.tree(x,z,r,shade,2)
    if(x<0||z>16)groundcover(g,x,z,2.081,1.349,.542,12)
  }
  for(const [x,z,w,d] of [[2.381,5.359,.65,1.9],[1.926,7.068,.427,1.16],
    [1.95,13.533,1.117,.54],[10.765,7.75,.537,2.363],[8.919,13.072,.775,1.072]]){
    groundcover(s,x,z,w,d,.706,18,.106)
  }
  for(const [x,z,r] of [[3.327,5.435,.697],[2.073,6.813,.593],[1.742,7.663,.497],
    [3.644,13.801,.578],[9.846,12.462,.546],[10.38,10.982,.48],[10.781,10.251,.516],
    [-1.948,4.8,.566],[-2.26,5.693,.724],[-2.349,9.087,.664]]){
    topiary(s,x,z,r*.78,r)
  }
  for(const [x,z,r] of [[3.077,6.223,1.019],[15.3,7.18,1.158],[15.914,11.408,1.488],[15.665,3.212,1.383],[17.876,5.785,1.271]])
    sapling(g,x,z,r,.061,r*2.51)
  bank(s)
  k.passage('Qi Xian · pond walk',...walk.slice(1).map(p=>q(...p,.143)),...exit.slice(1).map(p=>g.q(...p,.133)))
  k.passage('Qi Xian · lantern porch',q(0,3.67,.134),q(0,1.118,.325))
  k.passage('Qi Xian · pavilion',q(6.067,16.445,.155),q(6.067,14.928,.269),q(6.067,11.704,.351))
}
export function qiXian(k){
  const grid=site(k)
  const s=site(k,[...grid.p(-41.47,-59.24),grid.angle+.1147],63)
  const E=volume(s,0,0,W,D,-1.943,top,white,'roof')
  for(const i of [0,2]){
    E[i].windows(.159,20.627,6,{bay:3.632,width:.439,height:.597,margin:.861,trim:iron,dep:.144})
    for(const x of [1.233,15.687])E[i].bar(x-.391,x+.391,-1.181,21.401,white,.286)
  }
  ribbon(E[1],false)
  ribbon(E[3],true)
  crown(s)
  k.flush('Qi Xian · green window bands and roof oculus')
  const front=[...s.p(0,-D/2),s.angle+pi]
  garden(site(k,front,63),site(k,front))
  k.flush('Qi Xian · stone-lined pond and garden pavilion')
}
