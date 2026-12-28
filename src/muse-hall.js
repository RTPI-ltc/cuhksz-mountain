// Haiyueting in Muse C. CampusVR 213 looks towards the doors. In 214 the
// green dividers separate the red round-table side from the mixed seating.
// The aisle and stall order are estimates. No texture uses panorama pixels.
import {restaurantApron} from './muse-apron.js'
import {diningRoom} from './muse-room.js'
import * as T from 'three'
import {site,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {parkedBikes} from './bike-park.js'
import {column,beam} from './spatial.js'

const cream=0xf0e9d0,bone=0xf6f3e5,lime=0xb7be63,ink=0x302f30,brass=0xa37635
function lantern(s,x,z,y){
  const {post}=s
  post(x,z,.012,.015,y+.189,4.112,0x4c3e2a)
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
    const outer=j>0?4.034:3.569
    const stiles=j>0?[.924,1.516,2.814,3.393,outer]:[.924,1.626,2.896,outer]
    for(const x of stiles){
      post(x*j,.041,.086,.243,.005,3.752,ink)
      if(x>.93)post(x*j,.105,.104,.338,3.749,4.097,ink)
    }
    post(j*(outer+.921)/2,0,outer-.918,.089,.057,.114,ink)
    pane(j>0?[.917,0]:[-outer,0],j>0?[outer,0]:[-.917,0],.048,3.743)
    const x=j*.919
    for(const z of [.104,1.012])post(x,z,.042,.041,.007,2.503,ink)
    for(const y of [.038,2.46])post(x,.542,.054,.979,y,y+.041,frame)
    pane([x,.122],[x,1.018],.05,2.47)
    for(const i of signs){
      post(x+i*.069,.876,.028,.027,.692,1.648,0xe1ddd1)
      post(x+i*.083,.875,.008,.026,.693,1.646,bone)
    }
    for(const y of [.773,1.52])post(x,.876,.154,.028,y,y+.023,metal)
    const mid=j*(outer+5.631)*.5
    post(mid,-.242,5.631-outer,.625,.001,4.152,lime)
    post(mid,-.242,5.641-outer,.632,0,.113,metal)
    post(4.522*j,.127,.141,.11,2.491,2.673,0xfffae1)
    post(4.522*j,.18,.15,.014,2.484,2.687,cream)
    const plaque={bg:'#35312f',fg:'#f7efdc'}
    if(j<0)s.sign([-5.542,.121],[-4.741,.121],.427,2.018,'海月廷','一楼餐厅',plaque)
    else s.sign([4.161,.121],[5.436,.121],1.842,2.396,'思廷书院','MUSE COLLEGE',plaque)
  }
  for(const y of [2.499,3.063,3.714])post(.233,0,7.63,.16,y,y+.064,ink)
  pane([-1.107,.017],[1.107,.017],2.555,3.758)
  post(0,-.203,8.81,.632,3.782,4.156,cream,cream,0,true)
  post(1.168,-.741,.213,1.518,3.864,4.099,0xe1d9bf,cream,0,true)
  for(const x of [-4.322,1.166])lantern(s,x,.809,x<0?3.284:3.853)
  lantern(s,1.717,.119,3.638)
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
  for(const points of glass)k.quad(...points,0x465858)
  const material=new T.MeshLambertMaterial({name:'clearGlass',vertexColors:true,transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide})
  material.forceSinglePass=true
  material.userData.exteriorTint=.962
  k.flush('Muse · pivot glass',false,material)
}
// Free-standing stainless poster frames follow the glass return. Labels
// indicate their subject. The small print on the forms stays schematic.
function boards(e){
  const {l,bar,sign,panel}=e
  for(const [i,[a,w]] of [[.054,.968],[1.143,1.751],[3.021,1.858],[5.008,1.805]].entries()){
    for(const x of [a+.038,a+w-.038]){
      bar(x-.021,x+.021,.024,1.842,metal,.046,.473)
      bar(x-.026,x+.026,.024,.062,metal,.583,.261)
      for(const j of signs)beam(l.k,l.q(x,.49,.182),l.q(x,.509+j*.282,.043),.032,.032,metal)
    }
    bar(a,a+w,.751,1.836,metal,.05,.486)
    panel(a+.028,a+w-.028,.784,1.79,0xc8e0eb,.542)
    sign(a+.033,a+w-.033,1.679,1.791,i===0?'服务指南':'食品安全信息公示栏','',{bg:i?'#184977':'#4789b3'},.554)
    const n=[2,3,5,3][i],cols=(w-.082)/n
    for(let j=0;j<n;j++)for(let m=0;m<2;m++){
      const x=a+.041+j*cols,y=.8+m*.43
      panel(x,x+cols-.021,y,y+.414,i===3&&j===2?0x4294ca:0xfaf8f1,.564)
      panel(x,x+cols-.021,y+.352,y+.412,i?0x409bc7:0x86afbf,.571)
      if(i===3&&j===2){
        for(const u of [.15,.41,.68])for(const v of [.032,.204]){
          const c=x+cols*u
          panel(c,c+.081,y+v,y+v+.125,0xeceadc,.579)
          panel(c+.017,c+.067,y+v+.028,y+v+.107,0x496176,.586)
        }
      }else{
        for(let z=0;z<5;z++)panel(x+.023,x+cols-(z===1?.111:.057),y+.066+z*.055,y+.079+z*.055,0x79898c,.573)
        if(i===1||i===2)panel(x+cols-.135,x+cols-.063,y+.026,y+.099,0xc5847b,.583)
      }
    }
    // Printed backs stay plain from the dining tables.
    const X=e.w-a-w
    const other=edge(l,[e.w,0],[0,0])
    other.panel(X+.02,X+w-.02,.773,1.827,0xede3cc,-.475)
  }
  // Red cabinet and its three glazed doors to the right of the boards.
  const A=7.097
  bar(A,A+1.571,.023,1.825,0xa54236,.454,.189,0xbb5a49)
  bar(A-.009,A+1.588,1.81,1.874,0xb74738,.49,.177)
  sign(A+.174,A+1.395,1.649,1.805,'应急器材','',{fg:'#ffe0a6'},.661)
  for(let j=0;j<3;j++){
    const x=A+.039+j*.502
    panel(x,x+.477,.152,1.622,0xcf6859,.655)
    panel(x+.041,x+.434,.322,1.553,0x512f2b,.673)
    for(let k=0;k<3;k++){
      const y=.352+.394*k
      panel(x+.057,x+.382,y,y+.023,0xcc7572,.684)
      panel(x+.128,x+.289,y+.03,y+.251,k===1?0xd66b52:0x9e4d3a,.687)
    }
    bar(x+.357,x+.395,.781,.998,brass,.059,.682)
  }
}

function glassLine(e,panes){
  const {l,bar,w}=e
  const n=Math.round(w/1.153)
  for(let i=0;i<=n;i++){
    const u=w*i/n
    bar(u-.034,u+.034,.061,3.817,ink,.18,-.035)
    if(i<n){
      const v=w*(i+1)/n
      panes.push([l.q(u,.027,.152),l.q(v,.027,.152),l.q(v,.027,3.728),l.q(u,.027,3.728)])
    }
  }
  for(const h of [.162,2.514,3.725])bar(.01,w,h,h+.073,ink,.143,-.018)
}

function interior(s){
  const {k,post,patch}=s
  // Orientation from the lobby. Counters at the far end, open aisle from
  // the grey strip to the collection counter, round tables by the windows.
  patch(0,-9.598,58.411,19.402,'lunaTile',.012)
  post(0,-9.616,58.412,19.173,3.314,4.151,0xbdb99f,cream,0,true)
  // Deep return above the glass is in shadow behind the upper fanlights.
  post(0,-.046,58.312,.088,3.335,3.727,0x484641)
  s.panel([-29.212,-19.196],[29.212,-19.196],-.21,3.35,'porcelain')
  const panes=[]
  for(const j of signs){
    const x=29.144*j
    // Across the round tables, daylight is visible through the entire
    // end wall. Use a single layer of glazing between the aluminium posts.
    post(x,-9.612,.167,19.24,-.18,.199,0x9c9a8b)
    post(x,-9.612,.235,19.24,2.911,3.351,cream)
    post(x,-18.021,.19,2.389,.107,3.149,cream)
    for(let i=0;i<=14;i++){
      const z=-16.831+1.201*i
      post(x,z,.151,i%3?.058:.112,.118,3.223,0x555b56,metal)
      if(i<14){
        const u=j>0?z+1.201:z,v=j>0?z:z+1.201
        panes.push([s.q(x,u,.158),s.q(x,v,.158),s.q(x,v,2.996),s.q(x,u,2.996)])
      }
    }
    for(const h of [1.136,2.325])post(x,-8.416,.109,16.807,h,h+.074,0x515951)
    const f=edge(s,[x,-8.44+8.357*j],[x,-8.44-8.357*j])
    f.bar(7.349,9.38,2.31,2.586,milk,.268)
    f.sign(7.876,8.874,2.395,2.57,'安全出口','EXIT',{fg:'#effde2',bg:'#2d7651'},.291)
    for(const t of signs){
      f.bar(8.371+t*.092,8.405+t*.092,.822,1.449,metal,.132)
    }
    const u=j===1?5.63:-29.135,U=j===1?29.135:-5.63
    const side=edge(s,[u,0],[U,0])
    const restaurant=edge(s,[U,0],[u,0])
    glassLine(side,panes)
    if(j>0)boards(side)
    for(const u of [7.529,10.774,15.917,19.83])lantern(s,j*u,1.081,3.531)
    side.panel(0,side.w,3.785,4.161,cream,.177)
    side.panel(0,side.w,-.286,.163,0x81796b,.17)
    side.bar(.01,side.w,.933,1.019,frame,.115,.124)
    for(let i=0;i<5;i++){
      const a=side.w*(i+.5)/5
      side.bar(a-.211,a+.162,.01,4.114,lime,.482,-.334)
      if(j<0&&i===1){
        const x=a+.434
        side.bar(x,x+3.631,.901,1.763,0xd9ebf2,.097,.182)
        side.sign(x+.041,x+3.59,1.461,1.733,i%2?'服务指南':'文明用餐','',{bg:'#3680a8'},.312)
        // The service alcove conceals the inside of this notice.
        const r=restaurant.w-x-3.631
        restaurant.panel(r,r+3.631,.897,1.767,0xeae4d6,.054)
        restaurant.sign(r+.046,r+3.585,1.395,1.72,'海月廷','LUNA MARINA',{bg:'#544a3f',fg:'#f9eed9'},.082)
        for(let line=0;line<3;line++)restaurant.panel(r+.24,r+3.39-.29*line,1.275-.091*line,1.307-.091*line,0x979078,.086)
        for(let j=0;j<4;j++)side.panel(x+.136,x+3.23-j*.361,1.279-j*.091,1.313-j*.091,0x7794a8,.304)
      }
    }
  }
  k.flush('Muse · glazed returns and notices beside the entrance')
  for(const quad of panes)k.quad(...quad,0xaabebd)
  const streetGlass=new T.MeshLambertMaterial({
    name:'clearGlass',vertexColors:true,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide
  })
  streetGlass.forceSinglePass=true
  streetGlass.userData.exteriorTint=.941
  k.flush('Muse · full height glass beside the red chairs',false,streetGlass)
  diningRoom(s)
}
export function haiyueting(g){
  const {k}=g
  const s=site(k,[...g.p(-20.74,-32.83),g.angle],g.y(-20.74,-32.83)+.172)
  k.art.area('Muse · Haiyueting',0.69)
  restaurantApron(s)
  for(const x of [-26.785,-12.682,12.682,22.084])s.post(x,-.344,.622,.546,-.22,4.169,cream)
  // The terrace is supported at the ends, with a clear reveal at the door.
  g.post(-43.619,-38.363,13.02,12.862,3.435,3.706,0xc9c2b2,cream,0,true)
  k.flush('Muse · covered approach')
  entrance(s)
  interior(s)
  parkedBikes(g,[-46.143,-23.584],[-39.614,-23.584],7,.166,4,[3])
  k.flush('Muse · cycle rack at the edge of the forecourt')
  k.art.area('Muse')
}
