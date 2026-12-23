// CUHK(SZ) commercial facilities gallery: terracotta return, three
// merchandise windows and counter seating. Illustrations are original.
import {edge} from './envelope.js'
import {picture,room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {signs,pi} from './site.js'
import {topiary} from './horticulture.js'
import {flax,groundcover} from './border.js'

const oak=0x9a4c2b,rib=0x713b28,pale=0xfff5df,brass=0xcf9652,ink=0x263042

export function teaStool(s,x,z,c){
  const {post}=s
  post(x,z,.437,.427,.693,.756,c)
  for(const m of signs)for(const i of signs){
    post(x+.178*m,z+.179*i,.032,.032,.006,.723,c)
    if(i===1)post(x+.178*m,z+.179*i,.032,.032,.723,1.094,c)
  }
  post(x,z+.201,.43,.057,.998,1.128,c)
  post(x,z-.169,.361,.026,.251,.284,0x918b83)
}

function packets(e,left,w,count,y,d,j){
  const {post}=e.l
  e.bar(left,left+w,y-.037,y,brass,.238,d-.191,pale)
  const palette=[0xc7933f,0x7c5343,0x952233,0xd6b466,0x58877d,0xb94e46,0xcb9dae]
  for(let i=0;i<count;i++){
    const x=left+(i+.5)*w/count,h=.194+.046*((j+i*7)%3)
    const c=palette[(8*j+i+Math.floor(5*x))%palette.length]
    const r=w/count*.409
    post(x,d-.06,2*r,.128,y+.005,y+h,c)
    post(x,d-.068,1.83*r,.071,y+h,y+h+.036,c)
    e.panel(x-r*.71,x+r*.71,y+h*.212,y+h*.76,i%4?pale:0xe4a25d,d+.011)
    e.panel(x-r*.51,x+r*.51,y+h*.541,y+h*.597,c,d+.015)
  }
}
function print(c,w,h){
  c.fillStyle='#fff8e9';c.fillRect(0,0,w,h)
  c.save()
  c.beginPath();c.rect(w*.092,h*.052,w*.816,h*.886);c.clip()
  const colour=['#96c5d9','#658a9b','#426b74','#284f4c','#699964','#576e38','#233f32']
  for(let j=0;j<7;j++){
    c.beginPath();c.moveTo(0,h)
    for(let i=0;i<=80;i++){
      const x=i/80,y=.027+.106*j-.067*Math.sin(4.87*x+j)-.059*Math.cos(j+11*x)-.009*Math.sin(i*31)
      c.lineTo(w*x,h*(j?y:.032))
    }
    c.lineTo(w,h);c.fillStyle=colour[j];c.fill()
  }
  for(let j=0;j<390;j++){
    const x=.488+.317*Math.cos(j*8.717),d=.19*Math.sin(j*.989)
    const y=.816-.418*x+d
    c.fillStyle=['#d18887','#f1b7b1','#f5ceca','#ec9e9a','#fff1df'][j%5]
    c.beginPath();c.ellipse(x*w,y*h,9+j%18,3+j%8,0,0,2*pi);c.fill()
  }
  c.restore()
}

// Looking at the long face from the entrance, the illuminated sign is
// above the centre window and the pale counter turns to the right.
export function sweetShop(f,front,side,H){
  const e=front,{post}=f
  e.bar(.012,e.w-.019,.011,H,oak,.177,-.163)
  const x0=.682,w=1.243,n=3
  for(let j=0;j<61;j++){
    const x=.032+j*.094
    if(x>=e.w)break
    e.panel(x,x+.006,0,H-.059,rib,.022)
  }
  for(let i=1;i<8;i++)e.panel(.025,e.w-.028,i*.371,i*.371+.009,rib,.024)
  // Two leaves of a short red hanging curtain on the left.
  for(const m of signs){
    const x=.34+m*.15
    for(let j=-3;j<=3;j++){
      const a=x+j*.042
      e.bar(a-.022,a+.022,.491+.027*Math.cos(j),2.06,j%2?0xb82e28:0xc63829,.054,.043+.009*Math.sin(j))
    }
  }
  e.sign(.111,.562,.886,1.722,'糖 水','',{fg:'#6e241b',serif:true},.124)
  e.bar(x0-.076,x0+n*w+.041,.991,2.778,0x592e23,.115,-.022)
  for(let j=0;j<n;j++){
    const a=x0+j*w
    e.panel(a+.031,a+w-.041,2.214,2.728,0x9d7158,.113)
    for(let i=0;i<3;i++)e.bar(a+.076+i*.38,a+.114+i*.38,2.211,2.722,rib,.112,.032)
    for(const m of [0,1])packets(e,a+.044,w-.096,6,1.115+m*.344,.292,j*3+m)
    e.bar(a+.019,a+w-.042,1.791,2.203,0xe2c29f,.037,.279)
    e.sign(a+.04,a+w-.068,1.808,2.194,['龟苓膏　双皮奶','糖 水 鋪','姜撞奶　凉茶'][j],
      j===1?'HERBAL TEA  /  DESSERT':'',{fg:'#9a4634',bg:'#f3e6cc',serif:true},.326)
    e.bar(a-.005,a+.037,1.016,2.736,oak,.252,.092)
  }
  e.bar(x0+n*w-.037,x0+n*w+.028,1.024,2.75,oak,.257,.089)
  e.bar(x0-.079,x0+n*w+.083,1.019,1.092,rib,.407,.009,pale)
  e.bar(x0-.065,x0+n*w+.075,2.742,2.806,rib,.307,.029,pale)
  const mid=x0+1.5*w
  e.bar(mid-.753,mid+.753,2.217,2.913,rib,.121,.254)
  e.sign(mid-.725,mid+.725,2.236,2.896,'太清涼茶','T A I T S I N G',{fg:'#fffbea',bg:'#663922',serif:true},.382)
  e.l.diffuser(mid,.319,2.197,1.298,.102,2.485,1.998,.721)
  e.bar(4.556,5.621,.727,2.668,rib,.101,.035)
  picture(e,5.09,1.697,.998,1.876,'Tai Tsing · mountain blossom',print,.163)
  const turn=edge(f,[14.428,-6.132],[14.428,-11.51])
  turn.bar(.006,1.391,.014,H,oak,.252,-.216)
  for(let j=0;j<15;j++)turn.panel(.023+.09*j,.029+.09*j,.073,H-.062,rib,.042)
  turn.bar(1.337,5.316,0,.966,rib,.604,-.34)
  for(let i=0;i<41;i++)turn.panel(1.389+i*.095,1.477+i*.095,.071,.943,oak,.27)
  turn.bar(1.328,5.342,.926,1.008,pale,.888,-.399,pale,true)
  for(let i=0;i<5;i++)teaStool(turn.l,1.838+i*.744,.958,i%3===0?ink:0x946440)
  for(let i=0;i<7;i++){
    const x=1.756+i*.376
    turn.l.post(x,.12,.316,.061,1.009,1.248,0x5e4531)
    turn.panel(x-.137,x+.138,1.029,1.221,i%2?pale:0xeabb75,.158)
    for(let j=0;j<3;j++)turn.panel(x-.12,x+.107-.023*j,1.174-.044*j,1.185-.044*j,oak,.165)
  }
  turn.bar(1.482,2.597,1.491,2.238,ink,.068,.031)
  turn.panel(1.532,2.547,1.535,2.186,0x7f7155,.101)
  turn.sign(1.606,2.464,1.647,2.082,'手作糖水','',{fg:'#fff1cc',bg:'#814a2e'},.11)
  side.panel(3.488,5.447,1.218,2.886,'timber',.099)
  post(14.107,-6.772,.672,1.232,0,H,oak)
}

function umbrella(f,x,z,h){
  const {k,q}=f
  column(f,x,z,.302,.003,.058,ink)
  column(f,x,z,.037,.037,h,0x4c4436,9)
  // Closed canvas, tied around the post, with a short overhanging cap.
  const knots=[[1.03,.253],[1.564,.11],[h-.627,.251],[h-.361,.217],[h-.413,.323],[h,.042]]
  const point=(j,i)=>{
    const [y,r]=knots[j],a=i*pi/9+.133*j,d=r*(i%2?.714:1)
    return q(x+d*Math.sin(a),z+d*Math.cos(a),y+(j===0?.069*Math.cos(4*a):0))
  }
  for(let j=0;j<knots.length-1;j++)for(let i=0;i<18;i++)
    k.quad(point(j,i),point(j,i+1),point(j+1,i+1),point(j+1,i),i%2?0x93745a:0xb39577)
  column(f,x,z,.127,1.504,1.596,0x68564b)
}
export function frontTables(f,table){
  const {k,post,q}=f
  const shelf=edge(f,[.407,-.382],[10.423,-.382])
  for(let i=0;i<8;i++){
    const a=i*1.24
    shelf.bar(a,a+.049,.396,2.36,oak,.184)
    for(let j=0;j<4;j++)
      packets(shelf,a+.054,1.151,5,.45+.43*j,.149,j+i+1)
    shelf.l.diffuser(a+.587,.173,2.209,1.127,.052,2.535,1.912,.731)
  }
  const terrace=room(f,0,0,0,.164)
  k.region?.(terrace,[[.042,.024],[.042,3.115],[9.031,3.115],[9.031,.024]],[],0)
  post(4.607,1.779,9.151,3.529,-.734,.144,0xa09782)
  f.patch(4.607,1.779,9.147,3.524,'guideBrick',.159)
  for(let i=0;i<3;i++){
    const x=1.548+i*2.865
    table(terrace,x,1.417,true,pi*.5)
    umbrella(terrace,x+.303,.396,2.756-.072*i)
    post(x,2.983,2.156,.683,-.061,.621,0xe9e4d7,0x8d805c)
    groundcover(f,x,2.983,2.103,.662,.734,19,.633)
    const u=x-.476
    beam(k,q(u,2.958,.623),q(u+.064,2.956,1.607),.075,.076,rib)
    topiary(f,u+.064,2.956,1.677,.443,0xb3d169)
    flax(f,x+.416,2.984,.703,.648,0x96462d)
  }
}
