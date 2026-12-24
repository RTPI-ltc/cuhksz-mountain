// A single bay schedule drives the model, the queues and the courier's
// stops. 103 and 105 show the middle bays. The ends use food categories
// from the school's directory and are approximate.
import {pi,signs} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {column} from './spatial.js'
import {queue,hotLine,returnTrolley} from './food-hall.js'

const brass=0xb99761,strip=0xfffcf5
const names=[
  ['手工早点','东方宫牛肉拉面','小谷自选','山东菜系','江浙菜系','小谷同学','粤式烧腊','杨国福麻辣烫','香脆锅盔'],
  ['老长沙盖码饭','黄焖水煮系列','牛肉饭','三及第','哥们铁板饭串烧','粉面担当']
]
const offsets=[[303.132,306.908,310.088,313.487,316.843,320.324,323.935,327.243,329.791,333.176],
  [312.403,315.863,319.306,322.087,324.972,327.963,332.206]]
const piers=[316.371,328.47]
export const cross=[-79.556,-81.277]
export function stall(i,j){
  let left=offsets[i][j],right=offsets[i][j+1]
  if(i){
    if(j===1||j===5)left+=1.015
    if(!j)right-=.007
  }
  const x=(left+right)/2,z=i?-86.123:-86.022
  const id=(i?[2]:[0,14,0,0,0,0,1,13])[j]
  return {x,z,w:right-left,name:names[i][j],id}
}

function returnBay(f,i,left,right,H){
  const {post}=f
  post((left+right)/2,-88.914,right-left,5.403,0,H,0xebe6d5)
  const e=edge(f,[left,-86.135],[right,-86.135])
  const t=Math.min(e.w-1.88,Math.max(e.w*.5,1.93))
  if(!i&&left>327)return
  // A self-service bay at the far end closest to the side aisle.
  if(i&&left>327){
    e.bar(0,e.w,0,H,0xecede3,.199,-.18)
    return
  }
  e.bar(t-1.21,t+1.21,.086,2.157,frame,.091,-.072)
  e.bar(t-1.176,t+1.176,1.051,2.117,0x363633,.092,.04)
  e.bar(t-1.243,t+1.243,.993,1.057,metal,.653,-.157)
  for(const h of [1.061,1.139,1.218])for(const j of [-1,0,1])
    column(e.l,t+j*.609,.213,h,h+.081,0xd4d5d2,10,.243)
  const label=i?'餐具回收':'自选小碗菜'
  e.sign(t-1.206,t+1.206,2.234,2.654,label,i?'TRAY RETURN':'SELF SERVICE',{bg:i?'#906643':'#617e5b',fg:'#fffced'},.086)
  returnTrolley(f,left+.731,-85.178,-pi/2)
}

function rack(f,x,z,green){
  const t=room(f,x,z,pi/2),{post}=t
  returnTrolley(t,0,0)
  for(const j of signs){
    post(j*.531,0,.044,.496,1.127,1.166,metal)
    for(const d of signs)post(j*.531,d*.222,.047,.045,.926,1.143,metal)
  }
  if(green){
    for(let j=0;j<2;j++)for(let i=0;i<(j?7:9);i++)
      post((j-.5)*.482,0,.448,.391,.877+i*.035,.906+i*.035,i%2?0x72b637:0x97cd46)
  }else for(let n=0;n<6;n++)post(.016+n*.041,0,.059,.37,.877,1.071,0x272826,0x262628,.034)
}
function lanes(f,i,j,bay){
  const {x,z,w,name}=bay
  const {post}=f
  const radius=i?Math.min(.985,w*.329):Math.min(1.59,w*.466)
  const a=z+(i?1.601:1.748),b=z+(i?2.655:2.871),c=z+(i?3.371:3.642)
  for(const side of signs){
    if(!i&&side<0&&j>0)continue
    const u=x+side*(i?radius:w/2)
    // A shared divider between adjacent channels. The openings line
    // up with the handover shelves and stay wide enough for a rider.
    const connect=i&&side>0&&j>=1&&j<4
    const points=[[u,a],[u,b],[u,c]]
    if(connect){
      const next=stall(i,j+1)
      points.push([next.x-Math.min(.987,next.w*.316),c])
    }
    queue(f,points,ink)
  }
  if(i||j%2===1&&j!==7){
    const u=x+(i?radius:w/2),d=i?.337:.459,h=i?.212:.308
    post(u,c+.033,d+.054,.052,.948,.987+h,i?brass:ink)
    f.sign([u-d/2,c+.068],[u+d/2,c+.068],.965,.971+h,i?name:'排队入口',i?'排队入口':'QUEUE HERE',
      {bg:i?'#fff7e0':'#175943',fg:i?'#812829':'#f4f7e7',font:'700',border:i?'#ae5b35':'#7db087'})
  }
  if((i&&(j===1||j===2||j===5))||(!i&&(j===1||j===3||j===5||j===8))){
    rack(f,x-w/2+(i?.072:-.223),z+1.128,!i)
  }
}

export function serviceLine(f,i,H,panes){
  const {post,k,q}=f
  const cut=offsets[i]
  const back=edge(f,[298.261,-91.721],[345.164,-91.721])
  back.bar(0,back.w,0,H,0xeeeade,.29,-.248)
  for(const x of [304.323,310.989,320.682,329.416,336.6,341.437])
    post(x,-98.349,.164,13.396,0,H,milk)
  post(321.914,-96.147,46.226,.167,0,H,white)
  for(const x of [301.52,308.03,315.84,325.12,333.28,339.2,343.25])
    post(x,-93.574,1.136,.192,H-.172,H-.089,strip,strip,0,true)
  returnBay(f,i,298.47,cut[0],H)
  returnBay(f,i,cut.at(-1),344.976,H)
  post((cut[0]+cut.at(-1))*.5,-89.964,cut.at(-1)-cut[0],3.514,.005,H,0xebdfcc)
  if(i)for(const x of piers){
    post(x,-85.372,1.016,1.973,.003,H,0xfaf5e8)
    post(x,-85.372,1.037,1.997,.922,1.031,0xb49774)
    for(const d of signs){
      post(x+d*.373,-84.371,.052,.047,.014,H,0x733f29)
      post(x+d*.506,-85.014,.052,.047,.014,H,0x733f29)
    }
    post(x,-84.303,1.214,.14,2.378,3.093,ink)
    post(x,-84.223,1.144,.042,2.422,3.046,frame)
    if(x<320){
      post(x,-84.195,1.131,.023,2.42,3.052,0xc5e7e0)
      for(let n=0;n<7;n++)for(const d of signs)
        post(x+d*.284,-84.177,.447-.049*(n%3),.013,2.484+.072*n,2.513+.072*n,n%3?0x43627b:0x8a3f33)
    }
  }
  for(const j of names[i].keys()){
    const bay=stall(i,j)
    const {x,z,w,name,id}=bay
    hotLine(f,x,z,0,name,w,H,i?'gold':'jade',panes,null,id)
    lanes(f,i,j,bay)
    k.passage('Student Centre · '+name,q(x,cross[i]),q(x,z+3.862),q(x,z+1.252))
    if(j)k.passage('Student Centre · counter aisle '+(i+1)+'-'+j,q(stall(i,j-1).x,cross[i]),q(x,cross[i]))
  }
  k.flush(i?'Shanghexuan · illuminated stalls':'Youranju · service openings')
}
