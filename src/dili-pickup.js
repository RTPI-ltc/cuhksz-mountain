// Panorama 277, looking towards the suspended characters at McDonald's.
// The red tabs below the tables run from 尾号1 on the left to 尾号0.
// Distances between the tables are estimated from the queue depth.
import {signs,pi} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {column} from './spatial.js'
import {pot} from './sports-fixtures.js'

const ink=0x282421,cream=0xffedc6,yellow=0xefbc4d,kraft=0xc28b4e
const pitch=.478

function pack(s,x,z,h,t){
  const p=room(s,x,z,.091*Math.sin(t*9),h)
  const {post,q,k}=p
  const w=.173+(t%3)*.013
  const H=.236+.043*Math.cos(3*t)
  post(0,0,w,.106,.001,H,kraft,0xd3a468)
  post(0,-.004,w+.003,.093,H,H+.021,0x945e2f,kraft)
  post(0,.021,w+.007,.069,H-.048,H+.004,0xd99e59)
  post(0,.056,.101,.006,H-.148,H+.014,0xfff9e9)
  for(let i=0;i<4;i++)post(-.007,.061,.071-.006*i,.004,H-.061-.014*i,H-.055-.014*i,0x736762)
  post(0,.055,.066,.006,.022,.044,0xa3321f)
  for(const m of signs)k.quad(q(m*w/2,-.04,.013),q(m*w/2,.042,.013),
    q(m*(w/2+.006),.021,H-.023),q(m*(w/2+.006),-.027,H-.023),0xbd8241)
}
function drink(s,x,z,b,t){
  column(s,x,z,.036,b,b+.135,t%3?0xfff2cc:0xc33927,9,.052)
  column(s,x,z,.056,b+.127,b+.139,0xfdf5ed,10)
  column(s,x,z,.046,b+.139,b+.149,0xe7dfce,10,.042)
  if(t%2)column(s,x,z,.005,b+.146,b+.213,0xc52720,5)
}
export const burgerBay=s=>room(s,-9.484,-1.14,-pi/2)
export function numberTables(s){
  const f=burgerBay(s)
  const {q,k,post}=f
  const desks=[]
  for(let j=0;j<10;j++){
    const x=(j-4.5)*pitch,digit=(j+1)%10
    // Group the supports, with a narrow seam at each painted number.
    for(const [i,z] of [.871,1.398].entries()){
      const y=i?.774:.872
      post(x,z,pitch-.011,.457,y-.038,y,0x846244,cream)
      if(j%2===0){
        const u=x+pitch*.5
        column(f,u,z,.046,0,y-.031,ink,8)
        column(f,u,z,.197,.006,.035,ink,10,.184)
      }
      const edgeZ=z+.231
      post(x,edgeZ,.254,.019,y-.124,y-.026,0xa7281b)
      if(i){
        const e=edge(f,[x-.12,edgeZ+.017],[x+.12,edgeZ+.017])
        e.sign(0,e.w,y-.117,y-.032,'尾号'+digit,'',{bg:'#ad291d',fg:'#fff9df',font:'800'},.008)
      }else{
        if(j!==3&&j!==6)pack(f,x-.049,z+.098,y,j)
        if(j%3)drink(f,x+.142,z+.112,y,j)
        if(j===0||j===4||j===6||j===7)pack(f,x+.036,z-.104,y,j+5)
      }
    }
    // All ten slots have the same reach. The direction across the
    // tables is tested separately to prevent taking an adjacent order.
    const face=q(x,1.429,.774),stand=q(x,2.294)
    const aisle=q(x,2.873)
    const label=q(x+1,1.429,.774)
    desks[digit]={digit,face,stand,aisle,side:x<0?1:-1,angle:f.angle,axis:[label[0]-face[0],label[2]-face[2]],half:pitch/2}
    k.passage('Diligentia LG · pickup '+digit,q(1.405,2.873),aisle,stand)
  }
  return desks
}

// Low equipment and the pass seen above the paper bags.
export function burgerPrep(f){
  const {post}=f
  post(1.633,.213,1.282,.37,1.028,1.434,ink,metal)
  const e=edge(f,[.997,.405],[2.267,.405])
  for(const [j,x] of [.014,.567].entries()){
    e.bar(x,x+(j?.669:.518),1.075,1.41,j?yellow:0xd6cfc0,.021)
    e.bar(x+.047,x+.219,1.107,1.145,0x403222,.018,.032)
  }
  for(let i=0;i<9;i++)column(f,2.371+i*.037,.226,.041,1.018,1.314+i%3*.036,0xf3ede0,7)
  for(const m of signs){
    for(let i=0;i<4;i++){
      const x=m*(.307+.081*i)
      post(x,.36,.07,.106,1.021,1.091,0xc9361f)
      post(x,.363,.061,.082,1.091,1.116,yellow)
    }
  }
  // Wall-wash behind the hanging characters.
  f.diffuser(0,-.071,2.618,4.718,.052,2.141,2.208,.448)
  pot(f,2.526,.474,.746)
}
