// 217 and 220 share the same stair-side corridor but differ in daylight,
// seating and floor finish. The window beside the ironing boards is opaque.
import {pi,signs,arc} from './site.js'
import {edge,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {room} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {pot} from './sports-fixtures.js'
import {bolster} from './harmonia-rooms.js'
import {partition,windows,sensor,ceiling as H,ac,snow,ink} from './muse-common.js'

export function meeting(s,{L,R,F,B,m}){
  const {k,post,q}=s
  partition(s,L,F,L,B)
  partition(s,R,F,R,B)
  windows(s,'A111',L,F,R,F,[.775,1.945],[2.104,2.084,2.098],{rail:1.141,top:0})
  ac(s,L+.194,-.958,-pi/2,H-.061)
  const yellow=0xf5bd24
  post(-.934,-1.244,.722,2.081,.032,.122,0x736955)
  post(-.939,-1.244,.834,2.122,.113,.426,yellow)
  post(-1.26,-1.246,.169,2.13,.412,.879,0xfcc739)
  for(const i of signs)bolster(s,-.856,-1.236+i*.525,.621,1.039,.441,.122,0xffd137)
  pot(s,-1.006,.487,1.02)
  const x=.546,z=-1.462
  s.base(arc(x,z,.698,.738,0,pi*2,29),.699,.754,0x996435,0xd8a65d,true)
  for(const i of signs)for(const j of signs)
    beam(k,q(x+i*.262,z+j*.284,.723),q(x+i*.352,z+j*.366,.014),.05,.047,metal)
  for(const [u,v,a] of [[.481,-2.468,pi],[-.099,-2.214,2.33],[1.102,-2.246,3.619],
    [.141,-.623,.471],[.635,-.496,-.309],[1.012,-.708,-.626]])chair(s,u,v,a,0xc42724)
  for(let i=0;i<5;i++){
    const X=.383+i*.094,Z=-1.673-.094*Math.sin(i*1.3)
    const y=.755+i*.029,a=.065*i-.041
    post(X,Z,.219,.324,y,y+.026,0xefe3c8,[0x167680,0x16463b,0xca9336,0xb9472b,0x6152a3][i],a)
    post(X+.024,Z-.046,.112,.021,y+.027,y+.03,snow,snow,a)
  }
  sensor(s,.038,.023)
  // A door contact, two switches and a wired remote on the rear wall.
  const panel=edge(s,[R,B-.082],[L,B-.082])
  panel.bar(1.084,1.174,2.161,2.284,0x1b493a,.056)
  panel.panel(1.099,1.158,2.203,2.23,0xefe9d8,.058)
  panel.bar(1.486,1.549,1.399,1.608,0xf2eee5,.04)
  panel.panel(1.499,1.541,1.537,1.593,0x686969,.042)
  for(let j=0;j<3;j++)panel.panel(1.502,1.539,1.425+j*.037,1.44+j*.037,ink,.042)
  k.passage('Muse · A111 at the red chairs',q(m,B+.889,.021),q(m,B,.018),q(m,.344,.016),q(.398,.199,.018),q(.043,.037,.018))
}
function steamer(s,x,z,a,c,i){
  const t=room(s,x,z,a),{post,q,k}=t
  const rod=(p,r,d=.021,color=metal)=>beam(k,q(...p),q(...r),d,d,color)
  const bend=(frames,diameter,tint)=>{
    for(let n=1;n<frames.length;n++)rod(frames[n-1],frames[n],diameter,tint)
  }
  column(t,0,0,.194,.021,.101,0xe6e1dc,14,.187)
  column(t,0,0,.146,.101,.169,c,12,.118)
  column(t,0,-.01,.079,.168,.225,0xd5d6d4,10,.069)
  post(.112,.06,.04,.044,.136,.18,0x655858)
  for(const j of signs){
    post(j*.151,-.016,.024,.022,.101,1.653,0xb4b3af)
    post(j*.151,-.016,.039,.039,1.396,1.435,0xe0e2db)
    rod([0,0,1.695],[j*.181,0,1.642],.039,c)
  }
  rod([-.176,0,1.582],[.176,0,1.582],.024,snow)
  bolster(t,0,.016,.348,.101,i%2?1.238:1.164,.454,0x737470)
  const hose=Array.from({length:15},(_,n)=>{
    const u=n/14
    return [-.039*Math.sin(4*u),.085+.137*Math.sin(pi*u),.166+u*1.442]
  })
  bend(hose,.026,0xaaa598)
  for(let n=0;n<14;n++)rod(hose[n],hose[n].map((v,j)=>v*.68+hose[n+1][j]*.32),.029,0xd2cfc3)
  rod([0,.084,1.571],[0,.046,1.776],.042,c)
  column(t,0,.045,.027,1.745,1.826,c,8,.082)
  column(t,0,.045,.082,1.826,1.842,0xf5eeea,8,.072)
}
export function ironing(s,{L,R,F,B,m}){
  const {k,post,q}=s
  partition(s,L,F,L,B)
  const end=partition(s,R,F,R,B)
  end.panel(.009,B-F-.008,.099,H,'studyWall',.074,0xfafff8)
  // The yellow caution pictogram just enters the left of the side view.
  end.bar(1.179,1.394,1.449,1.779,snow,.008,.072)
  end.panel(1.186,1.382,1.721,1.761,0xb3482f,.082)
  end.panel(1.243,1.334,1.628,1.712,0xf5ca47,.081)
  for(let i=0;i<7;i++)end.panel(1.196,1.34+.019*(i%3),1.473+i*.021,1.481+i*.021,0x737571,.082)
  windows(s,'A113',L,F,R,F,[.761],[2.821,2.814],{sill:.144,head:3.441,rail:1.034,top:2.671,frost:true})
  for(const [i,[z,a,col]] of [[-1.213,-1.171,0xd89693],[-.195,-1.564,0xe3a8a3],[.461,-1.672,0xd89794],
    [.895,-1.679,0x8689b8]].entries())steamer(s,-.725,z,a,col,i)
  const board=edge(s,[L+.083,B],[L+.083,F])
  for(let j=0;j<2;j++){
    const v=B+(j?-.86:.572)
    board.bar(v,v+.219,1.482,1.827,snow,.013)
    board.panel(v+.042,v+.183,1.746,1.785,0xba3620,.027)
    board.panel(v+.082,v+.134,1.676,1.733,0xdcc13b,.035)
    for(let i=0;i<6;i++)board.panel(v+.031,v+.155+.017*(i%2),1.526+.021*i,1.532+.021*i,0x797780,.03)
  }
  // Plug and lead on the wall, an unplugged flex on the blue vinyl.
  const cable=P=>{for(let j=1;j<P.length;j++)beam(k,q(...P[j-1]),q(...P[j]),.011,.011,0x776f69)}
  board.bar(B-.517,B-.44,2.245,2.321,snow,.046)
  cable([[L+.136,.473,2.275],[L+.162,.411,2.181],[L+.179,.314,2.176],[L+.18,.228,2.327],[L+.174,.248,H]])
  cable([[-.713,-1.216,.08],[-.357,-.911,.024],[-.024,-.953,.024],[.271,-.924,.024]])
  post(.294,-.924,.113,.074,.018,.054,0xb49d76)
  column(s,.683,.609,.151,.017,.496,0xbc431e,12,.162)
  // Umbrellas and a bundle of hangers are stored beside the doorway.
  for(const z of [1.086,1.846]){
    for(const x of [-.896,-.657])post(x,z,.028,.028,.023,1.063,metal)
    post(-.778,z,.263,.031,1.028,1.068,metal)
  }
  post(-.782,1.459,.369,.86,.047,.112,0x802e22)
  for(const x of [-.899,-.668])post(x,1.46,.029,.794,1.029,1.059,metal)
  for(let i=0;i<7;i++){
    const z=1.144+.103*i,c=i%2?0x254340:0x1d242a
    column(s,-.771,z,.031,.121,1.014,c,6,.069)
    column(s,-.771,z,.018,.986,1.172,ink,6)
    cable(Array.from({length:8},(_,n)=>[-.815+.044*Math.cos(pi*n/7),z,1.172+.041*Math.sin(pi*n/7)]))
  }
  post(-.721,1.107,.352,.182,H-.326,H,0xd9d9ce,snow,0,true)
  sensor(s,.001,-.752)
  ac(s,L+.196,.001,-pi/2)
  k.passage('Muse · A113 ironing aisle',q(m,B+1.127,.017),q(m,B,.016),q(m,.724,.019),q(.015,-1.245,.016))
}
