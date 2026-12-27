// The lightbox is bleached out in the panorama. Retain the English
// lettering, draw the salad motif and use the generic Chinese category.
import {column,beam} from './spatial.js'

const milk=0xf8f3e1,bronze=0x897255,steel=0xb7b3a3
function salad(g){
  g.fillStyle='#e7ffcd'
  g.beginPath()
  g.ellipse(109,109,94,26,0,0,2*Math.PI)
  g.fill()
  g.fillStyle='#65ae6b'
  for(let j=0;j<8;j++){
    g.beginPath();g.ellipse(46+j*17,77-13*Math.cos(j*1.9),26,42,j*.8,0,2*Math.PI);g.fill()
  }
  g.fillStyle='#d6fa9b'
  for(let j=0;j<7;j++){
    g.beginPath();g.ellipse(48+j*19,68+11*Math.sin(j*1.8),18,32,j*1.15,0,2*Math.PI);g.fill()
  }
  g.fillStyle='#fffedf'
  g.beginPath();g.ellipse(113,99,83,29,0,0,Math.PI);g.fill()
  g.fillRect(29,87,166,13)
  g.textAlign='center';g.fillStyle='#edffe3'
  g.shadowColor='#b2ff8e';g.shadowBlur=6
  g.font='900 84px "PingFang SC",sans-serif';g.fillText('轻 食 档 口',377,90,297)
  g.font='bold 35px Helvetica,sans-serif';g.fillText('LIGHT  SNACKS',377,130,300)
  for(let i=0;i<4;i++){
    g.beginPath();g.arc(594+i*74,52,35,0,2*Math.PI);g.fill()
  }
  g.lineCap='round';g.strokeStyle='#e8ffcf';g.lineWidth=21
  g.beginPath();g.moveTo(571,118);g.lineTo(838,118);g.stroke()
}
export function lightBox(f){
  const {k,post,q}=f
  post(.044,-.049,2.513,.069,2.584,3.006,0x182e22)
  k.art.illustration('Wind · Light Snacks',896,148,salad)(
    [q(-1.196,-.007,2.594),q(1.287,-.007,2.594),q(1.287,-.007,3.006),q(-1.196,-.007,3.006)])
  // Perforated LED strip under the green sign. Two small red stops
  // separate the pale fascia from the projecting sash.
  k.art.illustration('Wind · dot matrix',944,38,g=>{
    g.fillStyle='#33251b';g.fillRect(0,0,944,38)
    for(let u=2;u<944;u+=4)for(let j=2;j<38;j+=4){
      g.fillStyle=(u+j)%7?'#815031':'#795943'
      g.fillRect(u,j,1.8,1.9)
    }
  })([q(-2.036,.082,2.382),q(2.036,.082,2.382),q(2.036,.082,2.557),q(-2.036,.082,2.557)])
  for(const x of [-1.651,-.279,1.312])post(x,.116,.028,.018,2.269,2.298,0x981f1f)
}

function disc(f,x,z,y,r,tone){
  const {q,k}=f
  const p=i=>q(x+r*Math.cos(i*Math.PI/12),z,y+r*Math.sin(i*Math.PI/12))
  for(let i=0;i<24;i++)k.triangle(q(x,z,y),p(i),p(i+1),tone)
}
export function snackPrep(f){
  const {post,q}=f
  f.panel([-2.127,-1.851],[2.127,-1.851],.95,2.296,'porcelain',0xb2aca0)
  post(0,-1.362,4.351,.067,1.004,1.139,0x6f655d)
  // Standing circular lid in the leftmost bay and rice cooker beside it.
  disc(f,-1.273,-.838,1.428,.423,0x78684f)
  disc(f,-1.273,-.83,1.428,.401,0xdbccad)
  disc(f,-1.273,-.823,1.428,.368,0xbaa27e)
  disc(f,-1.273,-.816,1.428,.349,0xd7c8a9)
  post(-1.273,-.813,.116,.089,1.089,1.116,bronze)
  post(-1.731,-.673,.039,.039,.922,1.972,bronze)
  for(const y of [1.386,1.86])post(-1.693,-.673,.116,.101,y,y+.071,0xdbc694)
  post(-.458,-.916,.436,.418,.976,1.091,0x39332b)
  post(-.458,-.932,.419,.403,1.091,1.611,milk)
  post(-.456,-.935,.375,.381,1.593,1.659,0xe8dcc4)
  post(-.464,-.944,.248,.244,1.656,1.708,0x34302d)
  post(-.45,-.749,.168,.013,1.647,1.673,0xa1a6a1)
  for(let j=0;j<4;j++){
    const x=.187+j*.372
    post(x,-1.014,.331,.516,.977,1.106,steel)
    post(x,-1.007,.298,.476,1.111,1.116,[0xb8c280,0xabab60,0x965b2a,0xe8e1b4][j])
  }
  for(let j=0;j<3;j++){
    const x=-1.224+j*.932
    post(x,-.306,.908,.511,.923,.963,steel)
    post(x,-.306,.842,.443,.962,.967,0xb4ad9c)
    post(x,-.497,.477,.091,.968,.99,milk)
    post(x,-.143,.198,.047,.969,.99,0x6a6253)
  }
  for(let i=0;i<8;i++)post(.343,-.67,.391,.211,1.09+i*.016,1.102+i*.016,i===7?0x74bda9:milk)
  post(0,-.112,3.245,.018,1.439,1.454,0xe7dcad)
  post(.102,.047,.209,.082,.969,1.292,0xf8eee1)
  for(let j=0;j<4;j++){
    const y=1.186-.049*j
    post(.071,.091,.097-j*.007,.011,y,y+.009,0x5e452b)
    disc(f,.164,.095,y,.019,[0x988346,0xad5839,0x7d8547,0xbc7664][j])
  }
  post(.084,.098,.127,.008,1.243,1.262,0x8a3d25)
  for(const x of [-1.386,-.092,1.386]){
    post(x,-.414,.758,.043,2.119,2.153,0xfff7d9)
    f.diffuser(x,-.414,2.116,.717,.039,1.877,2.014,.531)
  }
}

export function handWash(f){
  const {q,k,post}=f
  // The three laminated cards occupy the gap below the tiled screen.
  const draw=(g,w,h)=>{
    g.fillStyle='#ebe4c9';g.fillRect(0,0,w,h)
    for(let j=0;j<4;j++){
      const u=j*128
      g.fillStyle=j===2?'#905045':'#4c7449';g.fillRect(u,1,127,22)
      for(let i=0;i<3;i++){
        const y=51+49*i
        g.fillStyle=i===1?'#d99881':'#a3b792'
        g.beginPath();g.arc(u+27,y,17,0,Math.PI*2);g.fill()
        g.fillStyle='#786052'
        for(let l=0;l<5;l++)g.fillRect(u+52,y-14+l*6,62-l*6,2)
      }
    }
  }
  k.art.illustration('Wind · four hygiene cards',512,178,draw)(
    [q(-.326,-.61,1.024),q(.346,-.61,1.024),q(.346,-.61,1.407),q(-.326,-.61,1.407)])
  f.sign([-.733,-.61],[-.34,-.61],1.172,1.328,'洗手处','',{fg:'#407038',bg:'#fff1c4'})
  f.sign([-.754,-.603],[-.258,-.603],1.015,1.148,'请勤洗手','',{fg:'#ffeec7',bg:'#5f8742'})
  post(.531,-.536,.148,.108,.863,.931,0xf1ebdb)
  column(f,.531,-.536,.042,.921,1.071,0xe3ddc5,9)
  post(.536,-.531,.081,.014,1.082,1.094,milk)
  for(const d of [-1,1])post(0,-.26+.192*d,1.005,.026,.248,.265,0x938f80)
  beam(k,q(.253,-.437,.207),q(.204,-.431,.037),.018,.017,steel)
  post(-.863,-.197,.304,.329,.226,.259,0x2a3937)
  post(-.861,-.023,.109,.059,.006,.049,0x2e5476)
}

// LED strips can face out from the counter. Horizontal ceiling fixtures
// would disappear at eye height in a straight-on view of the serving line.
export function strip(f,x,z,w,y,h=.018){
  const corners=[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]].map(([u,b])=>f.q(u,z,b))
  f.k.fixture(f.q(x,z,y),corners,1.2,.47,0)
}

export function counterDetails(f,w,j){
  const {post}=f
  strip(f,0,.188,w-.068,2.511,.017)
  strip(f,0,.092,w-.092,.779,.014)
  strip(f,.153,.545,1.012,2.598,.029)
  // Tracks under the timber fascia, steel condiment tubs with
  // ladles and the short side shelf behind the open pass.
  post(0,.164,w-.069,.044,2.133,2.146,0x6b5639)
  if(j===1){
    post(-1.302,-1.075,1.329,.504,1.934,2.056,0x8c9392,0xabad9a,0,true)
    post(-1.24,-.788,1.209,.036,1.937,1.982,0x505154)
    for(let i=0;i<13;i++)post(-1.785+.09*i,-.814,.043,.064,1.987,2.041,0xbab9af)
  }
  for(const side of [-1,1]){
    const u=side*(w*.5-.192)
    post(u,-1.784,.285,.489,.914,1.072,steel)
    for(let i=0;i<2;i++){
      const z=-1.701-i*.16
      column(f,u,z,.062,1.073,1.252,0xabaca3,9,.068)
      column(f,u,z,.071,1.23,1.25,0xe9e7d9,9)
      column(f,u,z,.052,1.253,1.258,0x47352a,9)
      beam(f.k,f.q(u,z,1.256),f.q(u-.081,z+.046,1.45),.014,.012,bronze)
    }
    post(u,-1.421,.232,.154,.908,.994,0x71876a)
  }
}
