// VR 25428991. The booth and two kiosks are visual landmarks.
import {site,pi,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {aircon} from './food-hall.js'
import {column} from './spatial.js'
import {bay,step} from './lawson.js'

export const cashZ=-95.534
const L=-3.587,R=4.067,B=-5.169,H=3.298
const shell=0xe4e7e7,grey=0x747e84,red=0xb01822,ink=0x2c3339

function terminal(t,blue=false){
  const {post,q,k}=t
  const tint=blue?0x1568ae:0x7a858f
  post(0,-.396,.627,.674,.017,1.124,tint)
  post(0,-.426,.673,.587,.971,1.529,tint)
  const rail=(x,y)=>q(x,-.011-(y-1.044)*.395,y)
  const bar=(a,b,l,h,c)=>k.quad(rail(a,l),rail(b,l),rail(b,h),rail(a,h),c)
  bar(-.326,.326,1.043,1.558,ink)
  bar(-.241,.089,1.162,1.479,0x354b89)
  bar(-.228,.073,1.207,1.414,0x83aac9)
  for(let j=0;j<4;j++)bar(-.19,.048,1.226+j*.039,1.24+j*.039,milk)
  bar(.131,.238,1.267,1.384,0x55626c)
  bar(.12,.236,1.212,1.239,0x87b5aa)
  post(0,.012,.641,.186,.978,1.048,ink)
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)post(.012+i*.043,j*.031,.036,.024,1.05,1.066,j===3?0x97aa8b:grey)
  post(0,-.069,.637,.126,.058,.124,ink)
  post(0,.028,.37,.041,.498,.559,tint)
  post(0,.052,.31,.024,.513,.545,ink)
  post(0,-.033,.368,.061,.781,.84,ink)
  post(0,-.005,.296,.03,.803,.818,grey)
  for(const x of signs)post(x*.28,.002,.025,.092,.968,1.124,grey)
}
function kiosks(s){
  const t=(x,z,a=0)=>site(s.k,[...s.p(x,z),s.angle+a],step)
  const c=t(.802,-3.957)
  terminal(t(.802,-3.518))
  const {post}=c
  for(const j of signs){
    post(.543*j,.076,.102,.978,.009,2.438,0xe9e9e6)
    post(.484*j,.074,.023,.949,.017,2.298,red)
    post(.541*j,.577,.105,.028,2.29,2.353,red)
  }
  c.sign([-.419,-.231],[.423,-.231],1.878,2.014,'存取款','',{fg:'#f3eaeb'})
  for(const j of signs)post(j*.515,.517,.131,.128,2.231,2.496,red)
  post(0,-.379,1.109,.247,.01,2.372,red)
  post(0,.072,1.182,1.047,2.279,2.512,shell,milk,0,true)
  post(0,.071,.971,.944,2.252,2.284,red,red,0,true)
  s.diffuser(.813,-3.891,2.247,.26,.11,2.16,2.241,.521)
  c.sign([-.461,.609],[.46,.609],2.347,2.466,'CITIC 中信银行','',{fg:'#9a2433',font:'bold'})
  const a=t(2.34,-4.284)
  for(const x of [-.409,.413]){
    const g=t(2.34+x,-4.294)
    terminal(g,true)
    g.post(0,-.416,.762,.721,.011,1.004,0x1e73b5)
    g.post(0,-.529,.714,.413,1.228,1.669,0x155699)
    g.post(0,-.214,.704,.217,1.544,1.726,0x1867a3)
    g.sign([-.312,-.098],[.312,-.098],1.572,1.695,'自助服务','',{bg:'#ebf3ef',fg:'#17649c'})
  }
  a.post(0,-.312,1.629,.846,.007,.113,shell)
  // In 270f the placard is on the side panel at the wall return.
  // The machine's actual screen faces the entrance, visible in 270l.
  const f=t(-2.568,-3.954)
  terminal(t(-2.568,-3.771))
  for(const j of signs){
    f.post(j*.581,-.494,.13,1.206,.014,2.182,shell)
    f.post(j*.472,.079,.109,.376,1.004,1.874,0x992329)
  }
  f.post(0,.201,.981,.226,.813,.871,grey)
  f.post(0,.147,.977,.156,.103,.815,0x72818a)
  f.post(0,.194,.958,.159,.043,.131,ink)
  f.post(0,-.462,1.141,.779,.021,2.071,shell)
  f.post(0,-.078,1.177,.554,1.827,2.194,shell,milk,0,true)
  f.post(0,.198,1.11,.037,1.814,1.868,0x8b2c37)
  f.sign([-.492,.206],[.492,.206],1.952,2.125,'自动存取款机','',{fg:'#7c3030'})
  const side=edge(s,[-1.922,-3.824],[-1.922,-5.079])
  side.bar(.254,1.086,1.006,1.925,0x942b2c,.031)
  side.panel(.277,1.063,1.033,1.906,0xf4eee0,.035)
  side.sign(.314,1.025,1.609,1.861,'服务须知','',{fg:'#9e3833'},.041)
  for(let j=0;j<6;j++)side.panel(.361,.971,1.132+j*.072,1.163+j*.072,0xad6651,.042)
}
function writing(e){
  e.bar(.046,1.467,.764,.816,0xa16938,.504,.029,0xc6905c,true)
  for(const x of [.103,1.389]){
    for(const z of [.059,.502])e.bar(x,x+.031,.024,.763,grey,.029,z)
    e.bar(x,x+.046,.027,.072,grey,.53,.016)
  }
  e.bar(.117,1.408,.481,.687,0x9f6a39,.055,.088)
}

export function cashRoom(g){
  const s=site(g.k,[...g.p(bay[0],cashZ),g.angle-pi/2],step)
  const {k,q,post,patch}=s,glass=[],W=R-L,m=(L+R)/2
  k.art.area('P · ATM')
  post(m,B/2,W+.11,-B,-.331,-.012,grey)
  patch(m,B/2,W,-B,'porcelain',.012,0xc0c3c1)
  for(const x of [L,R]){
    post(x,B/2,.157,-B,-.231,4.346,shell)
    post(x,B/2,.184,-B,.027,.119,grey)
  }
  post(m,B,W,.19,-.117,4.384,shell)
  post(m,B,W,.201,.003,.112,grey)
  post(m,B/2,W,-B,H,H+.241,milk,shell,0,true)
  for(const x of [-2.802,.104,3.057])for(const z of [-1.773,-4.121]){
    const u=x===.104?-.01:x
    post(u,z,.546,.593,H-.012,H+.017,metal,shell,0,true)
    for(let j=-1;j<=1;j++)s.diffuser(u+j*.157,z,H-.031,.082,.495,3.108,H-.037,.694)
  }
  for(const x of [-1.633,1.99])aircon(s,x,-2.497,H-.061)
  for(const x of [-.837,-.554,3.531]){
    column(s,x,-1.207,.059,H-.08,H-.003,shell)
    column(s,x,-1.207,.043,H-.109,H-.063,ink)
  }
  const tint=0x373b40
  for(const [a,b] of [[L,-1.169],[1.17,R]]){
    for(const z of [.047,2.501])post((a+b)/2,0,b-a,.142,z,z+.082,tint)
    for(const u of [a,(a+b)/2,b])post(u,0,.076,.157,.026,H,tint)
    glass.push([q(a,0,.079),q(b,0,.079),q(b,0,2.541),q(a,0,2.541)])
  }
  post(m,0,W,.164,2.531,H+.014,tint)
  for(const u of [-2.873,-1.481,-.009,1.445,2.871])post(u,-.108,.076,.075,2.518,H,tint)
  s.sign([.173,-.149],[-.186,-.149],2.536,2.743,'出口','EXIT',{bg:'#147553',fg:'#f9fff5'})
  for(const j of signs){
    const x=j>0?R:L
    const w=j>0?.546:.227
    post(x-j*w/2,-.693,w,1.374,0,H,shell)
    post(x-j*w/2,-.693,w+.014,1.396,.02,.123,grey)
    const z=j===1?-2.28:-2.049
    writing(edge(s,[x-j*.109,z-j*.742],[x-j*.109,z+j*.742]))
  }
  const e=edge(s,[L+.213,-.509],[L+.213,-5.006])
  e.bar(.037,.741,.072,2.042,0xc8ccce,.147)
  for(const [h,t] of [[.374,'灭火器'],[1.255,'消火栓']])
    e.sign(.055,.723,h-.264,h+.269,t,'',{bg:'#ececec',fg:'#a53434'},.156)
  e.bar(2.423,2.902,1.264,1.932,0x273452,.032,-.109)
  e.panel(2.435,2.891,1.288,1.844,0xe4d7b4,-.071)
  for(let j=0;j<6;j++)e.panel(2.475,2.836,1.361+.05*j,1.389+.05*j,0x8d8178,-.06)
  e.sign(2.467,2.858,1.671,1.791,'温馨提示','',{fg:'#222a49'},-.043)
  e.bar(1.989,2.053,1.276,1.412,red,.066,-.104)
  const r=edge(s,[R-.087,-4.283],[R-.087,-1.401])
  r.bar(1.774,2.069,1.247,1.639,ink,.084)
  r.panel(1.804,2.039,1.402,1.594,0x567fa9,.095)
  r.panel(1.808,2.034,1.289,1.342,0x6b9862,.095)
  kiosks(s)
  const name='P ATM'
  entranceGlass(k,glass,name+' · fixed sidelights')
  glassPair(name,92,{frame:tint,handle:[.603,1.721],bars:metal,warning:{label:'请随手关门　推',fg:'#815456',bg:'#eae9df'},radius:1.811})(s,0,2.35,2.561)
  const face=edge(s,[L,0],[R,0])
  face.bar(0,W,3.272,4.346,0x434848,.193,-.076)
  face.sign(1.449,5.993,3.361,4.21,'ATM','自 助 银 行',{fg:'#efedda',bg:'#384550'},.149)
  k.flush('P · self-service banking')
  k.passage('P · ATM entry',q(0,2.911,.008),q(0,1.152,.011),q(0,0,.016),
    q(.201,-1.844,.016),q(.821,-2.59,.016))
  k.art.area('Upper service centre')
}
