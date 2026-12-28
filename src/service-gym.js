// P block fitness room, panorama 268. Grid origin at the camera, +v
// points to the glazed end. The dark internal door and glazed end
// door are visible, the connection back to the courts is inferred.
import {pi,signs} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {room} from './community-rooms.js'
import {mirror} from './training.js'
import {entranceGlass} from './teaching-halls.js'
import {analogClock,pot} from './sports-fixtures.js'
import {swingDoor,glassPair} from './passage-doors.js'
import {weights,cardio} from './service-training.js'

const L=-9.315,R=7.67,B=-2.951,F=9.477,H=3.943
const W=R-L,D=F-B,X=(R+L)/2,Z=(F+B)/2
const plaster=0xecefe9,yellow=0xe9c841,umber=0x453632,chrome=0xaab6b4
const hall=-14.783,door=-4.893,exit=4.347

function lobby(s){
  const {post,patch,diffuser,k}=s
  // The west opening is the door to the left of the noticeboard in
  // 265r. The tall window at the far end looks back at the second court.
  const f=room(s,L,hall,pi/2),e=edge(f,[-1.116,0],[12,0])
  for(const [a,b] of [[.004,.423],[1.822,10.876]])e.bar(a,b,-.128,4.477,plaster,.183,-.22)
  e.bar(.337,1.864,2.353,4.477,plaster,.186,-.228)
  for(const i of signs)f.post(.68*i,.032,.076,.412,.008,2.414,umber)
  f.post(0,.029,1.389,.383,2.325,2.462,umber)
  post(-6.322,-9.475,6.239,13.39,-.242,.002,0xb3aea6)
  patch(-6.322,-9.475,6.239,13.39,'granite',.012,0xdbdbd4)
  post(-6.214,-16.192,6.492,.184,-.054,4.472,plaster)
  post(-3.182,-9.527,.224,13.308,-.024,4.47,plaster)
  post(-3.182,-10.433,.343,11.455,.016,.153,frame)
  post(-6.221,-9.566,6.351,13.517,3.216,3.29,milk,milk,0,true)
  for(const x of [-7.867,-4.728])for(let j=0;j<4;j++)
    diffuser(x,-14.744+j*3.189,3.206,.368,.617,3.381,3.199,.661)
  const end=edge(s,[-3.151,-15.931],[-3.151,-3.139])
  for(const v of [1.395,4.199,7.009]){
    end.bar(v,v+1.327,.024,2.843,0x75756c,.181,-.069)
    end.panel(v+.062,v+1.265,.051,2.771,0x948773,.121)
    end.panel(v+.913,v+1.151,1.086,1.13,chrome,.13)
    end.panel(v+.185,v+1.082,.242,.623,'louver',.126)
  }
  // Plain corridor with a wayfinding plate. No inferred room numbers.
  end.sign(10.006,11.964,1.475,1.914,'健身房','FITNESS ROOM',{bg:'#4a5051',fg:'#f1eee4'},.152)
  glassPair('P sport entrance',92,{single:true,frame:umber,handle:[.737,1.278],radius:1.948})(f,0,1.309,2.318)
  k.threshold(f.q(0,0,.022),f.angle,1.212)
}

function glazing(s){
  const {post,k,q}=s,clear=[],mullion=0x424642,blind=0xc6cebb
  const pane=(a,b,v,y,t)=>clear.push([q(a,v,y),q(b,v,y),q(b,v,t),q(a,v,t)])
  const west=(a,b,y,t)=>clear.push([q(L,a,y),q(L,b,y),q(L,b,t),q(L,a,t)])
  post(X,F,W,.168,H,H+.53,mullion)
  for(const [a,b] of [[L,-6.571],[-3.708,-3.067],[3.053,3.717],[6.449,R]]){
    post((a+b)*.5,F,b-a,.32,-.046,H,0xd4d9cb)
    post((a+b)*.5,F,b-a,.333,.053,.138,chrome)
  }
  for(const [a,b,n] of [[-6.594,-3.693,3],[-3.073,3.058,6],[3.708,6.465,3]]){
    for(const h of [2.617,3.869])post((a+b)/2,F,b-a,.103,h,h+.072,mullion)
    for(let j=0;j<=n;j++){
      const x=a+(b-a)*j/n
      post(x,F,.084,.131,j===n||!j||a>3?2.617:.012,H,mullion)
    }
    pane(a,b,F,2.683,H)
    if(a<3){
      pane(a,b,F,.071,2.636)
      post((a+b)/2,F,b-a,.131,.01,.082,mullion)
    }else{
      pane(4.989,b,F,.071,2.636)
      post((4.989+b)*.5,F,b-4.989,.122,.01,.091,mullion)
    }
  }
  for(const x of [-6.57,-3.713,-3.044,3.058,3.709,4.986,6.44])post(x,F,.077,.136,.026,2.678,mullion)
  const end=edge(s,[R,F],[L,F])
  end.sign(4.038,4.568,1.556,2.339,'使用须知','',{fg:'#ddd6d0',bg:'#413157'},.179)
  // A return behind the last cardio machine, then the long wall of
  // half-lowered roller blinds. The fence remains visible below each.
  for(const [a,b] of [[B,-2.389],[3.431,4.002],[7.583,F]]){
    post(L,(a+b)/2,.459,b-a,-.067,H,plaster)
    post(L,(a+b)/2,.478,b-a,.013,.106,chrome)
  }
  for(const [a,b,n] of [[B-2.625,B,2],[-2.391,3.447,6],[3.978,7.597,4]]){
    west(a,b,.079,H)
    for(const h of [.012,3.86])post(L,(a+b)/2,.127,b-a,h,h+.095,mullion)
    for(let j=0;j<=n;j++)post(L,a+(b-a)*j/n,.112,.063,.018,H,mullion)
    if(a<B)continue
    for(let j=0;j<n;j++){
      const z=a+(b-a)*(j+.5)/n,w=(b-a)/n-.018
      const y=2.48+.017*(j%3)
      post(L+.106,z,.013,w,y,H-.009,blind)
      post(L+.12,z,.034,w,y-.024,y+.023,0xb2b7ac)
    }
  }
  entranceGlass(k,clear,'P gym · two window walls')
  glassPair('P gym terrace',-92,{single:true,frame:mullion,handle:[.706,1.656],radius:1.926})(room(s,0,F),exit,1.262,2.614)
  k.threshold(q(exit,F,.024),s.angle,1.214)
}

function lining(s){
  const {post,k,q}=s
  // Matte rubber modules. Equal pitch measured at the nadir.
  post(X,Z,W,D,-.251,.003,0x333736,0x414445)
  const d=.518
  for(let i=-18;i<=14;i++)s.patch(.185+i*d,Z,.009,D,0x37393a,.01)
  for(let j=-5;j<=18;j++)s.patch(X,-.044+j*d,W,.012,0x363839,.01)
  post(X,Z,W,D,H+.082,H+.176,0x282c2e,0x282c2e,0,true)
  const n=137
  for(let j=0;j<n;j++){
    const x=L+(j+.5)*W/n
    post(x,Z,.05,D,H-.006,H+.078,chrome,plaster,0,true)
  }
  for(const x of [-7.418,-3.816,-1.102,1.167,4.891]){
    post(x,Z,.153,D-.862,H-.067,H+.086,metal,milk,0,true)
    for(let j=0;j<5;j++)s.diffuser(x,B+1.607+j*2.313,H-.073,.099,2.281,4.006,H-.084,.925)
  }
  for(const [x,z] of [[-2.656,3.56],[2.535,3.473]]){
    post(x,z,.557,.674,.001,H+.161,plaster)
    post(x,z,.679,.811,.063,2.094,yellow)
    post(x,z,.696,.825,.054,.155,0xbc9f34)
    post(x,z-.418,.177,.036,1.681,1.818,0x99382f)
    post(x,z-.449,.074,.036,1.709,1.783,0xd6a993)
  }
  for(const [a,b] of [[L,door-.605],[door+.606,R]]){
    post((a+b)/2,B,b-a,.189,-.013,H+.52,plaster)
    post((a+b)/2,B,b-a,.199,.01,.119,chrome)
  }
  post(door,B,1.316,.193,2.317,H+.51,plaster)
  for(const i of signs)post(door+i*.606,B,.054,.251,.013,2.322,umber)
  post(door,B,1.283,.262,2.266,2.358,umber)
  swingDoor(s,'P gym',door-.578,B,1.164,93,0x4c403b,false,
    {text:'健身房',rect:[.20,.746,1.611,1.779,.042],style:{fg:'#eee5dc',bg:'#554f4e'}},null,false)
  k.threshold(q(door,B,.022),s.angle,1.103)
  post(R,Z,.216,D+.14,-.245,H+.546,plaster)
  post(R,Z,.227,D,.02,.13,metal)
  post(-2.372,B+.176,.432,.546,-.016,H+.173,plaster)
  post(2.638,B+.177,.465,.543,-.022,H+.159,plaster)
}

function fixtures(s){
  const {post}=s
  const e=edge(s,[0,B],[R,B])
  const finish=(wall,a,b,top=2.195)=>{
    mirror(wall,a,b,top)
    wall.bar(a,b,.022,.297,yellow,.062,.158)
    for(const y of [.094,.187])wall.panel(a,b,y,y+.012,0x9e8423,.226)
  }
  finish(e,-2.159,2.407)
  finish(e,2.806,7.57)
  finish(edge(s,[R,B],[R,F]),.171,3.901,1.979)
  analogClock(edge(s,[0,B+.124],[R,B+.124]),.527,2.931,.173)
  post(1.24,B+.139,.171,.169,2.81,2.999,milk)
  // Fire hydrant and extinguisher, phone, monitor and two tall plants
  // flank the dark door on the north wall.
  e.bar(-3.493,-2.768,.067,1.941,0xc2c7c8,.091,.082)
  for(const [a,b,label] of [[.146,.69,'灭火器'],[.734,1.869,'消火栓']])
    e.sign(-3.448,-2.807,a,b,label,'',{fg:'#b42839',bg:'#e5e5eb'},.179)
  e.sign(-4.079,-3.721,1.687,1.898,'开放时间','',{bg:'#405c90',fg:'#f6f1db'},.121)
  e.bar(-4.063,-3.804,1.418,1.587,0x3e589a,.167,.087)
  e.bar(-4.04,-3.978,1.423,1.571,0x31438b,.171,.154)
  e.bar(-4.052,-4.03,1.058,1.443,0x656b7b,.023,.207)
  e.bar(-7.418,-6.088,2.143,2.928,frame,.135,.113)
  e.panel(-7.355,-6.151,2.194,2.873,0x272f2e,.251)
  pot(s,-6.196,-2.33,1.379)
  pot(s,-8.327,-1.958,1.175)
}

export function pGym(g){
  const s=room(g,-69.22,-79.668,0,.243)
  const {k}=s,p=(x,z)=>s.q(x,z,.014)
  k.art.area('P · fitness room')
  lobby(s)
  glazing(s)
  lining(s)
  fixtures(s)
  k.flush('P gym · mirrors, blinds and baffle ceiling')
  cardio(s)
  weights(s)
  k.passage('P gym · from the noticeboard',g.q(-81.987,-89.28,.254),g.q(-81.987,-94.451,.254),
    p(L-1.131,hall),p(L,hall),p(door,hall),p(door,B-1.174),p(door,B),
    p(door,-1.717),p(-2.452,-1.449),p(-2.382,-.161),p(0,0))
  const r=(x,z)=>g.q(x,z,.243)
  k.passage('P gym · glazed door',g.q(-82.063,-70.67,.267),r(-79.655,-70.67),r(-79.555,-68.818),
    r(-75.528,-68.793),r(-64.873,-68.819),p(exit,F),p(4.396,8.193),p(4.771,4.971),
    p(4.865,2.978),p(4.964,.641),p(1.586,.571),p(0,0))
  k.art.area('Upper service centre')
}
