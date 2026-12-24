// B1 commercial wing. Wall and grille dimensions are estimated from
// the sunken court panorama and the restaurant interior (192 and 285).
import {hotLine,returnTrolley} from './food-hall.js'
import {signs,pi,rectCorners} from './site.js'
import {column} from './spatial.js'
import {mealTable,leafyDivider} from './hall-furniture.js'
import {slatCeiling,terminal,tapes,capsule} from './dining-fittings.js'
import {edge,frame,milk} from './envelope.js'
import {partition,room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'

export function windHall(l){
  const f=room(l,0,0,0,.09),{post,patch,k,q}=f
  const panes=[],top=3.615
  post(-51.56,21.293,31.746,23.532,-1.755,-.041,0x807c73)
  patch(-51.56,21.293,31.739,23.532,'terrazzo',0,0xffeed2)
  post(-51.605,21.29,31.64,23.561,top,4.52,milk,0xbfb9b6,0,true)
  patch(-51.605,21.29,31.64,23.56,'mosaic',4.644)
  for(const z of [9.659,32.956])post(-51.605,z,31.601,.194,-.091,top,milk)
  post(-67.218,21.294,.18,23.446,-.221,top,milk)
  const door=partition(f,panes,[-35.773,33.041],[-35.773,9.523],3.091,[[12.297,2.73,'']],false,2.545)
  door.bar(.003,door.w,3.015,3.634,milk,2.254,-.087,milk,true)
  door.bar(.003,door.w,3.634,4.573,0x49474a,2.211,-.06,milk,true)
  door.bar(.003,door.w,4.574,5.874,0x38363c,.354,1.807)
  door.panel(.016,door.w,3.621,5.867,'basalt',2.167)
  door.l.patch(door.w/2,1.118,door.w,2.267,'mosaic',4.642)
  door.sign(8.162,16.355,2.99,3.616,'东 南 西 北 风','',{fg:'#fff9eb',bg:'#264639'},2.22)
  for(const p of [1.451,7.258,17.244,22.468]){
    door.l.post(p,1.531,.46,.495,.021,3.023,0x47464a)
    door.l.diffuser(p+.612,1.054,2.985,.231,.218,4.511,2.934,.632)
  }
  k.threshold(q(-35.773,20.744),door.l.angle,2.73)
  k.passage('Wind · B1 plaza through glass doors',q(-32.913,20.744),q(-38.22,20.744))
  k.region?.(f,rectCorners(-51.573,21.29,31.464,23.246),[],0)
  fittings(f,panes)
  k.flush('Duan · west canteen and B1 threshold')
  entranceGlass(k,panes,'Wind · folding glass doors')
  return [q(-38.22,20.744),q(-38.22,16.793),q(-51.84,16.793),q(-51.84,13.482)]
}

function beverages(s,panes){
  // A rounded service window under the lightbox at the left end.
  const f=room(s,-63.412,14.056,-pi/2),{post,q}=f
  const cream=0xdcd6bc
  post(0,-1.35,4.817,2.416,.012,.953,cream)
  post(0,-2.427,4.832,.216,.068,2.996,0xe3e2d5)
  post(0,-.393,4.561,.65,.906,1.006,0xbfb99d,0xf2edcb)
  for(const m of signs){
    post(m*2.332,-1.147,.224,2.311,0,3.123,cream)
    post(m*.76,-1.875,.714,.696,.94,1.799,0x6f726e)
    post(m*.76,-1.527,.656,.028,1.263,1.727,0x343539)
    post(m*.76,-1.46,.065,.138,1.196,1.353,0x898c86)
    post(m*.76,-1.539,.359,.045,1.31,1.329,0xa9b6ac)
    for(let j=0;j<5;j++)column(f,m*.478,-.422,.096,1.015+.025*j,1.121+.025*j,milk,8,.12)
    for(let j=0;j<2;j++)for(let i=0;i<8;i++){
      const a=i*pi/16,b=(i+1)*pi/16
      const p=(t,h)=>q((1.431+Math.cos(t)*.684)*m,.011+h,1.694+(2*j-1)*Math.sin(t)*.684)
      const r=t=>q(2.255*m,.021,1.694+(2*j-1)*Math.sin(t)*.684)
      f.k.quad(p(a,.01),p(b,.01),r(b),r(a),cream)
      f.k.quad(p(a,.01),p(b,.01),p(b,-.167),p(a,-.167),0xbdb698)
    }
  }
  panes.push([q(-2.178,-.15,1),q(2.178,-.15,1),q(2.178,-.15,2.423),q(-2.178,-.15,2.423)])
  post(0,-.633,4.757,1.323,2.366,2.641,cream,cream,0,true)
  post(0,-.039,4.689,.32,2.654,3.046,0x384033)
  f.sign([-1.796,.137],[1.796,.137],2.668,3.029,'鲜饮水吧　·　FRUIT TEA','',{fg:'#f8ffda'})
  terminal(f,.293,.023,1.01)
  tapes(f,[[[-1.33,.444],[-1.33,2.171]],[[.077,.444],[.077,2.171]]],0xd1d199)
}
function fittings(s,panes){
  const {post,k,q}=s
  const peach=0xd9ae81,green=0x6a9863,ivory=0xfffaeb
  slatCeiling(s,-51.59,21.362,31.47,23.249,3.347,0xaf7d48)
  // The serving line turns at the drinks booth. Only the legible
  // counters have individual names. The others describe their food.
  const labels=['特色粉面','南洋小筑','粤味轩','新鲜卤味']
  for(const [i,label] of labels.entries()){
    const x=-57.17+5.33*i
    hotLine(s,x,12.252,0,'',5.316,3.352,'wind',panes,null,i===1?4:0)
    capsule(s,x,12.586,2.729,2.491,3.029,0x5e3422,.096)
    s.sign([x-.952,12.642],[x+.952,12.642],2.521,3.002,label,'',{fg:'#fff8e3',font:'700'})
    for(const m of signs)post(x+m*2.494,12.374,.288,.636,.012,3.38,0xd4a681)
    tapes(s,signs.map(m=>[[x+m*.976,12.96],[x+m*.976,14.299],[x+m*.976,15.58]]),0xdad9ab)
    const u=x+1.746
    post(u,12.363,.642,.089,1.656,2.034,frame)
    s.sign([u-.281,12.414],[u+.281,12.414],1.679,2.007,label,'今日供应',{fg:'#613324',bg:'#f9eed9'})
  }
  returnTrolley(s,-54.48,13.658,pi/2)
  returnTrolley(s,-43.837,13.492,pi/2)
  beverages(s,panes)
  const west=edge(s,[-67.034,32.799],[-67.034,16.788])
  west.panel(0,west.w,.063,3.326,'oakDeck',.029,0xf9d492)
  west.sign(9.816,14.105,1.339,2.237,'餐具回收','TRAY RETURN',{bg:'#315946',fg:'#ffedbd'},.047)
  west.bar(8.861,15.947,.119,.812,0x7e817a,.641)
  for(let i=0;i<5;i++){
    west.bar(9.112+i*1.337,10.285+i*1.337,.772,1.051,0xc2c4bc,.582,.033)
    west.bar(9.196+i*1.337,10.219+i*1.337,1.052,1.063,0x4f5357,.494,.079)
  }
  returnTrolley(s,-65.412,22.881,pi/2)
  // Matte wood veneered columns, the two-tone low wall and a comb of
  // rounded vertical fins screen the first dining island.
  for(const [x,z] of [[-45.54,22.638],[-54.483,22.638],[-63.355,22.638],[-45.54,30.616],[-54.483,30.616]]){
    post(x,z,.792,.764,.003,3.349,peach)
    for(const m of signs){
      post(x+m*.381,z,.054,.817,.015,3.36,0x904d36)
      const panel=edge(s,[x-m*.367,z+m*.415],[x+m*.367,z+m*.415])
      panel.bar(.006,.723,1.294,1.481,green,.041)
      panel.sign(.04,.699,1.315,1.458,'餐具回收  →','',{fg:'#fff6a0'},.052)
      for(const h of [1.126,1.634])post(x,z+m*.461,.116,.093,h,h+.128,0xffe39f)
    }
    post(x,z,.812,.796,.014,.095,frame)
  }
  for(const [x,w] of [[-53.614,9.763],[-43.449,6.866]]){
    post(x,18.363,w,.439,0,1.103,peach)
    post(x,18.362,w,.476,.627,.753,green)
    post(x,18.365,w+.036,.496,1.083,1.136,ivory)
    for(let i=-3;i<=3;i++){
      const p=x+i*.633
      post(p,18.432,.239,.134,1.344,3.11,peach)
      for(const h of [1.169,3.092])post(p,18.432,.023,.02,h,h+.259,0x7c654a)
    }
  }
  for(const [x,w] of [[-62.115,6.23],[-50.024,7.101],[-40.481,3.785]])leafyDivider(s,x,27.389,w,.483)
  const seat=0xcba578
  for(const z of [19.934,24.77,29.105,31.631]){
    for(const x of [-64.691,-61.737,-58.135,-55.838,-52.909,-50.619,-47.246,-44.147,-41.515,-38.244]){
      if((x> -39||x===-47.246)&&z<21||x< -62&&z<20||Math.abs(x+55.838)<.12&&z===31.631)continue
      mealTable(s,x,z,seat,ivory,.001)
    }
  }
  for(const x of [-58.338,-49.075,-40.135]){
    post(x,24.83,.034,.034,2.252,3.47,0x544538)
    column(s,x,24.83,.206,1.996,2.267,0xf5ebd8,16,.662)
    s.diffuser(x,24.83,2.005,.31,.311,3.16,1.92,.702)
  }
  const back=edge(s,[-36.061,32.761],[-67.04,32.761])
  back.panel(.029,back.w-.056,.041,3.312,'oakDeck',.041,0xffe1b6)
  for(let i=0;i<10;i++){
    const x=1.47+i*3.024
    back.panel(x-.737,x+.737,1.051,2.556,i%2?0x587b4e:0xdce7bf,.079)
    back.bar(x-.793,x+.793,2.58,2.651,frame,.246,.036)
    for(const m of signs)back.bar(x+m*.864,x+m*.864+.114,.049,3.32,peach,.155,.023)
  }
  k.passage('Wind · glass entrance to Nanyang counter',q(-38.22,20.744),q(-38.22,16.793),q(-51.84,16.793),q(-51.84,13.482))
  k.passage('Wind · dining aisles and service return',q(-47.662,16.793),q(-47.662,21.598),q(-60.048,21.598),
    q(-60.048,26.394),q(-36.769,26.394),q(-36.769,22.936),q(-38.222,22.936),q(-38.222,20.744))
}
