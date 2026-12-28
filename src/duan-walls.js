// The short west block is not parallel to either of its neighbours.
// Its four blue bedroom bays, stair wall and dark base turn the corner
// of the faculty drive. VR 181,182,193,287 and the mapped building edge.
import {pi} from './site.js'
import {edge,shell,parapet,roofPlant,metal,frame,milk} from './envelope.js'
import {timberPot} from './palms.js'
import {flowerTrough} from './horticulture.js'
import {column} from './spatial.js'
import {groundcover} from './border.js'

const blue=0x284fbc,black=0x2f2e32,dark=0x434248,pale=0xf5f6f7

export function duanCorner(k,s,ribbon){
  const P=[[-61.906,-50.24],[-72.071,-32.167],[-60.443,-25.998],
    [-55.637,-22.418],[-45.579,-21.246],[-34.227,-32.517]]
  // The dormitory above overhangs an inset ground floor at the west
  // end of C. Leave room for its piano window and the bicycle rack.
  const base=[[-61.956,-48.419],[-70.695,-32.142],[-58.684,-25.835],[-55.024,-22.905],[-46.33,-21.463],[-40.981,-26.705],[-40.983,-34.633]]
  const H=40.423
  const E=shell(s,P,4.723,H,'porcelain','roof',0xffffff,true)
  const lobby=shell(s,base,-1.229,4.662,'basalt')
  lobby[0].curtain(.218,3.244,1,1.234,{left:1.003,right:12.274,light:0,d:.091,trim:frame,
    openings:[lobby[0].doorCut(7.241,4.046,2.687,.155)]})
  lobby[0].door(7.241,4.046,2.687,.155,4,.257,false)
  const front=E[1],w=front.w
  ribbon(front,4.771,H-.135,11,blue)
  const side=E[0]
  const rear=E[5]
  // At the change of direction a short, recessed stair bay can be seen
  // between the four projecting blue frames and the first full steps.
  const stair=E[2]
  for(let j=0;j<10;j++){
    const y=4.81+3.219*j
    stair.reveal(.391,2.207,y+.597,y+2.364,.095,0x838685,black,2,.092)
    stair.reveal(3.69,4.582,y+.966,y+2.092,.091,0x61616b,black,1,.104)
  }
  ribbon(rear,4.85,H-.126,11,0x3d65b7)
  const foot=E[0].w
  for(const [a,b,h] of [[.01,foot*.487,6.117],[foot*.487,foot-.011,8.217]]){
    side.panel(a,b,3.323,h+(a>0?3.604:1.03),'basalt',.224)
    side.bar(a,b,3.349,3.729,black,.497,-.888,black,true)
  }
  for(let i=0;i<11;i++){
    const h=4.781+i*3.219
    if(i>.5)side.reveal(11.615,13.078,h+.677,h+2.23,.113,0x818994,frame,2,.283)
    if(i>.5)side.reveal(15.633,16.74,h+.976,h+2.172,.127,0x798791,black,1,.297)
  }
  for(const u of [6.664,11.023,15.171])side.pane(u-.518,u+.385,4.737,5.898,0x818894,.269,1)
  side.sign(1.797,4.823,22.688,37.892,'永平書院','',{vertical:true,serif:true,fg:'#1e2025'},.338)
  for(const u of [.662,4.114,11.865,14.798,foot-.689]){
    side.bar(u-.488,u+.488,.137,3.971,black,1.047,-.919)
    side.panel(u-.472,u+.47,.158,3.904,'basalt',.141)
  }
  side.bar(2.091,13.159,3.22,3.422,pale,2.349,-.52,pale,true)
  for(let i=0;i<7;i++)side.l.diffuser(2.444+i*1.611,.698,3.199,.142,.171,3.52,3.067,.64)
  // Black return towards the approach, with a raised graphic board
  // and the low service grille at the end of the portico.
  front.bar(.008,w-.008,3.749,4.768,black,.341,-.313)
  front.panel(.027,w-.028,3.729,4.773,'basalt',.046)
  lobby[1].curtain(.148,3.633,1,1.307,{left:.22,right:10.507,d:.152,light:0})
  for(const [a,b] of [[.028,1.381],[5.781,6.626],[11.818,13.211]]){
    front.bar(a,b,.096,3.816,black,1.53,-1.493)
    front.panel(a,b,.128,3.84,'basalt',.063)
  }
  front.bar(1.246,11.861,3.526,3.711,0xeeeae5,1.643,-.648,milk,true)
  front.bar(1.901,3.962,.198,1.519,0x713c5d,.076,.369)
  front.sign(1.949,3.911,.291,1.452,'永平書院','DUAN FAMILY COLLEGE',
    {fg:'#fef0c6',bg:'#84477b',serif:true},.472)
  for(const u of [1.996,3.886])front.bar(u-.038,u+.038,.111,.921,metal,.061,.406)
  parapet(s,P,H,0xd5d6d2,.149,.52)
  roofPlant(s,-55.956,-31.842,8.056,4.902,H+.249,4)
  const hat=[[-61.606,-49.995],[-71.798,-32.295],[-60.365,-26.284],[-55.126,-22.522],[-39.476,-31.887]]
  for(let j=0;j<hat.length;j++){
    const a=hat[j],b=hat[(j+1)%hat.length]
    const e=edge(s,a,b)
    e.panel(.031,e.w-.025,H+.191,H+3.249,'screen',.063,0xe2e3e6)
    e.bar(0,e.w,H+3.201,H+3.338,metal,.153,-.075)
  }
  k.flush('Duan · splayed west corner and blue dormitory windows')
}

function decoratedReturn(k,side,hall){
  const banner=k.art.illustration('Duan · gold courtyard scroll',128,1536,(c,w,h)=>{
    c.fillStyle='#ae8e32';c.fillRect(0,0,w,h)
    c.strokeStyle='#e4cb80';c.lineWidth=1.53
    for(let row=0;row<24;row++){
      for(let i=0;i<3;i++){
        const x=-43+94*i+(row%2)*36,y=row*58
        c.beginPath();c.moveTo(x-33,y+46)
        c.bezierCurveTo(x-58,y+28,x-18,y-33,x+12,y-21)
        c.bezierCurveTo(x+69,y-3,x+4,y+31,x+5,y+4)
        c.bezierCurveTo(x-27,y+32,x-2,y+16,x+27,y+25);c.stroke()
      }
    }
    c.lineWidth=2
    for(let y=1423;y<h+54;y+=26)for(let x=-16;x<162;x+=52){
      for(let r=7;r<=30;r+=5){c.beginPath();c.arc(x+(y%4<2?14:-13),y,r,pi,pi*2);c.stroke()}
    }
    c.fillStyle='#fff6d9';c.textAlign='center';c.textBaseline='middle'
    c.font='bold 82px "STKaiti","Kaiti SC",serif'
    for(const [text,y] of [['永不自滿',243],['平常心做不平常事',647]])
      Array.from(text).forEach((v,i)=>c.fillText(v,w*.5,y+i*89,98))
  })
  const line=k.art.illustration('Duan · constellation canopy',1024,144,(c,w,h)=>{
    c.fillStyle='#35353c';c.fillRect(0,0,w,h)
    for(let i=0;i<55;i++){
      const x=(i*111)%w,y=(i*i*17)%137
      c.strokeStyle=i%4?'#7b7b7e':'#c6a685'
      c.lineWidth=1.05;c.beginPath();c.arc(x,y,2+i%3,0,2*pi);c.stroke()
      c.beginPath();c.moveTo(x,y);c.lineTo(x+118,h-y);c.stroke()
    }
    for(const x of [70,316,682,876]){
      for(let r=13;r<141;r+=19){
        c.strokeStyle=x===682?'#80a9c1':'#9b9ba0';c.beginPath();c.arc(x,h*.734,r,0,2*pi);c.stroke()
      }
    }
  })
  banner([[9.966,5.943],[12.307,5.943],[12.307,39.098],[9.966,39.098]].map(([u,v])=>side.l.q(u,.908,v)))
  const fascia=(e,u,v,z)=>line([[u,3.872],[v,3.872],[v,4.788],[u,4.788]].map(([x,y])=>e.l.q(x,z,y)))
  fascia(hall,.842,7.292,.893)
  fascia(hall,36.379,41.573,.893)
  fascia(hall,41.577,46.52,.893)
  for(let i=0;i<3;i++){
    const a=2.756+7.113*i
    side.bar(a,a+7.113,3.804,4.939,black,.752,.077)
    fascia(side,a,a+7.113,.837)
    side.bar(a,a+7.106,3.746,3.821,0xe7e5e4,1.247,.141,0xefeeeb,true)
  }
  const lettering=k.art.illustration('Duan · orbit and open arcade',2048,108,(c,w,h)=>{
    c.fillStyle='#2a3444';c.fillRect(0,0,w,h)
    for(let i=1;i<126;i++){
      const x=i*89%w,y=(i*i*79+23)%h
      c.beginPath();c.arc(x,y,i%3===0?2:1,0,2*pi)
      c.fillStyle=i%3?'#99bfd4':'#fcdb8e';c.fill()
      c.beginPath();c.moveTo(x,y);c.lineTo(x+89,(y+57)%h)
      c.strokeStyle='#557085';c.lineWidth=.84;c.stroke()
    }
    c.save();c.transform(1,0,-.224,1,12,0)
    c.font='italic bold 94px Arial,sans-serif'
    for(const [x,y,v] of [[7,5,'#141e3b'],[5,3,'#74c8ff'],[0,0,'#fed0a2']]){
      c.fillStyle=v;c.fillText('Empower Your Journey',20+x,84+y,1494)
      c.font='italic bold 57px Arial,sans-serif';c.fillText('Duan Family College',1498+x,85+y,534)
      c.font='italic bold 94px Arial,sans-serif'
    }
    c.restore()
    c.beginPath();c.ellipse(251,51,32,31,0,0,pi*2);c.fillStyle='#3681b9';c.fill()
    for(let i=0;i<3;i++){
      c.beginPath();c.ellipse(251,51,47+i*4,16,-.68,0,2*pi)
      c.strokeStyle=i?'#85bde3':'#feeaca';c.lineWidth=2.5;c.stroke()
    }
  })
  lettering([[7.297,3.856],[36.374,3.856],[36.374,4.819],[7.297,4.819]].map(([x,y])=>hall.l.q(x,.928,y)))
}

// A small service mast on a low bed, just beyond the end of C.
// The two arms point in different directions in VR 191l.
function gardenCorner({s,w,d,first}){
  const {post}=s
  const x=w/2+.233,z=-d/2-1.28
  const P=[[x+.131,z+1.388],[x+.149,z-.79],[x-.312,z-1.028],
    [x-1.362,z-1.066],[x-6.085,z-.832],[x-6.783,z+.644],[x-6.31,z+1.307]]
  s.base(P,.066,.543,0xaba59d,0xcdc7bb)
  s.patch(x-2.872,z,5.475,1.613,'hedge',.566)
  s.k.indoorBed?.(s,x-2.872,z,5.487,1.621,.566)
  groundcover(s,x-3.004,z,5.77,1.413,.411,69,.524)
  column(s,x,z,.132,.491,.672,0xb6b7b5,9)
  column(s,x,z,.073,.668,5.619,0xe3e4df,9,.059)
  post(x+.013,z-.69,.069,1.517,5.522,5.603,0xc5c4bf)
  post(x-.914,z,1.927,.084,3.842,3.923,0xc4c4c1)
  post(x-.015,z-.473,.036,.048,4.639,5.579,0x70757a)
  post(x-.016,z-.431,.166,.293,4.451,4.668,0xe1e1dd)
  column(s,x,z-.441,.102,4.362,4.473,0x28262f,9,.124,true)
  post(x+.123,z-.21,.342,.133,4.61,4.694,0xe5e2e3)
  post(x+.266,z-.198,.073,.165,4.424,4.688,0x8d8f96)
  post(x+.312,z-.226,.037,.09,4.472,4.567,0x393748)
  // Shorter dark facing stone panels wrap round under the white wall.
  const end=first[2]
  for(let i=0;i<7;i++)end.panel(8.878,16.13,.165+i*.733,.178+i*.733,0x2e2d32,.174)
  for(let i=0;i<6;i++){
    const u=8.88+1.414*i
    end.panel(u,u+.012,.166,5.234,0x302d36,.179)
  }
}
export function duanWalls(k,Y,D,C){
  gardenCorner(C)
  // The room bays along the west passage have real apertures in duan-a.
  const e=Y.first[3],a=e.w/2-6.596
  e.panel(.002,a,.08,4.704,'basalt',.106)
  e.bar(.004,a,.064,.294,black,.26,-.13)
  for(let j=0;j<3;j++){
    const x=a-3.626-j*5.721
    e.reveal(x,x+1.988,.321,2.983,.164,0x8e919b,black,2,.131)
    e.panel(x,x+1.988,1.997,2.076,black,.316)
  }
  const gate=Y.first[0]
  gate.panel(.06,gate.w-.056,4.695,7.864,'basalt',.184)
  const F=D.first[1]
  for(let i=0;i<7;i++){
    const u=16.616+4.704*i
    if(u>F.w-.87)break
    timberPot(F.l,u,1.136,.577+i*.016,.129,.738)
  }
  F.panel(.143,6.481,.121,3.988,'basalt',.183)
  F.panel(.581,5.79,1.876,3.357,'louver',.224,0x737475)
  for(const u of [1.217,5.13])flowerTrough(F.l,u,.831,1.114,.702,.127)
  // Above the courtyard, the narrow slot of the common balcony to
  // the left of the vertical inscription has a recessed steel guard.
  const H=C.first[1]
  decoratedReturn(k,H,F)
  for(let i=0;i<12;i++){
    const h=4.777+i*3.2
    H.panel(5.557,9.733,h+.152,h+3.092,black,.838)
    H.panel(5.557,9.733,h+.318,h+1.177,'grill',.866,0x899399)
    H.panel(5.467,9.859,h-.013,h+.295,pale,.89)
  }
  for(let i=0;i<4;i++)flowerTrough(H.l,27.22+7.204*i,.314,1.403,.723,.127)
  k.flush('Duan · dark base, open stairwell and gold side panels')
}

// Facing the staff road in VR 194. The vintage of the purple banner
// matters. Its words also occur in the college's 2023 high table account.
export function duanBanner(e,H){
  const a=e.w*.089,b=e.w*.924,y=H+.237,t=H+3.02
  const image=e.l.k.art.illustration('Duan · three values facing staff road',2048,144,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0)
    g.addColorStop(0,'#582c75')
    g.addColorStop(.62,'#76398a')
    g.addColorStop(1,'#632c77')
    c.fillStyle=g
    c.fillRect(0,0,w,h)
    for(let k=0;k<4;k++){
      const x=79+k*627
      for(let i=0;i<5;i++){
        c.beginPath()
        c.arc(x+32*i,20+i*9,11+i*27,.18,pi*1.5)
        c.strokeStyle='rgba(230,184,249,.14)'
        c.lineWidth=12
        c.stroke()
      }
    }
    c.fillStyle='#e2c37f'
    c.beginPath()
    c.moveTo(54,33);c.lineTo(118,33);c.lineTo(118,77);c.lineTo(86,108);c.lineTo(54,77)
    c.fill()
    c.fillStyle='#6c377e';c.font='bold 41px serif'
    c.fillText('永',65,78)
    c.fillStyle='#fff6d8';c.font='bold 10px serif';c.fillText('DUAN FAMILY COLLEGE',23,123)
    c.font='bold 122px "STKaiti","Kaiti SC",serif'
    c.shadowColor='#311b4f';c.shadowBlur=2;c.shadowOffsetY=6
    for(const [i,text] of ['使命','品格','服务'].entries())c.fillText(text,267+724*i,116)
  })
  e.bar(a,b,y,t,0x503156,.093,.121)
  image([[a,y],[b,y],[b,t],[a,t]].map(([u,h])=>e.l.q(u,.243,h)))
}
