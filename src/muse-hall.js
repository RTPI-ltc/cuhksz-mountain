// Haiyueting in Muse C. CampusVR 213 looks towards the doors. In 214 the
// green dividers separate the red round-table side from the mixed seating.
// The aisle and stall order are estimates. No texture uses panorama pixels.
import {pass} from './handoff.js'
import * as T from 'three'
import {site,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {parkedBikes} from './bike-park.js'
import {column} from './spatial.js'
import {mealTable,roundDining,leafyDivider,suspendedLamp,stallLine} from './hall-furniture.js'

const cream=0xf0e9d0,bone=0xf6f3e5,lime=0xb7be63,ink=0x302f30,brass=0xa37635
function lantern(s,x,z,y){
  const {post}=s
  post(x,z,.012,.015,y+.192,3.216,0x4c3e2a)
  post(x,z,.016,.016,y-.364,y-.17,0xb4261f)
  for(const sign of signs){
    s.base(arc(x,z,.089,.089,0,2*pi,10),y+sign*.183-.027,y+sign*.183+.028,0x824621)
    column(s,x,z,sign<0?.076:.132,y+sign*.139-.031,y+sign*.139+.032,0xf6b64d,10,sign>0?.076:.132)
  }
  column(s,x,z,.132,y-.109,y+.112,0xffe5a4,10)
  for(let i=0;i<10;i++){
    const t=i*.2*pi
    post(x+.132*Math.cos(t),z+.132*Math.sin(t),.012,.013,y-.112,y+.113,brass)
  }
}
function entrance(s){
  const {k,post,panel}=s
  // Doors are folded outward to leave a clear path in the same mesh as
  // the courtyard. The metal pulls have an offset on both sides.
  const glass=[]
  const pane=(a,b,lo,hi)=>glass.push([s.q(...a,lo),s.q(...b,lo),s.q(...b,hi),s.q(...a,hi)])
  for(const j of signs){
    for(const x of [.924,1.517,2.791,3.373,4.028])post(x*j,.041,.082,.243,.005,3.303,ink)
    for(const y of [.057,.953])post(j*2.487,0,3.135,.089,y,y+.057,ink)
    pane([.917*j,0],[4.034*j,0],.048,3.004)
    const x=j*.919
    for(const z of [.104,1.012])post(x,z,.042,.041,.007,2.393,ink)
    for(const y of [.038,2.351])post(x,.542,.054,.979,y,y+.041,frame)
    pane([x,.122],[x,1.018],.05,2.38)
    for(const i of signs){
      post(x+i*.069,.876,.028,.027,.692,1.648,0xe1ddd1)
      post(x+i*.083,.875,.008,.026,.693,1.646,bone)
    }
    for(const y of [.773,1.52])post(x,.876,.154,.028,y,y+.023,metal)
    post(4.832*j,-.242,1.601,.625,.001,3.212,lime)
    post(4.832*j,-.242,1.618,.632,0,.113,metal)
    post(4.522*j,.127,.141,.11,2.491,2.673,0xfffae1)
    post(4.522*j,.18,.15,.014,2.484,2.687,cream)
    const plaque={bg:'#35312f',fg:'#f7efdc'}
    if(j<0)s.sign([-5.374,.121],[-4.202,.121],.427,2.018,'海月廷','一楼餐厅',plaque)
    else s.sign([4.161,.121],[5.436,.121],1.842,2.396,'思廷书院','MUSE COLLEGE',plaque)
  }
  for(const y of [2.367,3.024])post(0,0,8.12,.16,y,y+.078,ink)
  pane([-1.107,.017],[1.107,.017],2.407,3.071)
  post(0,-.203,8.81,.632,3.081,3.342,cream,cream,0,true)
  post(1.168,.92,.246,3.612,3.103,3.288,0xe1d9bf,cream,0,true)
  for(const x of [-4.72,1.166])lantern(s,x,1.348,x<0?2.831:2.79)
  lantern(s,1.158,-.718,2.76)
  // A little brass display case against the right jamb.
  post(4.558,.507,1.34,.67,.002,.364,0x443325)
  for(const j of signs)for(const i of signs)post(4.558+j*.651,.507+i*.32,.036,.037,.31,1.762,brass)
  for(let i=0;i<3;i++){
    const h=.396+i*.462
    post(4.558,.507,1.33,.693,h,h+.036,brass,cream)
    for(let j=0;j<4;j++){
      const x=4.057+j*.318
      post(x,.569,.286,.431,h+.041,h+.068,cream)
      column(s,x,.621,.109,h+.065,h+.186,0xe6aa53,6,.079)
      s.base(arc(x,.621,.082,.082,0,pi*2,6),h+.163,h+.193,0x9f6932)
    }
  }
  post(4.558,.507,1.376,.711,1.73,1.799,brass)
  pane([3.887,.859],[5.231,.859],.386,1.74)
  k.threshold(s.q(0,0,.012),s.angle,1.777)
  k.flush('Muse · outward-opening restaurant entrance')
  for(const points of glass)k.quad(...points,0x6690a0)
  const material=new T.MeshLambertMaterial({name:'clearGlass',vertexColors:true,transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide})
  k.flush('Muse · pivot glass',false,material)
}
function interior(s){
  const {k,post,patch}=s
  // Orientation from the lobby. Counters at the far end, open aisle from
  // the grey strip to the collection counter, round tables by the windows.
  patch(0,-8.606,58.411,17.431,'polished',.012)
  post(0,-8.63,58.412,17.42,3.314,3.465,0xd9d2ba,cream,0,true)
  s.panel([-29.212,-17.23],[29.212,-17.23],-.21,3.35,'porcelain')
  for(const j of signs){
    const x=29.144*j
    post(x,-8.617,.16,17.25,-.18,3.351,0xbdbba3)
    const end=edge(s,[x,-8.61-8.57*j],[x,-8.61+8.57*j])
    end.curtain(.34,3.01,1,1.362,{trim:ink,d:.136,band:.094})
    const inner=edge(s,[x,-8.61+8.57*j],[x,-8.61-8.57*j])
    inner.curtain(.269,2.964,1,1.453,{trim:milk,d:.117,band:.12,light:2})
    const u=j===1?5.63:-29.135,U=j===1?29.135:-5.63
    const side=edge(s,[u,0],[U,0])
    const restaurant=edge(s,[U,0],[u,0])
    side.curtain(.145,3.02,1,1.136,{trim:ink,d:.151,band:.094})
    side.panel(0,side.w,3.02,3.341,cream,.177)
    side.panel(0,side.w,-.286,.163,0x81796b,.17)
    side.bar(.01,side.w,.933,1.019,frame,.115,.124)
    for(let i=0;i<5;i++){
      const a=side.w*(i+.5)/5
      side.bar(a-.211,a+.162,.01,3.37,lime,.482,-.334)
      if(i<4){
        const x=a+.434
        side.bar(x,x+3.631,.901,1.763,0xd9ebf2,.097,.182)
        side.sign(x+.041,x+3.59,1.461,1.733,i%2?'服务指南':'文明用餐','',{bg:'#3680a8'},.312)
        // Inside the hall the back of the notice has a different header.
        const r=restaurant.w-x-3.631
        restaurant.panel(r,r+3.631,.897,1.767,0xeae4d6,.054)
        restaurant.sign(r+.046,r+3.585,1.395,1.72,'海月廷','HAI YUE TING',{bg:'#544a3f',fg:'#f9eed9'},.082)
        for(let line=0;line<3;line++)restaurant.panel(r+.24,r+3.39-.29*line,1.275-.091*line,1.307-.091*line,0x979078,.086)
        for(let j=0;j<4;j++)side.panel(x+.136,x+3.23-j*.361,1.279-j*.091,1.313-j*.091,0x7794a8,.304)
      }
    }
  }
  for(const x of [-20.11,-10.43,9.36,19.67])for(const z of [-5.58,-12.25]){
    column(s,x,z,.254,.007,2.374,lime,12)
    column(s,x,z,.256,2.374,3.339,0xdedf9f,12,.719)
  }
  for(const x of [-22.38,-14.137,-6.25,3.938,13.042,22.384]){
    post(x,-8.52,.436,16.92,3.124,3.318,cream,cream,0,true)
    post(x+.431,-8.51,.143,16.91,3.032,3.16,0xeae1c8,cream,0,true)
    for(let j=0;j<4;j++){
      const z=-2.691-j*3.579
      suspendedLamp(s,x-2.114,z,3.321)
      s.diffuser(x-2.114,z,2.86,0,0,5.36,2.83,1.54)
      s.diffuser(x+1.271,z,3.03,0,0,6.68,3.03,1.474)
      post(x+1.271,z,.173,2.753,3.029,3.216,0xfffada,0xf0eadc,0,true)
      if(j%2===0){
        post(x-1.041,z,1.045,1.046,3.13,3.312,cream,cream,0,true)
        patch(x-1.041,z,.874,.876,'louver',3.121,0xccbc99)
        post(x-1.041,z,.734,.738,3.109,3.129,bone,bone,0,true)
      }
    }
  }
  const seats=[0x245197,0xa4c57d,0x353431,0xe6ac4c,0xf8f5ec,0x20232b,0x1d3560]
  for(let i=0;i<5;i++){
    const z=-2.283-i*2.416
    mealTable(s,-5.512,z,seats.slice(i),i%2?0xf1e1c2:bone,0,4)
    mealTable(s,-12.518,z,seats.slice(4-i),i%2?0xddc28d:bone,0,3)
    if(i%2===0)for(let j=0;j<4;j++)roundDining(s,4.32+j*3.57,z,i===4?0xbb4438:0xd83327,.19*j,'rice')
  }
  for(const j of signs){
    leafyDivider(s,j*3.764,j<0?-3.491:-4.115,3.593,.383)
    leafyDivider(s,j*5.132,j<0?-8.323:-9.337,7.022,.394)
  }
  for(const j of [-1,1])post(j*22.87,-9.127,8.379,16.637,.014,3.37,0xb8c283)
  pass(s,6,.033,-14.641,1.014)
  stallLine(s,2.119,-15.199,[['风味烧腊','ROAST','#983c29'],['云贵米线','RICE NOODLES','#366066'],['现烤面包','BAKERY','#ab6c28'],['笼仔面','NOODLES','#665d31']])
  for(const j of signs)for(let i=0;i<4;i++){
    const z=-14.071+i*.94
    column(s,1.346*j,z,.046,0,.97,0x4c4342,8)
    s.base(arc(1.346*j,z,.145,.146,0,pi*2,8),0,.045,frame)
    if(i<3)post(1.346*j,z+.469,.039,.941,.844,.914,0xb93931)
  }
  k.flush('Muse · Haiyueting, counters and exposed ducts')
  // Diffusers stay bright under the opaque ceiling. Their luminous
  // material is baked into the download and adds no per-light shader cost.
  for(const x of [-22.38,-14.137,-6.25,3.938,13.042,22.384])for(let j=0;j<4;j++){
    const z=-2.691-j*3.579
    if(Math.abs(x+1.271)<18.56)patch(x+1.271,z,.151,2.73,0xfff4d9,3.017)
    if(Math.abs(x-2.114)<18.56){
      column(s,x-2.114,z,.086,2.839,2.976,0xffefda,8,.079)
      s.base(arc(x-2.114,z,.071,.071,0,2*pi,8),2.822,2.842,0xfff3d6,0xfff1ce,true)
    }
  }
  k.flush('Muse · restaurant lights',false,new T.MeshLambertMaterial({
    vertexColors:true,emissive:0xfff7d8,emissiveIntensity:.69,side:T.DoubleSide
  }))
  const p=(z,x=0)=>s.q(x,z,.012)
  k.passage('Haiyueting · two open leaves to the main counter',p(10.32),p(3.292),p(.4),p(-5.91),p(-13.28))
}
export function haiyueting(g){
  const {k}=g
  const s=site(k,[...g.p(-20.74,-32.83),g.angle],g.y(-20.74,-32.83)+.172)
  k.art.area('Muse · Haiyueting',0.69)
  s.patch(-.496,5.063,41.446,10.421,'amberBrick',-.009)
  s.patch(-1.937,5.077,.733,10.413,'guideBrick',.007)
  s.patch(-.419,9.821,41.647,.218,'louver',.019)
  s.bench(-.83,11.431,0,false)
  for(const x of [-26.785,-12.682,12.682,22.084])s.post(x,.512,.714,.713,-.22,3.318,cream)
  // The terrace is supported at the ends, with a clear reveal at the door.
  g.post(-43.619,-38.363,13.02,12.862,3.435,3.706,0xc9c2b2,cream,0,true)
  k.flush('Muse · covered approach')
  entrance(s)
  interior(s)
  parkedBikes(g,[-37.678,-26.386],[-31.183,-26.389],7,.166,4,[3])
  k.flush('Muse · cycle rack at the edge of the forecourt')
  k.art.area('Muse')
}
