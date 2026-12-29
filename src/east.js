// East entrance and cultural precinct. The bridge and gate are different
// parts of the approach. Compare the public VR views 3–9, 35–36, the Phase II
// section and oblique view of Li Wen Hall. Slab levels are reconstructed.
import {beam} from './spatial.js'
import {redLobby} from './coffee-bar.js'
import {gatePlanting} from './gate-planting.js'
import {checkpoint} from './east-arrival.js'
import {greenGallery} from './green-gallery.js'
import {site,lowerGrid,rectCorners,pi,arc,signs} from './site.js'
import {edge,volume,parapet,concrete,frame,milk,metal} from './envelope.js'
import {fins,plantedRoof,stair} from './teaching.js'
import {ceremonialHall,meetingWalk} from './conference-walk.js'
import {eastSquare} from './east-square.js'
import {lowerHall} from './liwen-podium.js'
import {openHall} from './liwen-shell.js'
import {shawCentre} from './shaw-centre.js'
import {meetingComplex} from './meeting-shell.js'
import {lantern} from './li-wen.js'
import {eastTower,longTower,westTower} from './east-towers.js'
export const eastIds=new Set([556004691,1162754685,1551981930,1552027544,
  1551981911,1551981912,1551981915,1551981916,1551981917,1551981918,1551981919,
  1551981920,1551981921,1551981922,1551981924,1551981925])
const sand=0xd1c7b3, limestone=0xe2ded2, ink=0x303b47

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
  const back=-27.349,front=39.987,span=front-back,mid=(back+front)*.5
  const bridge=volume(s,762.142,mid,13.516,span,11.312,17.191,'zinc','roof',0xb0b1b4,true)
  for(const i of [0,2]){
    const E=bridge[i],P=E.l.q
    const n=i===0?23:33,run=E.w/n
    E.curtain(12.453,15.738,1,run,{fins:.221,trim:0x60656c,band:.08,light:0})
    for(let j=0;j<=n;j++){
      const u=run*j,offset=i===0?-.831:.517
      const hue=i===0?0xb59b58:j%2?0x777672:0x79736d
      k.quad(P(u,.209,12.391),P(u+offset,1.31,12.391),P(u+offset,1.31,15.789),P(u,.209,15.789),hue)
      E.panel(u+offset-.042,u+offset+.042,12.391,15.789,i===0?0xd7bb7b:metal,1.342)
    }
    E.bar(0,E.w,15.715,17.225,metal,1.347,.003,concrete,true)
    E.bar(0,E.w,11.278,12.462,0xc3c2bc,1.39,.002,concrete,true)
  }
  bridge[0].sign(11.887,54.025,15.861,17.108,'Welcome to The Chinese University of Hong Kong, Shenzhen','',
    {bg:'#704285',fg:'#fffdf6'},1.406)
  bridge[2].sign(5.367,39.497,11.453,12.817,'Welcome to The Chinese University of Hong Kong, Shenzhen','',
    {bg:'#684480',fg:'#fcf8f1'},1.446)
  // This face is more deeply shaded than the golden face towards the lawn.
  bridge[2].bar(0,span,17.185,17.989,0x777c85,1.453,-.147)
  bridge[2].bar(0,span,11.398,12.773,0xa8a9a9,1.361,-.041)
  // Shadow gaps in the pale aluminium soffit and the continuous deep rim.
  for(let i=0;i<=13;i++)post(762.142,-26.812+5.072*i,13.734,.253,10.581,11.417,0xa8aba8,concrete,0,true)
  for(let j=0;j<58;j++)post(755.561+j*.231,mid,.092,span-.191,11.147,11.344,0x73777b)
  post(762.134,-1.675,12.688,2.421,-4.1,11.391,milk,0xcdccc5)
  post(768.627,-1.149,2.131,3.018,-4.22,11.371,limestone,concrete)
  post(755.673,-1.718,1.83,3.555,-3.39,11.342,concrete)
  for(const z of [-.066,-3.55])post(762.143,z,13.351,.169,10.716,11.422,0x999393,concrete,0,true)
  // Wide flight, intermediate landing, two narrower side stairs.
  post(752.34,15.53,19.84,34.55,-4.34,.094,0xaaa496)
  patch(752.28,15.61,19.84,34.53,'granite',.108)
  for(let i=0;i<25;i++){
    const x=762.49+.58*i+(i>10?1.97:0),t=.095-(i+1)*.161
    for(const [v,d] of [[15.75,22.92],[.987,2.675],[30.513,2.675]]){
      post(x,v,.592,d,-4.53,t,0x777879,0xbcbabc)
      patch(x,v,.579,d,'gateSlabs',t+.018,0xf4f4f6)
      patch(x+.233,v,.069,d,0xa6a7aa,t+.027)
      post(x+.289,v,.034,d,t-.147,t-.009,0x7e7e82,0xb7b4ad)
      if(i===10){
        post(x+1.27,v,1.98,d,-4.5,t,0xaeada9)
        patch(x+1.27,v,1.972,d,'gateSlabs',t+.018,0xf4f4f6)
      }
    }
  }
  for(const j of signs){
    const inner=15.75+j*11.58,outer=15.75+j*13.337,v=(inner+outer)/2
    // The green verge follows the stair, including its level middle break.
    // A vertical wall across its downhill end would mask the side flights.
    const profile=[[761.598,.09],[762.49,.09],[768.291,-1.632],[770.353,-1.632],[778.377,-3.916],[779.376,-3.916]]
    for(let m=1;m<profile.length;m++){
      const [x,y]=profile[m-1],[u,h]=profile[m]
      for(const z of [inner,outer]){
        const a=s.q(x,z,y+.251),b=s.q(u,z,h+.251)
        k.quad(s.q(x,z,-4.401),s.q(u,z,-4.401),b,a,0xadaeab)
        beam(k,a,b,.236,.133,0xd1d2cd)
        k.quad(a,b,s.q(u,z,h+.417),s.q(x,z,y+.417),0x536a3c)
      }
      k.art.skin('hedge',[s.q(x,inner,y+.421),s.q(u,inner,h+.421),s.q(u,outer,h+.421),s.q(x,outer,y+.421)],u-x,1.757)
    }
    s.panel([779.382,inner],[779.382,outer],-4.401,-3.683,0xa7a7a2)
    s.panel([779.383,inner],[779.383,outer],-3.689,-3.495,0x506339)
    s.tree(764.842,v,2.404,.337,3,-.14)
    s.tree(775.912,v,2.665,.411,3,-3.019)
    // Treads, landings and stainless handrails share one height profile.
    for(const z of [inner,outer]){
      const points=profile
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
  ceremonialHall(s)
  lantern(s)
  const west=volume(s,758.14,-47.23,15.53,24.91,-.206,10.59,'porcelain','roof',0xf7f3ec)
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
  post(779.67,-47.889,27.853,20.921,-.347,.096,0xb5b5af)
  patch(779.71,-41.823,27.791,8.799,'granite',.123)
  for(let i=0;i<5;i++)patch(779.704,-43.96+i*1.157,27.74,.161,'ash',.141)
  // From the lower road up to the entrance. Two intermediate landings
  // follow the three groups of treads shown in the architect's 1F plan.
  const rise=5.567/33,step=.256,land=.717,segments=[],upper=.097,front=-37.427
  let end=front
  for(let i=0;i<33;i++){
    const h=upper-(i+1)*rise,v=end
    const d=step+(i===10||i===21?land:0)
    end=v+d
    s.post(779.712,v+d/2,27.593,d+.003,-6.38,h,0x9c9995,0xd3d0c8)
    s.patch(779.712,v+d/2,27.526,d-.005,'granite',h+.013)
    s.patch(779.712,v+d-.037,27.507,.048,0xdedacb,h+.019)
    if(i%11===0)segments.push([v,h+rise])
    if(i%11===10)segments.push([v+step,h])
  }
  for(const x of [766.102,793.241]){
    for(let i=1;i<segments.length;i++){
      const [v,h]=segments[i-1],[V,H]=segments[i]
      beam(k,s.q(x,v,h+.052),s.q(x,V,H+.052),.27,.208,concrete)
      beam(k,s.q(x,v,h+1),s.q(x,V,H+1),.062,.061,metal)
      for(let j=0;j<(V-v>2?3:1);j++){
        const t=j/3,y=h+(H-h)*t
        post(x,v+(V-v)*t,.052,.049,y-.151,y+1,frame)
      }
    }
    post(x,end,.068,.057,-5.815,-4.462,frame)
  }
  post(797.079,-35.696,7.571,5.88,-6.16,.043,0xc9c2b8)
  patch(797.075,-35.701,7.476,5.86,'granite',.065)
  s.rail([800.79,-32.711],[793.371,-32.711],.067,.966)
  post(797.071,-32.62,7.55,.296,-5.971,.079,0xaeaaa7)
  s.panel([793.32,-32.463],[800.86,-32.463],-5.8,.065,'limestone')
  s.panel([793.287,-32.625],[793.287,-37.418],-5.8,.083,'limestone')
  k.passage('Li Wen Hall front steps',s.q(777.385,-44.4,.14),
    ...segments.map(([v,h])=>s.q(777.385,v,h)),g.q(777.385,-26.51,.17))
  openHall(s)
  lowerHall(s,g)
  shawCentre(s,g)
  meetingWalk(s,g)
  meetingComplex(s)
  g.patch(696.72,-37.12,89.64,21.24,'granite',.082)
  g.patch(679.66,-67.45,17.8,34.22,'lawn',.091,0xd3e5a4)
  for(const i of [0,1,2])g.tree(661.88+7.68*i,-49.65,3.46,.618)
  g.tree(681.247,-53.882,3.46,.618)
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
    // The two central returns end behind the noticeboard at Symposium.
    const depth=x<778?2.441:4.07
    s.post(x,40.095+depth*.5,.772,depth,.187,5.747,0xcccabe)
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
  gatePlanting(k)
  g.patch(802.052,53.37,3.867,38.87,'granite',.206)
  g.patch(802.471,55.625,1.439,41.57,'sand',.226,0xf7f7fc)
  g.patch(801.718,55.608,.085,41.57,'louver',.235,0x535158)
  g.patch(802.471,28.382,1.439,13.09,'sand',.229,0xf7f7fc)
  g.patch(801.718,28.389,.086,13.08,'louver',.238,0x535158)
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
    s.q(762.35,45.397,.196),s.q(778.515,45.397,.198),s.q(778.515,47.44,.21))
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
  greenGallery(s,g)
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
