// Student Centre, levels 1–2. The bays towards the back follow the
// serving wall on the published ground-floor plan. VR 102–105 supplies
// the colour regions, the drinks island and the two counter elevations.
// Corners outside the panoramas and the newer stalls are interpolated.
import {pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {gold,bronze,levels,hallZ,upperHall,storey,pondPortal} from './student-plan.js'
import {shx,yyr} from './student-front.js'
import {room,white,ink} from './community-rooms.js'
import {aircon} from './food-hall.js'
import {stall,cross,serviceLine} from './student-line.js'
import {drinks,clayPots} from './student-islands.js'
import {serviceEnds} from './student-service.js'
import {poster} from './poster-art.js'
import {chair,dinerSeat,mealTable,leafyDivider} from './hall-furniture.js'
import {column,beam} from './spatial.js'
import {lights,pot,analogClock} from './sports-fixtures.js'

const cream=0xfff4dc,apricot=0xf4bd43,pine=0x155644,bright=0xfffcf5
function lantern(f,x,z,H){
  f.post(x,z,.016,.016,H-1.036,H,ink)
  column(f,x,z,.214,H-1.219,H-1.027,ink,9,.081)
  column(f,x,z,.212,H-1.242,H-1.214,white,9)
  f.post(x,z,.292,.291,H-1.244,H-1.228,bright,bright,0,true)
}
function ceiling(f,i,H){
  const {post,k}=f
  // Recesses stop at the enclosed upper flight, keeping its full height.
  const {front,back,wall}=pondPortal
  if(i){
    for(const [a,b,r] of [[-91.755,back,343.781],[back,front,wall],[front,-66.828,343.781]])
      post((299.045+r)/2,(a+b)/2,r-299.045,b-a,H,H+.192,white,white,0,true)
    post(313.461,-64.056,28.846,5.547,H,H+.192,white,white,0,true)
    post(337.442,-64.056,12.695,5.547,H,H+.192,white,white,0,true)
  }else{
    const L=299.045,R=343.781
    post((wall+L)/2,-71.986,wall-L,39.643,H,H+.192,white,white,0,true)
    for(const [a,b] of [[-91.808,back],[front,-52.165]])
      post((R+wall)/2,(a+b)/2,R-wall,b-a,H,H+.192,white,white,0,true)
  }
  for(const x of [302.68,311.76,323.086,334.413]){
    for(const z of [-59.126,-65.364,-71.019,-77.056,-83.239]){
      if(i&&(z>-61||x===334.413&&z> -66))continue
      f.diffuser(x,z,H-.251,2.116,.393,6.384,H-.244,1.236)
    }
  }
  const strip=(x,z,w,d,y=H-.086)=>post(x,z,w,d,y,y+.033,bright,bright,0,true)
  const spot=(x,z,y)=>{
    column(f,x,z,.091,y-.018,y+.014,white,8)
    column(f,x,z,.069,y-.023,y-.017,bright,8)
  }
  if(i){
    // Narrow yellow slats over the banquettes. Above the queue lanes
    // pairs of downlights take the place of the first floor tracks.
    for(const [x,w,b,d] of [[306.579,14.126,-71.998,20.635],[320.612,13.193,-70.899,16.516],
        [334.219,10.384,-74.698,14.972]]){
      post(x,b,w,d,H-.051,H,0x624124,0x463725,0,true)
      const n=Math.round(w/.177)
      for(let m=0;m<n;m++)
        post(x+w*((m+.5)/n-.5),b,.087,d,H-.197,H-.05,0xe2b463,0xffdc82,0,true)
      for(let a=x-w/2+.993;a<x+w/2;a+=1.971)for(let v=b-d/2+2.912;v<b+d/2;v+=4.331)
        strip(a,v,.124,1.478,H-.219)
    }
    for(let j=0;j<2;j++)for(let n=0;n<11;n++)spot(311.724+n*2.314,-80.72-j*2.866,H-.016)
    for(const x of [309.522,319.883,332.996])for(const z of [-67.288,-76.416])aircon(f,x,z,H-.244)
  }else{
    // Mixed-size suspended hexagons. Leave a reveal around each tile so
    // the dark return cavity is visible between the luminous panels.
    function field(x,z,w,d){
      post(x,z,w,d,H-.036,H,0x25292b,ink,0,true)
      const L=x-w/2,R=x+w/2,V=z-d/2,B=z+d/2
      for(let j=0;j<Math.ceil(d/1.339);j++)for(let m=0;m<Math.ceil(w/1.55);m++){
        const big=(2*m+j)%3>0,r=big?.872:.657
        const u=L+.824+(m+.5*(j%2))*1.552,v=V+.942+j*1.339
        if(u+r*.88>R||v+r>B)continue
        const y=H-(big?.181:.229)
        const hue=(j*7+m)%6===0||big&&(m+j*3)%7===1?bright:big?0xdae0df:0xb8c1bf
        const outline=arc(u,v,r,r,pi/6,pi*2+pi/6,6)
        post(u,v,.037,.036,y,H,frame)
        f.base(outline,y,y+.112,0x8c9695,hue,true)
        f.fill(outline,hue,y-.003)
      }
    }
    field(317.039,-73.675,6.406,12.926)
    field(325.117,-67.357,4.669,11.844)
    field(309.113,-70.132,7.204,15.785)
    field(301.991,-69.483,5.809,14.462)
    for(const x of [300.965,302.38,328.932,330.322,331.757])
      for(const z of [-57.797,-63.374,-68.984,-74.436]){
        post(x,z,1.421,.047,H-.619,H-.543,ink)
        for(const d of [-1,0,1])lantern(f,x+.681*d,z,H)
      }
    for(let j=0;j<13;j++){
      const x=302.712+2.356*j
      strip(x,-82.948,.594,1.43,H-.025)
      spot(x,-80.617,H-.015)
      if(j%4===0)aircon(f,x-.674,-83.344,H-.171)
    }
    for(let j=0;j<4;j++){
      const x=306.883+7.428*j
      post(x,-84.549,6.911,.063,H-.183,H-.102,ink)
      for(let l=-3;l<=3;l++){
        const u=x+.994*l
        post(u,-84.549,.071,.088,H-.395,H-.166,white)
        spot(u,-84.549,H-.397)
      }
    }
    for(const z of [-60.139,-61.398,-78.833,-80.054])strip(317.077,z,36.122,.047)
    for(const x of [304.747,321.677,328.337])strip(x,-69.796,.054,17.416)
    post(318.071,-64.859,7.71,.066,H-.133,H-.072,ink,ink,-.469)
    for(let j=-3;j<=3;j++){
      const x=318.071+.891*j,z=-64.859-.451*j
      column(f,x,z,.059,H-.301,H-.097,ink,8)
      column(f,x,z,.055,H-.32,H-.294,white,8)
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
  for(const axis of [307.45,313.423,320.69,329.53,336.74]){
    for(const z of [-58.46,-67.58,-73.96,-81.39]){
      const x=!i&&axis===320.69&&z===-58.46?320.823:axis
      if(i&&(z===-58.46||x===320.69&&z===-73.96||z===-81.39))continue
      if(!i&&(x===313.423||x===320.69)&&z===-67.58)continue
      if(i&&x===307.45&&z===-67.58){branch(f,x,z,H);continue}
      const front=x===320.823
      const a=i?.775:front?.914:.847,z0=z===-81.39?-81.633:front?-58.665:z
      k.span?.(f,'pier',x,z0,a,a)
      post(x,z0,a,a,0,H,i?white:0xd2ebdc)
      post(x,z0,a+.026,a+.026,.004,.086,metal)
      for(const side of signs){
        if(i)post(x,z0,a+.048,a+.048,.977,1.058,0xbc9971)
        else{
          const u=z0+a*.5*side
          post(x,u,.685,.034,.117,2.788,0xdcb45f)
          for(let n=-4;n<=4;n++)post(x+.069*n,u,.012,.041,.123,2.781,0xe4cb8e)
        }
        for(const m of signs)post(x+.5*a*m,z0+.5*a*side,.039,.04,.033,H-.017,i?bronze:0xd3b782)
      }
      if(!i&&z===-81.39&&x<332){
        const p=room(f,x+(x===320.69||x===307.45?-.699:.693),z0,x===320.69||x===307.45?pi/2:-pi/2)
        for(const v of signs)p.post(.345*v,-.033,.033,.471,.011,1.094,0xbca97e)
        for(const h of [.031,.377,.697,1.052])p.post(0,-.028,.711,.446,h,h+.034,0xe0edce)
        for(let j=0;j<5;j++)column(p,(j-2)*.129,.036,.054,1.082,1.174,metal,8)
        const side=x===313.423?-1:1
        for(let n=0;n<7;n++)p.post(-.281+n*.04,.046,.018,.017,1.16,1.328,0xe0cfa8)
        post(x,z0+.447,.624,.064,1.464,2.636,0xffebba)
        post(x,z0+.481,.61,.036,2.571,2.621,bright)
        poster(f,f.q(x-.29,z0+.483,1.475),f.q(x+.29,z0+.483,1.475),f.q(x+.29,z0+.483,2.562),f.q(x-.29,z0+.483,2.562),side===1?3:2)
      }
      if(axis===320.69&&z===-58.46||x===307.45&&z===-81.39||x===329.53&&z===-81.39){
        const yaw=z===-58.46?pi:x>320?pi/2:-pi/2
        const e=room(f,x,z0,yaw),u=a*.5+.081
        e.post(0,u,1.128,.071,2.013,2.725,ink)
        e.post(0,u+.041,1.06,.022,2.054,2.685,0x20232b)
        e.sign([-.467,u+.058],[.467,u+.058],2.259,2.473,i?'尚荷轩':'悠然居','',{fg:'#e6d8bf'})
      }
    }
  }
}

const red=0xcd2d36,yellow=0xf2ce33,leaf=0xb8d677,turquoise=0x9ac8bd
function youranju(f){
  const row=(xs,z,c,n=3)=>{
    for(const x of xs)mealTable(f,x,z,c,0xfaf9f3,0,n)
  }
  for(const z of [-60.593,-63.292,-65.794,-69.384,-71.883,-75.697,-77.763]){
    if(z>-62)continue
    row(z< -77?[303.221]:[300.545,303.221],z,z>-71?red:pine)
    if(z!==-65.794&&z!==-69.384)row([305.993,308.966,311.623],z,z>-72?red:pine)
  }
  for(const z of [-56.908,-59.994]){
    if(z< -59)row([300.886,303.435],-60.789,yellow)
    row([309.42,312.241,315.051,317.801],z,yellow)
    row([323.151,327.091,329.613,332.159],z,z< -58?yellow:0xf0ebd7)
  }
  for(const z of [-63.117,-65.759,-69.317,-71.947,-75.811,-77.929]){
    if(z>-66)row([324.236],z,z>-64?yellow:0xef7f37)
    row([328.86,331.555],z,z>-75?0xef7f37:red)
    if(z> -68)row([326.716],z,0xe47d3d,2)
  }
  // The central red row in 103 faces the display, with green chairs
  // across the aisle and orange seats beyond the clay-pot service bar.
  for(const z of [-77.153,-74.764,-72.357])
    row([315.756,317.971],z,red)
  leafyDivider(f,309.371,-69.316,6.821,.463)
  leafyDivider(f,326.593,-67.473,3.839,.47)
  leafyDivider(f,316.747,-71.136,4.511,.392)
  for(const x of [309.371,326.593,316.747]){
    const z=x<311?-69.316:x>321?-67.473:-71.136,w=x<311?6.83:x>321?3.84:4.52
    for(const v of signs){
      f.post(x,z+.244*v,w,.042,.122,.914,0xe4b959)
      f.post(x,z+.244*v,w,.05,.861,.902,bright)
      for(let j=0;j<w/.138;j++)f.post(x-w/2+.055+j*.138,z+.263*v,.034,.024,.134,.846,0xc3994e)
    }
  }
}
function shanghexuan(f,H){
  const {post,k}=f
  const row=(xs,z,c=leaf,n=3)=>{
    for(const x of xs)mealTable(f,x,z,c,0xffdf9d,0,n)
  }
  for(const z of [-63.517,-65.681,-69.314,-71.951,-75.722,-78.717]){
    if(z< -66.12)row([300.866,303.563],z)
    if(z< -70)row([306.336,309.119],z,z< -71?turquoise:leaf)
    if(z> -73)row(z> -64?[314.746,317.491]:[312.048,314.746,317.491],z)
    if(z< -73)row([311.915],z,z< -77?yellow:turquoise)
    if(z> -73)row(z> -64?[325.879]:[322.374,325.116],z,yellow)
    if(z< -70&&z> -77)row([329.353],z,z< -71?turquoise:leaf)
    if(z< -64.713){
      const {front,back}=pondPortal
      // Keep the row along the new edge. The last two tables stand behind
      // the timber booths, on the full-width slab beyond the opening.
      // Reserve room for occupied chairs as well as the table itself.
      const space=1.26
      const xs=z>front+space?[336.082,338.843,341.517]:z<back-space?[336.082,342.201]:[336.082,338.481]
      row(xs,z,z< -71?turquoise:leaf)
    }
  }
  for(const x of [307.45])for(const v of [-1]){
    const z=-67.58+v*1.287
    leafyDivider(f,x,z,4.665,.419)
    for(const d of signs)mealTable(f,x+d*1.168,z+v*1.103,0xf1d044,0xffda92,0,3)
  }
  // The gap between two long tables is visible in 105b. A ribbed
  // yellow bench wraps the queue-side face of the timber column.
  const t=322.685,z=-76.316
  for(const v of signs){
    const a=z+.388*v
    post(t,a,7.057,.614,.067,.396,0xb88448,0xdeaa59)
    post(t,a,7.07,.657,.39,.486,0xf6ce56)
    for(let n=-10;n<=10;n++)post(t+n*.333,z+.095*v,.322,.172,.41,1.156,n%2?0xf8cf4f:0xffda58)
    const u=z+1.063*v
    for(const x of [319.945,322.316,324.923]){
      post(x,u,1.862,.721,.724,.785,0xf4d38e)
      for(const d of signs){
        post(x+d*.583,u,.057,.056,.023,.743,frame)
        post(x+d*.583,u,.068,.53,.012,.049,frame)
      }
      post(x+.083,u,.203,.129,.781,.887,0xffe9af)
      for(const d of signs){
        const X=x+d*.336,Z=u+v*.584,a=v<0?pi:0
        chair(f,X,Z,a,d<0?yellow:turquoise)
        dinerSeat(f,X,Z,a,'rice',.381,.785)
      }
    }
  }
  for(const x of [318.843,326.467])leafyDivider(room(f,x,z,pi/2),0,0,1.528,.524)
  branch(f,317.986,z,H)
  row([316.525,319.437],-79.471,yellow,4)
  row([324.264,327.109],-79.471,yellow,4)
  // Pale timber booths and a repeated house-shaped outline at the end.
  const e=room(f,338.829,-77.236,pi/2)
  for(let j=0;j<4;j++){
    const x=j*1.978-3.3
    e.post(x,-.076,1.978,.168,.007,3.512,0xe6cc96)
    for(let n=0;n<9;n++)e.post(x-.911+n*.221,.016,.066,.042,.441,3.365,0xc18b4f)
    for(const d of signs){
      const u=x+d*.967
      e.post(u,.089,.073,.172,.012,2.497,bronze)
      beam(k,e.q(u,.089,2.476),e.q(x,.089,2.928),.079,.17,bronze)
    }
  }
}
function seating(f,i,H){
  if(i)shanghexuan(f,H)
  else youranju(f)
  f.k.flush(i?'Shanghexuan · tables and banquettes':'Youranju · bands of coloured seats')
}

// Match the 1F cross-aisle and 2F border tiles visible directly under
// the three indoor panorama cameras. Snap the narrow bands to the same
// joints as the fields, using one repeated tile material for both levels.
function floorTiles(f,i){
  const ox=i?321.794:317.069,oz=i?-81.55:-79.7
  const tile=.636,base=i?0xfff4dc:0xf8f9f6,dark=i?0xb3a48c:0xc5c5bf
  const u=n=>ox+n*tile,v=n=>oz+n*tile
  function field(l,r,a,b,shade=base,h=.013){
    const ring=[[l,a],[l,b],[r,b],[r,a]]
    f.k.art.floor('mealTile',ring.map(c=>f.q(...c,h)),ring.map(([x,z])=>[x-ox,z-oz]),shade,true)
  }
  const block=(x,z,w,d,shade,h)=>field(u(x),u(x+w),v(z),v(z+d),shade,h)
  if(i){
    field(298.571,338.911,-85.94,-67.013)
    field(298.773,327.834,-67.013,-61.403)
    for(const x of [-12,11])block(x,-6,1,8,dark,.022)
    for(const x of [-11,-8,7,10])for(const z of [-4,0])block(x,z,1,1,0xe2d5c4,.023)
  }else{
    field(298.666,334.411,-85.815,-52.164)
    block(-27,0,54,1,dark,.021)
    block(-27,-4,54,1,dark,.021)
    block(6,1,1,30,dark,.021)
    block(9,1,1,30,dark,.021)
    for(const x of [-25,-21,-16,-11,-6,-1,4,9,14,19,24])block(x,-2,1,1,0xc2c2bc,.022)
    for(const x of [-22,-13,-7,-3,2,4,11,19])block(x,25,1,1,0xa2a39f,.024)
    for(const n of [6,11,16,21,26])block(7,n,1,1,0xdcdcd7,.022)
    block(-22,24,28,1,dark,.021)
    block(2,25,1,17,dark,.021)
  }
}

function outline(f,i,H,panes){
  const {k,post,q}=f
  // The upper dining entrance continues across the west end behind
  // the lift bank. Leave room for the outdoor seating and the side door.
  const fascia=edge(f,[298.881,i?upperHall:hallZ],[314.127,i?upperHall:hallZ])
  if(!i)fascia.bar(.018,15.238,.003,H,cream,.184,-.17)
  fascia.bar(.01,8.568,.018,H,0xe7e4d9,i?3.184:6.337,i?-3.535:-6.427)
  const fall=i?6.375:0
  const back=edge(f,[307.448,-58.243-fall],[298.94,-58.243-fall])
  back.door(1.681,1.481,2.431,.014,2,.104,false)
  back.sign(1.126,2.562,2.526,2.914,'洗手间','',{bg:'#495448'},.155)
  for(const x of [301.289,302.786,304.273]){
    post(x,-59.033-fall,1.466,1.124,0,.864,0xc2b5a2,white)
    post(x,-58.834-fall,.928,.682,.858,.932,white,0xc3c4b9)
    post(x,-58.535-fall,.061,.051,.873,1.252,metal)
    post(x,-58.687-fall,.062,.343,1.201,1.26,metal)
  }
  analogClock(edge(f,[307.559,i?-61.343:-51.966],[307.559,-58.117-fall]),i?1.618:3.286,2.48,.411)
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
      const e=edge(f,[x,upperHall+.021],[x,-66.799])
      e.bar(0,e.w,0,H,gold,.188,-.09)
      e.panel(.006,e.w,.005,H,'yellowTile',.105)
      e.panel(.006,e.w,.005,H,'yellowTile',-.099)
    }
    post(329.557,-66.888,3.373,.234,0,H,0xf0e9d8)
    k.passage('Shanghexuan · terrace to central aisle',q(336.571,-62.882),q(333.428,-62.882),
      q(333.428,-68.388),q(333.428,-79.21),q(333.428,cross[i]),q(shx,cross[i]))
  }
  for(const z of [-54.366,-84.97]){
    pot(f,343.121,i&&z> -60?-62.936:z,1.216)
    pot(f,299.489,z<-80?z:-60.059-fall,1.14)
  }
  // Repeated window seats and a noticeboard beside the entrance.
  if(!i){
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
  }
  k.flush(i?'Shanghexuan · vestibule':'Youranju · side entry')
}

export function studentDining(s,panes){
  const {k}=s,aisles=[],islands=[]
  for(const i of [0,1]){
    const f=storey(s,i),H=levels[i+1]-levels[i]-.333
    k.art.area('Student Centre · '+(i?'Shanghexuan':'Youranju'),i?.764:.419)
    outline(f,i,H,panes)
    floorTiles(f,i)
    const h=i?3.664:3.632
    piers(f,i,h)
    serviceLine(f,i,h,panes)
    if(!i){islands.push(drinks(f,h),clayPots(f,h));serviceEnds(f,h)}
    ceiling(f,i,h)
    seating(f,i,h)
    const x=i?shx:yyr
    const middle=(i?
      [[shx,-61.792],[319.918,-63.573],[319.781,-68.967],[319.781,-73.277],[314.527,-73.277],[314.527,cross[i]]]:
      [[x,-57.14],[x,-61.441],[321.685,-61.441],[321.685,-71.593],[321.685,cross[i]]]).map(p=>f.q(...p))
    k.passage('Student Centre · '+(i+1)+'F from hall to counter aisle',f.q(x,i?-59.769:-53.394),...middle)
    aisles.push(middle)
  }
  const line=(i,j)=>{
    const f=storey(s,i),{x,z}=stall(i,j)
    return [...aisles[i],f.q(x,cross[i]),f.q(x,z+3.842),f.q(x,z+1.227)]
  }
  return {line,islands:islands.map((points,i)=>[...aisles[0].slice(0,i?4:3),...points])}
}
