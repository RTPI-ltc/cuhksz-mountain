// Seat colours and acoustic treatment follow the stage views in VR 143
// and 144. The exact row widths and circulation behind them are inferred.
import {edge,frame,milk,metal,concrete,parapet} from './envelope.js'
import {beam} from './spatial.js'
import {pi,signs,rectCorners} from './site.js'
import {room,white,partition} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {plaque} from './meeting-boards.js'
import {theatre} from './theatre-seating.js'

const bronze=0xb97944,oak=0xbe9267,light=0xf8d5a2,coal=0x211d23
const wine=0xb52838,blue=0x1d47ac,eggshell=0xeae2cf
const upper=5.972,stalls=1.656,loft=8.948
const mid=711.474,right=727.414,left=695.534,half=15.94,back=-67.258
const screen=-95.797,stage=1.047,apron=-78.691,front=5.553
const lowDoor=[697.298,713.498],highDoor=[702.629,711.186]

function deck(s,a,b,z,Z,h,c=oak,d=.286,key='maple',tint=0xffffff){
  const x=(a+b)/2,v=(z+Z)/2,w=b-a,dep=Z-z
  s.post(x,v,w,dep,h-d,h-.014,c,c,0,true)
  s.patch(x,v,w-.006,dep-.004,key,h,tint)
}

function flight(s,x,z,a,w,d,b,h,n,c=bronze,key='maple',rails=false){
  // The run is along +x in this frame.
  const t=room(s,x,z,a),{post,patch,k,q}=t
  const size=d/n
  for(let i=0;i<n;i++){
    const v=(i+.5)*size,y=b+(i+1)*(h-b)/n
    post(v,0,size+.007,w,y-.353,y-.012,c,c,0,true)
    patch(v,0,size+.003,w-.004,key,y)
    patch(v-size*.38,0,.034,w-.046,0x997244,y+.004)
  }
  if(rails)for(const m of signs){
    const u=(w/2-.043)*m
    for(let j=0;j<=5;j++){
      const y=b+(h-b)*j/5
      post(d*j/5,u,.058,.057,y-.164,y+1.031,frame)
    }
    for(const v of [.337,.641,1.028])
      beam(k,q(0,u,b+v),q(d,u,h+v),.066,.061,v>1?bronze:frame)
  }
}

function frameDoor(s,x,z,w,h,b){
  for(const m of signs){
    const v=x+m*(w/2-.044)
    s.post(v,z,.084,.271,b,b+h,0x4b3532)
    s.post(v,z+(x<693?.262:.491),.077,x<693?.401:.832,b,b+h-.066,0x784732)
    s.post(v-.04*m,z+(x<693?.389:.811),.076,.046,b+.711,b+1.132,metal)
  }
  s.post(x,z,w,.276,b+h-.126,b+h,0x51382d)
  exitLight(edge(s,[x+1,z-.17],[x-1,z-.17]),1,b+h+.171)
}
function exitLight(e,x,y){
  e.bar(x-.242,x+.242,y-.118,y+.119,frame,.167,-.031)
  e.panel(x-.207,x+.207,y-.088,y+.09,0x339855,.149)
  e.sign(x-.188,x+.184,y-.063,y+.063,'安全出口','',{fg:'#f9fff5'},.167)
}

function backStairs(s){
  const {k,q,post}=s
  deck(s,692.745,730.627,back,-63.497,upper,white,.326,'porcelain')
  for(let j=0;j<2;j++){
    const x=lowDoor[j]
    flight(s,x,-63.789,-pi/2,2.338,3.21,.001,stalls,10)
    deck(s,x-1.176,x+1.176,back-.136,-66.988,stalls)
    for(const m of signs)post(x+1.246*m,-65.342,.176,3.753,-.093,upper-.233,oak)
    k.passage('Shaw auditorium · rear stalls entrance',
      q(x,-61.199,.009),q(x,-63.772,.008),q(x,-67.043,stalls),q(x,-68.132,stalls))
  }
  // Across the return landing, the balcony and stalls have independent
  // entrances. Rise to the higher tier behind the foyer crest wall.
  for(const [x,m,u] of [[695.812,1,highDoor[0]],[717.529,-1,highDoor[1]]]){
    const X=x+.812*m,v=-65.09,d=4.836
    flight(s,X,v,m>0?0:pi,2.477,d,upper,loft,17,white,'porcelain',true)
    const L=X+d*m,R=u+m*1.175
    deck(s,Math.min(L,R),Math.max(L,R),back-.108,-63.714,loft,milk,.382,'porcelain')
    post(u,v+1.391,2.309,.134,upper,loft+1.136,white)
    post(R,v,.131,3.246,upper,loft+1.169,white)
    k.passage('Shaw auditorium · from the return landing to the balcony',
      q(x,-62.388,upper),q(x,v,upper),q(X,v,upper),q(L,v,loft),
      q(u,v,loft),q(u,back-.877,loft))
  }
  for(const [b,t,doors] of [[stalls,front,lowDoor],[loft,15.889,highDoor]]){
    const e=edge(s,[right,back],[left,back])
    let p=left
    for(const x of [...doors,right+1.162]){
      const end=x-1.162
      if(end-p>.019)post((p+end)/2,back,end-p,.247,b-.086,t+.175,oak)
      if(x<right){
        post(x,back,2.334,.251,b+2.524,t+.173,oak,oak,0,true)
        frameDoor(s,x,back,2.324,2.526,b)
      }
      p=x+1.162
    }
    post(mid,back,2*half,.239,b===stalls?-.052:front,b-.063,oak)
    const booths=b===stalls?[[720.967,6.723],[705.628,6.548]]:[[719.623,7.013],[697.907,3.775]]
    for(const [cx,width] of booths){
      const l=right-cx-width/2,r=l+width
      e.bar(l,r,b+.928,b+2.608,coal,.22,.023)
      e.pane(l+.07,r-.07,b+1.003,b+2.533,0x657586,.263,Math.ceil(width/1.346))
      e.bar(l-.056,r+.054,b+.891,b+.941,bronze,.383,.032)
    }
    if(b===stalls)for(let i=0;i<9;i++){
      const u=left+1.554+i*3.597
      post(u,-65.187,.572,.164,upper-.387,upper-.308,white)
      s.diffuser(u,-65.187,upper-.39,.571,.167,3.421,4.179,1.229)
    }
  }
  post(720.248,-65.389,1.116,3.382,5.858,14.572,white)
  post(706.939,-65.347,27.466,3.718,12.647,12.971,white,white,0,true)
  for(const x of [696.987,702.984,712.566,717.815]){
    post(x,-65.016,.301,.307,12.529,12.657,white)
    s.diffuser(x,-65.016,12.506,.303,.306,4.861,6.658,1.394)
  }
  k.flush('Shaw auditorium · stairs between the foyer and both tiers')
}

const firstRow=-93.035,rearRow=-75.181
const mainPitch=.902,rearPitch=.907,balPitch=.996
const steps=Array.from({length:25},(_,i)=>i<18?
  [firstRow+i*mainPitch,.026+i*.022,12,16,mainPitch]:
  [rearRow+(i-18)*rearPitch,.507+(i-18)*.1915,11,16,rearPitch])
const gallery=Array.from({length:9},(_,i)=>[-77.387+i*balPitch,front+(loft-front)*i/8,12,22,balPitch])
const aisle=5.409,upperAisle=7.012

function rows(s){
  const {post,patch,k,q}=s
  const seats=theatre(s,'Shaw auditorium','house')
  deck(s,left,right,screen,firstRow-mainPitch/2,.023)
  // Twenty-five rows downstairs and nine upstairs. The cross aisle
  // splits the lower seating blocks. The pair of narrow stairs beside
  // each upper block takes three steps over the rise between rows.
  for(const [list,isHigh] of [[steps,false],[gallery,true]]){
    const u=isHigh?upperAisle:aisle
    for(const [j,[z,y,n,N,d]] of list.entries()){
      const tone=(i,a)=>Math.abs(Math.sin(i*167.3+j*28.617+a*2371.349)*43758.5453%1)<.306?blue:wine
      const row=(x,n,a)=>seats.row(x,z,y,Array.from({length:n},(_,i)=>tone(i,3+a)))
      const x=u*2+n*seats.pitch/2-N*seats.pitch/2
      row(mid,N,0)
      for(const m of signs)row(mid+x*m,n,m)
      const edge=z+d*.5
      deck(s,left,right,z-d/2,edge,y,oak,.273)
      if(isHigh){
        post(mid,z,31.807,d+.003,front-.439,y-.061,oak,oak,0,true)
        if(j){
          const prev=list[j-1][1],dz=(y-prev)/3
          for(const m of signs)for(const [r,w] of [[u,1.514],[15.249,1.174]]){
            for(let i=0;i<2;i++){
              const Y=prev+dz*(i+1),v=z-d*.5-.441+i*.294
              post(mid+m*r,v,w,.298,prev-.056,Y-.011,bronze)
              patch(mid+m*r,v,w-.006,.297,'maple',Y)
              patch(mid+m*r,v-.126,w-.016,.03,0xf9e1bb,Y+.006)
            }
          }
        }
      }
      if(j===17)deck(s,left,right,edge,rearRow-rearPitch/2,y+.035)
    }
    const [z,y,,,d]=list.at(-1)
    deck(s,left,right,z+d/2,back,y)
    for(const m of signs){
      const x=mid+u*m
      k.passage('Shaw auditorium · '+(isHigh?'stepped upper aisle':'orchestra aisle'),
        q(x,back-.862,y),...list.slice().reverse().map(([v,h])=>q(x,v,h)),
        q(x,isHigh?apron+.477:screen+1.007,isHigh?front:.026))
    }
  }
  deck(s,left,right,apron,-77.387-balPitch/2,front)
  post(mid,apron,31.724,.287,front-.744,front+.762,oak)
  post(mid,apron-.135,31.671,.173,front+.509,front+.794,light)
  post(mid,apron-.029,31.742,.202,front+.777,front+.841,bronze)
  for(let j=0;j<17;j++){
    const x=left+.379+j*1.934
    post(x,apron,.044,.059,front+.797,front+1.064,metal)
  }
  post(mid,apron,31.837,.071,front+1.048,front+1.098,metal)
  // The soffit is visible from the rear of the stalls.
  post(mid,(apron+back)/2,31.726,back-apron,front-.737,front-.402,0xc69c74,oak,0,true)
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){
    const z=apron+1.343+j*3.729,x=left+1.773+3.525*i
    post(x,z,.195,.21,front-.762,front-.723,0xffedbd)
    s.diffuser(x,z,front-.787,.195,.211,4.149,4.732,1.537)
  }
  k.passage('Shaw auditorium · rear cross aisle to entry doors',
    q(lowDoor[0],-68.177,stalls),q(mid-aisle,-68.177,stalls),
    q(lowDoor[1],-68.177,stalls),q(mid+aisle,-68.177,stalls))
  k.passage('Shaw auditorium · from the balcony doors to both aisles',
    q(highDoor[0],-68.219,loft),q(mid-upperAisle,-68.219,loft),
    q(highDoor[1],-68.219,loft),q(mid+upperAisle,-68.219,loft))
  k.flush('Shaw auditorium · stepped seating bowl and balcony front')
  seats.finish()
}

function flood(s,x,z,h,a=0,lit=false){
  const F=room(s,x,z,a,h),{post,k,q}=F
  post(0,0,.051,.124,-.153,.062,coal)
  post(0,0,.473,.077,-.177,-.122,coal)
  for(const m of signs)post(.219*m,0,.044,.071,-.448,-.139,coal)
  beam(k,q(0,-.249,-.227),q(0,.143,-.488),.386,.249,0x141219)
  beam(k,q(0,.129,-.477),q(0,.212,-.533),.299,.194,lit?0xfff7db:0x484343)
  if(lit)s.diffuser(x,z,h-.573,.259,.134,4.713,13.851,.925)
}
function batten(s,x,z,w,y,n,lit=false,a=0){
  const {post}=s
  for(const h of [y+.057,y+.329])post(x,z,w,.063,h,h+.06,coal)
  for(let j=0;j<n;j++){
    const v=x+w*((j+.5)/n-.5)
    post(v,z,.033,.061,y-.014,y+.383,coal)
    flood(s,v,z,y,a,lit)
  }
}

function stageHouse(s){
  const {post,k,q,patch}=s
  deck(s,left,right,-110.917,screen,stage,0x322626,1.072,'maple',0x684e5e)
  post(mid,screen,31.82,.104,.036,stage-.04,0x483731)
  patch(mid,screen-.151,31.622,.137,0xe9e0c7,stage+.006)
  for(const m of signs){
    const x=mid+14.127*m
    flight(s,x,screen+1.892,-pi/2,2.631,1.903,.021,stage,6)
    k.passage('Shaw auditorium · steps onto the stage',
      q(mid+aisle*m,-94.074,.021),q(x,-94.074,.021),q(x,screen,stage),
      q(x,screen-.998,stage),q(mid,screen-.998,stage),q(mid,-102.172,stage))
  }
  const proscenium=-98.047
  post(mid,-110.845,31.876,.536,.813,17.391,coal)
  post(mid,-104.287,32.029,13.45,15.167,16.312,coal,coal,0,true)
  for(const m of signs){
    post(mid+m*13.954,-104.563,4.009,12.661,stage,15.287,0x18161a)
    for(let j=0;j<5;j++){
      post(mid+m*11.717,-99.065-2.091*j,1.792,.439,stage,13.936,0x241e25)
      post(mid+m*10.975,-98.857-2.091*j,.439,.216,stage,13.978,0x15141b)
    }
    post(mid+12.936*m,proscenium,5.811,.704,stage,15.123,oak)
    for(let j=0;j<9;j++)post(mid+(9.7+j*.094)*m,proscenium+.328+Math.cos(j*2.07)*.08,.123,.163,
      stage,12.894,j%3===0?0x831729:0x661525)
    for(let j=0;j<6;j++)post(mid+m*(10.251+j*.038),proscenium+.772,.651,.475,8.6-.582*j,9.148-.582*j,coal)
  }
  post(mid,proscenium,21.377,.576,11.496,14.882,0x6e1c2c)
  const reds=[0x741425,0x9e1a28,0xb4212d,0x911425,0x661326,0x681321]
  const p=(i,y)=>q(mid-11.621+i*23.242/396,-109.538+.103*Math.sin(i*pi/3),y)
  for(let j=0;j<396;j++)k.quad(p(j,stage),p(j+1,stage),p(j+1,13.784),p(j,13.784),reds[j%6])
  for(let i=0;i<10;i++){
    const x=mid+(i-4.5)*2.046
    post(x,-108.822,.807,.531,stage,stage+.303,coal)
    post(x,-108.832,.537,.228,stage+.292,stage+.346,0x7b3f40)
    s.diffuser(x,-108.604,9.547,0,0,3.85,9.087,1.421)
  }
  for(const v of [-108.234,-103.268,-99.673]){
    batten(s,mid,v,19.511,12.282,16,false,0)
    for(const u of [mid-7.495,mid+7.495])post(u,v,.068,.074,12.483,15.321,coal)
    for(let i=0;i<5;i++)s.diffuser(mid-8.124+i*4.059,v,12.028,0,0,6.343,12.03,1.891)
  }
  k.flush('Shaw auditorium · proscenium, folded red drop and suspended arrays')
}

function houseWalls(s){
  const {post,k}=s
  const top=13.757
  for(const m of signs){
    const x=mid+m*half
    post(x+m*.084,-89.046,.372,43.775,0,15.883,oak)
    const r=m>0?edge(s,[x,-98.139],[x,back]):edge(s,[x,back],[x,-98.139])
    const u=z=>m>0?z+98.139:back-z
    r.panel(0,r.w,0,top,'maple',.133,0xffe9dc)
    for(let j=0;j<12;j++){
      const p=u(-96.55+j*2.552)
      r.bar(p,p+.025,.012,top,0x916c51,.018,.144)
    }
    r.bar(0,r.w,5.008,5.079,0x845737,.046,.133)
    for(const z of [-94.476,-83.614,-76.014]){
      const v=u(z),y=z>-80?.449:.02
      r.bar(v-.992,v+.992,y,y+2.537,0x795943,.099,.137)
      for(const a of [-.038,.928]){
        r.bar(v+a-.848,v+a+.015,y+.018,y+2.402,0xad7953,.047,.193)
        r.bar(v+a-.14,v+a-.057,y+.847,y+1.244,metal,.083,.255)
      }
      exitLight(r,v,y+2.756)
    }
    for(const [z,w,y,h] of [[-96.317,2.262,2.691,2.089],[-93.981,3.414,7.214,2.019]]){
      const v=u(z)
      r.bar(v-w/2,v+w/2,y,y+h,coal,.169,.154)
      r.panel(v-w/2+.056,v+w/2-.056,y+.044,y+h-.044,0x343036,.339)
    }
    for(let j=0;j<8;j++){
      const z=-95.476+j*3.795,h=j<4?5.062:4.612
      post(x-m*.241,z,.379,.397,h-.678,h-.256,coal)
      post(x-m*.254,z,.327,.406,h-.326,h-.272,0x49464b)
      post(x-m*.332,z,.518,.443,h-.636,h-.607,0x39373c)
      if(j&1)post(x-m*.293,z,.455,.661,10.391,11.217,coal)
      s.diffuser(x-m*.487,z,top-.162,.284,.329,3.169,7.718,1.976)
    }
    post(mid+m*14.458,-83.005,2.819,30.359,top-.287,top+.168,0xe4be93,oak,0,true)
  }
  for(const [z,d] of [[-96.217,3.451],[-80.375,26.21]]){
    post(mid,z,31.721,d,top,top+.391,0xe8c79e,oak,0,true)
  }
  post(mid,-93.973,31.781,1.539,top+.441,top+1.375,coal,coal,0,true)
  batten(s,mid,-93.931,25.319,top-.235,30,true,0)
  batten(s,mid,-79.264,26.171,front-.221,13)
  for(let i=0;i<6;i++)post(mid-11+i*4.379,-78.967,.058,.642,front-.067,front+.011,coal)
  for(let j=0;j<7;j++){
    const z=-91.736+j*3.801
    for(let i=0;i<7;i++){
      const x=mid+(i-3)*3.763
      post(x,z,.218,.217,top-.049,top+.013,0x785b42)
      post(x,z,.145,.144,top-.063,top-.047,0xffedca)
      s.diffuser(x,z,top-.073,.153,.157,6.177,13.751,2.074)
    }
  }
  k.flush('Shaw auditorium · tall maple panels, wall boxes and spotlights')
}

export function shawAuditorium(s){
  s.k.art.area('Shaw auditorium · terraced hall',.721)
  backStairs(s)
  rows(s)
  stageHouse(s)
  houseWalls(s)
}

// Music hall in the shorter western mass. Its front faces the lawn.
// An accessible side of the main lobby opens under the glazed stair.
// The path and return stair complete a continuous walk to both tiers.
const cm=684.118,mWest=675.861,mEast=692.375,mSouth=-81.231,mNorth=-105.568
const mBack=-86.985,mFront=-97.993,mApron=-93.059
const mBal=4.675,mTop=6.278,mDeck=1.24,mStage=.812
const mDoor=690.299,mLow=681.097,mDoors=[681.149,687.084]
const golden=0xca9462,toffee=0x955d3e

function musicApproach(s,panes){
  const {post,k,patch,q}=s,w=mEast-mWest,d=mSouth-mNorth,z=(mSouth+mNorth)/2
  const roof=14.983
  // Side walk and narrow covered entrance. Keep the strip of lawn
  // between the white walk and Administration.
  deck(s,687.504,692.472,mSouth+.012,-63.056,-.027,concrete,.536,'granite')
  for(let j=0;j<4;j++){
    const v=-65.474-j*4.923
    post(687.689,v,.337,.373,-1.211,3.542,milk)
    post(687.741,v,1.081,.493,-.874,-.179,concrete)
    post(689.482,v,.964,.134,3.348,3.423,white)
    s.diffuser(689.482,v,3.333,.964,.134,4.193,3.407,1.194)
  }
  post(689.73,-72.128,5.44,18.242,3.408,3.678,milk,white,0,true)
  for(const x of [687.056,692.304])post(x,-72.129,.116,18.217,3.348,3.917,metal)
  // The glass door is to the right. Upper lights continue over the stairs.
  const e=partition(s,panes,[mWest,mSouth],[mEast,mSouth],3.41,[[mDoor-mWest,2.303]],false,2.757,metal)
  for(let i=0;i<2;i++)lights(s,panes,[mWest,mSouth],[mEast,mSouth],10,3.421+3.448*i,6.889+3.448*i,.103,metal,false)
  e.bar(0,e.w,10.27,roof,white,.339,-.309,milk,true)
  e.panel(.021,e.w-.03,10.269,roof-.064,'porcelain',.052)
  for(let i=0;i<5;i++){
    const u=i*3.313
    e.bar(u,u+.291,.012,10.447,milk,.51,-.313)
  }
  e.bar(w-3.55,w-.181,2.794,3.349,0x584337,.158,.086)
  e.sign(w-3.501,w-.201,2.817,3.31,'音樂廳','Concert Hall',{fg:'#f7f2e6'},.271)
  post(cm,z,w,d,-2.013,-.018,concrete,white)
  post(cm,z,w,d,roof-.291,roof,milk,milk,0,true)
  patch(cm,z,w-.063,d-.055,'sedum',roof+.017)
  parapet(s,rectCorners(cm,z,w-.198,d-.169),roof,milk,.168,.321)
  // A short annex meets the rear avenue without obstructing it.
  post(687.56,-107.662,9.786,4.361,-1.388,8.233,white,concrete)
  patch(687.56,-107.664,9.666,4.241,'sedum',8.258)
  for(const x of [683.983,688.713])post(x,-109.747,.434,.484,-1.632,8.547,white)
  for(const [a,b] of [[[mWest,mNorth],[mWest,mSouth]],[[mEast,mNorth],[mWest,mNorth]],
    [[mEast,mSouth],[mEast,mNorth]]]){
    const f=edge(s,a,b)
    f.bar(0,f.w,-1.576,roof,white,.198,-.166)
    f.panel(.012,f.w-.021,-.77,roof-.073,'porcelain',.056)
    if(a[0]===mWest){
      for(let j=0;j<5;j++)f.reveal(2.796+j*4.364,3.315+j*4.364,10.815,12.957,.176,0xcad2d7)
      f.bar(5.84,17.205,7.622,8.024,white,.537,.067)
    }
  }
  for(let j=0;j<4;j++){
    const u=678.743+j*3.3
    post(u,-100.276,1.335,3.02,roof+.01,roof+.721,0x548526)
    post(u,-100.276,1.442,3.048,roof+.711,roof+.828,0x76a63c)
  }
  k.passage('Concert hall · main lobby to music entrance on the side walk',
    q(695.113,-56.693,.008),q(689.912,-56.693,-.026),q(689.912,-71.55,-.026),
    q(mDoor,-79.912,-.026),q(mDoor,-82.852,.013))
  k.flush('Concert hall · side walk, glass lobby, roof and loading wing')
}

function musicLobby(s){
  const {post,k,q,patch}=s
  patch(cm,-84.098,mEast-mWest-.038,5.718,'porcelain',.009)
  flight(s,mDoor,-83.306,-pi/2,2.417,2.027,0,mDeck,7,milk,'porcelain')
  deck(s,mWest,mEast,mBack,-85.317,mDeck,milk,1.319,'porcelain')
  post(mDoor-1.258,-84.59,.109,1.714,0,mDeck+.972,milk)
  post(mDoor+1.256,-84.223,.106,2.323,0,mDeck+.972,milk)
  post(682.361,-85.346,13.322,.171,0,mDeck+.168,milk)
  s.rail([676.112,-85.386],[688.989,-85.386],mDeck,.994)
  const v=-83.301,midRise=mTop/2
  flight(s,688.945,v,pi,2.265,4.782,0,midRise,18,milk,'porcelain',true)
  deck(s,683.15,684.167,v-1.133,v+1.133,midRise,milk,.329,'porcelain')
  for(const m of signs)s.rail([683.163,v+m*1.085],[684.147,v+m*1.085],midRise,1.034)
  flight(s,683.153,v,pi,2.265,4.781,midRise,mTop,18,milk,'porcelain',true)
  deck(s,676.028,678.375,-84.548,-81.377,mTop,milk,.329,'porcelain')
  deck(s,676.026,692.284,mBack,-84.547,mTop,milk,.319,'porcelain')
  s.rail([678.353,-84.589],[692.046,-84.589],mTop,1.039)
  post(cm,-84.18,16.247,5.388,10.258,10.584,milk,milk,0,true)
  for(const y of [mTop-.352,10.245])for(let j=0;j<4;j++){
    const x=678.464+j*3.869
    post(x,-85.799,.73,.143,y-.056,y+.046,milk)
    s.diffuser(x,-85.799,y-.063,.721,.143,4.882,5.032,1.36)
  }
  for(const [b,doors,H] of [[mDeck,[mLow],mBal],[mTop,mDoors,13.218]]){
    let x=mWest
    const f=edge(s,[mEast,mBack],[mWest,mBack])
    const tone=0x282426
    for(const u of [...doors,mEast+1.013]){
      const X=u-1.013
      post((x+X)/2,mBack,X-x,.272,b-.134,H+.031,tone)
      f.panel(mEast-X,mEast-x,b,H,'louver',.163,0x383638)
      if(u<mEast){
        post(u,mBack,2.039,.275,b+2.446,H+.06,tone)
        frameDoor(s,u,mBack,2.026,2.498,b)
      }
      x=u+1.013
    }
    post(cm,mBack,mEast-mWest,.267,b===mDeck?-.023:mBal,b-.127,tone)
  }
  const booth=edge(s,[687.649,-87.162],[682.742,-87.162])
  booth.bar(0,booth.w,mDeck+.567,mDeck+2.265,coal,.204,-.183)
  booth.pane(.058,booth.w-.058,mDeck+.634,mDeck+2.181,0x676966,.06,5)
  booth.bar(-.038,booth.w+.037,mDeck+.512,mDeck+.632,0x493632,.297,-.067)
  // End the opening at the back aisle. Neither set of doors opens
  // over a chair or over a step.
  k.passage('Concert hall · short stairs to the stalls',
    q(mDoor,-82.771,.009),q(mDoor,-83.306,.009),q(mDoor,-85.352,mDeck),
    q(mDoor,-86.193,mDeck),q(mLow,-86.193,mDeck),q(mLow,-87.967,mDeck))
  k.passage('Concert hall · stair behind the rear doors',
    q(mDoor,-82.954,.01),q(689.265,-82.992,.01),q(688.946,v,.012),q(684.163,v,midRise),q(683.155,v,midRise),
    q(678.366,v,mTop),q(677.265,v,mTop),q(677.265,-85.991,mTop),
    q(mDoors[0],-85.991,mTop),q(mDoors[0],-87.875,mTop))
  k.passage('Concert hall · second balcony door',
    q(684.011,-85.966,mTop),q(mDoors[1],-85.966,mTop),q(mDoors[1],-87.911,mTop))
  k.flush('Concert hall · gallery stair and dark louvered control wall')
}

const musicAisle=3.294,frontChair=-96.728,second=-95.086,mPitch=.998
function musicRows(s){
  const {k,post,patch,q}=s
  const seats=theatre(s,'Concert hall','concert')
  const l=mWest+.227,r=mEast-.228
  const batch=(u,z,h,n)=>seats.row(u,z,h,Array(n).fill(eggshell))
  const row=(v,h)=>{
    batch(cm,v,h,10)
    for(const t of signs)batch(cm+t*5.778,v,h,7)
  }
  // The first row is shorter to leave room for both stage stairs.
  batch(cm,frontChair,.021,16)
  deck(s,l,r,mFront,second-mPitch/2,.021,bronze,.317,'oakDeck',0xdcaf9f)
  const stairs=[]
  for(let i=0;i<7;i++){
    const h=.021+(mDeck-.021)*(i+1)/7,z=second+mPitch*i
    deck(s,l,r,z-mPitch/2,z+mPitch/2,h,toffee,.288,'oakDeck',0xd09e86)
    row(z,h)
    stairs.push([z,h])
    for(const m of signs){
      const u=cm+m*3.691
      post(u,z-mPitch*.419,.141,.087,h,h+.016,0x665649)
      patch(u,z-mPitch*.419,.098,.054,white,h+.021)
    }
  }
  deck(s,l,r,stairs.at(-1)[0]+mPitch/2,mBack,mDeck,toffee,.362,'oakDeck',0xccad93)
  const frontRow=-92.111,D=1.024
  deck(s,l,r,mApron,frontRow-D/2,mBal)
  const upper=[]
  for(let i=0;i<4;i++){
    const z=frontRow+i*D,y=mBal+(mTop-mBal)*i/3
    row(z,y)
    deck(s,l,r,z-D/2,z+D/2,y,golden)
    post(cm,z,r-l,D+.004,mBal-.516,y-.176,oak)
    if(i){
      const delta=(mTop-mBal)/9
      for(const m of signs){
        const u=cm+musicAisle*m
        for(let j=0;j<2;j++){
          const Y=y-(2-j)*delta,v=z-D/2-.468+.311*j
          post(u,v,1.177,.321,Y-.233,Y-.013,golden)
          patch(u,v,1.173,.319,'maple',Y)
          patch(u,v-.121,1.17,.029,0xd9b577,Y+.004)
        }
      }
    }
    upper.push([z,y])
  }
  deck(s,l,r,frontRow+D*3.5,mBack,mTop)
  post(cm,(mBack+mApron)/2,r-l,mBack-mApron,mBal-.663,mBal-.443,0xc79869,oak,0,true)
  post(cm,mApron,r-l,.203,mBal-.693,mBal+.347,0xbf8e65)
  post(cm,mApron-.029,r-l,.229,mBal+.337,mBal+.413,golden)
  for(let j=0;j<14;j++)post(l+.266+j*(r-l-.467)/13,mApron,.035,.036,mBal+.402,mBal+1.066,frame)
  for(const y of [.811,1.064])post(cm,mApron,r-l,.056,mBal+y,mBal+y+.046,frame)
  for(let j=0;j<7;j++){
    const x=cm+(j-3)*2.3
    post(x,-89.559,.113,.118,mBal-.711,mBal-.61,metal)
    s.diffuser(x,-89.559,mBal-.724,.116,.118,4.148,4.489,1.487)
  }
  for(const m of signs){
    const u=cm+musicAisle*m,t=cm+6.03*m,v=-95.837
    flight(s,t,mFront+1.381,-pi/2,1.592,1.393,.021,mStage,5,toffee,'oakDeck')
    k.passage('Concert hall · stalls to stage steps',
      q(mLow,-87.972,mDeck),q(u,-87.972,mDeck),
      ...stairs.slice().reverse().map(([z,y])=>q(u,z,y)),q(u,v,.026),
      q(t,v,.026),q(t,mFront+1.414,.025),q(t,mFront-.065,mStage),
      q(t,mFront-.936,mStage),q(cm,mFront-1.414,mStage),q(cm,-103.135,mStage))
    k.passage('Concert hall · side aisle on the balcony',
      q(u,-87.933,mTop),...upper.slice().reverse().map(([z,y])=>q(u,z,y)),
      q(u,mApron+.465,mBal))
  }
  k.flush('Concert hall · pale seating decks, risers and handrail')
  seats.finish()
}

// Scalloped timber reflector. Use the arc for both wood treatments,
// with a thin darker waist and a change to a diamond pattern below.
function reflector(e,n,base=0,doorway=null){
  const {q,k}=e.l
  const Y=4.184,N=12*n,depth=u=>.278-.124*Math.cos(u*pi/6)
  for(let j=0;j<N;j++){
    const a=j*e.w/N,b=(j+1)*e.w/N
    const c=depth(j),d=depth(j+1)
    const p=(t,y)=>t?q(b,d,y):q(a,c,y)
    const panel=(lo,hi,kind,repeat,colour)=>{
      k.art.put(kind,[p(0,lo),p(1,lo),p(1,hi),p(0,hi)],[
        [a/repeat,lo/repeat],[b/repeat,lo/repeat],
        [b/repeat,hi/repeat],[a/repeat,hi/repeat]],colour)
    }
    if(doorway&&b>doorway-.847&&a<doorway+.847)
      panel(2.632,Y,'diffuserWood',1.174,0xfce6dd)
    else panel(base,Y,'diffuserWood',1.174,0xffdad2)
    k.quad(p(0,Y),p(1,Y),p(1,Y+.034),p(0,Y+.034),toffee)
    panel(Y+.034,12.763,'beech',3.018,0xf4dad0)
  }
  if(doorway){
    const a=doorway-.838,b=doorway+.838
    e.bar(a-.18,b+.18,.01,2.692,0x4a2e28,.109,.259)
    e.panel(a,b,.027,2.604,0x371f1a,.377)
    e.bar(a+.042,a+.849,.012,2.516,0x815539,.071,.382)
    exitLight(edge(e.l,[0,.253],[e.w,.253]),doorway,2.898)
  }
}

function concertRoom(s){
  const {k,q,post,patch}=s
  const l=mWest+.122,r=mEast-.129,z=mNorth+.127,H=11.965
  deck(s,l,r,z,mFront,mStage,toffee,1.078,'oakDeck',0xe69e78)
  for(const m of signs){
    const x=cm+6.064*m
    post(x,-98.843,.517,.409,mStage,mStage+.022,0x614541)
    patch(x,-98.841,.496,.386,0x39282b,mStage+.028)
    const a=m>0?[r,z]:[l,mBack],b=m>0?[r,mBack]:[l,z]
    const side=edge(s,a,b)
    reflector(side,13,.004,m<0?mBack+98.239:null)
    for(const [v,y,w] of [[-99.052,8.497,.684],[-102.741,3.651,.728],[-91.665,8.129,.461]]){
      const X=cm+m*7.626
      post(X,v,.485,w,y-.782,y,coal)
      post(X-.257*m,v,.033,w-.043,y-.726,y-.071,0x302d30)
      post(X+.19*m,v,.439,.132,y,y+.179,coal)
    }
    post(cm+m*7.546,-95.592,.181,.109,3.967,4.167,white)
    for(let j=0;j<5;j++)s.diffuser(cm+m*7.329,-88.922-3.299*j,10.3,0,0,3.411,9.814,1.224)
    for(let i=0;i<3;i++){
      const h=mStage+.502+i*.242
      post(cm+m*5.126,-105.021,.796,.101,h,h+.207,coal)
      post(cm+m*5.121,-104.962,.551,.021,h+.089,h+.136,0x9fadc5)
    }
  }
  reflector(edge(s,[l,z],[r,z]),12,mStage)
  const gilt=edge(s,[l,z+.328],[r,z+.328])
  plaque(gilt,cm-l,7.164,2.273)
  // Folded acoustic clouds above the stage. Black spaces between
  // reflectors contain the rows of lamps and cable supports.
  post(cm,-96.267,16.006,18.446,H+.294,H+.548,coal,coal,0,true)
  for(let j=0;j<5;j++){
    const v=-103.938+3.755*j
    const f=v-1.694,g=v+1.672
    const h=H-.035*j
    for(let i=0;i<12;i++){
      const a=cm-7.957+i*1.326,b=a+1.326
      const y=x=>h-.764*((x-cm)/7.957)**4
      k.quad(q(a,f,y(a)),q(b,f,y(b)),q(b,g,y(b)+.277),q(a,g,y(a)+.277),0xe9dfd4)
      k.quad(q(a,g,y(a)+.278),q(b,g,y(b)+.278),q(b,g,h+.379),q(a,g,h+.379),0xdeccb6)
    }
    for(let i=0;i<8;i++){
      const x=cm-6.111+i*1.744
      post(x,v,.119,.123,h-.262,h+.18,0x533d2f)
      s.diffuser(x,v,h-.274,.119,.123,4.544,11.078,1.473)
    }
  }
  for(const [v,w,h,lit,a] of [[-97.884,12.589,10.065,true,0],[-103.852,10.707,10.554,true,pi],
      [-94.544,13.243,9.747,false,pi]]){
    batten(s,cm,v,w,h,19,lit,a)
    for(const t of signs)post(cm+w*.431*t,v,.04,.042,h+.128,H+.121,coal)
  }
  for(const m of signs){
    const x=cm+m*5.578
    batten(s,x,mApron-.287,4.25,mBal-.319,11)
    post(x,mApron-.138,4.249,.329,mBal-.188,mBal-.134,coal)
  }
  k.flush('Concert hall · hinged reflectors, suspended trusses and acoustic timber')
}

export function shawMusic(s,panes){
  s.k.art.area('Concert hall · stage, gallery and seating',.657)
  musicApproach(s,panes)
  musicLobby(s)
  musicRows(s)
  concertRoom(s)
}
