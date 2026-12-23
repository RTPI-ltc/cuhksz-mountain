// The return wall and lane-facing doors appear behind the camera in
// panorama 277. Local x increases into the seating area. The depth of
// the pavement and the limits of the outdoor path are estimates.
import {pi,signs} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {room,partition} from './community-rooms.js'
import {beam} from './spatial.js'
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
  post(-4.027,4.812,3.292,6.587,-.001,3.277,white)
  const face=edge(s,[-2.378,1.505],[-5.679,1.505])
  face.panel(.005,face.w,.012,3.227,'vitreous',.012,0xfff6de)
  // Stencilled letters on the tiles, in two lines.
  face.l.k.art.illustration('Dining · two lines',640,208,(g,w,h)=>{
    g.fillStyle='#443529';g.font='950 94px "Arial Black",sans-serif'
    g.textAlign='center';g.letterSpacing='7px'
    g.fillText('DELICIOUS',w/2,98,w-9)
    g.fillText('BURGERS',w/2,194,w-51)
    for(let y=6;y<h;y+=14)g.clearRect(0,y,w,5)
  })([[.724,1.564],[3.102,1.564],[3.102,2.41],[.724,2.41]].map(([x,y])=>face.l.q(x,.033,y)))
  for(const [i,x] of [.076,.378].entries()){
    const y=i===1?1.375:1.433
    face.bar(x,x+.291,y,y+.396,0x8f3430,.018,.018)
    face.sign(x+.01,x+.275,y+.036,y+.374,i===1?'取餐':'温馨提示','',{bg:i===1?'#f8f7ef':'#a43b35',fg:i===1?'#953a32':'#f9f5e3'},.043)
  }
  const end=edge(s,[-2.368,3.798],[-2.368,1.502])
  const glass=edge(s,[-2.368,8.139],[-2.368,3.801])
  glass.panel(.009,4.317,.063,3.104,'vitreous',.021,0xeae8da)
  glass.bar(.034,4.277,.015,.118,metal,.053)
  const alcove=edge(s,[-5.682,1.534],[-5.682,5.751])
  alcove.panel(.009,4.189,.061,3.048,'timber',.024,0xe1c3a7)
  alcove.bar(.327,1.946,.274,2.486,white,.105,.014)
  for(let i=0;i<5;i++){
    const v=.431+.398*i
    alcove.bar(.39,1.879,v,v+.044,0xb6986f,.212,.051)
    for(let j=0;j<10;j++)alcove.bar(.464+j*.102,.55+j*.102,v+.053,v+.204+.088*Math.sin(i+j),[0xa86c45,0x947b5d,0xf3e6c1][j%3],.107,.129)
  }
  end.bar(.004,end.w,.117,3.199,milk,.027)
  for(const [i,kind] of ['breakfast','burger','burger'].entries()){
    const x=.038+i*.748
    end.bar(x,x+.723,.165,2.43,0x30605a,.047,.024)
    foodPoster(end,x+.017,x+.709,.204,1.46,kind,.086)
    foodPoster(end,x+.017,x+.709,1.518,2.391,i===0?'burger':'breakfast',.086)
    const box=i===1
    end.bar(x,x+.712,2.427,2.956,milk,.062,.01)
    end.sign(x+(i?.026:.317),x+.689,2.461,2.899,box?'M':i===0?'欢迎光临':'点单取餐','',
      {bg:box?'#bf2923':'#342e2b',fg:'#ffdc76'},.082)
  }
  for(const z of [1.528,2.278,3.027,3.778])post(-2.271,z,.099,.047,.092,3.072,milk)
  // Burger side of the corner, with the menu kiosk below the lettering.
  for(const [i,x] of [-5.266,-4.576].entries()){
    const kiosk=room(s,x,1.189,pi+.098),e=edge(kiosk,[-.301,0],[.301,0])
    kiosk.post(0,0,.452,.392,.012,.048,charcoal)
    kiosk.post(0,0,.128,.081,.044,1.917,charcoal)
    kiosk.post(0,-.022,.612,.103,.676,1.763,i?charcoal:white)
    foodPoster(e,.024,.578,.847,1.701,i?'burger':'breakfast',.045)
    kiosk.post(0,.107,.262,.156,.721,.802,white)
    kiosk.post(.055,.136,.175,.067,.81,.857,metal)
    kiosk.post(.055,.164,.11,.034,.808,.837,charcoal)
  }
  floorSign(s,-1.951,1.019,-.54)
  floorSign(s,5.56,-6.964,.331)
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
  partition(s,panes,[x,8.142],[-2.272,8.142],3.213,[[x-center,1.915,'']],false,2.362,milk)
  post(-17.247,8.142,10.86,.271,-.041,3.283,0xe4dfd6)
  partition(s,panes,[-5.635,8.142],[-11.823,8.142],3.208,[],false,2.347,milk)
  for(const x of [-1.937,-.055,5.008,11.615,17.623,23.732]){
    const width=x===-.055||x===-1.937?.147:.509
    post(x,8.018,width,.358,.003,3.268,0xf9f5f0)
    post(x,7.986,width+.025,.468,.032,.149,milk)
  }
  for(const x of [5.008,11.615]){
    const wall=edge(s,[x+.233,7.815],[x-.233,7.815])
    foodPoster(wall,.008,.457,.731,2.231,'breakfast')
  }
  const door=edge(s,[.024,7.988],[-1.997,7.988])
  door.bar(.461,1.565,2.398,2.624,charcoal,.103,.011)
  door.sign(.478,1.539,2.414,2.606,'出　口　 EXIT','',{bg:'#29473b',fg:'#e6f2df'},.122)
  pot(s,.469,7.482,.926)
  garden(s)
  k.threshold(q(center,8.142,.01),s.angle,1.886)
  k.passage('Diligentia LG · to window',q(-.453,5.034),q(center,5.054))
}

export function gardenCorner(s){
  // Floating planters on black steel legs at the junction of the two tills.
  const f=room(s,-2.879,-1.427,pi/2)
  f.patch(0,0,2.594,2.278,'lawn',.022)
  f.post(0,.183,.781,.747,.021,3.221,0x534338)
  for(const j of [0,1,2,3]){
    const box=room(f,0,.183,j*pi/2)
    box.panel([-.391,.394],[.391,.394],.042,3.208,'ashBrick',0xb59b82)
  }
  for(const i of signs){
    const x=i*.583,z=-.785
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
  pot(s,-3.647,-.552,.858)
  const e=edge(s,[-3.377,-1.031],[-2.613,-1.031])
  e.bar(.068,.693,.601,1.626,charcoal,.051,.005)
  foodPoster(e,.097,.664,.624,1.593,'burger',.077)
  for(let j=0;j<2;j++){
    const p=room(s,-2.624+j*.482,-.099,.232)
    p.post(0,0,.45,.064,.088,.88,charcoal)
    foodPoster(edge(p,[-.207,.034],[.207,.034]),.011,.402,.121,.842,j?'pizza':'burger',.009)
    for(const m of signs)beam(p.k,p.q(.182*m,0,.751),p.q(.182*m,-.399,.031),.026,.028,frame)
  }

}
