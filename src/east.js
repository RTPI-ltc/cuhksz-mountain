// East entrance and cultural precinct. The bridge and gate are different
// parts of the approach. Compare the public VR views 3–9, 35–36, the Phase II
// section and oblique view of Li Wen Hall. Slab levels are reconstructed.
import {tread} from './step-cut.js'
import {beam} from './spatial.js'
import {redLobby} from './coffee-bar.js'
import {checkpoint} from './east-arrival.js'
import {pierced} from './slab.js'
import {site,lowerGrid,rectCorners,pi,arc,smooth,signs} from './site.js'
import {edge,volume,parapet,roofPlant,concrete,frame,milk,metal} from './envelope.js'
import {fins,plantedRoof,stair} from './teaching.js'
import {ceremonialHall,meetingWalk} from './conference-walk.js'
import {eastSquare} from './east-square.js'
import {lantern} from './li-wen.js'
import {eastTower,longTower,westTower} from './east-towers.js'
export const eastIds=new Set([556004691,1162754685,1551981930,1552027544,
  1551981911,1551981912,1551981915,1551981916,1551981917,1551981918,1551981919,
  1551981920,1551981921,1551981922,1551981924,1551981925])
const orange=0x994932, sand=0xd1c7b3, limestone=0xe2ded2, ink=0x303b47

// The red fins wrap the end of the gallery above the side stair. Continue
// the two-storey frame across the turn without closing the lower passage.
function returnScreen(s){
  const tint=0xa8553e,clay=0xb9664e
  const u=770.713,z=34.609,end=765.417,top=11.162
  const f=edge(s,[u,39.868],[u,z]),a=edge(s,[u,z],[end,z])
  for(const e of [f,a]){
    // At the return the stair is already below the plaza. The soffit
    // across the whole flight keeps a full-height walking envelope.
    const sill=e===a?.081:1.18,dy=(top-sill)/3
    e.panel(.09,e.w-.086,sill,top,0x4e3435,-.512)
    for(let i=0;i<3;i++){
      const y=sill+dy*i
      e.bar(.02,e.w-.01,y,y+.237,0x804337,.693,-.5)
      e.pane(.084,e.w-.093,y+.273,y+dy-.121,0xb6857c,-.473,4)
    }
    fins(e,sill,top,.124,tint,.276,.316)
    for(const x of [.883,e.w-.851])e.bar(x-.043,x+.041,sill,top,clay,.498,-.172)
  }
  s.post(u-.391,z+.342,1.286,1.014,.099,top+.114,0x974a3b)
  s.post((u+end)/2,37.218,u-end,5.209,2.459,2.671,tint,clay,0,true)
  for(const x of [end+.51,u-.432])s.post(x,z+.073,.461,.479,-4.169,2.538,concrete)
  s.post((u+end)/2,37.247,u-end+.082,5.381,top-.151,top+.143,metal,metal,0,true)
}
function eastGate(k){
  const g=site(k),s=site(k,lowerGrid,58.35)
  const {post,patch}=s
  // A single long span, supported beside the steps. From the lawn the
  // blades are gold and the banner follows the roof. The reverse face has
  // silver blades and a second, lower banner (VR 4 and VR 8).
  const back=-34.405,front=40.378,span=front-back,mid=(back+front)*.5
  const bridge=volume(s,759.68,mid,14.43,span,13.347,21.174,'zinc','roof',0xb0b1b4,true)
  for(const i of [0,2]){
    const E=bridge[i],P=E.l.q
    const n=i===0?24:39,run=E.w/n
    E.curtain(14.533,19.797,1,run,{fins:.221,trim:0x60656c,band:.08,light:0})
    for(let j=0;j<=n;j++){
      const u=run*j,offset=i===0?-.623:.575
      const hue=i===0?0xb59b58:j%2?0x777672:0x79736d
      k.quad(P(u,.209,14.51),P(u+offset,1.31,14.51),P(u+offset,1.31,19.846),P(u,.209,19.846),hue)
      E.panel(u+offset-.033,u+offset+.033,14.51,19.846,i===0?0xd7bb7b:metal,1.342)
    }
    E.bar(0,E.w,19.735,21.225,metal,1.347,.003,concrete,true)
    E.bar(0,E.w,13.271,14.541,0xc3c2bc,1.39,.002,concrete,true)
  }
  bridge[0].sign(11.141,64.735,19.979,21.378,'Welcome to The Chinese University of Hong Kong, Shenzhen','',
    {bg:'#704285',fg:'#fffdf6'},1.406)
  bridge[2].sign(5.526,44.172,13.238,14.653,'Welcome to The Chinese University of Hong Kong, Shenzhen','',
    {bg:'#684480',fg:'#fcf8f1'},1.446)
  // Shadow gaps in the pale aluminium soffit and the continuous deep rim.
  for(let i=0;i<=14;i++)post(759.66,-33.78+5.24*i,14.94,.26,12.482,13.46,0xa8aba8,concrete,0,true)
  for(let j=0;j<61;j++)post(752.82+j*.231,mid,.092,span-.191,13.151,13.32,0x73777b)
  post(760.38,-1.79,10.71,2.22,-4.1,13.372,milk,0xcdccc5)
  post(765.79,-1.83,1.57,3.37,-4.22,13.396,limestone,concrete)
  post(753.12,-1.79,1.34,3.71,-3.39,13.352,concrete)
  for(const z of [-.066,-3.55])post(759.52,z,11.91,.169,12.76,13.395,0x999393,concrete,0,true)
  // Wide flight, intermediate landing, two narrower side stairs.
  post(752.34,15.53,19.84,34.55,-4.34,.094,0xaaa496)
  patch(752.28,15.61,19.84,34.53,'granite',.108)
  for(let i=0;i<25;i++){
    const x=762.49+.58*i+(i>10?1.97:0),t=.095-(i+1)*.161
    for(const [v,d] of [[15.38,21.41],[1.27,3.41],[29.47,3.41]]){
      post(x,v,.592,d,-4.53,t,0x929293,0xc0bfbe)
      patch(x,v,.579,d,'granite',t+.018)
      patch(x+.213,v,.069,d,limestone,t+.027)
      if(i===10){
        post(x+1.27,v,1.98,d,-4.5,t,0xaeada9)
        patch(x+1.27,v,1.972,d,'granite',t+.018)
      }
    }
  }
  for(const j of signs){
    for(let i=0;i<3;i++){
      const x=764+i*5.67,v=15.41+j*12.31,t=.4-1.23*i
      post(x,v,5.66,2.92,-4.71,t,0x8a8986,0x4e783f)
      patch(x,v,5.66,2.92,'hedge',t+.027)
      if(i!==1)s.tree(x,v,i===0?2.156:2.47,.25+.11*i,3,t)
    }
    // Treads, landings and stainless handrails share one height profile.
    for(const d of [10.901,13.876]){
      const z=15.41+j*d
      const points=[[761.598,.09],[762.49,.09],[768.291,-1.632],[770.353,-1.632],[778.377,-3.916],[779.376,-3.916]]
      for(let i=1;i<points.length;i++){
        const [x,y]=points[i-1],[u,h]=points[i]
        beam(k,s.q(x,z,y+1.018),s.q(u,z,h+1.018),.063,.061,0xc3c3c4)
        const n=Math.ceil((u-x)/1.811)
        for(let m=0;m<n;m++){
          const a=m/n,b=y+(h-y)*a
          s.post(x+(u-x)*a,z,.053,.052,b-.332,b+1.061,0xa0a4a6)
        }
      }
      s.post(779.386,z,.053,.055,-4.248,-2.898,0xa6a69f)
    }
    g.stripe([757,15.41+j*17.44],[799.82,15.41+j*17.44],4.64,'granite',.124)
  }
  eastSquare(g)
  checkpoint(g)
  // The near pavement is open up to the cantilever (VR 4 left).
  // Reserve the street trees for the opposite side of the road.
  for(let i=0;i<8;i++)g.tree(816.12,42.65+i*9.38,3.66,.47)
  k.flush('East Gate · glazed bridge, stair and stone portals')
}

function arts(k){
  const g=site(k),s=site(k,lowerGrid,59.7)
  const {post,patch}=s
  // Li Wen Hall backs onto the pond. Its broad planted roof has rows of
  // triangular light monitors, unlike the tall perforated end block.
  const podium=volume(s,776.9,-89.94,53.4,63.18,5.56,20.57,'quartz','sedum',0xffffff,true)
  ceremonialHall(s,podium)
  podium[2].panel(0,50,3.65,9.36,'quartz')
  podium[2].pane(4.31,42.76,7.37,8.19,0x9eafbb,.081,23)
  for(let i=0;i<13;i++)podium[2].pane(5+i*1.57,5.56+i*1.57,3.69,4.67,0xbfcada,.193)
  podium[3].curtain(.46,18.33,4,1.74,{fins:.53,step:2,trim:metal})
  const park=volume(s,777.26,-119.23,41.51,5.28,.093,5.28,frame,'roof')
  park[3].curtain(.126,5.13,1,2,{fins:.136})
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    const u=756.54+j*7.92,v=-65.35-i*8.88
    const pt=s.q
    k.quad(pt(u-2.65,v-2.48,20.76),pt(u+2.65,v-2.48,20.76),
      pt(u+2.65,v+2.48,22.54),pt(u-2.65,v+2.48,22.54),0xc7bfb1)
    k.quad(pt(u-2.65,v+2.48,20.76),pt(u-2.65,v+2.48,22.54),
      pt(u+2.65,v+2.48,22.54),pt(u+2.65,v+2.48,20.76),0x415b66)
    for(const x of [u-2.65,u+2.65])k.quad(pt(x,v-2.48,20.59),pt(x,v-2.48,20.77),pt(x,v+2.48,22.53),pt(x,v+2.48,20.58),0x9b968f)
  }
  parapet(s,rectCorners(776.9,-89.94,53.4,63.18),20.57,sand,.49,.84)
  const apex=lantern(s)
  const west=volume(s,758.14,-47.23,15.53,24.91,-3.617,10.59,'porcelain','roof',0xf7f3ec)
  west[2].panel(.08,23.98,-.32,10.41,'timber',.081,0xc4a198)
  const inner=volume(s,798.725,-48.676,10.43,20.07,-6.47,10.635,'porcelain','roof')
  inner[0].panel(.037,19.992,-.343,10.49,'timber',.063,0xc49085)
  inner[1].panel(.02,7.373,-4.24,10.49,'timber',.061,0xb77e69)
  // Warm red returns under the quartz overhang at the vehicular entry.
  const outer=volume(s,802.41,-36.587,3.18,4.71,-6.12,10.553,'limestone','roof',0xf5f4ef)
  outer[0].panel(.014,4.721,-4.91,10.48,'timber',.069,0xbf8563)
  outer[1].bar(-.186,.27,-4.83,10.44,0x884831,.244,.03)
  outer[1].bar(.27,.442,-4.87,10.44,0x674239,.16,.01)
  post(785.38,-35.411,37.29,4.55,10.33,10.51,0xf5f2ec,0x817d78,0,true)
  post(785.38,-33.12,37.36,.085,10.3,10.57,0x726e6b)
  for(const u of [769.02,774.22,779.42,784.62,789.82,795.02,800.22]){
    for(const z of [-35.27,-40.36])post(u,z,.192,.843,10.277,10.362,milk,metal,0,true)
  }
  // The podium continues behind the glass. Its outer flank stands on a
  // sloping bank a full storey below the stage-door walk.
  const street=edge(s,[803.691,-58.42],[803.691,-121.534])
  street.panel(.012,street.w,-6.73,1.022,'limestone',.069,0xe7e2df)
  street.bar(0,street.w,-1.343,-1.156,metal,.213)
  street.bar(0,street.w,-6.45,-5.69,0xa3a09a,.194)
  for(let i=0;i<16;i++){
    const x=1.911+3.8*i
    street.panel(x,x+.044,-6.16,-1.352,0x88807e,.117)
  }
  const lobby=edge(s,[765.896,-46.38],[793.592,-46.38])
  lobby.curtain(.11,10.54,2,1.6,{fins:.26,trim:0xc9c2b0})
  lobby.door(12.15,8.44,4.1,.16,6)
  lobby.sign(6,18.92,5.14,6.97,'礼文堂','LI WEN HALL',{fg:'#f5f3e5'},.421)
  post(779.67,-47.889,27.853,20.921,-6.08,.096,0xb5b5af)
  patch(779.71,-41.823,27.791,8.799,'granite',.123)
  for(let i=0;i<5;i++)patch(779.704,-43.96+i*1.157,27.74,.161,'ash',.141)
  const rise=.168,step=.364
  for(let i=0;i<26;i++){
    const h=.097-(i+1)*rise,v=-37.427+i*step+(i>=13?.938:0)
    const d=step+(i===12?.938:0)
    tread(s,[765.916,v+d*.5],[793.511,v+d*.5],-5.913,h,d,.206)
  }
  for(const x of [766.102,793.241]){
    const left=x<770
    const end=left?-34.462:-27.681,low=left?-1.222:-3.92
    const spans=left?[[-37.453,end,.161,low]]:[[-37.453,-32.659,.161,-2.026],
      [-32.659,-31.778,-2.026,-2.026],[-31.778,end,-2.026,low]]
    for(const [lo,hi,b,t] of spans){
      beam(k,s.q(x,lo,b),s.q(x,hi,t),.331,.242,0xc5c1bb)
      beam(k,s.q(x,lo,b+1),s.q(x,hi,t+1),.053,.057,frame)
      post(x,lo,.061,.063,b-.19,b+1,frame)
      if(hi-lo>4)post(x,(lo+hi)/2,.042,.044,(b+t)/2-.14,(b+t)/2+1,metal)
    }
    post(x,end,.057,.057,low-.32,low+1,metal)
  }
  post(797.079,-35.696,7.571,5.88,-6.16,.043,0xc9c2b8)
  patch(797.075,-35.701,7.476,5.86,'granite',.065)
  s.rail([800.79,-32.711],[793.371,-32.711],.067,.966)
  post(797.071,-32.62,7.55,.296,-5.971,.079,0xaeaaa7)
  s.panel([793.32,-32.463],[800.86,-32.463],-5.8,.065,'limestone')
  s.panel([793.287,-32.625],[793.287,-37.418],-5.8,.083,'limestone')
  k.passage('Li Wen Hall front steps',s.q(781.48,-44.4,.14),s.q(781.48,-37.43,.117),
    s.q(781.48,-32.701,-2.071),s.q(781.48,-31.79,-2.08),s.q(781.48,-28.51,-3.49),g.q(781.48,-26.51,.17))
  plantedRoof(s,777.08,-46.48,53.66,24.68,apex+.049)
  roofPlant(s,786.1,-47.41,5.86,7.23,apex+.159,2)
  const pond=smooth([[755,-127],[762,-136],[757,-152],[768,-163],[772,-179],[792,-181],[801,-170],[798,-149],[788,-128],[775,-122]],5)
  s.fill(pond,'reflection',.49,0x97bca4)
  s.path(pond,.75,'sand',.549,true)
  for(let i=0;i<9;i++)g.tree(754+i*6.1,-177.8-7.87*Math.sin(i*.39),3.72,.21+.093*(i%7))
  // Shaw International Conference Centre and the elevated approach from the lawn.
  const C=volume(s,713.68,-78.45,42.46,66.21,.61,19.79,'porcelain','sedum')
  for(const j of [0])C[j].windows(3.26,19.63,4,{bay:3.4,width:.4,height:.621,margin:2.76,dep:.32})
  C[3].windows(3.26,19.63,4,{bay:2.76,height:.736})
  C[1].curtain(.76,18.74,3,1.77,{left:5.09,right:36.72,fins:.38,step:3,band:.17,trim:0xb6c0c2})
  C[1].bar(4.7,36.73,17.67,19.87,0xedeae2,.77)
  C[1].sign(7.7,30.81,17.84,19.64,'逸夫國際會議中心','Shaw International Conference Centre',{fg:'#333335',serif:true},.831)
  C[1].door(18.36,7.78,4.36,.82,6,.44)
  C[1].sign(31.09,35.38,5.93,17.66,'会议中心','',{bg:'#5b8a99',vertical:true,fg:'#e4daca'},.772)
  post(713.45,-78.52,41.86,65.41,-2,.64,0x989289)
  plantedRoof(s,713.68,-78.45,42.38,66.15,19.79,false)
  const wing=volume(s,684.91,-93.31,18.45,24.21,-.65,15.56,'quartz','sedum')
  wing[1].curtain(.17,15.18,3,1.66,{trim:0xbfc1bd})
  roofPlant(s,711.51,-87.15,12.46,3.11,19.93,4)
  post(711.4,-29.87,16.28,32.97,.14,.77,0x989895,concrete)
  patch(711.4,-29.85,16.25,32.94,'granite',.792)
  for(const j of signs)s.rail([711.38+j*8.1,-44.2],[711.38+j*8.1,-13.38],.782,1.14,metal,1.38)
  for(let i=0;i<11;i++)post(711.4,-13.16+i*.394,16.26,.404,-1.97,.73-i*.19,metal,0xd1c9bd)
  // Meeting II: set-back top storey, curved return at the approach.
  const hall=volume(s,711.2,-131.23,53.76,21.43,-1.52,20.9,'quartz','roof')
  hall[1].curtain(.35,19.68,4,2.09,{fins:.53,step:2})
  hall[3].windows(.68,20.65,4,{bay:2.82,margin:1.08})
  const top=volume(s,695.36,-142.64,21.49,20.91,2.24,31.47,'quartz','roof')
  // The western face of the high volume continues into the low hall.
  // Stop its lower lights at the shoulder rather than burying the reveals.
  for(const [i,t] of top.entries()){
    if(i>0)t.windows(6.62,30.8,5,{bay:2.96,margin:1.81,dep:.227})
    else{
      t.windows(21.128,30.8,2,{bay:2.96,margin:1.81,dep:.227})
      edge(s,t.a,[t.a[0],-141.99]).windows(6.62,21.128,3,{bay:2.96,margin:1.81,dep:.227})
    }
  }
  post(709.17,-115.78,8.4,12.14,9.81,10.53,metal,concrete,0,true)
  for(const j of signs)s.rail([709.17+4.13*j,-121.9],[709.17+4.13*j,-110.06],10.54,1.08)
  meetingWalk(s,g,C)
  g.patch(696.72,-37.12,89.64,21.24,'granite',.082)
  g.patch(679.66,-67.45,17.8,34.22,'lawn',.091,0xd3e5a4)
  for(const i of [0,1,2,3,4])g.tree(661.88+7.68*i,-49.65,3.46,.618)
  k.flush('Cultural precinct · Li Wen Hall, conference and meeting wings')
}

// The entrance from the main pedestrian gate occupies the lower face.
// The setback red wall and coffee shop face the internal upper deck.
function eastPodium(k,s,g){
  const P=volume(s,778.29,55.13,43.4,29.61,-5.37,.167,'redBrick',0xbcb4a3)
  s.patch(778.272,55.13,43.384,29.573,'granite',.184)
  const west=P[3]
  west.panel(.05,west.w-.07,-4.37,.147,'limestone',.047)
  west.curtain(-4.202,.104,1,1.387,{left:10.74,right:24.72,trim:metal,d:.101})
  west.door(17.63,5.31,3.136,-4.03,4,.32,false)
  west.panel(.019,5.72,-4.38,5.743,'timber',.103,0x95878d)
  west.bar(-1.16,5.04,5.471,5.753,0x959898,2.517,-.041,0xccc9c3,true)
  for(let i=0;i<29;i++)west.bar(.12+.186*i,.209+.186*i,-3.964,5.48,0x735340,.207,.116)
  west.panel(5.73,37.061,.168,1.481,'limestone',.062)
  west.panel(5.68,37.23,1.453,1.526,0x9da8af,.236)
  // Returns below the glass tower, and a canopy above the address sign.
  for(const x of [794.44,789.12,775.06,770.44]){
    s.post(x,42.13,.772,4.07,.187,5.747,0xcccabe)
    s.post(x,40.045,.86,.214,.181,5.771,0xd2cfbf)
  }
  const screen=edge(s,[794.041,40.349],[770.352,40.349])
  screen.panel(.05,screen.w,1.454,5.744,'limestone')
  for(let i=0;i<7;i++){
    const x=2.46+i*2.966
    screen.reveal(x,x+.872,1.813,4.719,.29,0x9eacb5,0x605d5f)
    screen.panel(x,x+.872,3.401,3.491,0x384242,.415)
  }
  const under=P[2]
  under.curtain(-3.721,.098,1,1.618,{left:.431,right:23.48,light:0,trim:frame})
  under.bar(-.056,under.w,.083,.247,0xd2d2cf,1.547,.011,concrete,true)
  s.rail([799.862,40.321],[799.862,67.241],.198,1.131)
  s.rail([795.87,40.374],[799.88,40.374],.196,1.131)
  for(const v of [44.247,49.5,54.708,59.922,65.09])
    s.post(799.452,v,.914,.972,-4.983,5.722,0xaca59b)
  for(const u of [768.28,774.35,780.44,786.54,792.55]){
    s.post(u,46.141,.21,4.311,5.294,5.749,milk,milk,0,true)
    s.post(u+.711,46.194,.21,1.924,5.593,5.739,0xfff6e9,milk,0,true)
  }
  const low=site(k,lowerGrid,54.24)
  low.patch(787.71,35.809,29.121,9.247,'granite',.189)
  low.patch(787.91,33.192,20.223,4.088,'lawn',.227)
  for(const u of [778.65,785.71,793.14]){
    low.tree(u,33.27,3.18,.24,3,.227)
    for(let j=0;j<3;j++){
      const a=j*2*pi/3
      beam(k,low.q(u+1.417*Math.cos(a),33.27+1.417*Math.sin(a),.218),low.q(u,33.27,2.354),.052,.051,metal)
    }
  }
  for(const x of [798.419,799.22]){
    low.post(x,33.33,.203,.193,.18,1.16,0xce3629)
    low.post(x,33.33,.29,.26,1.146,1.25,0xeb473c)
    low.post(x,33.33,.221,.47,.85,1.072,0xc62d2b)
  }
  g.patch(802.307,53.37,4.69,38.87,'granite',.206)
  g.patch(805.168,55.625,1.537,41.57,'sand',.226,0xf7f7fc)
  g.patch(804.341,55.608,.085,41.57,'louver',.235,0x535158)
  g.patch(805.168,28.382,1.536,13.09,'sand',.229,0xf7f7fc)
  g.patch(804.341,28.389,.086,13.08,'louver',.238,0x535158)
  const pole=site(k,lowerGrid,54.24)
  pole.post(799.879,32.21,.137,.139,-.24,4.545,milk)
  pole.post(799.879,32.21,.194,.197,-.21,1.097,concrete)
  for(const j of signs){
    const x=799.879+j*.316,y=j===1?4.308:3.759
    pole.post(x,32.21,.669,.071,y,y+.063,milk)
    pole.post(x+j*.193,32.21,.342,.117,y+.068,y+.206,metal,concrete,-.11)
    pole.post(x+j*.356,32.21,.036,.088,y+.083,y+.186,frame)
  }
  pole.post(799.879,32.21,.294,.294,4.51,4.564,milk)
  pole.post(799.879,32.21,.042,.043,4.532,5.071,concrete)
  k.passage('Teaching D · eastern sidewalk',...[35.08,40,44,48,52,56,60,65,71].map(z=>g.q(802.33,z,.208)))
  // The outdoor stair links both grade levels next to the main flight.
  s.post(767.122,39.533,17.22,1.713,-4.65,.181,metal,concrete)
  for(let i=0;i<25;i++){
    const u=774.239-.371*i,h=-4.14+.1727*(i+1)
    s.post(u,36.967,.374,3.466,-4.711,h,0x979891,concrete)
    s.patch(u,36.967,.361,3.447,'granite',h+.013)
  }
  for(const v of [35.291,38.56]){
    beam(k,s.q(764.952,v,1.31),s.q(774.587,v,-3.104),.064,.054,metal)
    for(let i=0;i<=6;i++)s.post(765.16+1.51*i,v,.053,.064,-.09-.705*i,1.259-.705*i,metal)
  }
  s.post(760.974,36.919,8.64,3.678,-3.72,.185,0xb8b6a6,concrete)
  k.passage('Teaching Complex D north entry',low.q(782.36,39.39,.207),low.q(782.36,36.957,.202),
    low.q(774.584,36.957,.194),s.q(765.157,36.957,.192),s.q(762.35,36.957,.196),
    s.q(762.35,45.397,.196),s.q(780.96,45.397,.198),s.q(780.96,47.44,.21))
}

function newTeaching(k){
  const g=site(k),s=site(k,lowerGrid,58.45)
  const {post}=s
  function tower(x,z,w,d,b,h,n,skin='quartz'){
    const E=volume(s,x,z,w,d,b,h,skin,'roof',0xf7f4ed,true)
    E.forEach((e,i)=>{
      if(e.w<8.59)return
      e.windows(b+.32,h-.59,n,{bay:2.52,width:.536,height:.661,sill:.185,dep:.231,
        trim:0x948c7e,relief:i%2===1,margin:1.31,div:2})
    })
    parapet(s,rectCorners(x,z,w,d),h,0xd1c8ba,.386,.68)
    for(const side of signs){
      post(x+side*(w/2-2.31),z,2.06,d-1.5,-1.34,b+.1,0xbcb7ab)
    }
    return E
  }
  // Two pale high bars flank the lower courtyard. A blue glazed corner and
  // a brick-red plinth distinguish the tall eastern teaching wing.
  eastTower(s)
  eastPodium(k,s,g)
  returnScreen(s)
  redLobby(s)
  for(const z of [43.99,46.398]){
    post(772.44,z,13.08,.097,5.029,5.136,0x949193)
    post(772.44,z-.224,13.08,.119,4.821,5.004,0xbcbeba)
  }
  longTower(s)
  // The southern lecture wing surrounds a square skylight instead of capping it.
  for(const [x,z,w,d] of [[766.21,86,17.07,28.7],[793.13,86,13.37,28.72],[780.64,77.27,12.46,11.12],[773.11,109.58,53.2,19.39]]){
    const E=volume(s,x,z,w,d,6.02,21.73,'porcelain','roof',0xf5f1e6,true)
    if(d>24)E[2].panel(1,E[2].w-1,7.15,8.86,'screen',.049)
    if(w>20)E[1].panel(.1,w-.1,6.98,16.84,'paleBrick')
    parapet(s,rectCorners(x,z,w,d),21.73,concrete,.233,.44)
  }
  const south=volume(s,778.64,99.29,39.2,32.34,-3.82,5.993,'redBrick','sedum')
  south[2].curtain(.345,5.28,1,1.236,{fins:.24,trim:0x77655c})
  post(780.4,91.43,12.03,15.6,6.05,12.26,0x7b8589,0x6d8189)
  plantedRoof(s,783.18,108.97,30.19,15.41,21.81)
  westTower(s)
  const middle=volume(s,702.07,74.74,33.34,23.79,5.23,26.31,'quartz','sedum',0xfaf6ef,true)
  middle[0].panel(.16,23.21,8.11,17.43,'grill',.071)
  middle[1].windows(7.46,25.33,4,{bay:2.6,margin:2})
  tower(694.8,108.95,19.33,19.39,5.29,24,4)
  post(701.79,92.67,33.04,12.98,17.38,18.31,metal,0xb8afa1,0,true)
  const spine=volume(s,700.24,66.26,17.42,38.06,-1.36,5.36,'greyBrick','roof')
  spine[0].door(11.31,4.61,3.76)
  for(let i=0;i<12;i++){
    const x=668.11+i*8.67
    if(i<10)post(x,40.66,.723,.723,-2.24,14.47,milk)
    post(x,35.76,.73,.75,-2.54,14.41,milk)
  }
  for(const y of [5.25,10.12,14.65])pierced(s,716.75,38.67,99.28,9.61,y-.54,y,milk,milk,
    y===5.25?[[713.24,722.74,35.823,38.286]]:[])
  plantedRoof(s,716.75,38.67,99.28,9.61,14.69)
  const facade=edge(s,[766.21,33.86],[667.23,33.86])
  facade.curtain(10.12,14.17,1,1.87,{fins:.131,trim:0x999ca2,band:.16})
  fins(facade,3.78,9.74,.155,orange,.488,.35)
  stair(s,722.58,37.05,.21,5.05,9.34,2.41,pi)
  // External stair towers in warm timber line the open granite plaza.
  const screens=[[724.16,64.45,0],[747.84,103.6,-pi/2],[724.284,81.44,pi/2]]
  for(const [x,z,a] of screens){
    const f=site(k,[...s.p(x,z),s.angle+a],58.45)
    f.post(5.51,-1.6,13.72,2.37,-.68,16.33,0xbe9958)
    fins(edge(f,[-1.24,-.35],[12.34,-.35]),1.12,15.72,.023,0xc0904c,.41,.295)
    f.post(-.612,1.713,1.646,2.393,-.19,.246,0xa9a59e)
    f.patch(-.61,1.712,1.646,2.389,'granite',.268)
    for(let j=0;j<3;j++){
      const h=.285+5.14*j
      const back=j%2
      stair(f,back?10.36:.21,back?4.276:1.71,h,5.14,10.15,2.37,back?pi:0,0xa55032)
      const end=back?-.98:11.56
      f.post(end,2.994,2.391,5.036,h+4.73,h+5.16,0x954732,milk,0,true)
      f.rail([end+(back?-1:1)*1.151,.56],[end+(back?-1:1)*1.151,5.427],h+5.156,1.04,metal)
      if(!back)f.rail([end-1.153,.546],[end+1.15,.546],h+5.16,1.03,metal)
    }
  }
  for(const h of [5.34,10.51,15.66]){
    post(736.32,62.33,34.24,5.41,h-.476,h,concrete,metal,0,true)
    s.rail([719.32,64.98],[752.56,64.98],h,1.07)
    s.rail([719.32,59.65],[752.56,59.65],h,1.07)
  }
  g.patch(711.61,76,87.72,93.13,'granite',.12)
  g.patch(778.11,94.062,45.49,57.006,'granite',.12)
  s.post(754.16,50.754,5.31,30.36,-4.67,.132,concrete)
  s.patch(754.16,50.757,5.32,30.32,'granite',.159)
  for(const x of [675.43,721.42,741.26,751.45]){
    for(let i=0;i<5;i++)g.patch(x+1.5*i,76,.29,74.3,'ash',.142)
    for(let i=0;i<3;i++){
      const z=67.85+i*12.48
      if(x===721.42&&i===1)continue
      // Leave the timber stair's second return flight clear of the canopy.
      const u=x===721.42&&i===2?714.46:x
      g.planter(u,z,3.2,6.45,.54)
      if(u<739)g.tree(u,z,2.62,.33,3)
      g.bench(u-2.28,z,pi/2,false)
    }
  }
  k.flush('Teaching complex · cloisters, angled louvres and external stairs')
}
export function east(k){
  k.art.area('East Gate')
  eastGate(k)
  arts(k)
  newTeaching(k)
}
