// The two gardens have different circulation and depth. The one at Muse
// turns inward from the covered arrival. Harmonia steps up past the blue court.
// Reference: university panoramic tour, aerial 181/182 and views 185-187,212.
import {site,rectCorners,signs,pi,arc,smooth} from './site.js'
import {edge,shell,volume,parapet,frame,milk,metal,concrete} from './envelope.js'
import {haroma} from './haroma.js'
import {room} from './community-rooms.js'
import {harmoniaFront} from './harmonia-front.js'
import {harmoniaD} from './harmonia-d.js'
import {harmoniaB} from './harmonia-b.js'
import {harmoniaWings} from './harmonia-wings.js'
import {harmoniaGarden} from './harmonia-garden.js'
import {harmoniaCourt} from './harmonia.js'
import {haiyueting} from './muse-hall.js'
import {museBays,undercroft,portico,aEnd,bEnd} from './muse-fronts.js'
import {northPlaza} from './muse-plaza.js'
import {court} from './muse-court.js'
import {accessCore} from './residential.js'
import {museRoof} from './college-roofs.js'
import {museFrame,harmoniaFrame,asphalt} from './streetscape.js'
import {stair} from './teaching.js'
const green=0x85944f,bark=0x604532,red=0x8f3d37,ink=0x363c44,stone=0xd7d1c8,cream=0xf2f0e9
// Column lines remain open along the circulation route. Ground-floor glazing
// is set behind the upper skin, so one can look under the room wings.
function lobby(s,x,z,w,d,base,accent,entrance=1,joined={}){
  const E=volume(s,x,z,w,d,-.48,base-.21,accent,concrete)
  for(let i=0;i<E.length;i++){
    const e=E[i]
    if(e.w<8)continue
    const left=e.w*.133
    const r=e.w-left
    const entry=i===entrance&&e.w>12.38
    const openings=joined[i]?.slice()||[]
    if(entry)openings.push(e.doorCut(e.w*.5,4.95,2.84,.18))
    e.curtain(.28,base-.38,1,1.81,{left,right:r,light:2,trim:frame,band:.16,fins:.1,openings})
    e.panel(left,r,base-.95,base-.88,metal,.19)
    if(entry)e.door(e.w*.5,4.95,2.84,.18,4,.34)
  }
  for(const j of signs)for(let i=0;i<=Math.round(w/6);i++){
    const u=x+w*(i/Math.round(w/6)-.5)
    if((j===1&&entrance===1||j===-1&&entrance===3)&&Math.abs(u-x)<2.84)continue
    s.post(u,z+j*(d*.5+1.25),.591,.591,-1.3,base,stone)
  }
  for(const j of signs)for(let i=1;i<Math.round(d/6);i++){
    const v=z+d*(i/Math.round(d/6)-.5)
    if((j===1&&entrance===2||j===-1&&entrance===0)&&Math.abs(v-z)<2.82)continue
    s.post(x+j*(w*.5+1.2),v,.542,.542,-1.3,base,stone)
  }
}
function museTowers(k,s,items){
  const pod=5.089
  for(const p of items.filter(p=>p.kind==='building'&&p.name.startsWith('思廷'))){
    const label=p.name.at(-2),A=label==='A',B=label==='B',C=label==='C'
    const h=C?30.86:B?30.53:30.91,base=C?4.823:pod
    // The map joins B and C at podium level. The upper floors turn in
    // opposite directions around a triangular terrace (aerial 181/182).
    const P=A?
      [[39.437,26.013],[-23.64,26.012],[-23.64,43.212],[39.437,43.212]]:B?
      [[40.147,4.268],[40.147,-42.52],[8.414,-60.711],[-.711,-44.843],[24.19,-30.421],[24.19,4.269]]:
      [[-53.125,-52.86],[-53.18,-33.03],[-23.969,-33.03],[-5.429,-67.135],[-19.781,-75.42],[-31.31,-52.733]]
    const E=shell(s,P,base-.23,h,'wall','roof',0xfbf6f1,true)
    for(let i=0;i<E.length;i++){
      const e=E[i]
      if(e.w<2)continue
      if(B&&i===5){
        bEnd(e,h)
      }else if(A&&i===1){
        // Road end, opposite the walk to the pavilion. A straight slot
        // exposes successive landings between two large concrete planes.
        e.panel(.012,e.w-.021,base,h,'terrazza',.059,0xe3e0db)
        e.panel(6.217,7.484,base,h-.498,0x39393f,.087)
        for(let j=0;j<8;j++){
          const y=base+j*(h-base)/8
          e.bar(6.186,7.527,y-.13,y+.177,0xbfbfbb,.17)
          e.panel(6.417,7.346,y+.251,y+1.117,'screen',.144,0xb7b6b4)
        }
        e.sign(10.026,11.357,21.033,27.643,'思廷書院','',{vertical:true,serif:true,fg:'#343642'},.182)
        for(const j of [0,1])e.panel(.613+2.242*j,2.783+2.242*j,11.68,19.051,'louver',.181,0xc7c7cd)
      }else if(A&&i===3){
        aEnd(e,h)
      }else if(C&&i===0){
        // West return opposite the tennis court (267), also seen
        // between the lamp standards at 194. Only the legible parts
        // of the two calligraphy strips are transcribed.
        // The two banners hang from the upper block. Below them the wall
        // turns into a colonnade, letting daylight into the red-chair room.
        e.panel(.064,e.w-.046,3.401,h,'terrazza',.044,0xe2dfdf)
        e.bar(.044,e.w-.013,3.252,base-.209,milk,3.316,-3.196,cream,true)
        e.bar(.1,4.906,-.297,3.399,concrete,2.986,-2.926,cream)
        e.panel(.289,4.631,.149,3.083,'terrazza',.081)
        e.bar(3.714,4.835,.045,2.539,0x9cb259,.124,.113)
        for(const u of [5.361,10.588,15.877,21.263]){
          e.bar(u,u+.482,-.443,3.278,milk,.601,-.68)
          e.bar(u-.043,u+.52,-.3,.218,0x898b84,.65,-.683)
        }
        s.patch(-51.48,-41.366,3.186,21.941,'ashBrick',.181)
        s.patch(-51.48,-29.378,3.124,3.99,'amberBrick',.184)
        e.panel(10.684,11.598,base,h-.35,0x464246,.104)
        for(let j=0;j<7;j++){
          const y=base+j*3.314
          e.bar(10.657,11.639,y,y+.582,0x98908d,.186,.027)
          e.panel(10.802,11.517,y+1.813,y+2.041,0x27262c,.145)
        }
        const top=h-3.618
        e.bar(0,e.w,top-.056,h-.042,0x736f6d,.239,.057)
        e.bar(.031,e.w,top-.094,top+.124,cream,.431,.056)
        for(const [x,w] of [[3.21,2.694],[7.219,1.897],[13.636,6.16]]){
          e.pane(x,x+w,top+.798,h-.53,0x9eaabd,.337,Math.round(w/1.356))
          e.bar(x-.121,x+w+.111,h-.556,h-.434,frame,.284,.24)
          e.panel(x-.082,x+w+.097,top+.512,top+.754,0x494346,.39)
        }
        for(let j=0;j<2;j++){
          const x=2.041+j*4.117,w=2.734
          e.panel(x,x+w,3.708,top,0x8f9bd8,.166)
          e.sign(x+.144,x+w-.144,6.733,top-3.574,j?'今天是桃李芬芳':'明天係國家棟樑','',
            {vertical:true,serif:true,fg:'#ffffff'},.201)
          for(const y of [4.982,top-1.763]){
            const p=(a,r)=>e.l.q(x+w*.5+Math.cos(a)*r,.212,y+Math.sin(a)*r)
            for(let i=0;i<16;i++){
              const a=pi*i/8,b=a+pi/8
              k.quad(p(a,.94),p(a,.849),p(b,.849),p(b,.94),0xc3cbef)
            }
          }
        }
      }else if(C&&i===3){
        e.panel(.03,e.w-.03,base,h,'porcelain',.052)
        e.panel(7.03,9.371,base,h,0x97ae50,.092)
        for(let j=0;j<8;j++)e.pane(7.332,8.181,base+1.147+j*3.19,base+2.259+j*3.19,0xbec9c7,.116)
        for(let j=0;j<2;j++)e.sign(.941+j*2.78,3.616+j*2.78,5.462,h-.217,j?'博文約禮':'思廷書院','',
          {vertical:true,bg:'#236450',fg:'#f2e9d3',serif:true},.164)
        e.sign(11.714,14.124,8.07,h-5.67,'思廷書院','',{vertical:true,fg:'#2e3333',serif:true},.136)
      }else if(C&&i===5){
        accessCore(e,16.119,4.39,base,h,8,0x999887)
        e.windows(base,h,8,{bay:3.54,margin:.947,dep:.13,openings:[[16.119,20.509,base,h]]})
      }else if(B&&i===2){
        e.panel(.063,e.w-.069,base,h,'terrazza',.051)
        for(let j=0;j<3;j++){
          const left=1.07+j*3.427
          e.panel(left,left+3.035,base,h,[0x76a240,0xabbc4b,0x3b87ac][j],.114)
          for(let n=0;n<8;n++){
            const y=base+(h-base)*n/8
            e.pane(left+.44,left+2.77,y+.27,y+2.77,0xcfcfdf,.151,2)
            e.panel(left+.08,left+3.14,y+.16,y+1.044,'screen',.768)
            e.bar(left,left+3.17,y-.169,y+.121,cream,.909)
          }
        }
        accessCore(e,e.w-4.234,3.648,base,h,8,0x657883)
      }else if(e.w>=12.05){
        museBays(e,base,h,8,label,i)
      }else{
        e.panel(.03,e.w-.03,base,h,'zinc',.052)
        if(e.w>7)e.windows(base,h,8,{bay:3.7,width:.27,height:.47,dep:.17})
      }
    }
    parapet(s,P,h,0xbabbb9,.32,.54)
    museRoof(s,label,h)
    k.flush('Muse '+label+' · staggered vent strips and recessed windows')
  }
  // The olive casements on A cover only part of the recess. B has its
  // own deep street glazing as well as a second wall facing the lawn.
  lobby(s,9,35.74,50.1,10.52,pod,green,3,{
    3:[[.063,3.155],[7.429,13.11],[28.123,35.879],[39.936,49.994]].map(([a,b])=>[a,b,.03,4.811])
  })
  lobby(s,32.1,-19.9,11.43,33.4,pod,green,2,{0:[[0,33.4,.01,4.89]],2:[[0,33.4,.01,4.89]]})
  undercroft(s)
  const terrace=[[-50.06,-52.18],[-50.06,-30.594],[13.583,-30.594],[25.478,-36.095],[26.432,-49.89],[-13.08,-72.581],[-30.37,-52.18]]
  // The soffit line on both sides of 213 and across the lawn in 212
  // puts the outer nosing behind the upper louvres. This is a shared
  // landing with the function rooms, above the dining room ceiling.
  const deck=4.607
  s.base(terrace,4.283,deck,concrete,milk,true)
  s.fill(terrace,'terrazzo',deck+.017,0xddd1ba)
  const play=[[-15.463,-34.947],[-1.207,-34.947],[5.84,-41.416],[.292,-45.38],[4.737,-53.899],[-3.716,-58.481]]
  s.fill(play,'rubber',deck+.049,0xc68475)
  for(const x of [-32.09,-10.464,-2.58,9.241])s.post(x,-31.043,.41,.39,.171,4.326,concrete)
  for(const [x,z] of [[11.81,-31.44],[15.91,-35.98],[5.23,-53.67],[-2.68,-60.23],[-8.38,-62.59],[-14.1,-67.97]])s.post(x,z,.54,.523,-.104,deck,concrete)
  const frontage=edge(s,[-23.944,-30.592],[13.58,-30.592])
  frontage.panel(.15,frontage.w,4.614,5.563,'screen',.053,0x948f91)
  frontage.bar(.13,frontage.w,5.559,5.634,cream,.211)
  frontage.bar(.13,frontage.w,4.199,4.631,milk,.158)
  for(let j=0;j<14;j++)frontage.bar(.321+j*2.836,.397+j*2.836,4.602,5.579,concrete,.151)
  for(const a of [[13.528,-30.61,24.86,-36.08],[11.23,-58.194,-2.417,-66.15]]){
    const f=edge(s,a.slice(0,2),a.slice(2))
    f.panel(0,f.w,4.604,5.589,'screen',.089,0x858686)
    f.bar(0,f.w,5.551,5.629,concrete,.17)
  }
  for(const x of [-12.95,-7.47,1.426,7.19]){
    s.post(x,-31.819,4.726,1.474,deck,5.071,concrete)
    s.patch(x,-31.819,4.627,1.389,'hedge',5.221)
  }
  haiyueting(s)
  for(const [u,w] of [[-6.69,25.38],[23.63,23.17]]){
    s.post(u,28.57,w,1.29,.035,.97,0x52783b)
    s.patch(u,28.57,w,1.29,'hedge',.985)
  }
  k.flush('Muse · recessed green and glass ground floor')
}

export function pebble(s,x,z,y,rx,rz,ry,color,tilt=0,yaw=0,n=10){
  const {k}=s
  let a=null,h0=0
  for(let j=0;j<=6;j++){
    const ang=(j/6-.5)*pi,r=Math.max(.018,Math.cos(ang))
    const h=Math.sin(ang)*ry,ctr=k.point(...s.p(x,z),tilt*h,0,s.angle+yaw)
    const b=k.oval(...ctr,rx*r,rz*r,s.angle+yaw,n)
    if(a)k.sides(a,y+s.y(x,z)+h0,y+s.y(x,z)+h,color,b)
    h0=h;a=b
  }
}
function bunny(s,x,z,r,a,c){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+.14)
  const sitting=r>.6,low=r<.3
  const head=sitting?.915:low?.583:.726,front=sitting?.129:.346
  const ball=(x,z,y,w,d,h,tint=c,lean=0,a=0,n=8)=>pebble(g,x*r,z*r,y*r,w*r,d*r,h*r,tint,lean,a,n)
  ball(0,0,sitting?.415:.344,sitting?.34:.424,.285,sitting?.414:.314,c,.065)
  ball(front,0,head,.232,.216,.224)
  ball(-.329,0,.196,.093,.094,.092,sitting?0x493d39:c)
  ball(front+.207,0,head-.056,.081,.077,.073,0xe4d0bf)
  for(const j of signs){
    const sweep=sitting&&j===1
    const a=sweep?1.242:j*.216
    const u=front+(sweep?-.15:-.049),v=j*(sweep?.213:.099)
    ball(u,v,head+.285,.079,.058,.213,c,sweep?-.946:-.347,a)
    ball(u+.047,v,head+.291,.039,.036,.153,sitting?0xb17555:0xd3b1aa,sweep?-.91:-.347,a,6)
    ball(front+.164,.145*j,head+.05,.032,.024,.031,0x312827,0,0,6)
    ball(.163,.151*j,.106,.184,.109,.086)
    ball(.237,.209*j,sitting?.543:.197,.078,.065,sitting?.222:.117,c,sitting?-.122:0)
  }
}
function museGarden(k){
  const g=site(k,museFrame),s=site(k,museFrame,82.10)
  g.patch(-3.4,-4.7,91.82,77.94,'honey',.103)
  g.patch(-29,-17.33,37.21,36,'sand',.127)
  g.patch(41.11,-3.42,20.82,97.92,'honey',.111)
  g.patch(11.19,49.36,83.72,11.04,'honey',.13)
  g.patch(-15,-62,95.22,60,'honey',.081)
  const r=[[-60,-86.14],[-25,-91.64],[6.51,-89.78],[23.26,-76.18],[39.81,-44.27],[50.49,-43.05],[49.91,-1.31],[35,-7.11],[-16,-40.6]]
  g.fill(r,'honey',.122)
  northPlaza(k)
  // The avenue and the service-centre forecourt are laid out together
  // in northPlaza, along the two different axes of the paving.
  for(const [u,v,r] of [[47.831,39.23,4.18],[47.912,45.817,3.82],[-37.87,-68.07,3.4]])g.tree(u,v,r,.41)
  court(s,g,pebble,bunny)
  portico(s,pebble)
  g.patch(9,26.821,5.93,7.59,'sand',.195)
  g.patch(9,28.88,5.82,.211,'ash',.219)
  k.passage('Muse south block approach',s.q(9,29.51,.19),s.q(9,23.46,.19),s.q(9,18,.16))
  k.flush('Muse · southern entrance')
}

export function gardenColleges(k,items){
  k.art.area('Muse')
  museTowers(k,site(k,museFrame,82.1),items)
  museGarden(k)
  k.art.area('Harmonia')
  harmonia(k)
}

function harmonia(k){
  const g=site(k,harmoniaFrame),a=site(k,harmoniaFrame,79.2),c=site(k,harmoniaFrame,82.2)
  const lower=room(c,-1.837,10.844),upper=room(c,-2.379,17.691)
  harmoniaWings(a,c)
  harmoniaFront(a)
  lobby(a,23.131,1.562,17.787,13.116,3.146,stone,0)
  const B=edge(a,[14.211,8.112],[14.211,35.513])
  B.bar(.001,16.973,-.279,3.158,red,.245,-.236)
  B.bar(16.971,B.w,2.698,3.139,red,.351,-.279)
  B.bar(25.272,27.364,-.214,2.792,red,.236,-.139)
  B.panel(.012,16.927,.302,3.789,0x862e29,.065)
  for(let j=0;j<6;j++){
    const a=.133+3.169*j
    if(a<16.971)B.panel(a,a+.031,.201,3.808,0x672420,.079)
  }
  B.bar(.916,5.249,1.063,3.139,0xcdddc2,.172,.127)
  B.panel(1.104,5.073,1.191,2.942,0x447b98,.335)
  for(let j=0;j<3;j++)B.panel(1.194+j*1.31,2.262+j*1.31,1.232,2.442,0xb9d1cd,.368)
  for(let j=0;j<3;j++){
    a.post(13.865,29.202+j*.672,.724,.59,.056,.865,0x49756a,0xc6e1da)
    a.post(13.606,29.202+j*.672,.104,.43,.767,1.163,0x518c78)
  }
  a.post(23.122,21.439,17.856,27.118,2.969,3.161,0xbaafa8,0xa09d91,0,true)
  a.post(32.174,21.653,.266,27.046,-.119,3.158,cream)
  a.post(21.167,35.166,14.354,.262,-.163,3.019,stone)
  for(const z of [10.821,17.112,23.592,30.263]){
    a.post(8.891,z,.761,.751,.156,7.74,cream)
    a.post(8.934,z,.818,.826,.123,.714,0x7d7371)
  }
  for(const x of [9.182,12.958,22.454,29.064]){
    a.post(x,-4.343,.712,.733,.127,4.136,cream)
    a.post(x,31.644,.803,.762,.084,7.844,cream)
  }
  for(const x of [13.294,21.463,29.669])a.post(x,36.442,1.045,1.051,-.187,7.919,cream)
  harmoniaCourt(lower)
  k.art.area('Harmonia forecourt')
  lobby(upper,19.431,57.206,14.227,7.862,3.824,stone,1,{2:[[0,7.862,0,4]]})
  lobby(upper,12.13,81.442,18.781,8.811,3.821,red,3)
  upper.post(22.643,70.492,8.504,7.598,-2.84,.132,concrete)
  upper.patch(22.643,70.492,8.482,7.587,'ash',.169,0xe7ecf2)
  upper.patch(24.42,70.41,.13,7.497,'louver',.182)
  upper.patch(18.418,71.236,1.861,2.786,'ash',.158)
  k.passage('Harmonia · upper terrace doorway',upper.q(26.055,67.07,.169),upper.q(23.43,67.07,.169),upper.q(18.588,71.226,.158))
  // D has open ground-level corners at both ends of the glazed foyer.
  for(const z of [70.973,78.781])for(const x of [9.666,15.429,21.197,26.98,32.436]){
    if(x>23)continue
    c.post(x,z,.562,.552,-.323,3.693,cream)
    c.post(x,z,.64,.653,.098,.522,0xa7a59c)
  }
  for(const x of [25.426,32.118])for(const z of [82.521,87.893,93.213,98.545,103.861]){
    c.post(x,z,.708,.662,-.451,3.769,cream)
    c.post(x,z,.747,.706,.097,.464,0x727375)
  }
  for(const x of [-1.146,5.517,13.207,18.871,22.821]){
    for(const z of [93.287,104.011])c.post(x,z,.656,.664,-.471,3.68,cream)
  }
  c.patch(5.491,87.108,53.471,38.244,'ash',.133,0xd6d7dc)
  c.patch(-21.432,72.117,36.416,22.46,'ash',.121,0xd6d7dc)
  for(const x of [-21.885,-12.251,-4.668])c.bench(x,39.557,pi)
  // Stair from the main road to the lower plaza.
  stair(a,-27.63,-24.87,.158,2.054,5.12,10.68,pi,0x9c9996)
  a.post(-35.55,-24.87,5.68,11.14,-.2,2.21,0x847f75,0xc8beae)
  a.patch(-35.55,-24.87,5.6,11.08,'harmoniaStone',2.23)
  a.rail([-38.31,-30.28],[-32.76,-30.28],2.22,1.081)
  a.rail([-38.31,-19.45],[-32.76,-19.45],2.22,1.081)
  // The other flight is tucked along B. A planted strip and the solid
  // roof of the restaurant separate the two ground levels.
  // A flight set back between the red wall and the high columns, as
  // seen beyond the playing surface in the college's sports photo.
  stair(a,11.812,15.623,.17,3,7.168,2.899,pi/2,0xa3483f)
  c.post(11.824,30.062,4.413,14.636,-3.133,.128,red,stone)
  c.patch(11.823,30.068,4.411,14.643,'ash',.176)
  c.rail([9.684,23.118],[9.684,36.291],.138,1.078,metal)
  c.rail([13.956,22.903],[13.956,25.075],.138,1.081,metal)
  c.rail([13.956,27.147],[13.956,36.553],.138,1.081,metal)
  a.panel([10.361,15.363],[10.361,22.926],.028,.373,'redBrick')
  a.panel([9.613,22.998],[9.613,36.927],.24,3.098,'redBrick')
  k.passage('Harmonia · A to the steps in B',a.q(-6.754,-30.641,.169),a.q(-6.69,-24.709,.164),
    a.q(1.527,-24.713,.166),a.q(1.561,1.186,.185),a.q(2.033,11.632,.18),
    a.q(7.111,13.411,.177),a.q(11.801,14.038,.188))
  k.passage('Harmonia · upper landing to C',c.q(11.815,40.486,.17),c.q(.259,40.486,.184),
    c.q(.232,47.188,.18),c.q(-4.047,55.173,.184),c.q(-17.716,55.642,.184),c.q(-22.067,56.039,.197))
  k.passage('Harmonia · inside B to the terrace',a.q(11.801,14.038,.188),a.q(11.81,15.757,.346),
    c.q(11.815,22.971,.183),c.q(11.815,36.96,.184),c.q(11.815,40.486,.17))
  a.post(-2.853,41.424,63.943,9.472,2.953,3.134,0x9b9a91,0xb8b3a6,0,true)
  a.patch(-2.853,41.417,63.813,9.387,'ash',3.161)
  for(const [x,X] of [[-35.634,9.589],[14.128,29.014]])a.rail([x,36.718],[X,36.718],3.129,1.086)
  for(const [x,X] of [[-36.493,-20.213],[8.154,26.931]]){
    a.post((x+X)/2,43.295,X-x,10.338,-.603,2.934,red,stone)
  }
  // Run the slab to the last post of the covered walk, above the
  // change of level under B's south edge.
  c.post(30.285,39.624,7.946,9.517,-3.207,.106,stone)
  c.patch(30.279,39.626,7.929,9.494,'ash',.135)
  a.post(11.81,15.401,2.998,.478,-.316,.159,0x87867f)
  a.patch(-27.269,17.081,7.061,33.253,'sand',.156)
  k.flush('Harmonia · first and second terraces')
  harmoniaD(upper)
  harmoniaB(c)
  harmoniaGarden(a)
  haroma(a)
}
