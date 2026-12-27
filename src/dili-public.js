// Public rooms in B and C, assembled in a frame centred on the front
// wall's left jamb. Local -v runs from the corridor towards the windows.
// The photo record gives room numbers and furnishings, not surveyed bays.
import {signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {room,ceiling,white} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {swingDoor} from './passage-doors.js'

const leaf=0x9ec766,iron=0x34393e,stone=0xa7a096
function door(e,panes,x,id,title,H,upper,options){
  const {half=.634,hinge:hingeAt,openAngle=90,leaf:color,movable=false}=options
  const m=x-half,M=x+half,c=color??(upper?0xf0ce62:leaf),f=e.l
  e.bar(m,M,2.289,H,white,.148,-.074)
  for(const t of [m,M])e.bar(t-.044,t+.044,-.018,2.356,c,.234,-.117)
  e.bar(m,M,2.288,2.356,c,.234,-.117)
  e.bar(m,M,.018,.032,iron,.225,-.104)
  const ink=upper?'#945c21':'#305e45'
  e.sign(x-.614,x+.614,2.408,2.687,(id?id+'  ':'')+title,'',{bg:ink,fg:'#fffff4'},.092)
  const hinge=(hingeAt?hingeAt<0:x<e.w*.5)?m:M
  const v=openAngle*Math.PI/180,z=openAngle===90?-.01:-.078
  const side=hinge===m?1:-1
  if(movable)swingDoor(f,id,hinge+side*.032,-.022,side*(2*half-.073),side*openAngle,c,true)
  else{
    const r=half/.634
    const d=edge(f,[hinge,z],[hinge+side*1.132*r*Math.cos(v),z-1.132*r*Math.sin(v)])
    d.bar(.007,1.128*r,.034,.941,c,.054,-.027)
    d.bar(.007,1.128*r,2.07,2.247,c,.054,-.027)
    d.bar(.007,.707*r,.941,2.07,c,.054,-.027)
    d.bar(.985*r,1.128*r,.941,2.07,c,.054,-.027)
    lights(d.l,panes,[.712*r,0],[.982*r,0],1,.954,2.064,.025,metal,false)
    d.bar(.981*r,1.039*r,.821,.976,metal,.146,-.073)
    d.bar(.827*r,1.04*r,.867,.908,iron,.206,-.103)
  }
  e.bar(m+.078,M-.062,2.389,2.402,metal,.044,.074)
  const sw=hinge===m?M+.223:m-.223
  e.bar(sw-.057,sw+.057,1.21,1.336,0xe0dbcb,.196,-.113)
  e.panel(sw-.034,sw+.034,1.246,1.29,white,.094)
  f.k.passage('Diligentia '+(id||title)+' · doorway',f.q(x,.962,.017),f.q(x,-1.276,.026))
}

// Transparent glazing, operable leaves and small high windows are cut
// through to the outside. No opaque dormitory strip behind the windows.
export function lightWall(e,panes,H,n=2,opts={}){
  const {w,l}=e,{shade=true,curtain=false,upper=true,wide=false}=opts
  const width=w/n,c=opts.lamps==='music'?0xe1b76c:white
  const b=opts.sill??.886,t=opts.head??(upper?2.147:2.53)
  const wall=(a,b,y,Y)=>e.bar(a,b,y,Y,c,.159,-.081)
  wall(0,w,-.066,b)
  wall(0,w,t,upper?2.398:H)
  if(upper)wall(0,w,2.922,H)
  for(let i=0;i<n;i++){
    const x=(i+.5)*width,r=width*(wide?.451:.373),m=x-r,M=x+r
    wall(x-width/2,m,b,t)
    wall(M,x+width/2,b,t)
    const count=Math.max(2,Math.round(2*r/.76))
    lights(l,panes,[m,0],[M,0],count,b,t,.064,milk,false)
    if(upper){
      const high=Math.min(.752,r*.633)
      const blind=opts.blinds?.includes(i)
      const lintel=opts.college&&!blind?x-width*.208:blind&&opts.floor==='retreatOak'?x-width*.207:blind&&width>4.36?x-width*.128:x
      const a=lintel-high,b=lintel+high
      wall(x-width/2,a,2.398,2.922)
      wall(b,x+width/2,2.398,2.922)
      lights(l,panes,[a,0],[b,0],2,2.398,2.922,.062,milk,false)
      if(blind){
        e.bar(a-.03,b+.03,2.371,2.957,0xcac7ac,.034,.109)
        for(const y of [2.314,2.932])e.bar(a-.05,b+.05,y,y+.062,metal,.121,.104)
      }
      if(opts.college){
        e.bar(x-width/2,x+width/2,t+.046,2.316,0xf2f1e9,.299,-.017)
        e.bar(m-.079,M+.072,t+.009,t+.057,metal,.068,.188)
      }else e.bar(m-.071,M+.071,2.174,2.259,white,.29,-.091)
    }else e.bar(m,M,t-.271,t-.228,milk,.09,-.042)
    e.bar(m-.12,M+.12,b-.064,b+.022,milk,.308,-.139)
    if(shade){
      // One slatted bay over the condenser and a narrow upright fin.
      const p=x-width/2+.062
      const r=Math.min(.748,m-p-.017)
      if(r>.15){
        e.panel(p,p+r,.281,H-.053,'louver',-.398)
        for(const j of [p,p+r])e.bar(j-.019,j+.025,.211,H-.014,milk,.436,-.431)
      }
      for(let j=0;j<7;j++)e.bar(m+.008,m+.98*(M-m)/count,b+.083+.15*j,b+.115+.15*j,0xb1b6af,.093,-.223)
    }
    if(curtain){
      e.bar(m-.144,M+.144,t+.052,t+.105,metal,.097,.131)
      for(const side of signs){
        const u=x+side*(r-.126)
        for(let j=0;j<7;j++){
          const d=.082+.035*(j%2)
          e.bar(u-.198+j*.058,u-.131+j*.058,b-.188,t+.067,j%2?0x807167:0x98877c,d,.154)
        }
      }
    }
  }
  e.bar(.007,w-.007,-.061,.128,stone,.037,.079)
  e.bar(0,w,-.121,.067,milk,.539,-.549)
}

export function publicRoom(s,panes,x,z,a,w,d,id,title,entries,options={}){
  const f=room(s,x,z,a),{k,patch,post}=f,H=options.H??3.061
  const no=id.slice(1),upper=+no>=200||!no
  const front=edge(f,[0,0],[w,0]),rear=edge(f,[0,-d],[w,-d])
  const left=edge(f,[0,0],[0,-d]),right=edge(f,[w,-d],[w,0])
  const doors=Array.isArray(entries)?entries:[entries]
  const half=options.half??.634
  let start=0
  for(const m of doors){
    if(m-start<.76||w-m<.76)throw Error('Room edge '+id)
    front.bar(start,m-half,-.042,H,white,.148,-.074)
    door(front,panes,m,id,title,H,upper,options)
    start=m+half
  }
  front.bar(start,w,-.042,H,white,.148,-.074)
  for(const u of [.033,w-.033]){
    if(options.endDoor&&u<w*.5)continue
    post(u,-d/2,.066,d,-.07,H,options.side??white)
    post(u,-d/2,.088,d,-.013,.133,options.side??stone)
  }
  const inner=edge(f,[w,0],[0,0])
  for(const span of [front,inner]){
    let last=.027
    for(const x of (span===front?doors:doors.map(t=>w-t).reverse())){
      if(x-last>.76)span.bar(last,x-half-.05,.004,.116,stone,.028,.071)
      last=x+half+.05
    }
    if(last<w-.057)span.bar(last,w-.02,.004,.116,stone,.028,.071)
  }
  const bays=options.n??Math.max(1,Math.round(w/3.612))
  lightWall(rear,panes,H,bays,{curtain:upper,...options})
  // Closure between the suspended ceiling and the next floor's edge.
  const soffit=options.soffit??(upper?3.349:3.071)
  if(soffit>H){
    rear.bar(0,w,H,soffit,white,.162,-.081)
    for(const side of [left,right])side.bar(0,d,H,soffit,white,.123,-.062)
  }
  const finish=options.floor??'porcelain'
  patch(w*.5,-d*.5,w-.062,d-.072,finish,.023,options.tint??0xffffff)
  if(['music','dance','office','gallery'].includes(options.lamps)){
    // The specialised fixtures below replace the general classroom grid.
    post(w*.5,-d*.5,w-.074,d-.081,H-.053,H+.023,white,white,0,true)
  }else if(options.lamps==='spots')ceiling(f,w*.5,-d*.5,w-.069,d-.074,H-.077,0xfffcf5,2.243,false)
  else{
    post(w*.5,-d*.5,w-.074,d-.081,H-.054,H+.087,white,white,0,true)
    const m=Math.max(1,Math.round(w/3.2)),n=Math.max(1,Math.round(d/3.24))
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const u=w*(j+.5)/m,v=-d*(i+.5)/n
      post(u,v,.149,1.254,H-.118,H-.052,0xcacac8)
      post(u,v,.123,1.222,H-.136,H-.117,0xfff9df,white,0,true)
      f.diffuser(u,v,H-.143,.114,1.208,3.716,H-.262,.745)
    }
    for(let i=1;i<bays;i++)post(w*i/bays,-d/2,.151,d-.117,H-.201,H-.045,white,white,0,true)
  }
  const ac=options.ac===false?[]:Array.isArray(options.ac)?options.ac:[(bays>1?1:.829)*w/bays]
  for(const center of ac){
    rear.bar(center-.468,center+.468,2.414,2.726,0xe9e6e1,.247,.092)
    rear.bar(center-.412,center+.412,2.43,2.501,0x666968,.036,.323)
    rear.bar(center-.369,center+.368,2.461,2.496,white,.073,.324)
  }
  if(options.college){
    // Visible cable drops and wall-mounted switches beside the yellow
    // door. Retain plain painted wall between them, as in 250–256.
    const m=doors[0]
    const u=m+(m>w*.5?-.951:.951)
    inner.bar(w-u-.021,w-u+.022,1.441,H-.052,0xe1dfd6,.018,.079)
    inner.bar(w-u-.087,w-u+.087,1.431,1.545,0x417068,.039,.08)
    inner.panel(w-u-.033,w-u+.037,1.456,1.494,0xd9ddbd,.122)
    inner.bar(w-u-.053,w-u+.054,1.184,1.311,0xe2dbcc,.044,.095)
    inner.panel(w-u-.026,w-u+.025,1.211,1.29,0xfffcf3,.142)
    for(const a of [left,right])for(const t of [1.733,d-1.087]){
      a.bar(t-.06,t+.06,.191,.312,0xe8e7df,.039,.073)
      for(const j of signs)a.panel(t+j*.024-.007,t+j*.024+.007,.234,.268,0x737369,.114)
    }
    // A short tube and the white housing of the corner camera.
    post(.275,-d+.315,.033,.038,H-.241,H-.058,metal)
    post(.268,-d+.33,.145,.162,H-.265,H-.191,milk)
    post(.268,-d+.298,.091,.098,H-.302,H-.262,iron)
  }
  return {s:f,k,front,rear,left,right,w,d,doors,id,panes}
}

export function hallway(s,a,b,H=3.09,d=2.38){
  const {l,w}=edge(s,a,b)
  l.post(w/2,0,w,d,H-.126,H+.022,white,white,0,true)
  // Open services below the painted concrete, as in the college gallery.
  for(const i of signs){
    l.post(w/2,i*.617,w,.077,H-.246,H-.179,0xe3dbca)
    l.post(w/2,i*.458,w,.087,H-.312,H-.202,0xe4ded3)
  }
  const count=Math.max(1,Math.round(w/1.375))
  for(let j=0;j<count;j++){
    const x=w*(j+.5)/count
    l.post(x,0,.059,1.484,H-.341,H-.302,0x9e9689)
    for(const i of signs)l.post(x,i*.697,.029,.035,H-.309,H-.095,0x9d9a93)
  }
  const n=Math.max(1,Math.round(w/3.24))
  for(let j=0;j<n;j++){
    const x=(j+.5)*w/n
    for(const i of signs)l.post(x,.142*i,1.148,.078,H-.404,H-.119,0xe5e3dd,white,0,true)
    l.diffuser(x,0,H-.411,1.142,.147,3.77,H-.48,.71)
  }
  l.k.passage('Diligentia · corridor',l.q(.071,0,.016),l.q(w-.071,0,.016))
}
