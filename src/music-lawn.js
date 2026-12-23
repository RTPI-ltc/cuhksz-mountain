// The narrower path turns back on itself beside Eighth College. The white
// strips which continue into the grass are low walls, not a second path.
import {site,arc,smooth,signs,between,pi} from './site.js'
import {groundcover,flax} from './border.js'
import {sapling} from './horticulture.js'
import {blade} from './music-water.js'

const edge=0xe6e2d9,chalk=0xeeeada,yellow=0xdaba57,iron=0x625e5a
const curve=pts=>smooth(pts,5,false)
const turn=curve([[-329.019,424.557],[-328.593,432.296],[-328.347,440.46],
  [-326.021,443.475],[-318.029,447.033],[-313.108,446.483],[-304.118,440.323],[-293.733,433.447],
  [-284.512,428.079],[-278.087,426.851],[-272.438,427.628],[-267.402,430.847],[-264.235,436.638],
  [-262.351,446.273],[-261.035,455.568]])
const drive=curve([[-329.123,450.896],[-314.82,453.031],[-293.087,453.245],[-271.837,453.981],
  [-266.663,454.455],[-263.317,457.453],[-261.882,463.087],[-258.336,465.591],[-249.316,466.632],
  [-232.416,468.113],[-222.321,471.247],[-215.144,475.868],[-203.67,484.712]])
const access=curve([[-247.377,466.497],[-251.106,469.371],[-252.734,473.235],[-254.302,479.851],
  [-256.885,487.325],[-266.742,489.913]])
function side(P,d){
  return P.map(([u,v],i)=>{
    const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)]
    const t=Math.atan2(b[1]-a[1],b[0]-a[0])
    return [u-d*Math.sin(t),v+d*Math.cos(t)]
  })
}
function marker(s,P,deg,depth,width){
  const a=P[0],b=P[1],yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
  const f=site(s.k,[...a,yaw],s.y(...a))
  f.stripe([-deg,-depth],[deg,depth],width,chalk,.282)
}
function hatched(s){
  const f=site(s.k,[-282.276,456.832,.037],s.y(-282.276,456.832))
  const w=4.262,d=2.482
  for(const j of signs){
    f.patch(0,j*d,2*w+.108,.103,yellow,.283)
    f.patch(j*w,0,.117,2*d+.042,yellow,.283)
    for(let i=-5;i<=5;i++){
      const offset=i*1.231
      const a=Math.max(-w,offset-d),b=Math.min(w,offset+d)
      f.stripe([a,j*(a-offset)],[b,j*(b-offset)],.069,yellow,.282)
    }
    f.stripe([0,1.437],[j*.818,1.437],.097,yellow,.295)
    f.stripe([0,-.034],[j*.818,-.034],.097,yellow,.295)
    f.patch(.818*j,.702,.083,1.475,yellow,.295)
    f.stripe([0,.387],[j*7.61,-5.83],.142,chalk,.278)
  }
}
function roads(s){
  for(const [j,P] of [turn,drive,access].entries()){
    const w=j?6.253:3.619,base=.224+j*.008
    s.path(P,w+(j?.284:.553),j?'sand':'ash',base,false,j?0xd1ccba:0xe4e2e1)
    s.path(P,w,'asphalt',base+.023,false,j?0xe4e5e9:0xc9d0d9)
  }
  s.path(side(drive,-2.951).slice(0,17),.124,yellow,.278)
  s.path(side(drive,2.952).slice(2,30),.112,yellow,.278)
  s.path(side(drive,-2.951).slice(32,-2),.129,yellow,.278)
  for(const j of signs)s.path(side(turn,1.833*j).slice(9,-2),.117,edge,.279)
  for(const i of [18,24,28,33,37,43,51,58,64])
    marker(s,turn.slice(i,i+2),i%2===0?.047:i%3===0?.929:-.826,1.717,.122)
  for(const [p,h] of [[drive,.269],[turn.slice(6),.247],[access,.264]])
    s.k.passage('Music garden · '+(p===drive?'lower drive':p===access?'lane':'winding path'),...p.map(a=>s.q(...a,h)))
  hatched(s)
  const division=curve([[-268.922,450.835],[-265.775,451.052],[-262.138,452.467],
    [-260.54,454.491],[-260.166,458.949],[-259.299,461.391],[-256.502,463.343],[-251.214,463.76]])
  s.path(division,.147,chalk,.286)
  s.path(curve([[-263.746,446.207],[-263.172,450.977],[-263.538,452.726],[-265.601,453.224],
    [-268.952,452.143],[-270.978,450.877]]),.148,chalk,.284)
  s.path(curve([[-259.901,453.992],[-260.562,459.792],[-261.119,461.313],
    [-262.603,461.051],[-264.11,458.847],[-266.836,455.733]]),.11,chalk,.284)
}
function seatWall(s,P,d,y=.526,seats=[]){
  const A=side(P,-d*.5),B=side(P,d*.5)
  for(let i=1;i<P.length;i++){
    const [a,b,c,e]=[A[i-1],A[i],B[i],B[i-1]]
    s.panel(a,b,.098,y,0xcfc7b7)
    s.panel(c,e,.098,y,0xd8d2c8)
    s.fill([a,b,c,e],edge,y)
    if(!seats.some(([l,r])=>i>=l&&i<=r))continue
    const p=(a,b,u)=>between(a,b,u)
    // Timber slats cross the stone top at roughly equal intervals.
    const count=Math.max(2,Math.round(s.k.dist(P[i-1],P[i])/.131))
    for(let j=0;j<count;j++){
      const u=(j+.052)/count,v=(j+.948)/count
      const F=t=>p(p(a,b,t),p(e,c,t),.064),G=t=>p(p(a,b,t),p(e,c,t),.936)
      const wood=j%3?0xac613b:0xca7947
      s.fill([F(u),F(v),G(v),G(u)],wood,y+.048)
      s.panel(F(u),F(v),y,y+.048,0x85482d)
      s.panel(G(v),G(u),y,y+.048,0x895031)
    }
  }
  s.panel(A[0],B[0],.128,y,edge)
  s.panel(B.at(-1),A.at(-1),.128,y,edge)
}
function ridge(s,P,w,h){
  const A=side(P,w/2),B=side(P,-w/2).reverse()
  const edge=A.concat(B)
  s.base(edge,.094,h,0x38582d,0x517134)
  s.fill(edge,'hedge',h+.008,0xe4f2a1)
  for(const [j,[x,z]] of P.entries())if(j%2===0)groundcover(s,x,z,w*.83,w*.86,.282,7,h-.109)
}
function walls(s){
  const north=curve([[-320.557,426.696],[-318.03,431.873],[-314.76,434.925],[-308.768,437.162],[-304.071,436.189],
    [-294.411,430.479],[-287.661,426.493]])
  const outer=curve([[-301.77,441.514],[-296.226,437.573],[-288.024,432.648],[-281.9,430.462],[-275.459,430.281],
    [-270.241,432.571],[-266.732,436.736],[-265.025,442.424],[-263.952,449.084]])
  const inner=curve([[-299.671,440.021],[-290.739,435.198],[-285.416,433.91],[-279.485,434.275],
    [-273.327,436.292],[-268.593,440.442],[-265.855,445.632],[-264.502,450.913]])
  seatWall(s,north,.407,.531)
  seatWall(s,outer,.479,.491,[[15,20],[23,27]])
  seatWall(s,inner,.537,.516,[[14,18],[20,26]])
  ridge(s,curve([[-319.874,425.723],[-312.863,424.479],[-302.24,424.55],[-291.756,424.642]]),.77,.587)
  ridge(s,side(outer.slice(13,30),-.833),.857,.524)
  for(const [i,[x,z]] of outer.entries())if(i===16||i===18||i===26||i===29)flax(s,x,z-.896,.436,.436)
  const rim=side(turn,-1.59)
  for(const i of [27,32]){
    const [x,z]=rim[i],p=rim[i+1],a=Math.atan2(p[1]-z,p[0]-x)
    const f=site(s.k,[x,z,a],s.y(x,z))
    for(const j of signs)f.post(j*.969,0,.198,.441,.199,.628,iron)
    f.post(0,0,2.623,.576,.611,.721,edge)
    for(let j=-2;j<=2;j++)f.post(0,j*.091,2.546,.081,.721,.774,0xa15b3b,0xc8794e)
  }
}
export function green(s){
  const lawn=[[-335.628,424.523],[-304.828,422.615],[-283.818,422.406],[-272.341,423.239],
    [-266.494,428.396],[-260.661,434.646],[-252.743,434.618],[-244.694,435.277],[-233.376,435.082],
    [-220.773,443.464],[-212.594,446.114],[-204.754,445.791],[-204.592,472.718],
    [-223.751,469.518],[-243.107,464.611],[-256.889,462.73],[-263.677,454.173],
    [-274.505,453.127],[-322.268,452.191],[-333.738,448.228]]
  s.fill(smooth(lawn,4),'lawn',.189,0xdcf397)
  roads(s)
  walls(s)
  const inner=curve([[-256.331,439.328],[-251.481,437.627],[-245.926,437.085],
    [-238.645,436.945],[-233.953,437.108],[-228.726,440.614]])
  ridge(s,inner,.865,.597)
  ridge(s,curve([[-258.81,455.608],[-257.737,459.764],[-255.273,461.911],[-251.996,462.956]]),1.261,.578)
  ridge(s,curve([[-205.04,457.14],[-206.209,465.726],[-208.812,470.645],[-212.495,471.547]]),1.816,.58)
  for(const [i,[x,z,r]] of [[-318.233,426.623,1.016],[-312.405,428.537,1.24],[-306.956,427.563,.972],
    [-279.817,432.298,.93],[-286.54,442.14,1.258],[-255.525,439.281,1.22],[-250.277,441.184,1.083],
    [-243.411,439.433,.92],[-236.206,439.075,1.032],[-226.366,446.844,1.139],
    [-207.517,453.871,1.051],[-215.668,449.424,1.266]].entries()){
    sapling(s,x,z,r,.196,i*1.353)
    s.fill(arc(x,z,.527,.582,0,2*pi,11),'ash',.209,0x6f583f)
  }
  for(const [x,z,r] of [[-301.453,427.012,1.837],[-239.809,439.763,1.751],
    [-230.218,443.335,1.968],[-218.242,448.11,1.728],[-211.152,451.287,1.738]])
    s.tree(x,z,r,.024,3,.179)
  for(const [x,z,a] of [[-285.806,449.843,1.622],[-265.216,450.815,1.218],[-256.555,457.921,2.522],
    [-236.168,463.573,1.122],[-322.114,429.437,1.015]])blade(s,x,z,a)
  s.k.flush('School of Music · winding garden path and timber seat walls')
}
