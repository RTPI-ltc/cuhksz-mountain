// Run Run Shaw International Conference Centre, transverse house (VR 143).
// z is measured along the auditorium, decreasing towards the red curtain.
// Sizes and row/aisle positions follow the public plan. The 2023 finish,
// apron, lighting plot and upholstery use the later stage panorama.
import {edge,metal,frame,milk} from './envelope.js'
import {beam,column} from './spatial.js'
import {pi,signs} from './site.js'
import {room,white} from './community-rooms.js'
import {theatre} from './theatre-seating.js'
import {deck,flight,pair} from './shaw-room.js'
import {batten,flood} from './shaw-lights.js'
export {shawMusic} from './shaw-music.js'

const bronze=0xb97944,oak=0xbe9267,light=0xf8d5a2,coal=0x211d23
const wine=0x9e1322,blue=0x123989
const half=13.759,back=15.371,apron=-13.081,lip=-14.315,stage=.998
const base=.021,upper=5.4,rear=1.3,loft=9.656,aisle=5.289,balcony=5.523
const middle=5.058,foyer=0xdcdad5

// Ground level has two straight sound locks. On the upper level the
// passage turns west, with a short riser at right angles to the longer
// stair. These landings are the links to the rear doors on each tier.
function approaches(s){
  const {post,k,q}=s
  deck(s,-20.251,9.315,-41.002,-34.17,.015,foyer,.343,'porcelain')
  for(const [u,w] of [[-6.036,.254],[-3.38,.263],[6.731,.194],[9.293,.169]]){
    post(u,-37.476,w,6.024,-.008,5.217,foyer)
    const f=edge(s,[u,-40.294],[u,-34.327])
    for(const m of signs)f.panel(0,f.w,.147,4.671,'shawVein',m*(w/2+.01))
  }
  for(const [a,b] of [[-20.379,-5.763],[-3.601,7.003],[8.997,9.363]])
    post((a+b)/2,-34.614,b-a,.23,-.136,5.102,foyer)
  for(const [x,id] of [[-4.712,'middle'],[8,'front']]){
    post(x,-37.374,2.539,5.943,3.415,3.764,foyer,white,0,true)
    for(const z of [-35.227,-37.244,-39.609]){
      post(x,z,1.311,.102,3.34,3.428,milk,milk,0,true)
      s.diffuser(x,z,3.324,1.321,.112,3.789,3.507,1.079)
    }
    for(const m of signs)post(x+1.121*m,-37.32,.095,5.707,.012,.124,0x5c5249)
    k.passage('Shaw house · '+id+' sound lock',q(x,id==='middle'?-36.898:-36.901,.013),
      q(x,-39.284,.016),q(x,-40.942,base),
      q(id==='middle'?-middle:8,-41.863,base))
  }
  deck(s,-14.38,.922,-40.592,-34.214,upper,foyer,.412,'porcelain')
  deck(s,.914,9.7,-40.52,-34.211,upper,foyer,.431,'porcelain')
  post(-8.166,-36.221,.182,4.19,upper,11.137,foyer)
  post(-11.338,-38.431,6.289,.19,upper,11.137,foyer)
  post(-12.279,-38.311,1.737,.091,upper,upper+2.581,0x63554c)
  post(-12.29,-38.22,.093,.114,upper+.87,upper+1.442,metal)
  post(.792,-37.501,.213,6.197,upper,11.121,foyer)
  post(-3.361,-37.333,.218,3.342,upper,11.143,foyer)
  post(-1.533,-34.361,4.076,.217,upper,11.984,foyer)
  post(-7.813,-37.341,.149,1.89,upper,upper+1.034,milk)
  deck(s,-20.367,-16.892,-43.172,-38.619,7,foyer,.434,'porcelain')
  flight(s,-14.378,-39.524,pi,1.731,2.522,upper,7,10,foyer,'porcelain',true)
  post(-18.559,-38.538,3.729,.157,5.436,12.726,foyer)
  post(-15.75,-38.51,2.842,.177,5.418,12.723,foyer)
  post(-16.773,-40.43,2.607,.255,6.986,12.717,foyer)
  post(-19.05,-40.43,2.111,.256,9.568,12.727,foyer,milk,0,true)
  post(-17.85,-43.938,.237,7.399,6.963,13.391,foyer)
  pair(s,'Shaw upper stair',-19.05,-40.427,0,1.921,2.587,7,{vision:true,lit:true})
  flight(s,-19.05,-43.1,-pi/2,2.079,4.48,7,loft,16,foyer,'porcelain',true)
  deck(s,-20.417,-15.368,-68.983,-47.553,loft,oak,.402,'maple')
  deck(s,-17.917,-15.338,-47.643,-40.431,loft,foyer,.417,'porcelain')
  for(const [a,b] of [[-17.898,-15.294],[-20.514,-20.008]])
    post((a+b)/2,-48.208,b-a,.217,loft,14.384,foyer)
  post(-18.865,-54.767,2.782,4.902,loft,14.556,foyer)
  post(-17.411,-54.755,.17,4.9,loft,loft+2.466,0x363331)
  for(const y of [10.201,13.474])post(-12.796,-37.472,15.007,5.805,y,y+.231,foyer,milk,0,true)
  post(-18.058,-54.683,4.573,27.799,14.157,14.579,foyer,milk,0,true)
  // Visible fixtures also describe the turns without arrows or labels.
  for(const [x,z,h] of [[-6.987,-36.067,10.182],[-11.795,-39.469,10.182],
    [-15.159,-39.588,10.182],[-18.163,-39.558,10.182],[-18.951,-43.327,14.132],
    [-18.921,-48.447,14.132],[-17.008,-51.106,14.132],[-17.008,-58.428,14.132]]){
    post(x,z,.671,.552,h-.051,h+.037,white,white,0,true)
    s.diffuser(x,z,h-.072,.673,.562,5.426,6.371,1.409)
  }
  k.passage('Shaw house · upper return',q(-7.063,-35.319,upper),q(-7.063,-39.526,upper),
    q(-11.548,-39.526,upper),q(-14.326,-39.526,upper),q(-16.924,-39.526,7),
    q(-19.05,-39.526,7),q(-19.05,-41.985,7),q(-19.05,-43.146,7),
    q(-19.05,-47.598,loft),q(-19.05,-51.1,loft),q(-17.399,-51.1,loft),
    q(-15.371,-51.1,loft),q(-14.581,-51.1,loft))
  // A second, lower stair on the same axis connects the rear cross aisle.
  deck(s,-20.378,-15.392,-44.169,-40.328,.016,foyer,.386,'porcelain')
  flight(s,-19.05,-44.148,-pi/2,2.047,2.124,.016,rear,8,foyer,'porcelain',true)
  deck(s,-20.368,-15.341,-68.971,-46.269,rear,oak,.436,'maple')
  deck(s,-17.975,-15.383,-46.281,-44.122,.016,foyer,.423,'porcelain')
  post(-17.994,-45.301,.186,2.742,0,1.31,foyer)
  post(-18.893,-54.75,2.744,4.668,rear,5.24,foyer)
  post(-17.416,-54.758,.215,4.691,rear,rear+2.37,0x423d38)
  post(-17.838,-54.726,5.048,28.072,5.103,5.47,foyer,milk,0,true)
  for(const z of [-42.03,-46.157,-49.163,-51.159,-56.997,-60.372,-64.175]){
    post(-18.263,z,1.238,.134,5.012,5.091,milk,milk,0,true)
    s.diffuser(-18.263,z,4.987,1.24,.137,5.704,5.322,1.253)
  }
  k.passage('Shaw house · two rear stalls doors',q(-14.64,-51.1,rear),
    q(-16.431,-51.1,rear),q(-16.447,-54.75,rear),q(-16.431,-58.4,rear),q(-14.64,-58.4,rear))
  k.flush('Shaw centre · sound locks, upper return and back stairs')
}

// In the stage view a run of blue backs breaks the red row just off
// centre. Lists run from the north wall towards the foyer. Outside the
// legible front rows the two colours follow the observed density only.
const covers=[
  ['rrrrbrrb','rrbbbbrrrbrrbrrrb','rbbrrrr'],
  ['rrrrrrbbr','brrrrbbrbrrrrrbb','brrrbbrrr'],
  ['rrrrbrrrbb','rrrbbrrrrrrbbbbrr','rrbbrrrbrr'],
  ['rrbrrrrrrbr','rbrrrbrbbrrrrrbr','rrrbrrrrrbr'],
  ['rrrbrrrrbbbr','rrrrbbrrrrrrrbrrr','brrrrrbrrrrr'],
  ['rrrrrbrrrrrb','rrrrrrrrrbbbrrrr','rbbrrrrrrbbr'],
  ['rrrrbrrbrrrb','rrrbrbrbbrrrrrrrb','rrrbrrrbbbrr'],
  ['rrrrbrrrrrrr','rrrbrrrrrrrrrrrr','bbrrrbbrrrrr'],
  ['rrbbrrrbrrrr','rrrrbrrrrbrrrrrrr','rrbrrrrrbrrr']
]
const lowSeries=Array.from({length:24},(_,j)=>{
  const z=-10.856+1.05*j+(j>=15?1.348:0)
  const h=j>=15?.1+.15*(j-15):base,n=Math.min(8+j,12)
  return {z,h,n,N:j>=22?32-j:j<15?17-j%2:16+j%2,r:j? n:7}
})
const highSeries=Array.from({length:12},(_,j)=>({
  z:2.014+1.05*j,h:Math.min(loft,6.081+j*.325),n:11,N:j===11?10:17+j%2,r:j<2?9:11
}))

function rows(s,panes){
  const {post,patch,k,q}=s
  const chairs=theatre(s,'Shaw auditorium','house')
  const balconyFront=.694,low=lowSeries[15].z-.525
  deck(s,-half,half,apron-.029,low,base,oak,.263,'rakedOak')
  for(const [list,high] of [[lowSeries,false],[highSeries,true]]){
    const u=high?balcony:aisle
    for(const [j,{z,h,n,N,r}] of list.entries()){
      const place=(x,count,i,yaw=0)=>{
        const pattern=high?null:covers[j]?.[i]
        const colours=Array.from({length:count},(_,k)=>{
          const dark=pattern?pattern[k]==='b':Math.abs(Math.sin(k*56.31+j*16.52+i*12.116+(high?13.924:0))*47515.575%1)<.273
          return dark?blue:wine
        })
        chairs.row(x,z-(x?.105:0),h,colours,yaw)
      }
      const start=high?6.706:6.161
      place(0,N,1)
      place(-start-(n-1)*.275,n,0,.046)
      place(start+(r-1)*.275,r,2,-.046)
      if(!high&&j<15)continue
      const v=z-.525,b=j?list[j-1].h:5.466
      const nose=high?(j?.481:.581):.021
      if(high){
        // Keep a solid fascia in front of the rising seats. Two treads
        // per tier (four at the front) take the rise in the clear aisles.
        for(const [a,B] of [[-half,-u-.637],[-u+.637,u-.637],[u+.637,half]]){
          post((a+B)/2,z,B-a,1.05,5.201,h-.022,0xaa7950,oak,0,true)
          patch((a+B)/2,z,B-a,1.049,'maple',h)
        }
        for(const m of signs){
          flight(s,m*u,v,pi/2,1.279,nose,b,h,j?2:4)
          deck(s,m*u-.639,m*u+.639,v+nose,v+1.05,h)
          patch(m*u,v+.143,.726,.039,0xe8ca88,b+.009+(h-b)/(j?2:4))
        }
      }else{
        deck(s,-half,half,v,v+1.051,h,oak,.341,'rakedOak')
        for(const m of signs){
          patch(m*u,v+.049,.953,.036,0xefcc8e,h+.014)
          post(m*(u+.452),v+.038,.037,.042,h-.087,h-.048,0xfff0bf)
        }
      }
    }
  }
  const start=highSeries[0].z-.525,last=highSeries.at(-1).z+.525
  deck(s,-half,half,lowSeries.at(-1).z+.525,back,rear)
  deck(s,-half,half,last,back,loft)
  deck(s,-half,half,balconyFront,start,5.466)
  // Balcony rail, gallery face and the bank of black fixtures below.
  post(0,7.991,half*2,14.709,4.238,4.481,0xad7144,light,0,true)
  post(0,.754,half*2,.262,4.369,6.172,0xbb7946,light,0,true)
  s.panel([-half,.606],[half,.606],4.392,5.971,'maple',0xeb9155)
  for(const y of [4.428,4.964,5.213,5.981,6.139])
    post(0,.551,half*2,.124,y,y+.047,y>5.88?light:0x865231)
  for(let i=0;i<20;i++)post(-13.173+1.349*i,.761,.051,.059,6.161,6.841,metal)
  post(0,.752,half*2,.072,6.786,6.847,0xf5d19c)
  for(let i=0;i<10;i++){
    const x=-13.681+i*2.735
    panes.push([q(x,.755,6.119),q(x+2.713,.755,6.119),q(x+2.713,.755,6.773),q(x,.755,6.773)])
  }
  for(const x of [-9.43,-7.116,-5.018,-2.575,-1.454,1.452,2.477,5.037,7.132,9.477]){
    flood(s,x,.473,5.724,pi)
    post(x,.255,.481,.294,5.204,5.504,coal)
  }
  for(const x of [-11.466,-6.978,-3.948,0,3.948,6.978,11.466])for(const z of [2.13,5.812,10.677,14.113]){
    column(s,x,z,.129,4.144,4.232,frame,8)
    column(s,x,z,.082,4.119,4.151,milk,8)
    s.diffuser(x,z,4.098,.112,.122,4.257,5.036,.885)
  }
  chairs.finish()
  k.passage('Shaw house · cross aisle',q(12.887,middle,base),q(9.533,middle,base),q(aisle,middle,base),
    q(0,middle,base),q(-aisle,middle,base),q(-12.892,middle,base))
  k.passage('Shaw house · towards the apron',q(aisle,middle,base),q(aisle,-2.776,base),
    q(aisle,-8.144,base),q(aisle,-11.894,base),q(8.173,-11.894,base))
  k.passage('Shaw house · aisle to the foyer',q(12.887,-8,base),q(11.658,-10.128,base),
    q(10.716,-11.718,base),q(8.173,-11.894,base))
  for(const m of signs){
    const suffix=m>0?'south':'north'
    k.passage('Shaw house · stalls '+suffix,q(m*aisle,middle,base),
      ...lowSeries.slice(15).map(({z,h})=>q(m*aisle,z,h)),q(m*aisle,14.64,rear),q(m*3.65,14.64,rear))
    k.passage('Shaw house · balcony '+suffix,q(m*3.65,14.581,loft),q(m*balcony,14.581,loft),
      ...highSeries.slice().reverse().map(({z,h})=>q(m*balcony,z+.094,h)),q(m*balcony,1.202,5.466))
  }
  k.passage('Shaw house · behind the rail',q(balcony,1.202,5.466),q(0,1.202,5.466),q(-balcony,1.202,5.466))
  k.flush('Shaw house · two tiers, lighting ports and front balcony')
}

function stageHouse(s){
  const {k,post,patch,q}=s
  // The white alignment strip divides the sprung dark boards from the
  // pale apron. Two short flights rise from the transverse front aisle.
  const side=8.173,nose=-13.63,w=2.027
  deck(s,-10.226,10.226,-27.951,lip,stage,coal,1.157,'darkBoards')
  deck(s,-7.141,7.141,lip,nose,stage,oak,1.106,'rakedOak')
  post(0,nose-.032,14.282,.114,.021,stage-.047,0xad7546)
  patch(0,lip+.018,20.157,.123,0xffeed4,stage+.011)
  patch(.251,lip+.027,.054,.097,0x2f6089,stage+.021)
  deck(s,-half,half,nose-.145,apron+.013,.019,oak,.311,'shawMaple')
  for(const m of signs){
    const x=side*m
    flight(s,x,-12.141,-pi/2,w,2.17,base,stage,6)
    const start=m*9.175,end=m*9.924
    deck(s,Math.min(start,end),Math.max(start,end),lip,nose,stage,oak,1.073,'shawMaple')
    post(m*9.182,-13.957,.074,.88,.026,stage,light)
    for(const v of [-1,1]){
      beam(k,q(x+v*1.012,-12.127,.087),q(x+v*1.012,lip,stage+.021),.058,.092,light)
    }
    for(let i=0;i<6;i++){
      const u=(.733+i*1.154)*m
      column(s,u,-13.779,.074,stage-.013,stage+.012,metal,8)
      column(s,u,-13.779,.045,stage+.012,stage+.021,0xf8f0d5,8)
    }
    k.passage('Shaw house · '+(m>0?'near':'far')+' stage steps',
      q(x,-11.894,base),q(x,-12.148,base),q(x,lip,stage),
      q(x,-14.796,stage),q(.019,-14.794,stage),q(.019,-18.344,stage),q(.019,-23.872,stage))
  }
  const proscenium=-16.392,cloth=-26.771
  post(0,-27.941,24.649,.471,.19,18.734,coal)
  post(0,-21.982,25.014,11.443,15.771,16.136,coal,coal,0,true)
  for(const m of signs){
    post(m*11.892,-21.923,3.432,11.96,stage-.018,16.133,0x151419)
    for(let j=0;j<4;j++){
      post(m*10.44,-17.56-2.373*j,.96,.52,stage,14.486,0x211b23)
      post(m*9.916,-17.237-2.373*j,.369,.34,stage,14.457,0x111016)
    }
    post(m*11.641,proscenium,4.394,.378,stage-.027,14.7,0x1a1417)
    for(let j=0;j<9;j++){
      const u=(9.051+j*.086)*m
      post(u,proscenium+.236+.071*Math.cos(j*2.353),.119,.16,stage,12.211,j%3?0x64101b:0x981423)
    }
    for(let i=0;i<8;i++)post(m*(9.681+.028*i),proscenium-.571,.551,.671,10.197-i*.48,10.647-i*.48,coal)
  }
  // Pleats are actual geometry so the curtain remains modelled obliquely.
  const hem=(j,h)=>q(-10.081+.138*j,cloth+.084*Math.cos(1.988*j),h)
  for(let i=0;i<146;i++){
    const c=[0x70111a,0x721019,0x6f1018,0x7b0f19][i%4]
    k.quad(hem(i,.977),hem(i+1,.977),hem(i+1,12.522),hem(i,12.522),c)
  }
  for(const z of [-25.982,-22.431,-19.386]){
    post(0,z,20.588,.376,8.979,15.888,0x111016,0x14121a,0,true)
    batten(s,0,z+.421,18.812,9.179,12)
  }
  post(0,proscenium+.57,19.209,.094,10.078,13.068,0x691421)
  post(0,proscenium,19.531,.658,9.682,14.613,0x190f13,0x211a1d,0,true)
  for(let i=0;i<95;i++)post(-9.403+.198*i,proscenium+.414,.207,.168,9.907,12.441,i%2?0x851825:0x6b1320)
  batten(s,0,-15.957,18.724,9.793,19)
  for(let i=-5;i<=5;i++){
    post(i*1.097-.15,-26.017,.521,.382,.991,1.217,0x1b171a)
    beam(k,q(i*1.097-.15,-26.082,1.148),q(i*1.097-.15,-26.273,1.394),.446,.299,coal)
  }
  k.flush('Shaw centre · apron, floor lights, wings and red backcloth')
}

function houseWalls(s){
  const {post,k,q}=s
  // Two pairs behind the abbreviated rows on each level.
  for(const [a,b] of [[-half,-4.649],[-2.651,2.651],[4.649,half]]){
    post((a+b)/2,back,b-a,.266,.019,14.948,oak)
    s.panel([b,back-.149],[a,back-.149],.018,14.632,'acousticOak',0xe2a582)
  }
  for(const m of signs){
    const label=m===1?'south':'north',x=3.65*m
    post(x,back,2.03,.259,3.812,9.655,oak,oak,0,true)
    post(x,back,2.03,.259,12.18,14.622,oak,oak,0,true)
    pair(s,'Shaw stalls '+label,x,back,pi,2.003,2.531,rear,{lit:true,colour:0x764534})
    pair(s,'Shaw balcony '+label,x,back,pi,2.003,2.538,loft,{lit:true,colour:0x794737})
    // Fenestration of the front-of-house control positions.
    post(m*8.42,back-.148,3.137,.118,10.023,11.279,0x483638)
    for(let j=-2;j<=2;j++)post(m*8.42+j*.594,back-.229,.568,.055,10.109,11.208,0x302e34)
    const X=half*m
    const f=edge(s,[X,-9.745],[X,back+.035])
    for(const [z,Z] of [[-9.745,-9.031],[-6.972,3.668],[5.754,back+.035]]){
      const a=z+9.745,b=Z+9.745
      f.bar(a,b,.006,4.893,0xb87243,.354,m>0?-.35:.0)
      f.panel(a,b,.017,4.879,'diffuserWood',m*.016,0xd38162)
    }
    for(const [z,id] of [[-8,'front'],[4.712,'middle']]){
      post(X,z,.359,2.101,2.884,4.953,oak,oak,0,true)
      pair(s,'Shaw '+label+' '+id,X,z,m*pi/2,2.053,2.896,base,{lit:true,colour:0x8e5939,into:-1})
    }
    // Side reflectors are suspended over the lateral aisle. At the
    // proscenium they splay inward to a narrow, light-coloured return.
    post(13.071*m,2.767,1.676,25.268,4.76,14.717,light,light,0,true)
    s.panel([12.222*m,-9.865],[12.222*m,15.372],4.852,14.622,'houseFlutes')
    for(let j=0;j<107;j++)post(12.189*m,-9.712+j*.235,.025,.027,4.832,14.568,0xb77c49)
    post(12.228*m,2.571,.133,25.032,4.717,4.871,0xffdfa3)
    for(const z of [-9.67,-8.819,-4.991,-4.216,2.822,8.27,12.415])
      flood(s,13.413*m,z,4.118,m*pi/2)
    for(const z of [-3.962,1.917,8.831])flood(s,12.01*m,z,11.71,m*pi/2)
    const end=edge(s,[X,-9.747],[9.849*m,-14.342])
    end.bar(0,end.w,.007,14.519,light,.342,m<0?-.342:.0)
    end.panel(0,end.w,.072,14.411,'houseFlutes',m*-.027)
    post(9.961*m,-15.313,.261,2.166,stage-.393,14.5,light)
    post(9.808*m,-15.139,.05,.872,1.414,3.266,0xe4e3db)
    // Two screens at different heights on each side. Both are dark
    // in the opening panorama. The lower one follows the splayed wall.
    post(12.057*m,-7.874,.173,2.482,7.632,10.122,0x3a2921)
    post(11.983*m,-7.874,.067,2.392,7.708,10.032,0x25222a)
    post(12.419*m,-9.928,.782,.133,8.36,11.211,0x4a2c1b)
    end.bar(.119,4.802,1.931,4.557,0x352321,.087,m*-.154)
    end.panel(.196,4.727,2.007,4.481,0x28232a,m*-.196)
    for(const z of [-8,4.716])post(13.48*m,z,.129,.446,3.397,3.548,0x286744)
  }
  for(const y of [1.773,10.124]){
    post(0,back-.148,4.938,.121,y,y+1.441,0x554336)
    for(let j=-3;j<4;j++)post(j*.674,back-.247,.641,.062,y+.069,y+1.378,0x26252d)
  }
  k.flush('Shaw centre · splayed reflectors, projection windows and screens')
}

function canopy(s){
  const {post,k}=s
  const H=14.293
  post(0,-.196,27.291,31.517,H+.176,H+.457,coal,coal,0,true)
  for(const [a,b] of [[-16.013,-11.924],[-10.518,15.406]]){
    post(0,(a+b)/2,24.271,b-a,H-.087,H+.217,0xd9966a,0xd8a374,0,true)
    for(let z=a+1.166;z<b-.546;z+=3.536)for(let i=-5;i<=5;i++){
      const x=i*2.016
      column(s,x,z,.103,H-.123,H-.072,frame,8)
      column(s,x,z,.059,H-.147,H-.122,milk,8)
      s.diffuser(x,z,H-.153,.114,.111,4.932,13.993,.463)
      k.art.batten(s.q(x,z,H-.187),.085,s.angle,1.171,2.242)
    }
    for(const m of signs)for(let i=0;i<7;i++){
      const z=-8.007+i*3.609
      post(11.649*m,z,.232,.571,H-.171,H-.08,white,white,0,true)
      s.diffuser(11.648*m,z,H-.181,.234,.568,3.531,12.863,1.531)
      k.art.batten(s.q(11.648*m,z,H-.197),.249,s.angle,.877,2.486)
    }
  }
  batten(s,0,-11.267,20.032,H-.072,17,true)
  k.flush('Shaw centre · proscenium lighting bridge and ceiling')
}

export function shawAuditorium(hall,panes){
  hall.k.art.area('Shaw centre · auditorium',.308)
  approaches(hall)
  const s=room(hall,0,-54.75,pi/2)
  rows(s,panes)
  houseWalls(s)
  stageHouse(s)
  canopy(s)
}
