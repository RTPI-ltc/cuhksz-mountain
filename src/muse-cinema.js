// VR 218 shows loose beanbags, a wall of white stacking chairs and the
// projection screen wound part-way up. The seats can move between events.
import {room} from './community-rooms.js'
import {edge} from './envelope.js'
import {pi,signs} from './site.js'
import {column,downlight} from './spatial.js'
import {chair} from './hall-furniture.js'
import {couch} from './harmonia-rooms.js'
import {pot} from './sports-fixtures.js'
import {partition,windows,vent,floor,ivory,ink,ceiling as H} from './muse-common.js'

const yellow=0xf9c728,brown=0x865239,blue=0x048eb7,biscuit=0xe2d9c9
const bags=[
  [-1.26,-2.322,yellow],[-.04,-2.285,biscuit],[.914,-2.367,blue],[1.841,-2.503,blue],
  [-2.854,-1.302,biscuit],[-1.951,-1.547,biscuit],[-.282,-1.228,brown],[1.149,-1.244,biscuit],
  [2.087,-1.098,brown],[-1.417,-.863,yellow],[-2.744,.331,yellow],[-1.63,.981,brown],
  [-2.753,1.719,brown],[-.685,1.284,blue],[.528,1.211,yellow],[1.695,1.301,blue],
  [-1.695,2.714,biscuit],[-.539,2.987,blue],[.793,2.967,yellow],[.384,3.864,brown]
]

function bag(s,x,z,c,i){
  const o=room(s,x,z,.842+i*1.687),h=.586+.086*Math.sin(i*4.771)
  const curve=[[.026,.008],[.039,.308],[.138,.426],[.339,.401],
    [.456,.359],[.512,.334],[.57,.291],[.507,.206],[.395,.132],[.352,.002]]
  s.k.revolved(curve.length-1,18,(j,a)=>{
    const [rise,r]=curve[j],A=Math.sin(a),B=Math.cos(a)
    const pleat=1+.084*Math.cos(a*5+i)+.058*Math.sin(a*7-i*3)
    const b=r*(j>3?pleat:1+.026*Math.sin(4*a))
    return [o.q(b*B,-b*A-.106*rise,rise*h/.59*(1+Math.min(1,j*.17)*(.175*A+.074*Math.sin(3*a+i)))),c]
  })
}
function wallPanels(e,a,b){
  const n=Math.ceil((b-a)/1.372)
  for(let j=0;j<n;j++){
    const w=(b-a)/n,u=a+j*w
    e.bar(u+.009,u+w-.012,.076,3.318,j%2?0xb1aa91:0xaaa58c,.047,.078)
    e.bar(u,u+w,.013,.074,0x4c453a,.062,.066)
  }
}
export function screening(s,{id,L,R,F,B,m}){
  const {post,q,k}=s
  floor(s,L,R,F,B,0xe5cab1,'mediaCarpet')
  const left=partition(s,L,B,L,F,0x665f53)
  wallPanels(left,.062,left.w-.062)
  const right=edge(s,[R,F],[R,B])
  wallPanels(right,.061,m-F-.933)
  wallPanels(right,m-F+.933,right.w-.061)
  const e=edge(s,[R,B],[L,B])
  e.bar(0,e.w,-.011,H,ivory,.163,-.086)
  for(let j=0;j<6;j++)e.bar(.124+j*1.184,.144+j*1.184,.042,3.187,0xa79e92,.025,.093)
  e.bar(1.186,e.w-2.609,2.781,2.842,0x5a564d,.266,.107)
  e.panel(1.542,e.w-2.824,1.167,2.782,0xd4d5d0,.171)
  for(const i of [1.554,2.477,3.389,4.337])e.bar(i,i+.022,.037,2.786,0x929799,.008,.178)
  e.bar(1.536,e.w-2.819,1.131,1.202,ink,.091,.146)
  const exit=edge(s,[R-.171,F],[R-.171,B])
  for(const side of signs){
    const t=m-F+.72*side
    exit.bar(t-.176,t+.176,.021,2.648,0xd2ab6b,.087,-.106)
  }
  exit.bar(m-F-.911,m-F+.911,2.612,3.229,0xc49b58,.081,-.102)
  exit.bar(m-F-.903,m-F+.903,2.685,2.921,0xf3deaf,.037,-.036)
  exit.sign(m-F-.28,m-F+.246,2.709,2.882,'安全出口','EXIT',{bg:'#204c3a',fg:'#eeffe1'},.036)
  post(L+.765,B-.902,1.531,1.812,.012,3.363,0xaba791)
  const sidePanel=edge(s,[L+1.532,B],[L+1.532,B-1.817])
  sidePanel.bar(0,1.808,.018,.079,0x413c31,.034)
  sidePanel.bar(.728,.857,.312,.417,0xe2dfd6,.02)
  for(const j of signs)partition(s,j<0?L:R-.861,F,j<0?L+.831:R,F,0xa79d86)
  windows(s,id,L+.831,F,R-.861,F,[.781,1.39,2.452,3.567,4.324,5.084],[],
    {sill:.163,rail:1.017,top:2.571,head:3.437})
  for(let i=0;i<8;i++){
    const t=room(s,2.634-.741*i,F+.513,.111*Math.sin(i)-pi)
    chair(t,0,0,0,ivory)
    t.post(-.198,.212,.103,.056,.823,.852,0x9f9480)
    t.post(.046,.022,.12,.073,.007,.039,0x636664)
  }
  for(const [i,[x,z,c]] of bags.entries())bag(s,x,z,c,i)
  for(const [z,c,len] of [[-2.331,0x254789,1.797],[2.992,0xc12524,1.557],[4.586,0x108788,1.446]])
    couch(s,R-.59,z,len,-pi/2,c)
  for(const z of [3.154,4.607]){
    column(s,2.104,z,.227,.018,.058,ink,16)
    column(s,2.104,z,.048,.041,.721,ink,8)
    column(s,2.104,z,.337,.696,.758,0xd89d44,16)
  }
  pot(s,-1.272,4.73,1.388)
  for(let i=0;i<5;i++){
    const z=-2.628+1.604*i
    post(0,z,7.037,1.328,3.292,3.573,0xe7decb,ivory,0,true)
    for(const j of signs){
      post(0,z+j*.687,7.027,.091,3.403,3.446,0xffe6a8,ivory,0,true)
      s.diffuser(0,z+j*.735,3.317,6.975,.159,3.82,3.284,.551)
      downlight(s,j*2.301,z,3.256,.054,2.813,2.987,.941)
    }
    if(i%2!==0)vent(s,.657,z,3.288,.403)
  }
  post(0,5.078,7.037,.948,3.292,3.573,0xe7decb,ivory,0,true)
  for(const j of signs)for(const z of [F+.362,3.232]){
    post(j*2.677,z,.534,.261,2.977,3.321,0x262825,ink,0,true)
    post(j*2.678,z+.129,.442,.037,3.012,3.248,0x141514)
  }
  post(0,3.447,.312,.399,3.029,3.293,0x3c3b36)
  post(0,3.55,.414,.445,2.887,3.077,0x2c2d2c,ink,0,true)
  k.passage('Muse · A110 projection room',q(R+1.223,m,.019),q(R,m,.019),q(R-.981,.914,.019),q(1.273,.062,.019),q(.016,0,.02))
}
