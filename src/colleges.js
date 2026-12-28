// Shaw East, aligned on the long face of C. The link at 2F, courtyard
// level on 3F and the stepped roof follow the architects' section and
// vertical aerial. Planters and connecting flights are inferred.
import {edge,volume,milk,metal,frame,concrete} from './envelope.js'
import {room,white} from './community-rooms.js'
import {eastPortico} from './shaw-portal.js'
import {flowers} from './horticulture.js'
import {signs} from './site.js'

const ochre=0xd8b542,ash=0x89898d,porcelain=0xeae7de,sky=0x596375
const L=4.521,H=8.423
function gallery(s){
  const {post,k}=s
  // Keep the double-height west gate hollow right through to the court.
  for(const [z,Z] of [[-21.965,2.52],[11.566,21.965]]){
    post(0,(z+Z)/2,15.94,Z-z,L-.316,L,concrete,milk,0,true)
    post(0,(z+Z)/2,15.94,Z-z,8.123,8.409,metal,concrete,0,true)
    const a=z+.116,b=Z-.182
    for(const side of signs){
      const x=side*7.584
      const e=side===1?edge(s,[x,b],[x,a]):edge(s,[x,a],[x,b])
      e.curtain(L+.302,8.086,1,1.43,{trim:ash,fins:.178,band:.53})
      e.bar(0,e.w,7.707,8.319,ash,.366,.072)
      e.bar(0,e.w,L-.321,L+.672,ash,.366,.072)
      const n=Math.round((b-a)/5.736)
      for(let i=0;i<=n;i++){
        const u=a+.652+(b-a-1.304)*i/n
        if(side===1&&z<0&&Math.abs(u-(z+Z)/2)<3.41||Math.abs(u-2.52)<.71||Math.abs(u-11.566)<.71)continue
        post(side*6.926,u,.615,.634,-.282,L-.198,porcelain)
        post(side*6.927,u,.678,.698,-.075,.698,sky)
      }
    }
    if(z>0){
      // Keep the gate on the basketball side permeable right through
      // to the yellow arch. The flank of the lobby is recessed to the left.
      const side=volume(s,-5.788,(z+Z)/2,4.089,Z-z-.147,-.202,L-.29,ash,concrete)
      side[2].curtain(.251,3.871,1,1.454,{trim:frame,band:.43})
      side[1].curtain(.242,3.911,1,1.232,{trim:frame,band:.337})
      post(0,z,15.94,.301,L-.278,8.18,ochre)
      for(const u of [-2.04,3.997]){
        post(u,21.048,.499,.531,-.193,L-.265,porcelain)
        post(u,21.048,.542,.586,.079,.591,sky)
        post(u,16.642,.301,9.026,L-.632,L-.303,milk,concrete,0,true)
      }
      for(const x of [.796,5.48])for(const v of [13.578,18.471])
        post(x,v,1.099,.231,L-.381,L-.294,0xf7e4b4,white,0,true)
      continue
    }
    const depth=Z-z-1.691
    const p=volume(s,0,(z+Z)/2,11.396,depth,-.341,L-.308,frame,concrete)
    for(const j of [0,1,2,3]){
      const e=p[j],x=e.w/2,entry=j===2&&z<0
      e.curtain(.269,L-.388,1,1.747,{trim:frame,fins:.114,band:.32,openings:entry?[e.doorCut(x,4.009,2.773,.194)]:[]})
      e.bar(0,e.w,3.672,L-.355,frame,.219,.061)
      if(!entry)continue
      e.door(x,4.009,2.773,.194,4,.223,false)
      e.sign(x-2.33,x+2.33,3.294,3.946,'逸夫書院　C 座','',{fg:'#f9f8f3'},.372)
      e.sign(x+2.52,x+3.506,.96,2.806,'C','SHAW',{bg:'#ffedc2',fg:'#443e36'},.21)
    }
    for(const side of signs){
      const u=side===1?Z:z
      post(0,u,15.94,.321,L,8.203,side===1?ochre:ash)
    }
  }
  // South return, below the slot windows. The display and timber
  // fins on the short side are built independently in eastPortico.
  post(0,21.948,15.984,.344,4.012,8.427,ash)
  const e=edge(s,[-7.97,22.154],[7.97,22.154])
  {
    const h=4.269
    for(let i=0;i<5;i++)e.panel(1.934+i*.726,2.136+i*.726,h+1.413,h+3.055,frame)
    e.pane(6,6.94,h+.926,h+2.807)
    e.pane(11.11,14.759,h+.25,h+3.81,0xc2c9d4,.074,3)
    e.bar(10.83,14.923,h+.105,h+.353,white,.88,.023,milk,true)
  }
  k.flush('Shaw C · two storey court and colonnade')
}

function podium(s,flight){
  const {k,post}=s
  const slab=(x,X,z,Z,h,key='granite')=>{
    const a=(x+X)/2,b=(z+Z)/2
    post(a,b,X-x,Z-z,h-.326,h,0xb9b8b2,concrete,0,true)
    s.patch(a,b,X-x-.009,Z-z-.009,key,h+.018)
  }
  // Solid upper galleries surround three light wells. Keep a free lane
  // below them between the north foot of C and the stair into B.
  for(const y of [L,H]){
    for(const [x,X,z,Z] of [[7.854,24.994,-18.968,-14.717],
      [7.854,13.661,-14.717,21.777],
      [21.112,24.994,-14.717,7.082],[13.661,21.112,3.201,7.082],
      [24.989,53.292,-18.968,-9.027],[24.973,33.426,21.767,22.413]]){
      if(y===H&&x>24.98&&z<-18.5)continue
      slab(x,X,z,Z,y)
    }
    const stair=y===L?11.049:12.572
    slab(13.661,24.994,7.082,stair-.765,y)
    slab(13.661,24.994,stair+.765,21.777,y)
    slab(13.661,14.199,stair-.765,stair+.765,y)
    slab(22.791,24.994,stair-.765,stair+.765,y)
    // Guard only the cut edge, leaving both ends of the flight free.
    for(const j of signs)s.rail([14.116,stair+j*.791],[22.762,stair+j*.791],y+.039,1.069,frame,.308)
    // Part of the open third-floor court stands over the B arcade.
    if(y===H)slab(24.996,53.293,-18.968,-8.913,y)
    for(const [a,b] of [
      [[13.726,3.146],[21.017,3.146]],[[13.66,3.146],[13.66,-14.602]],
      [[21.102,-14.602],[21.102,3.146]],[[13.667,-14.701],[21.101,-14.701]],
      [[25.101,-9.14],[53.164,-9.14]],[[24.94,-8.941],[24.94,9.516]],
      [[24.959,13.352],[24.959,21.767]],[[53.212,-18.94],[53.212,-9.121]],
      [[7.924,21.706],[24.918,21.706]]
    ])s.rail(a,b,y+.019,1.159,frame,.446)
  }
  for(const x of [8.623,13.019,21.573,24.393])for(const z of [-17.912,-10.235,-3.476,3.686,10.873,17.346,21.116]){
    if(x>=21.573&&z>8&&z<14)continue
    const v=x===13.019&&z===10.873?9.253:z // leave the foot of the stair clear
    post(x,v,.491,.494,-.24,H-.289,porcelain)
    post(x,v,.564,.573,.073,.653,sky)
  }
  for(const x of [29.836,37.115,44.426,52.537])for(const z of [-17.891,-9.837])
    post(x,z,.51,.514,-.33,H-.173,milk)
  // A narrow glazed bay under the central skylight with open walks
  // on both sides. No occupied room intrudes on the approach to A.
  for(const [x,z,X,Z] of [[13.719,-15.103,21.073,-15.103],[21.073,3.273,13.719,3.273]])
    edge(s,[x,z],[X,Z]).curtain(L+.082,H-.283,1,1.618,{band:.361,trim:milk})
  const screen=edge(s,[8.234,21.818],[24.961,21.818])
  screen.curtain(L+.069,H-.297,1,1.38,{trim:metal,band:.552})
  for(const x of [9.53,12.288,15.024,17.791,20.598,23.49])
    screen.bar(x-8.366,x-8.194,L+.211,H-.394,0xb88656,.341,.027)
  // Estimated public stairs on the garden side. Continuous treads,
  // including the turn and two landings, with no teleport between levels.
  for(const [u,h,y,m] of [[.158,L,11.049,1],[L,H,12.572,-1]]){
    const b=u+(h-u)/2,X=18.481
    const point=v=>[X+v*m,y]
    flight(s,point(-4.339),point(-.756),u,b,1.472)
    flight(s,point(.756),point(4.339),b,h,1.472)
    post(X,y,1.52,1.474,b-.288,b,concrete,milk,0,true)
    for(const sign of signs)post(X,y+sign*.734,1.556,.066,b+1.088,b+1.156,metal)
  }
  for(const x of [17.73,23.464,28.136,35.205,41.572,48.024]){
    const z=x<25?18.967:-12.813
    post(x,z,2.152,2.194,H,H+.423,concrete,0x654b39)
    flowers(s,x,z,2.059,2.111,H+.588,22)
  }
  k.flush('Shaw east · platforms above the cut-through')
}

export function eastCourt(grid,flight){
  const s=room(grid,172.86,-47.45,.029)
  gallery(s)
  eastPortico(s)
  podium(s,flight)
  const walk=(name,...pts)=>s.k.passage('Shaw · '+name,...pts.map(p=>s.q(...p)))
  walk('events board',[-19.205,32.389,.201],[-16.375,28.531,.195],[-14.64,24.738,.187],
    [-13.88,17.334,.183],[-12.947,7.226,.18])
  walk('main gate',[2.835,33.7,.201],[2.835,21.761,.185],[2.835,7.226,.18],[10.864,7.226,.18])
  walk('platform stair',[10.864,7.226,.18],[11.388,10.368,.13],[12.913,11.049,.14],[14.104,11.049,.158],
    [17.725,11.049,2.3395],[19.237,11.049,2.3395],[22.82,11.049,L],[23.631,11.049,L+.018],
    [23.631,12.572,L+.018],[22.82,12.572,L],[19.237,12.572,6.472],[17.725,12.572,6.472],
    [14.142,12.572,H],[12.389,12.572,H+.018],[12.389,14.873,H+.018])
  s.k.flush('Shaw east · high portico and court')
}
