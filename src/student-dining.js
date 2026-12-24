// Student Centre, levels 1–2. The bays towards the back follow the
// serving wall on the published ground-floor plan. VR 102–105 supplies
// the colour regions, the drinks island and the two counter elevations.
// Corners outside the panoramas and the newer stalls are interpolated.
import {pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {gold,bronze,levels,hallZ,storey} from './student-plan.js'
import {shx,yyr} from './student-front.js'
import {room,white,ink} from './community-rooms.js'
import {queue,aircon,hotLine,returnTrolley,heartbeat} from './food-hall.js'
import {mealTable,leafyDivider} from './hall-furniture.js'
import {column,beam} from './spatial.js'
import {lights,pot,analogClock} from './sports-fixtures.js'

const labels=[
  ['手工早点','东方宫牛肉拉面','粤式烧腊','山东菜系','江浙菜系','小谷同学','杨国福麻辣烫'],
  ['老长沙盖码饭','黄焖水煮系列','牛肉饭','三及第','哥们铁板饭串烧','粉面担当']
]
const cream=0xfff4dc,lime=0xc6df9a,apricot=0xf4bd43,pine=0x18594b
const bright=0xfffcf5
const S=(i,j)=>[310.326+(i?5.028:4.289)*j,(i&&j>3?-88.894:-89.479)]
const transverse=-82.969
function pass(f,i,H,panes){
  const {post,k,q}=f
  const w=i?5.028:4.289
  const start=S(i,0)[0]-w/2,end=S(i,labels[i].length-1)[0]+w/2
  const back=edge(f,[298.261,-91.721],[345.164,-91.721])
  back.bar(0,back.w,0,H,0xeeeade,.29,-.248)
  // Beyond the dining room the storerooms occupy the service strip.
  const deep=13.396
  for(const x of [304.323,310.989,320.682,329.416,336.6,341.437])
    post(x,-98.349,.164,deep,0,H,milk)
  post(321.914,-96.147,46.226,.167,0,H,white)
  for(const x of [301.52,308.03,315.84,325.12,333.28,339.2,343.25])
    post(x,-93.574,1.136,.192,H-.172,H-.089,bright,bright,0,true)
  for(const [l,r] of [[298.47,start],[end,344.976]]){
    post((l+r)/2,-90.134,r-l,3.567,0,H,0xebe5d4)
    const e=edge(f,[l,-88.287],[r,-88.287])
    const t=e.w/2
    e.bar(t-1.076,t+1.076,.084,1.928,frame,.111,-.052)
    e.bar(t-1.046,t+1.046,1.167,1.907,0x333235,.096,.052)
    e.bar(t-1.192,t+1.192,1.049,1.145,metal,.708,-.121)
    for(const h of [1.106,1.188,1.266])
      for(const j of [-1,0,1])column(e.l,t+j*.52,.247,.193,h,h+.082,0xd8dad2,10,.26)
    e.sign(t-1.192,t+1.192,2.166,2.596,'餐具回收','TRAY RETURN',{bg:i?'#906643':'#617e5b',fg:'#fffced'},.072)
    returnTrolley(f,l+.723,-87.324,-pi/2)
  }
  for(const [j,name] of labels[i].entries()){
    const [x,z]=S(i,j)
    hotLine(f,x,z,0,name,w,3.325,i?'gold':'jade',panes,null,i?(j===0?2:0):({1:14,2:1,6:13})[j])
    // Retractable ribbons separate the queues but leave a central
    // walk-up lane at each till and a cross-aisle to the return rack.
    for(const side of signs){
      const u=x+side*1.021
      queue(f,[[u,z+1.181],[u,z+2.638],[u,z+4.091]],ink)
    }
    const u=x+1.021
    post(u,z+4.129,.482,.042,.87,1.241,frame)
    f.sign([u-.217,z+4.163],[u+.217,z+4.163],.912,1.208,
      i&&!j?'盖码饭':'排队入口','QUEUE',{bg:i?'#a53e33':'#30714e'})
    if((i+j)%3===1||j===0){
      const h=room(f,x-w/2+.129,z+1.826,pi/2)
      returnTrolley(h,0,0)
      if(!i)for(let n=0;n<5;n++)h.post(.021,0,.876,.436,.888+n*.057,.943+n*.057,0x68ae31)
    }
    k.passage('Student Centre · '+name,q(x,transverse),q(x,z+3.996),q(x,z+1.312))
    if(j<1)continue
    k.passage('Student Centre · counter aisle '+(i+1)+'-'+j,q(S(i,j-1)[0],transverse),q(x,transverse))
  }
  k.flush(i?'Shanghexuan · illuminated stalls':'Youranju · service openings')
}
function drinks(f,H){
  // Glazed green tile, green banded fascia and cream wave counter at
  // the round-ended drinks bar opposite the line, as seen in VR 102.
  const g=room(f,310.503,-68.932,-pi/2),{k,post,q}=g,w=8.697
  const u=w*.5
  const ring=(z,r)=>[[-u,-3.694],...arc(-u+r,z-r,r,r,pi/2,pi,6).reverse(),
    ...arc(u-r,z-r,r,r,0,pi/2,6).reverse(),[u,-3.694]]
  const tile=0x1e4831,green=0x729230
  g.base(ring(.172,.584),.004,.102,ink)
  g.base(ring(.215,.636),.101,.932,lime)
  g.base(ring(.292,.691),.932,1.006,white,bright,true)
  g.base(ring(.484,.924),2.637,3.321,white,cream,true)
  for(let j=0;j<4;j++)g.base(ring(.498,.924),2.699+j*.161,2.772+j*.161,green)
  const e=edge(g,[-u,0],[u,0])
  e.bar(u-2.057,u+1.921,2.763,3.28,0x457534,.037,.497)
  e.sign(u-2.03,u+1.89,2.777,3.27,'书亦烧仙草','',{fg:'#fffdd8'},.547)
  for(const i of [-1,0,1])heartbeat(room(g,i*2.437,0),2.439,.23)
  for(const side of signs){
    post(side*(u-.288),-2.276,.563,2.806,1.006,2.663,tile)
    for(let i=0;i<5;i++)post(side*(u-.519+i*.106),-.862,.012,.012,.992,2.661,0x97a894)
  }
  post(0,-3.539,w,.222,1,2.754,tile)
  for(let j=0;j<75;j++)post(-u+.084+j*.116,-3.422,.013,.017,1,2.659,0x54765b)
  post(0,-3.111,w-.173,.613,1.002,1.224,metal)
  for(const [j,name] of ['烧仙草','鲜奶茶','水果茶'].entries()){
    const x=(j-1)*2.143
    post(x,-3.322,2.073,.061,1.873,2.444,ink)
    g.sign([x-.99,-3.268],[x+.99,-3.268],1.904,2.406,name,'',
      {fg:'#ece8de',bg:['#a6532b','#759151','#bc8355'][j]})
    post(x,-2.999,.641,.391,1.228,1.737,0x393b3b)
    for(const m of signs){
      const l=x+m*.214
      column(g,l,-2.781,.088,1.229,1.341,white,7,.116)
      post(l,-2.754,.069,.181,1.447,1.593,metal)
    }
  }
  for(const j of [-1,1]){
    const x=j*1.687
    for(let i=0;i<5;i++)column(g,x,-.219,.078,1.006+i*.046,1.141+i*.046,white,8,.093)
    post(x+.351,-.329,.053,.06,1.003,1.215,metal)
    post(x+.351,-.334,.455,.051,1.096,1.343,ink)
    post(x+.351,-.295,.401,.026,1.114,1.318,0x9bb9ba)
  }
  for(let i=-2;i<=2;i++){
    const x=i*1.523
    post(x,-1.011,.867,.175,2.619,2.642,bright,bright,0,true)
    g.diffuser(x,-1.011,2.572,.894,.178,3.111,2.521,.869)
    post(x,-1.819,.039,.041,3.318,H,frame)
  }
  const exit=f.q(311.847,-69.136)
  k.passage('Student Centre · drinks island',f.q(311.847,-64.222),exit,f.q(311.847,-73.977))
  return exit
}

function lantern(f,x,z,H){
  f.post(x,z,.016,.016,H-1.036,H,ink)
  column(f,x,z,.214,H-1.219,H-1.027,ink,9,.081)
  column(f,x,z,.212,H-1.242,H-1.214,white,9)
  f.post(x,z,.292,.291,H-1.244,H-1.228,bright,bright,0,true)
}
function ceiling(f,i,H){
  const {post,k}=f
  // Slightly recessed central ceiling, plain border and louvred
  // return air grilles. The edge stays clear of the second flight.
  if(i){
    post(321.413,-75.457,44.736,32.612,H,H+.192,white,white,0,true)
    post(313.461,-55.641,28.846,7.176,H,H+.192,white,white,0,true)
    post(337.442,-55.641,12.695,7.176,H,H+.192,white,white,0,true)
  }else post(321.413,-71.986,44.736,39.643,H,H+.192,white,white,0,true)
  for(const x of [302.68,311.76,325.185,338.124]){
    for(const z of [-59.126,-66.264,-73.411,-80.559,-87.687]){
      if(i&&x===325.185&&z< -86)continue
      f.diffuser(x,z,H-.183,2.116,.393,6.384,H-.196,1.023)
    }
  }
  for(const x of [306.129,319.121,332.886,342.614])
    for(const z of [-55.813,-69.592,-82.404])aircon(f,x,z,H-.152)
  for(const x of [301.901,311.759,324.693,338.734])for(const z of [-56.183,-66.018,-75.852])
    post(x,z,.066,9.737,H-.077,H-.041,bright,bright,0,true)
  for(let j=0;j<13;j++){
    const x=300.68+3.405*j
    post(x,-84.183,.808,1.661,H-.029,H+.003,bright,bright,0,true)
    post(x,-80.603,.799,1.611,H-.025,H-.008,bright,bright,0,true)
  }
  for(let j=0;j<4;j++){
    const x=306.408+8.563*j
    post(x,-87.43,8.341,.065,H-.118,H-.019,ink)
    for(let l=-4;l<=4;l++){
      const u=x+.95*l
      post(u,-87.43,.056,.07,H-.298,H-.107,white)
      post(u,-87.43,.071,.077,H-.311,H-.293,bright,bright,0,true)
    }
  }
  if(i){
    for(const [x,w] of [[306.887,7.928],[316.605,7.331],[332.11,11.264]]){
      const rear=x>328,b=rear?-69.24:-67.302,d=rear?19.52:23.468
      post(x,b,w,d,H-.051,H,0x67492a,0x67492a,0,true)
      const n=Math.round(w/.204)
      for(let m=0;m<n;m++)
        post(x+w*((m+.5)/n-.5),b,.111,d,H-.183,H-.05,0xcd9954,0xfcd77a,0,true)
      for(let j=rear?1:0;j<5;j++)for(const d of signs)
        post(x+w*.32*d,-57.663-j*4.718,.131,1.711,H-.201,H-.181,bright,bright,0,true)
    }
  }else{
    for(const x of [316.527,329.054,334.864]){
      post(x,-67.143,5.336,22.467,H-.076,H,0x29292b,ink,0,true)
      for(let j=0;j<12;j++)for(let n=0;n<3;n++){
        const u=x+(n-1)*1.554,z=-57.104-1.759*j-(n%2)*.879
        const hue=(n+j*7)%4===0?bright:(n+j*3)%7?0xf5f4e9:0xd4ccbf
        const outline=arc(u,z,.974,.948,0,pi*2,6)
        f.base(outline,H-.191,H-.079,0xe5e1d9,hue,true)
        f.fill(outline,hue,H-.193)
      }
    }
    for(const x of [301.822,304.321])for(let j=0;j<4;j++){
      const z=-62.978-j*4.869
      post(x,z,1.382,.047,H-.879,H-.803,ink)
      for(const d of [-1,0,1])lantern(f,x+.666*d,z,H)
    }
  }
  k.flush(i?'Shanghexuan · timber trellis':'Youranju · hexagons and pendant lights')
}

function branch(f,x,z,H){
  const {k,q}=f
  column(f,x,z,.493,0,H,0xd79932,16)
  const polar=(a,r,h)=>q(x+Math.cos(a)*r,z+Math.sin(a)*r,h)
  for(let i=0;i<20;i++){
    const a=i*pi/10
    for(const [r,y,R,Y] of [[.525,0,.525,H-1.228],[.525,H-1.228,.627,H-.893],[.627,H-.893,.826,H-.639],
      [.826,H-.639,1.258,H-.409],[1.258,H-.409,1.945,H-.248]]){
      beam(k,polar(a,r,y),polar(a,R,Y),.094,.128,apricot)
    }
    k.quad(polar(a,1.911,H-.209),polar(a,2.041,H-.209),polar(a+pi/10,2.041,H-.209),polar(a+pi/10,1.911,H-.209),bright)
  }
}
function piers(f,i,H){
  const {post,k}=f
  for(const x of [307.45,313.423,320.69,329.53,336.74]){
    for(const z of [-58.46,-67.58,-73.96,-81.39]){
      if(i&&x===329.53&&z===-58.46)continue
      if(!i&&x===307.45&&z===-67.58)continue
      if(i&&(x===307.45||x===329.53)&&z===-67.58){branch(f,x,z,H);continue}
      const a=i?.768:.893
      k.span?.(f,'pier',x,z,a,a)
      post(x,z,a,a,0,H,i?white:0xceead9)
      post(x,z,a+.071,a+.071,.004,.116,metal)
      for(const side of signs)
        for(const m of signs)post(x+.5*a*m,z+.5*a*side,.047,.048,.033,H-.047,i?bronze:0xd3b782)
      if(x===320.69&&z===-58.46||x===313.423&&z===-73.96||x===336.74&&z===-67.58){
        const u=z+a*.5+.081
        post(x,u,1.066,.106,2.041,2.662,ink)
        post(x,u+.069,.983,.029,2.099,2.62,0x28292c)
        f.sign([x-.433,u+.095],[x+.433,u+.095],2.169,2.558,i?'尚荷轩':'悠然居','',{fg:'#e6d8bf'})
      }
    }
  }
}
function seating(f,i){
  const {k}=f
  const red=0xc33537,yellow=0xf0c72f,leaf=0xb6cb65
  const rows=[-56.723,-60.492,-63.104,-65.614,-69.432,-72.068,-75.861,-78.679]
  for(const [index,z] of rows.entries()){
    const row=(x,colour,count=3)=>mealTable(f,x,z,colour,i?0xeabe7f:0xf7f6ed,0,count)
    for(const x of [300.731,303.527,306.486,309.259]){
      if(x>304.5&&z> -60.551)continue
      if(!i&&x>305&&z< -63.3&&z> -74.60)continue
      if(i&&x>305&&z< -64.05&&z> -70.236)continue
      row(x,i?leaf:yellow)
    }
    for(const x of [313.624,316.359,319.054,321.81,327.84,330.576,333.294,336.025,338.795,341.483]){
      if(i&&x===333.294)continue
      if(i&&x>326&&x<332&&z> -60.43)continue
      if(!i&&x===341.483&&z> -59.56||x>338&&z< -74.11)continue
      if(i&&x>326.317&&x<332.789&&z< -64.054&&z> -70.231)continue
      if(i&&x===319.054||!i&&(x===319.054||x===321.81)&&index===6)continue
      if((x===313.624||x===336.025)&&index===5)continue
      row(x,i?(x<320||x>335?leaf:yellow):x<321?(index%3<2?pine:0xde6931):x<333?red:yellow)
    }
  }
  if(i){
    for(const x of [307.45,329.53])for(const v of signs){
      const z=-67.58+v*1.562
      leafyDivider(f,x,z,4.775,.418)
      for(const d of signs){
        const t=z+v*.96
        mealTable(f,x+d*1.169,t,0xf1d044,0xffda92,0,3)
      }
    }
  }else{
    for(const x of [317.856,329.789,335.819])leafyDivider(f,x,-67.64,4.451,.46)
  }
  k.flush(i?'Shanghexuan · tables and banquettes':'Youranju · bands of coloured seats')
}

function outline(f,i,H,panes){
  const {k,post,q}=f
  const fascia=edge(f,[298.881,hallZ],[314.127,hallZ])
  // Left-hand service core and doors, behind the passenger lifts.
  fascia.bar(.018,15.238,.003,H,cream,.184,-.17)
  fascia.bar(.01,8.568,.018,H,0xe7e4d9,6.337,-6.427)
  const back=edge(f,[307.448,-58.243],[298.94,-58.243])
  back.door(1.681,1.481,2.431,.014,2,.104,false)
  back.sign(1.126,2.562,2.526,2.914,'洗手间','',{bg:'#495448'},.155)
  for(const x of [301.289,302.786,304.273]){
    post(x,-59.033,1.466,1.124,0,.864,0xc2b5a2,white)
    post(x,-58.834,.928,.682,.858,.932,white,0xc3c4b9)
    post(x,-58.535,.061,.051,.873,1.252,metal)
    post(x,-58.687,.062,.343,1.201,1.26,metal)
  }
  analogClock(edge(f,[307.559,-51.966],[307.559,-58.117]),3.286,2.48,.411)
  // Double way out to the east arcade and the lobby by the yellow pier.
  if(!i){
    post(342.105,hallZ,3.366,.212,2.906,H,0xeac473)
    lights(f,panes,[340.49,hallZ],[343.719,hallZ],2,2.922,H-.089,.08,bronze,false)
    for(const x of [340.541,343.286])post(x,hallZ,.089,.273,.019,2.932,bronze)
    k.threshold(q(341.918,hallZ),f.angle,2.581)
    k.passage('Youranju · side entrance',q(341.941,-47.894),q(341.941,-55.112),q(333.708,-55.112),q(yyr,-55.112))
  }else{
    // Fully enclose the outdoor upper flight on the second storey.
    for(const x of [327.977,331.144]){
      const e=edge(f,[x,-51.781],[x,-59.201])
      e.bar(0,e.w,0,H,gold,.188,-.09)
      e.panel(.006,e.w,.005,H,'yellowTile',.105)
      e.panel(.006,e.w,.005,H,'yellowTile',-.099)
    }
    post(329.557,-59.241,3.373,.234,0,H,0xf0e9d8)
    k.passage('Shanghexuan · terrace to central aisle',q(336.571,-54.511),q(333.428,-54.511),
      q(333.428,-62.013),q(333.428,-81.99),q(333.428,transverse),q(shx,transverse))
  }
  for(const z of [-54.366,-84.97]){
    pot(f,343.121,z,1.216)
    pot(f,299.489,z<-80?z:-60.059,1.14)
  }
  // Repeated window seats and a noticeboard beside the entrance.
  const notice=edge(f,[314.428,-52.173],[309.773,-52.173])
  notice.bar(.012,4.608,.863,2.293,bronze,.064,-.034)
  notice.panel(.086,4.54,.924,2.223,0xdabe91,.042)
  for(let j=0;j<6;j++){
    const u=.231+.711*j,h=.963+.076*(j%3)
    notice.panel(u,u+.608,h,h+.817,white,.076)
    notice.sign(u+.023,u+.584,h+.529,h+.772,['公示','意见反馈','本周菜谱','餐厅公告','窗口分布','温馨提示'][j],
      '',{bg:j%2?'#805d47':'#337769'},.086)
    for(let t=0;t<5;t++)notice.panel(u+.057,u+.484+.064*(t%2),h+.072+.084*t,h+.103+.084*t,0x94918a,.09)
  }
  k.flush(i?'Shanghexuan · vestibule':'Youranju · side entry')
}

export function studentDining(s,panes){
  const {k}=s,aisles=[]
  for(const i of [0,1]){
    const f=storey(s,i),H=levels[i+1]-levels[i]-.333
    k.art.area('Student Centre · '+(i?'Shanghexuan':'Youranju'),i?.764:.419)
    outline(f,i,H,panes)
    piers(f,i,3.545)
    pass(f,i,3.545,panes)
    if(!i)drinks(f,3.545)
    ceiling(f,i,3.545)
    seating(f,i)
    // Hold the door line in the first few metres of the hall. Upstairs
    // the aisle runs between the two blocks of tables.
    const x=i?shx:yyr
    const middle=[f.q(x,-57.14),f.q(x,-70.244),f.q(x,transverse)]
    if(i){
      middle.splice(0,2,f.q(shx,-55.417),f.q(319.918,-57.198),f.q(319.781,-62.592),f.q(319.781,-79.57))
    }
    k.passage('Student Centre · '+(i+1)+'F from hall to counter aisle',f.q(x,-53.394),...middle)
    aisles.push(middle)
  }
  return (i,j)=>{
    const f=storey(s,i),[x,z]=S(i,j)
    return {name:labels[i][j],points:[...aisles[i],f.q(x,transverse),f.q(x,z+3.842),f.q(x,z+1.227)]}
  }
}
