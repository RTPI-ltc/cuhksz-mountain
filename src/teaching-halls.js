// The 1/F entrances sit at the foot of the straight teaching corridors.
// They are one bay east of the corresponding oblique upper wings. Locations
// interpreted from the first floor plan and the cross views in VR 42/46/48.
// The internal doors are representative, not a room-number directory.
import * as T from 'three'
import {site,lowerGrid,pi,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {raised} from './cast-type.js'
import {beam,column} from './spatial.js'
import {poster} from './poster-art.js'
import {pierced} from './slab.js'
import {ironStair} from './teaching-walk.js'

const porcelain=0xe6e2d9,cream=0xede3ce,ink=0x343443,slate=0x777673
const base=59.661
export const entries=[
  {name:'D',x:421.327,z:40.421,end:112.98,right:10.984,left:10.882,drop:5.331},
  {name:'C',x:491.684,z:41.295,end:113.794,right:10.914,left:10.526,drop:5.331},
  {name:'B',x:557.99,z:42.21,end:115.261,right:6.001,left:14.561,drop:1.651}
]

export function entranceGlass(k,panes,name='Teaching · folded glass leaves'){
  // Finish pending walls and joinery first. Otherwise clearGlass would
  // apply to every solid emitted since the last batch, including stairs.
  k.flush(name+' · surrounding solids')
  for(const pts of panes)k.quad(...pts,0x6c8798)
  const material=new T.MeshLambertMaterial({name:'clearGlass',vertexColors:true,transparent:true,opacity:.215,depthWrite:false,side:T.DoubleSide})
  return k.flush(name,false,material)
}

// Outward folding doors. Fixed side lights take the same width as the leaf.
// Local +z looks into the hall. Only the central clear area is a threshold.
export function pivot(s,panes,wide=false){
  const {k,post,q}=s
  const pane=(a,b,lo,hi)=>panes.push([q(...a,lo),q(...b,lo),q(...b,hi),q(...a,hi)])
  const w=wide?2.021:.965,jamb=wide?0x302f32:0x525668
  for(const m of signs){
    const x=m*.928
    post(x,0,.087,.259,-.024,3.291,jamb)
    post(x,-.47,.058,.991,.031,.093,jamb)
    post(x,-.468,.054,.989,2.431,2.512,jamb)
    pane([x,-.119],[x,-.935],.084,2.438)
    post(x,-.948,.062,.069,.037,2.493,jamb)
    for(const n of signs){
      post(x+.092*n,-.783,.023,.027,.362,2.173,0xb7babd)
      for(const y of [.622,1.931])post(x+.049*n,-.783,.104,.029,y,y+.022,0x98979b)
    }
    if(wide){
      post(m*w,0,.081,.241,0,3.285,jamb)
      for(const y of [.027,1.056])post(m*1.447,.011,1.13,.084,y,y+.066,jamb)
      pane([x,0],[m*w,0],.041,3.226)
    }
  }
  post(0,0,w*2,.203,3.211,3.314,jamb)
  post(0,0,1.859,.137,2.474,2.556,jamb)
  pane([-.925,0],[.921,0],2.524,3.237)
  post(0,.086,w*2,.331,-.036,.048,frame,0x434446)
  k.threshold(q(0,-.034,.04),s.angle+pi,1.572)
}

export function camera(s,x,z,h){
  const {k,post,q}=s
  post(x,z,.118,.055,h-.095,h+.119,metal)
  beam(k,q(x,z,h),q(x-.044,z-.249,h+.087),.073,.055,milk)
  beam(k,q(x,z-.192,h+.152),q(x-.231,z-.393,h+.036),.129,.113,porcelain)
  beam(k,q(x-.202,z-.368,h+.054),q(x-.275,z-.422,h+.016),.102,.091,frame)
}

export function bulletin(e,x,h,w,d,j){
  const c=['#476ca4','#795292','#578ca9','#23867b','#b75162','#99743b'][j%6]
  const r=h+1.544
  e.panel(x,x+w,h,r,0xf7f5ed,d)
  const p=(u,y)=>e.l.q(x+u*w,d+.022,y+h)
  e.sign(x+.018,x+w-.016,r-.349,r-.009,
    ['学生组织','校园讲座','交流项目','开放日','书院活动','艺术展'][j%6],'',{bg:c,fg:'#fcf7ef'},d+.019)
  poster(e.l,p(.06,.494),p(.94,.494),p(.94,1.128),p(.06,1.128),j%3+3)
  for(let i=0;i<5;i++)e.panel(x+w*.094,x+w*(.94-.067*(i%3)),h+.104+.063*i,h+.124+.063*i,slate,d+.016)
}

function cabinet(s,x,z,cols,color){
  const {post,panel}=s
  post(x,z,.319*cols,.44,.006,1.94,0x69727c)
  for(let i=0;i<cols;i++){
    const u=x+(i-(cols-1)/2)*.319
    for(let j=0;j<4;j++){
      const y=.082+.462*j
      panel([u-.152,z-.231],[u+.152,z-.231],y,y+.451,color)
      post(u-.103,z-.243,.041,.013,y+.23,y+.283,0x475564)
    }
  }
}

function portal(s,data,panes){
  const {name,right,left}=data,b=name==='B',d=name==='D'
  const {post,panel,patch}=s,opening=b?2.055:.973
  pivot(s,panes,b)
  const facade=edge(s,[left,0],[-right,0])
  const wall=(l,r)=>post((l+r)/2,.153,r-l,.31,-.13,4.808,cream)
  wall(-right,-opening)
  wall(opening,left)
  post(0,.157,opening*2+.041,.315,3.279,4.773,cream,cream,0,true)
  const start=b?2.063:2.561
  const c=edge(s,[-start,-.012],[-right,-.012])
  c.curtain(.02,3.265,1,1.203,{light:2,trim:ink,d:.048,band:.061})
  c.curtain(4.448,6.978,1,1.211,{trim:frame,d:.06})
  if(d||b)for(let j=0;j<5;j++)bulletin(c,.116+j*.903,.785,.834,.173,j)
  if(b){
    facade.curtain(.04,3.201,1,1.137,{left:.31,right:3.233,trim:frame})
    for(const u of [5.133,7.083])facade.door(u,1.865,2.546,.019,2,.109,false)
  }
  // English wall lettering occupies a short panel left of the jamb.
  // It casts a shallow shadow, including on the counters of closed letters.
  const e=edge(s,[10.21,-.011],[.001,-.011])
  raised(e,'Teaching',3.614,6.983,2.704,3.234,.012,.052,ink,0x191d25,600)
  raised(e,name,7.223,7.658,2.771,3.271,.016,.057,ink,0x191d25,600)
  e.panel(.075,10,3.891,3.907,0xbbb3a0,.014)
  camera(s,1.494,-.053,3.034)
  post(1.496,-.038,.024,.027,3.142,4.221,milk)
  if(!b){
    for(const x of [.111,1.61]){
      e.bar(x,x+1.362,-.067,2.289,0xb9b7b6,.058,.002)
      for(let j=0;j<2;j++){
        const u=x+.018+j*.67
        e.panel(u,u+.649,.004,2.237,0xdad9d5,.069)
        e.bar(u+(j?.059:.541),u+(j?.089:.573),.966,1.199,metal,.046,.069)
      }
    }
  }
  if(d){
    const logo=edge(s,[-1.196,-.659],[-4.596,-.659])
    logo.bar(0,3.4,.003,.318,0xdbdbdf,.39,-.39,milk)
    logo.sign(.153,3.239,.029,.279,'School of Science and Engineering','The Chinese University of Hong Kong, Shenzhen',{fg:'#202436'},.022)
    raised(logo,'SSE',.011,1.078,.322,.694,-.229,.208,0x1a279f,0x142282,900)
    raised(logo,'理工学院',1.112,3.384,.318,.699,-.226,.211,0xffffff,0xadafb2,800)
  }else if(!b){
    post(-2.28,-.312,.417,.424,0,.712,0x3c4668)
    post(-2.28,-.312,.462,.472,.675,.739,0x172549)
    post(-2.28,-.241,.453,.332,.729,.836,0x283250)
    s.sign([-2.097,-.537],[-2.463,-.537],.314,.641,'可回收物','RECYCLABLE',{bg:'#edeffd',fg:'#385187'})
  }
  patch(0,.691,1.961,.932,'piano',.037,0x525665)
}

function wallPrint(g,w,h){
  g.fillStyle='#e5e9ec';g.fillRect(0,0,w,h)
  let seed=119
  const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<8;i++){
    const y=h*(.541+i*.09)
    const grad=g.createLinearGradient(0,y-104,0,y+121)
    grad.addColorStop(0,'rgba(72,99,139,'+(.164+i*.056)+')');grad.addColorStop(1,'rgba(107,139,178,.03)')
    g.fillStyle=grad;g.beginPath();g.moveTo(0,h)
    for(let j=0;j<=w;j++){
      const t=j/w
      g.lineTo(j,y+(.66-Math.abs(t-.5))*155+47*Math.sin(t*24+i*2)+18*Math.sin(.107*j)+7*rand())
    }
    g.lineTo(w,h);g.fill()
  }
  g.fillStyle='#745d4f';g.textAlign='center';g.font='600 36px serif';g.fillText('人 文 社 科 学 院',w/2,94)
  g.font='600 38px Arial';g.fillText('SCHOOL OF HUMANITIES AND',w/2,154)
  g.fillText('SOCIAL SCIENCE',w/2,199)
}

// The B entrance has glass side lights, an ink wash wall on the left and
// an exhibition return on the right. Their relative placement is visible
// from inside the portal, rather than from the upper volume in plan.
function humanities(s,L,R){
  const {post,k}=s
  const e=edge(s,[10.972,6.202],[1.686,6.202])
  e.bar(.014,e.w,.021,3.331,milk,.388,-.388)
  e.bar(.043,e.w,.03,.143,slate,.069)
  const p=(x,h)=>e.l.q(x,.017,h)
  k.art.illustration('Teaching B · ink mountains',1120,396,wallPrint)(
    [p(.079,.18),p(e.w-.048,.18),p(e.w-.048,3.241),p(.079,3.241)])
  const logo=edge(s,[8.075,5.322],[2.064,5.322])
  logo.bar(0,logo.w,.021,.401,0xf9f7f1,.616,-.628)
  logo.sign(.083,logo.w-.103,.063,.379,'香港中文大学（深圳）','The Chinese University of Hong Kong, Shenzhen',{fg:'#5c4540',serif:true},.026)
  raised(logo,'HSS',.024,1.358,.404,.968,-.374,.337,0x52469a,0x39224b)
  raised(logo,'人文社科学院',1.394,5.937,.406,.978,-.373,.326,0xfdfafa,0x858e94)
  cabinet(s,L-1.365,5.859,7,0xd9d9d4)
  post(L-1.94,6.821,3.89,1.01,.028,3.361,porcelain)
  // Two returns of the display wall.
  const vertical=edge(s,[-R+.204,12.873],[-R+.204,2.014])
  vertical.curtain(.014,3.03,1,1.02,{light:2,d:.045,trim:metal})
  for(let i=0;i<10;i++)bulletin(vertical,.13+i*1.067,.29,.974,.209,i)
  post(-3.561,8.926,2.594,11.188,2.769,3.167,0xe3c4a1,porcelain,0,true)
  post(-R+1.208,1.372,1.698,.532,.76,.836,0x262632)
  for(const m of signs)post(-R+1.207+m*.648,1.372,.066,.452,.022,.777,ink)
}

function kiosk(s,x,z){
  const p=edge(s,[x+1.056,z],[x-1.056,z])
  p.bar(0,p.w,.038,2.27,0x727b88,.86,-.86)
  for(let i=0;i<2;i++){
    const v=i*1.049
    p.panel(v+.015,v+1.037,.067,2.239,0x343b48,.026)
    p.panel(v+.069,v+.937,1.877,2.182,i?0x377cb3:0x42585f,.054)
    p.panel(v+.099,v+.917,.584,1.761,i?0x84aec7:0xbdd4cd,.05)
    p.panel(v+.16,v+.811,.244,.464,0x222536,.061)
    for(let j=0;j<4;j++)p.panel(v+.189,v+.824,.71+j*.239,.762+j*.239,porcelain,.071)
  }
}

// The visible circulation space is continuous. Teaching rooms remain
// closed beyond their threshold. The lift and classroom partitions are
// schematic, especially at the rear of the bars.
function hall(s,{name,left:L,right:R},stop){
  const {post,patch}=s,b=name==='B'
  const first=b?13.471:9.974
  const x=(L-R)*.5,w=L+R
  const ceil=0x42434a
  patch(x,.488*first+.142,w-.092,first-.239,'polished',.026,0xa9a8a8)
  patch(0,(stop+first)/2,3.287,stop-first+.064,'polished',.027,0x9f9fa2)
  post(x,first/2,w-.09,first,3.231,3.414,ceil,ceil,0,true)
  post(0,(first+stop)/2,3.361,stop-first,3.231,3.38,ceil,ceil,0,true)
  for(let j=0;j<Math.ceil(w/1.673);j++){
    const u=-R+.354+j*1.673
    post(u,first/2,.025,first,3.201,3.26,0x717379,metal,0,true)
    if(j%3===1)post(u+.347,first/2,.162,first,3.207,3.263,0x2c2b31,ink,0,true)
  }
  for(let j=.713;j<stop;j+=1.16){
    const lobby=j<first
    post(lobby?x:0,j,lobby?w-.348:3.28,.03,3.195,3.267,0x656772,metal,0,true)
  }
  for(let j=0;j<stop/2.86;j++){
    const z=j*2.86+1.279
    if(z>stop)continue
    for(const u of z<first?[-3.25,0,3.25]:[0]){
      post(u,z,1.436,.252,3.156,3.24,0x888b8e,frame,0,true)
      s.diffuser(u,z,3.132,1.298,.181,4.933,3.12,1.227)
      post(u,z,1.327,.198,3.132,3.216,0xfffdf4,metal,0,true)
    }
  }
  for(const j of signs){
    const end=j===-1?R:L
    const u=end*j
    // An asymmetric foyer leads to a centred straight corridor.
    const a=b&&j===1?6.267:first
    const depth=(stop+1.21)-a
    if(name==='D'&&j===-1){
      // Glazed side door looking back into the tea room (panorama 55).
      const lo=1.13,hi=3.824
      post(u+.094,lo/2,.188,lo,-.231,4.82,cream)
      post(u+.094,(hi+stop)/2,.188,stop-hi,-.231,4.82,cream)
      post(u+.094,(hi+lo)/2,.188,hi-lo,2.847,4.82,cream,cream,0,true)
    }else post(u-j*.094,stop/2,.188,stop,-.231,4.82,cream)
    post((end+1.646)*.5*j,a+depth/2,end-1.646,depth,-.084,4.765,porcelain)
    const e=edge(s,[j*1.646,j===1?a:stop],[j*1.646,j===1?stop:a])
    e.panel(0,e.w,.08,3.227,0xe7e4dc,.016)
    e.panel(0,e.w,.018,.177,slate,.043)
    for(let i=0;i<6;i++){
      const v=(i+.37)*e.w/6
      e.panel(v,v+1.148,.024,2.385,frame,.061)
      e.panel(v+.055,v+1.097,.029,2.32,i%3?0xa49587:0x8d9697,.083)
      e.pane(v+.167,v+.987,1.453,2.131,0x7a8994,.101)
      e.bar(v+.079,v+.349,.972,1.052,metal,.097,.079)
      e.panel(v-.512,v-.074,1.374,1.569,0x4f6486,.083)
      e.panel(v-.434,v-.175,1.469,1.509,0xf0f1ed,.094)
      if(i%3===1)bulletin(e,v+1.483,.807,.917,.075,i)
    }
    const face=edge(s,[u,-.034],[u,stop])
    const E=j<0?face:edge(s,[u,stop],[u,-.034])
    // The C courtyard has a separate sill and low ribbon windows. D backs
    // onto the tea shop kitchen. Start the side lights after those returns.
    const left=j<0?(name==='C'?18.04:name==='D'?8.84:.371):.371
    E.curtain(.57,3.89,1,1.33,{left,right:E.w-.304,trim:metal,band:.41})
    for(let j=0;j<7;j++){
      const d=E.w*(j+.5)/7
      if(d<left)continue
      E.bar(d-.246,d+.246,.005,4.766,0xc6bfb0,.276,.09)
    }
  }
  if(b){
    humanities(s,L,R)
    const g=edge(s,[2.114,.354],[11.204,.354])
    g.curtain(.043,3.23,1,1.174,{trim:ink,openings:[g.doorCut(3.919,3.746,2.683,.033)]})
    g.door(3.919,3.746,2.683,.033,4,.184,false)
  }else{
    kiosk(s,3.374,7.463)
    cabinet(s,-3.697,8.913,12,name==='D'?0x54759e:0x4d8aba)
    const g=edge(s,[-R+.238,first],[-R+.238,.236])
    for(let i=0;i<4;i++)bulletin(g,.584+1.37*i,.641,.953,.18,i+2)
    const h=edge(s,[-R+.36,.364],[-2.53,.364])
    h.curtain(.041,3.217,1,1.23,{trim:frame})
    const back=edge(s,[1.22,first-.051],[-1.24,first-.051])
    back.sign(.861,1.605,2.844,3.149,'出口','EXIT',{fg:'#e4ffeb',bg:'#126c58'},.171)
  }
}

function rear(s,data,panes){
  const {k,q,post,patch}=s,{drop:H,left:L,right:R,name}=data
  const b=name==='B',end=data.end-data.z,stop=end-(b?10.291:15.788)
  const width=L+R,X=(L-R)/2
  const len=b?5.221:11.058,last=stop+len
  // The broad upper landing is held clear of the ground-floor service door.
  pierced(s,X,end/2,width,end,-.595,.009,0x93918b,porcelain,[[-1.414,1.414,stop+.007,b?end+.2:last+.129]])
  for(const m of signs){
    s.rail([m*1.443,stop-.031],[m*1.443,last+.158],.027,1.147,metal)
    post(m*1.71,(end+stop)*.5,.179,end-stop,-H-.37,4.476,cream)
    const a=m===-1?R:L
    post(m*(a+1.82)/2,stop+(end-stop)*.5,a-1.82,end-stop,-H-.382,4.579,cream)
    post(m*1.338,end-.132,.641,.286,-H-.377,4.544,porcelain)
  }
  post(0,end-.13,3.278,.242,-H+3.319,4.674,milk)
  post(0,stop+2.18,3.648,4.48,3.714,4.344,metal,metal,0,true)
  post(0,(end+stop)*.5,3.38,end-stop,3.502,3.776,0xd8d2c9,metal,0,true)
  for(let j=0;j<5;j++){
    const v=stop+1.199+2.956*j
    post(0,v,1.182,.163,3.468,3.525,0xfff9d8,milk,0,true)
    s.diffuser(0,v,3.468,1.144,.154,4.36,3.41+.18*H*j,.867)
  }
  ironStair(s,0,last,-H+.027,H,len,2.666,-pi/2)
  const approach=site(k,[...s.p(0,end),s.angle+pi],base-H)
  pivot(approach,panes)
  patch(0,(end+last-.89)/2,3.239,end-last+1.16,'polished',-H+.027,0xd1d1d1)
  const face=edge(s,[-R,end],[L,end])
  for(const [l,r] of [[.076,R-1.122],[R+1.11,R+L-.081]]){
    face.curtain(-H+.094,-H+3.46,1,1.134,{left:l,right:r,trim:ink,light:2})
    face.curtain(.198,4.222,1,1.519,{left:l,right:r,trim:metal,band:1.02})
  }
  face.sign(R-2.686,R+2.686,-H+3.441,-H+4.288,name==='D'?'张灵斌楼':'教学楼 '+name,'TEACHING '+name,{bg:'#e2d7c4',fg:'#484450'},.176)
  if(!b)s.rail([-1.492,last+.17],[1.492,last+.17],.021,1.138,metal)
  k.passage('Teaching '+name+' · front to service court',q(0,-4.538),q(0,.786),q(0,stop,.029),
    q(0,stop+len*.5-.81,-H*.5+.027),q(0,stop+len*.5+.81,-H*.5+.027),q(0,last,-H+.027),q(0,end+2.11,-H+.024))
  return stop
}

export function teachingHalls(k){
  k.art.area('Teaching lobbies',0.16)
  const yard=site(k,lowerGrid),panes=[]
  for(const data of entries){
    const s=site(k,[...yard.p(data.x,data.z),yard.angle],base)
    portal(s,data,panes)
    hall(s,data,rear(s,data,panes))
    k.flush('Teaching '+data.name+' · doors, exhibition foyer and corridor')
  }
  entranceGlass(k,panes)
}
