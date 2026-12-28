// Public-side details from campus VR 132–134. The strip faces the deck,
// with the covered lane on the side of the gift shop. Dimensions, retail
// stock and counter spacing are interpretations of the photographs.
import {pi,signs,site,rectCorners,arc} from './site.js'
import {column} from './spatial.js'
import {frame,metal,edge,milk} from './envelope.js'
import {raised} from './cast-type.js'
import {spray} from './horticulture.js'
import {shield} from './admin.js'
import {publicOffice} from './card-office.js'
import {register} from './retail-counter.js'
import {glassPair} from './passage-doors.js'
import {cabinetRoom,ceilingLights,celebration} from './student-retail.js'

const front=-5.932,ceiling=3.388,cream=0xf0eae1
const oak=0xd6b174,wood=0xae7e4c,gold=0xe9cf91,dark=0x25232a,red=0xad2930
const purple=0x632350,wine=0x771e42
const ink=[purple,0x33465a,0x62333b,0x5a4934,0x617c65,red,0x535460,0xe7d9ca]

function storefront(s,u,w,depth,finish,tint){
  const f=site(s.k,[...s.p(u,front),s.angle+pi],s.y()+.027)
  const {post,k}=f
  const corners=rectCorners(w/2,-depth/2,w,depth)
  k.region?.(f,corners,[],0)
  post(w/2,-depth/2,w,depth,-.113,-.012,0xbab5a7)
  const [u0,v0,S]=finish==='foyerMarble'?[2.996,-4.804,1.26/.805]:[9.09,-3.968,.651/.817]
  k.art.floor(finish,corners.map(p=>f.q(...p)),corners.map(([x,z])=>[(x-u0)*S,(z-v0)*S]),tint,true)
  post(w/2,-depth/2,w,depth,ceiling,4.625,cream,milk,0,true)
  for(const x of w<11?[.048,w-.048]:[w-.048])post(x,-depth/2,.096,depth,-.06,ceiling,cream)
  post(w/2,-depth+.061,w,.122,-.049,ceiling,cream)
  ceilingLights(f,w,depth,ceiling)
  return f
}

// Fixed side lights share one head with the doors. At the top of the
// gift display there are only three panes, one over each bay.
function jointDoor(f,panes,name,m,x,X,shade,shop=false){
  const {k,q,post}=f,w=1.852,H=2.51
  const pane=(a,b,l,h)=>panes.push([q(a,0,l),q(b,0,l),q(b,0,h),q(a,0,h)])
  for(const [a,b] of [[x,m-w/2],[m+w/2,X]]){
    const n=shop?3:b===X?3:Math.round((b-a)/1.13)
    for(let i=0;i<=n;i++){
      const u=a+(b-a)*i/n
      post(u,0,.086,.107,-.026,(i===0||i===n)?3.255:H,shade)
      if(i<n)pane(u,u+(b-a)/n,.036,H)
    }
    for(const h of [.016,1.017])post((a+b)/2,0,b-a,.113,h,h+.082,shade)
    pane(a,b,H,3.256)
  }
  for(const h of [H,3.167])post((x+X)/2,0,X-x,.132,h-.031,h+.067,shade)
  pane(m-w/2,m+w/2,H,3.24)
  const turn=edge(f,[m+.98,0],[m-.98,0]).l
  glassPair(name,90,{radius:4.385,handle:[.572,1.907],frame:shop?null:shade})(turn,.98,w,H-.031)
  k.threshold(q(m,0,.033),f.angle,1.692)
  post(m,.211,1.76,.394,.001,.021,0x302d30)
  for(let i=0;i<14;i++)post(m-.795+.121*i,.228,.071,.258,.021,.024,0x584c47)
}

export function pot(f,x,z,hue=milk,b=.008){
  column(f,x,z,.141,b,b+.338,hue,10,.193)
  f.base(arc(x,z,.198,.198,0,2*pi,10),b+.306,b+.358,hue,0x493933)
  f.post(x,z,.041,.043,b+.34,b+.73,0x644231)
  for(let j=0;j<6;j++){
    const t=2.393*j,u=x+.126*Math.cos(t),v=z+.126*Math.sin(t)
    spray(f,u,v,b+.642+.03*j,.414,.479,j%3?0x3d6332:0x506c39,t,.622)
  }
}

function giftFront(f,panes){
  const e=edge(f,[0,0],[10.02,0])
  jointDoor(f,panes,'Gift Shop',5.01,.991,9.029,0x484951,true)
  for(const [l,r] of [[0,.991],[9.029,10.02],[.991,9.029]]){
    const y=l===.991?3.241:0
    e.bar(l,r,y,4.614,0x4c443a,.187,-.191)
    for(let j=0;j<48;j++){
      const h=4.553-.093*j
      if(h<y-.034)break
      e.bar(l,r,h,h+.041,j%4===1?0xe3d6b2:0xd9c9a1,.128,.006,0xf9eabd,true)
    }
  }
  raised(e,'陽 光 下 的 石 頭',2.745,7.279,3.777,4.283,.151,.063,0x1d191d,0x423834)
  e.sign(2.759,7.261,3.383,3.688,'纪 念 品 商 店    UNIVERSITY GIFT SHOP','',{fg:'#18141b',font:'800'},.188)
  // Redraw the low campus skyline below pale mountains. The three
  // separate panels stop at their mullions, with a matching window print.
  const sky=f.k.art.illustration('University Gift Shop · ridge and academic spine',768,177,(c,w,h)=>{
    c.fillStyle='#f1ede0';c.fillRect(0,0,w,h)
    for(let i=0;i<2;i++){
      c.fillStyle=i?'#b8c1a2':'#d4dfdb';c.beginPath();c.moveTo(0,h)
      for(let j=0;j<=w;j+=5)c.lineTo(j,86+i*22+21*Math.sin(j*.018+i*2.4)+4*Math.sin(j*.145))
      c.lineTo(w,h);c.fill()
    }
    for(let i=0;i<8;i++){
      const u=17+i*93,y=121-((i*13)%5)*13
      c.fillStyle=i%2?'#ac8067':'#826449';c.fillRect(u,y,87,170-y)
      c.fillStyle='#e3c297';c.fillRect(u-1,y-4,91,5)
      c.fillStyle='#ede2cb'
      for(let v=y+6;v<164;v+=13)for(let j=0;j<9;j++)c.fillRect(u+6+9*j,v,4,9)
    }
    c.fillStyle='#684256';c.fillRect(0,162,w,15)
    c.fillStyle='#aa905d';c.beginPath();c.arc(540,56,21,0,2*pi);c.fill()
  })
  const art=(a,b,y,Y,z)=>sky([f.q(a,z,y),f.q(b,z,y),f.q(b,z,Y),f.q(a,z,Y)])
  for(const [a,b] of [[1.04,4.039],[4.136,5.89],[5.982,8.977]])art(a,b,2.593,3.126,.017)
  for(const x of [1.521,8.499]){
    const a=x-.418,b=x+.418
    e.panel(a,b,1.158,2.384,0x4b3f56,.068)
    e.panel(a+.022,b-.022,1.278,2.356,0xe4dfce,.074)
    art(a+.031,b-.031,1.656,2.215,.082)
    e.sign(a+.031,b-.031,1.29,1.664,'校 园 文 创','UNIVERSITY GIFT SHOP',{fg:'#553149',bg:'#f0e8d2'},.086)
  }
  e.panel(.069,.888,1.586,1.773,milk,.159)
  e.sign(.079,.874,1.608,1.748,'请勿吸烟','',{fg:'#a74343'},.172)
  for(const x of [2.316,3.286,7.086,8.59])pot(f,x,.358)
}

// The small round window in VR 132 is open all the way through the
// partition. Build two rings with a return between them, so the window
// works both from the door and from the display table (VR 133).
function roundWindow(f){
  const {q,k,post}=f,x=5.012,z=-2.633,y=1.84,r=.649,b=.936
  const pt=(i,inner,d)=>{
    const t=i*2*pi/n,u=Math.cos(t),v=Math.sin(t),R=inner?r:b/Math.max(Math.abs(u),Math.abs(v))
    return q(x+R*u,z+d,y+R*v)
  }
  // Forty sectors place one vertex exactly at each corner of the surround.
  const n=40
  for(let j=0;j<n;j++){
    const a=j,b=j+1
    for(const side of signs){
      const d=.079*side
      k.quad(pt(a,false,d),pt(b,false,d),pt(b,true,d),pt(a,true,d),cream)
    }
    k.quad(pt(a,true,-.079),pt(b,true,-.079),pt(b,true,.079),pt(a,true,.079),0xded4bd)
  }
  post(x,z,2*b,.158,.001,y-b,cream)
  post(x,z,2*b,.158,y+b,ceiling,cream)
  for(const m of signs){
    post(x+m*1.077,z,.282,.158,0,ceiling,cream)
    for(let j=0;j<14;j++)post(x+m*(1.237+.054*j),z,.023,.112,.006,3.016,oak)
    for(const h of [.013,2.969])post(x+m*1.585,z,.749,.134,h,h+.055,oak)
    post(x+m*1.585,z,.751,.158,3.017,ceiling,cream)
  }
  post(x,z,2.438,.193,.008,.064,dark)
  post(x,z+.377,1.807,.491,.798,.844,wood,oak)
  for(const m of signs)post(x+m*.679,z+.377,.057,.389,.015,.798,wood)
  for(let j=0;j<4;j++){
    const u=x-.603+j*.405
    post(u,z+.325,.319,.194,.843,.884,ink[j])
    post(u,z+.265,.156,.051,.879,1.041,ink[7-j],oak)
  }
}

function giftShop(s,panes){
  const f=storefront(s,337.596,10.02,9.339,'foyerMarble',0xc8b79e)
  const {post,k,q}=f
  giftFront(f,panes)
  roundWindow(f)
  cabinetRoom(f)
  // Customer side of the pale slatted till faces into the shop.
  post(1.162,-1.841,1.231,2.172,.008,1.024,wood,oak)
  post(1.164,-1.847,1.303,2.254,1.017,1.072,oak,gold)
  for(let j=0;j<29;j++)post(1.794,-2.867+j*.073,.051,.029,.054,1.015,oak)
  const till=edge(f,[1.801,-.761],[1.801,-2.93])
  register(till.l,1.101,-.487,1.076)
  celebration(till.l,.072,2.069,.94,.044,7,.136)
  // Stock behind the front picture windows.
  for(const x of [2.801,7.597]){
    post(x,-.483,x===2.801?1.921:2.602,.461,.071,.849,oak,gold)
    for(let j=0;j<5;j++){
      const u=x-.855+.431*j
      post(u,-.481,.316,.253,.848,1.174,ink[j+1])
      post(u,-.353,.138,.019,.961,1.016,gold)
    }
    for(let j=0;j<4;j++){
      const u=x-.914+j*.608
      post(u,-.448,.009,.014,2.154,ceiling,wood)
      post(u,-.448,.218,.064,1.925,2.176,red)
      post(u,-.398,.076,.021,1.989,2.074,gold)
    }
  }
  const entry=q(5.01,-1.412)
  k.passage('Gift shop · arcade to circular window',q(4.857,4.834),q(5.01,2.228),q(5.01,1.22),entry)
  k.passage('Gift shop · two sides of the screen',entry,q(2.613,-1.412),q(2.613,-4.519),q(3.281,-6.777),
    q(7.04,-6.777),q(7.606,-4.949),q(7.606,-1.412),entry)
  k.passage('Gift shop · fan table',q(2.613,-4.519),q(3.799,-4.74))
  k.flush('University Gift Shop · slats, circular opening and souvenirs')
}

function cardServices(s,panes){
  // The glazed doors fall 9.57 metres from the centre of the gift-shop
  // opening in the left cube face. The side glass looks into the arcade.
  const f=storefront(s,356.217,18.596,9.452,'honedTile',0xfff4ce)
  const e=edge(f,[0,0],[18.596,0])
  jointDoor(f,panes,'Campus card centre',14.051,.062,18.542,0x393939)
  e.bar(0,e.w,3.212,4.61,frame,.144,-.102)
  e.bar(12.563,18.286,2.632,3.976,milk,.125,.079)
  e.bar(12.555,18.289,2.61,2.706,wine,.142,.084)
  shield(e,13.446,3.462,.216,.23)
  e.sign(12.752,14.123,2.843,3.098,'香港中文大學（深圳）','The Chinese University of Hong Kong, Shenzhen',
    {fg:'#593351',serif:true},.258)
  e.sign(14.172,18.094,2.819,3.864,'校 园 卡 服 务 中 心','Campus Card Services',
    {fg:'#292438',serif:true,font:'500'},.239)
  for(const a of [.102,1.112,2.123,3.139,4.172,5.209,6.211,7.254,8.319,9.387,10.416,11.477,12.526,15.062,16.291,17.471]){
    const b=Math.min(a+1.043,18.473)
    e.panel(a,b,1.137,1.215,0xc6c4b3,.061)
  }
  publicOffice(f,panes,pot)
}

function arcade(s){
  const {post,k,q}=s
  // The covered bay opposite the souvenir shop does not carry the
  // sandwich sign. Its glazing terminates against the column of the stairs.
  const frameBay=(e,woodLine=false)=>{
    const w=e.w
    e.bar(0,w,-.223,4.664,frame,.286,-.321)
    e.curtain(.098,3.273,1,1.396,{fins:.105,d:.021,trim:metal,band:.113,light:0})
    e.bar(.026,w-.026,1.051,1.12,metal,.122,.032)
    e.panel(.016,w-.011,1.15,1.321,0xa7aa9f,.061)
    e.panel(.018,w-.013,2.547,2.637,metal,.068)
    if(woodLine){
      e.bar(0,w,3.247,4.627,0xb88253,.359,-.176)
      e.panel(.012,w-.012,3.297,4.598,'oakDeck',.194,0xb68852)
      const n=Math.floor(w/.199)
      for(let i=0;i<n;i++)e.panel(.07+i*w/n,.086+i*w/n,3.271,4.608,0x87502d,.213)
    }else{
      e.bar(0,w,3.281,4.659,0xd8d4c9,.201,-.099)
      for(let i=0;i<4;i++)e.bar(0,w,3.474+i*.198,3.531+i*.198,frame,.15,.018)
    }
  }
  frameBay(edge(s,[321.478,-40.468],[343.6,-40.468]))
  // The colour disc between the last tree and the grass steps can
  // also be seen at the very end of 135r. Contemporary photographs
  // show different shop wraps on the same wall. Use a removable panel.
  const shutter=edge(s,[357.85,-40.428],[367.406,-40.428])
  frameBay(shutter,true)
  const night=k.art.illustration('Sunken plaza · moon and blue sky',768,347,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,w,h)
    sky.addColorStop(0,'#233243')
    sky.addColorStop(.53,'#2f3e52')
    sky.addColorStop(1,'#152844')
    c.fillStyle=sky
    c.fillRect(0,0,w,h)
    c.save()
    c.translate(w*.583,185)
    c.beginPath()
    c.arc(0,0,183,0,pi*2)
    c.clip()
    const moon=c.createLinearGradient(-117,-135,136,79)
    moon.addColorStop(0,'#c99a5e')
    moon.addColorStop(.33,'#f6ce90')
    moon.addColorStop(.344,'#5b759a')
    moon.addColorStop(1,'#388cbe')
    c.fillStyle=moon
    c.fillRect(-185,-185,370,370)
    for(let i=0;i<6;i++){
      c.beginPath()
      const y=3+i*36
      c.moveTo(-190,y)
      c.bezierCurveTo(-29,y-127,76,y+146,205,y-87)
      c.lineTo(205,190)
      c.lineTo(-190,190)
      c.fillStyle=['#315378','#436d98','#518cb5','#73b6c9','#85cddd','#b6d6e1'][i]
      c.fill()
    }
    c.restore()
    for(let i=0;i<171;i++){
      const x=w*(.5+.478*Math.sin(i*4.827)),y=h*(.5+.459*Math.sin(i*2.4147))
      c.fillStyle=i%4?'#e8e1c0':'#f9ca7f'
      c.beginPath()
      c.arc(x,y,.48+i%4*.42,0,pi*2)
      c.fill()
    }
    for(let i=0;i<3;i++){
      c.strokeStyle=['#eef3ec','#d0b26e','#ffdbad'][i]
      c.lineWidth=2.2
      c.beginPath()
      c.ellipse(411,194,299-i*21,85+i*50,-.223,-.92,2.984)
      c.stroke()
    }
  })
  night([[.068,.172],[9.452,.172],[9.452,4.375],[.068,4.375]].map(([u,y])=>shutter.l.q(u,.28,y)))
  // Retain the recess between the folding shop front and the wall by
  // the large steps. The stair flight passes beside it.
  post(367.407,-43.22,.189,5.651,-.076,4.74,cream)
  post(370.411,-43.221,.206,5.654,-.176,4.72,cream)
  post(368.901,-45.478,3.101,.336,-.017,4.733,metal)
  const recess=edge(s,[367.419,-45.271],[370.349,-45.271])
  recess.panel(.109,2.804,.015,2.954,frame,.037)
  for(const m of signs){
    const u=1.474+.624*m
    recess.panel(u-.583,u+.579,.039,2.864,metal,.044)
    recess.panel(u-.387,u+.387,1.272,2.368,'louver',.058,0x676d71)
    recess.bar(u-.472*m-.072,u-.472*m+.071,1.074,1.124,frame,.077,.069)
  }
  post(368.869,-42.996,1.641,.171,4.337,4.653,metal)
  post(368.868,-42.996,1.593,.148,4.311,4.342,0xfff4d6,milk,0,true)
  s.diffuser(368.869,-42.996,4.304,1.583,.142,4.488,4.211,1.019)
  const side=edge(s,[327.577,front],[321.316,front])
  side.bar(0,side.w,-.167,4.731,cream,.201,-.201)
  for(const x of [.298,3.543])side.panel(x,x+2.121,2.668,3.529,'airScreen',.039,0x7b7b77)
  side.panel(1.964,4.438,.046,2.503,0xb2b1ad,.023)
  for(const u of [2.602,3.834]){
    side.panel(u-.597,u+.597,.079,2.452,milk,.038)
    side.bar(u+.471,u+.505,.816,1.345,frame,.062,.039)
  }
  for(let j=0;j<6;j++){
    const x=326.457-.529*(j%3),z=-6.41,y=.018+.36*Math.floor(j/3)
    post(x,z,.516,.478,y,y+.351,j%3?0x946338:0xaf8457)
    post(x,z,.067,.481,y+.011,y+.354,0xc39663)
  }
  for(let i=0;i<7;i++){
    const x=340.832+6.529*i
    for(const z of [-7.364,-9.577]){
      post(x,z,.123,.124,4.613,4.787,0xfff5d6,milk,0,true)
      s.diffuser(x,z,4.598,.122,.12,4.121,4.478,.821)
    }
  }
  // Upper wall and return beside the large stair.
  frameBay(edge(s,[380.934,front-.14],[365.415,front-.14]))
  post(381.332,-8.199,.884,4.638,-.114,4.829,cream)
  k.passage('Gift Shop to Campus Card Services',q(332.739,-10.766,.027),q(332.585,-8.16),q(342.166,-8.16))
  k.passage('Lower gallery · arcades and trees',q(333.405,-12.865),q(333.405,-36.88),q(349.344,-36.884))
  k.flush('Student Centre · glazed bays and covered seating')
}

export function studentShops(s,panes){
  arcade(s)
  giftShop(s,panes)
  cardServices(s,panes)
}
