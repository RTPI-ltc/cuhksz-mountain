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
  const P=[[-60.212,-43.498],[-69.659,-25.128],[-56.438,-20.757],
    [-45.579,-21.246],[-34.227,-32.517]]
  // The dormitory above overhangs an inset ground floor at the west
  // end of C. Leave room for its piano window and the bicycle rack.
  const base=[[-59.761,-42.195],[-68.802,-26.031],[-56.064,-22.248],[-46.33,-21.463],[-40.981,-26.705],[-40.983,-34.633]]
  const H=40.423
  const E=shell(s,P,4.723,H,'porcelain','roof',0xffffff,true)
  const lobby=shell(s,base,-1.229,4.662,'basalt')
  lobby[0].curtain(.218,3.244,1,1.234,{left:1.003,right:12.274,light:0,d:.091,trim:frame,
    openings:[lobby[0].doorCut(7.241,4.046,2.687,.155)]})
  lobby[0].door(7.241,4.046,2.687,.155,4,.257,false)
  const front=E[1],w=front.w
  ribbon(front,4.771,H-.135,11,blue)
  const side=E[0]
  const rear=E[4]
  ribbon(rear,4.85,H-.126,11,0x3d65b7)
  const foot=E[0].w
  for(const [a,b,h] of [[.01,foot*.487,6.117],[foot*.487,foot-.011,8.217]]){
    side.panel(a,b,3.323,h,'basalt',.224)
    side.bar(a,b,3.349,3.729,black,.497,-.888,black,true)
  }
  for(let i=0;i<11;i++){
    const h=4.781+i*3.219
    if(i>.5)side.reveal(10.328,12.115,h+.919,h+2.392,.116,0xb4c3c9,frame,2,.141)
    if(i>.5)side.reveal(14.015,14.967,h+1.096,h+2.181,.127,0x87949e,black,1,.113)
  }
  for(const u of [6.664,11.023,15.171])side.pane(u-.518,u+.385,4.737,5.898,0x818894,.269,1)
  side.sign(2.928,6.321,14.763,30.928,'永平書院','',{vertical:true,serif:true,fg:'#1e2025'},.338)
  for(const u of [.662,4.114,10.973,14.798,foot-.689]){
    side.bar(u-.488,u+.488,.137,3.971,black,1.047,-.919)
    side.panel(u-.472,u+.47,.158,3.904,'basalt',.141)
  }
  side.bar(2.091,13.159,3.22,3.422,pale,2.349,-.52,pale,true)
  for(let i=0;i<7;i++)side.l.diffuser(2.444+i*1.611,.698,3.199,.142,.171,3.52,3.067,.64)
  // Black return towards the approach, with a raised graphic board
  // and the low service grille at the end of the portico.
  front.bar(.008,w-.008,3.749,4.768,black,.341,-.313)
  front.panel(.027,w-.028,3.729,4.773,'basalt',.046)
  lobby[1].curtain(.148,3.633,1,1.307,{left:.19,right:lobby[1].w-.101,d:.152,light:0})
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
  const hat=[[-59.99,-43.392],[-69.33,-25.261],[-56.183,-20.898],[-39.476,-31.887]]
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
  banner([[18.026,5.943],[20.367,5.943],[20.367,39.098],[18.026,39.098]].map(([u,v])=>side.l.q(u,.908,v)))
  line([[.107,3.872],[7.188,3.872],[7.188,4.788],[.107,4.788]].map(([u,v])=>hall.l.q(u,.893,v)))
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
    H.panel(13.617,17.793,h+.152,h+3.092,black,.838)
    H.panel(13.617,17.793,h+.318,h+1.177,'grill',.866,0x899399)
    H.panel(13.527,17.919,h-.013,h+.295,pale,.89)
  }
  for(let i=0;i<4;i++)flowerTrough(H.l,27.22+7.204*i,.314,1.403,.723,.127)
  k.flush('Duan · dark base, open stairwell and gold side panels')
}
