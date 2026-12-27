// The return wall and lane-facing doors appear behind the camera in
// panorama 277. Local x increases into the seating area. The depth of
// the pavement and the limits of the outdoor path are estimates.
import {pi,signs} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {room,partition} from './community-rooms.js'
import {beam} from './spatial.js'
import {glassPair} from './passage-doors.js'
import {pot} from './sports-fixtures.js'
import {foodPoster} from './dining-art.js'
import {topiary,spray} from './horticulture.js'

const charcoal=0x322f2c,white=0xf7f5e8,yellow=0xffca2a
const center=-.991

export function floorSign(s,u,v,a=0){
  const f=room(s,u,v,a),{post,q}=f
  for(const side of signs){
    for(const x of [-.188,.188]){
      beam(s.k,q(x,.189*side,.012),q(x,0,.656),.037,.04,yellow)
      post(x,.174*side,.064,.081,.008,.079,yellow)
      post(x,.014,.045,.039,.641,.778,yellow)
    }
    const point=(x,h)=>q(x,side*(.663-h)*.282,h)
    const P=[point(-.189,.096),point(.189,.096),point(.189,.653),point(-.189,.653)]
    if(side<0)P.reverse()
    s.k.quad(...P,yellow)
    const image=s.k.art.illustration('Dining · wet floor',144,224,(c,w,h)=>{
      c.fillStyle='#ffcb1c';c.fillRect(0,0,w,h);c.fillStyle='#432924'
      c.strokeStyle='#432924';c.lineCap='round';c.lineJoin='round'
      const line=(p,d=5)=>{
        c.beginPath();c.lineWidth=d
        for(const [x,y] of p)c.lineTo(x,y)
        c.stroke()
      }
      line([[71,15],[15,114],[128,114],[71,15]])
      line([[79,62],[69,73],[88,85],[92,101]],7)
      line([[72,71],[54,71],[42,82],[47,88]],7)
      line([[79,63],[93,62],[98,70]],5)
      line([[77,64],[68,47],[56,51]])
      line([[49,104],[85,104]])
      c.beginPath();c.arc(81,49,7,0,2*pi);c.fill()
      c.textAlign='center';c.font='700 26px "PingFang SC",sans-serif';c.fillText('小心地滑',72,153)
      c.font='800 18px sans-serif';c.fillText('WET FLOOR',72,184)
    })
    image([point(-.166*side,.123),point(.166*side,.123),point(.166*side,.621),point(-.166*side,.621)]
      .map(([x,y,z])=>[x-Math.sin(f.angle)*side*.003,y,z+Math.cos(f.angle)*side*.003]))
  }
  post(0,0,.426,.047,.617,.671,yellow)
  post(0,0,.418,.039,.748,.788,yellow)
}
function returnWall(s){
  const {post}=s
  post(-4.057,4.712,3.234,6.817,-.001,3.876,white)
  post(-6.027,1.438,.718,.28,.008,3.766,white)
  const face=edge(s,[-2.437,1.282],[-6.383,1.282])
  face.panel(.005,face.w,.012,1.029,'vitreous',.017,0xeeead6)
  face.bar(.003,face.w,1.029,3.758,0xe8e0cd,.044,-.022)
  for(let x=.043;x<face.w;x+=.629)face.panel(x,x+.006,1.036,3.732,0xd3cbb7,.029)
  face.bar(.004,face.w,.003,.108,metal,.055,-.026)
  // Stencilled letters on the tiles, in two lines.
  face.l.k.art.illustration('Dining · two lines',640,208,(g,w,h)=>{
    g.fillStyle='#443529';g.font='950 94px "Arial Black",sans-serif'
    g.textAlign='center';g.letterSpacing='7px'
    g.fillText('DELICIOUS',w/2,98,w-9)
    g.fillText('BURGERS',w/2,194,w-51)
    for(let y=6;y<h;y+=14)g.clearRect(0,y,w,5)
  })([[1.013,1.935],[3.932,1.935],[3.932,2.833],[1.013,2.833]].map(([x,y])=>face.l.q(x,.052,y)))
  for(const [i,x] of [.066,.427].entries()){
    const y=i===1?1.668:1.491
    face.bar(x,x+.291,y,y+.396,0x8f3430,.018,.018)
    face.sign(x+.01,x+.275,y+.036,y+.374,i===1?'取餐':'温馨提示','',{bg:i===1?'#f8f7ef':'#a43b35',fg:i===1?'#953a32':'#f9f5e3'},.043)
  }
  const end=edge(s,[-2.426,7.408],[-2.426,1.469])
  const glass=edge(s,[-2.426,8.139],[-2.426,7.411])
  glass.panel(.009,.715,.063,3.73,'vitreous',.021,0xeae8da)
  glass.bar(.034,.723,.015,.118,metal,.053)
  const alcove=edge(s,[-5.682,1.534],[-5.682,5.751])
  alcove.panel(.009,4.189,.061,3.048,'timber',.024,0xe1c3a7)
  alcove.bar(.327,1.946,.274,2.486,white,.105,.014)
  for(let i=0;i<5;i++){
    const v=.431+.398*i
    alcove.bar(.39,1.879,v,v+.044,0xb6986f,.212,.051)
    for(let j=0;j<10;j++)alcove.bar(.464+j*.102,.55+j*.102,v+.053,v+.204+.088*Math.sin(i+j),[0xa86c45,0x947b5d,0xf3e6c1][j%3],.107,.129)
  }
  // In 277b these are tall backlit windows. The red square is
  // immediately beside the side door, with a double-height offer to its right.
  end.bar(.004,end.w,.056,3.713,milk,.027)
  end.bar(.02,5.902,.012,.304,metal,.069,.013)
  end.bar(.049,5.881,.312,3.625,0x213231,.049,.041)
  const seam=3.427
  for(const [a,b,kind] of [[.144,seam-.079,'coffeeBoard'],[seam+.079,5.843,'benefits']]){
    foodPoster(end,a,b,.336,2.467,kind,.106)
    end.bar(a,b,2.47,2.539,milk,.156,.012)
    if(kind==='coffeeBoard'){
      end.bar(a,b,2.542,3.599,0x392922,.045,.091)
      end.sign(a+.698,b-.754,2.658,3.541,'M','',{bg:'#ad221f',fg:'#ffcb3a',font:'950'},.149)
    }else{
      end.sign(a+.112,b-.127,2.711,3.499,'一单回本','人气优惠',{fg:'#ead497',bg:'#25302d'},.148)
      end.bar(a,b,1.555,1.605,milk,.12,.029)
      end.bar(a,b,1.036,1.072,milk,.121,.028)
    }
  }
  for(const u of [.079,seam,5.896])end.bar(u-.058,u+.058,.085,3.687,milk,.139,.029)
  end.bar(.038,end.w,3.627,3.737,milk,.192,-.037)
  end.bar(.052,end.w,.302,.339,0xeee3c2,.131,.04)
  // Burger side of the corner, with the menu kiosk below the lettering.
  for(const [i,x] of [-6.682,-6.04].entries()){
    const kiosk=room(s,x,.903,pi+.156),e=edge(kiosk,[-.301,0],[.301,0])
    kiosk.post(0,0,.452,.392,.012,.048,charcoal)
    kiosk.post(0,0,.128,.081,.044,1.917,charcoal)
    kiosk.post(0,-.022,.612,.103,.676,1.763,i?charcoal:white)
    foodPoster(e,.024,.578,.847,1.701,i?'burger':'breakfast',.045)
    kiosk.post(0,.107,.262,.156,.721,.802,white)
    kiosk.post(.055,.136,.175,.067,.81,.857,metal)
    kiosk.post(.055,.164,.11,.034,.808,.837,charcoal)
  }
  floorSign(s,-2.117,.655,-.508)
  floorSign(s,-.661,-5.021,.225)
  floorSign(s,8.341,-7.142,.559)
}

function garden(s){
  // The lane and the steps share a lower landing in dili-square.
  const {q,post,patch,k}=s
  post(1.537,8.579,33.011,.454,-1.048,-.025,0xb5b1a5)
  patch(1.537,8.557,32.996,.446,'granite',.003)
  post(center,8.143,2.047,.231,-.04,.015,metal)
  k.passage('Diligentia LG · glazed doors to lane',q(center,5.054),q(center,8.119),q(center,10.312),q(29.584,10.312))
}

export function windows(s,panes){
  const {post,k,q}=s
  returnWall(s)
  const x=26.362
  partition(s,panes,[x,8.142],[-2.272,8.142],3.761,[[x-center,1.915,'',glassPair('Diligentia lane',90,{frame:0xf5f4e6,handle:[.863,1.262]})]],false,2.362,milk)
  post(-17.247,8.142,10.86,.271,-.041,3.896,0xe4dfd6)
  partition(s,panes,[-5.635,8.142],[-11.823,8.142],3.753,[],false,2.347,milk)
  for(const x of [-1.937,-.055,5.008,11.615,17.623,23.732]){
    const width=x===-.055||x===-1.937?.147:.509
    post(x,8.018,width,.358,.003,3.808,0xf9f5f0)
    post(x,7.986,width+.025,.468,.032,.149,milk)
  }
  for(const x of [5.008,11.615]){
    const wall=edge(s,[x+.233,7.815],[x-.233,7.815])
    foodPoster(wall,.008,.457,.731,2.231,'breakfast')
  }
  const door=edge(s,[.024,7.988],[-1.997,7.988])
  // The exit plaque hangs across the central part of the air curtain.
  door.bar(.033,1.988,2.383,2.652,0xc4bfae,.216,-.043)
  door.bar(.054,1.967,2.441,2.603,0x3c3b32,.034,.176)
  for(let j=0;j<6;j++)door.panel(.065,1.958,2.45+j*.025,2.461+j*.025,0x79776c,.214)
  door.bar(.056,1.941,2.359,2.402,metal,.176,.029)
  door.bar(.806,1.221,2.52,2.671,charcoal,.051,.219)
  door.sign(.812,1.216,2.528,2.664,'安全出口  EXIT','',{bg:'#29473b',fg:'#e6f2df'},.278)
  for(const d of [-1,1]){
    beam(k,door.l.q(1.015+d*.023,.233,2.665),door.l.q(.902+d*.022,.223,2.962),.019,.021,metal)
    beam(k,door.l.q(.902+d*.022,.223,2.962),door.l.q(.915+d*.026,.223,3.709),.019,.021,metal)
  }
  // Two pots under the glazing, just clear of the open leaves.
  for(const [x,v,h] of [[.487,7.331,1.39],[.782,7.719,1.206]]){
    pot(s,x,v,.609)
    s.post(x,v,.05,.052,.271,h,0x463529)
    for(let j=0;j<3;j++)topiary(s,x+.081*Math.sin(j*4),v+.071*Math.cos(j*4),h-.467+.206*j,.292-.013*j,0x93b767)
  }
  garden(s)
  k.threshold(q(center,8.142,.01),s.angle,1.886)
  k.passage('Diligentia LG · to window',q(-.453,5.034),q(center,5.054))
}

export function gardenCorner(s){
  // Floating planters on black steel legs at the junction of the two tills.
  const f=room(s,-4.024,-4.886,pi/2)
  s.patch(-5.076,-4.883,3.552,3.155,'lawn',.022)
  s.patch(-7.137,-5.192,1.428,2.307,'lawn',.023)
  // The narrow and broad faces carry different signs. Keep the aisle
  // between the end of the ten pickup tables and the brick column.
  s.post(-6.596,-5.023,.966,1.897,.021,3.771,0x534338)
  for(const [a,b] of [
    [[-7.09,-4.064],[-6.102,-4.064]],
    [[-6.102,-4.064],[-6.102,-5.982]],
    [[-6.102,-5.982],[-7.09,-5.982]],
    [[-7.09,-5.982],[-7.09,-4.064]]
  ])edge(s,a,b).panel(.002,Math.hypot(a[0]-b[0],a[1]-b[1]),.026,3.679,'greyBrick',.008,0xbd9a6d)
  for(const i of signs){
    const x=i*.644,z=-.126
    f.post(x,z,1.072,.368,.713,.917,0x4d493e,0x475438)
    for(const j of signs)for(const m of signs){
      f.post(x+j*.493,z+m*.165,.022,.022,.026,.717,0x332f2b)
      f.post(x+j*.493,z,.024,.343,.043,.069,0x332f2b)
    }
    for(let j=0;j<4;j++){
      const a=x-.396+j*.258
      topiary(f,a,z,.973+.067*Math.sin(a*7),.146+.031*Math.sin(a*11),0x99c750)
      for(let t=0;t<12;t++){
        const yaw=t*2.393+a*1.367
        spray(f,a+.157*Math.sin(yaw),z+.173*Math.cos(yaw),1.047+.103*Math.sin(t*8.73+a),.174,.193+.061*(t%3),
          [0x609333,0x3f7036,0x51832e,0x87b657][t%4],yaw,.352)
      }
    }
  }
  s.post(-7.587,-4.678,.596,.587,.028,.58,0x8b8572,0x594f3f)
  s.post(-7.587,-4.678,.078,.078,.543,1.525,0x493c35)
  for(const [i,a] of [0,2.1,4.7,.83].entries()){
    const x=-7.571+.139*Math.cos(a),z=-4.688+.201*Math.sin(a)
    topiary(s,x,z,.925+i*.222,.268-.024*(i%2),0xa2cd75)
  }
  const e=edge(s,[-6.087,-4.502],[-6.087,-5.349])
  e.bar(.068,.797,.929,1.917,charcoal,.051,.005)
  e.sign(.094,.771,.961,1.89,'麦当劳','温馨提示',{bg:'#fff0c3',fg:'#ca9252'},.077)
  for(let j=0;j<2;j++){
    const p=room(s,-4.621+j*.631,-3.192,-.469)
    p.post(0,0,.588,.064,.068,1.041,charcoal)
    foodPoster(edge(p,[-.291,.034],[.291,.034]),.011,.571,.101,.994,j?'promoAmber':'promoRed',.009)
    for(const m of signs)beam(p.k,p.q(.249*m,0,.934),p.q(.249*m,-.441,.031),.026,.028,frame)
  }

}
