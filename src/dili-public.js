// Public rooms in B and C, assembled in a frame centred on the front
// wall's left jamb. Local -v runs from the corridor towards the windows.
// The photo record gives room numbers and furnishings, not surveyed bays.
import {signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {room,ceiling,white} from './community-rooms.js'
import {lights} from './sports-fixtures.js'

const leaf=0x9ec766,iron=0x34393e,stone=0xa7a096
function door(e,panes,x,id,title,H,upper,color){
  const m=x-.634,M=x+.634,c=color??(upper?0xf0ce62:leaf),f=e.l
  e.bar(m,M,2.289,H,white,.148,-.074)
  for(const t of [m,M])e.bar(t-.044,t+.044,-.018,2.356,c,.234,-.117)
  e.bar(m,M,2.288,2.356,c,.234,-.117)
  e.bar(m,M,.018,.032,iron,.225,-.104)
  const ink=upper?'#945c21':'#305e45'
  e.sign(x-.614,x+.614,2.408,2.687,(id?id+'  ':'')+title,'',{bg:ink,fg:'#fffff4'},.092)
  const hinge=x<e.w*.5?m:M
  const d=edge(f,[hinge,-.01],[hinge,-1.142])
  d.bar(.007,1.128,.034,.941,c,.054,-.027)
  d.bar(.007,1.128,2.07,2.247,c,.054,-.027)
  d.bar(.007,.707,.941,2.07,c,.054,-.027)
  d.bar(.985,1.128,.941,2.07,c,.054,-.027)
  lights(d.l,panes,[.712,0],[.982,0],1,.954,2.064,.025,metal,false)
  d.bar(.981,1.039,.821,.976,metal,.146,-.073)
  d.bar(.827,1.04,.867,.908,iron,.206,-.103)
  e.bar(m+.078,M-.062,2.389,2.402,metal,.044,.074)
  const sw=x<e.w*.5?M+.223:m-.223
  e.bar(sw-.057,sw+.057,1.21,1.336,0xe0dbcb,.196,-.113)
  e.panel(sw-.034,sw+.034,1.246,1.29,white,.094)
  f.k.passage('Diligentia '+(id||title)+' · doorway',f.q(x,.962,.017),f.q(x,-1.276,.026))
}

// Transparent glazing, operable leaves and small high windows are cut
// through to the outside. No opaque dormitory strip behind the windows.
export function lightWall(e,panes,H,n=2,opts={}){
  const {w,l}=e,{shade=true,curtain=false,upper=true,wide=false}=opts
  const width=w/n
  const b=opts.sill??.886,t=opts.head??(upper?2.147:2.53)
  const wall=(a,b,y,Y)=>e.bar(a,b,y,Y,white,.159,-.081)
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
      wall(x-width/2,x-high,2.398,2.922)
      wall(x+high,x+width/2,2.398,2.922)
      lights(l,panes,[x-high,0],[x+high,0],2,2.398,2.922,.062,milk,false)
      e.bar(m-.071,M+.071,2.174,2.259,white,.29,-.091)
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
  let start=0
  for(const m of doors){
    if(m-start<.76||w-m<.76)throw Error('Room edge '+id)
    front.bar(start,m-.634,-.042,H,white,.148,-.074)
    door(front,panes,m,id,title,H,upper,options.leaf)
    start=m+.634
  }
  front.bar(start,w,-.042,H,white,.148,-.074)
  for(const u of [.033,w-.033]){
    post(u,-d/2,.066,d,-.07,H,options.side??white)
    post(u,-d/2,.088,d,-.013,.133,options.side??stone)
  }
  const inner=edge(f,[w,0],[0,0])
  for(const span of [front,inner]){
    let last=.027
    for(const x of (span===front?doors:doors.map(t=>w-t).reverse())){
      if(x-last>.76)span.bar(last,x-.684,.004,.116,stone,.028,.071)
      last=x+.684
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
  if(options.lamps==='spots')ceiling(f,w*.5,-d*.5,w-.069,d-.074,H-.077,0xfffcf5,2.243,false)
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
  if(options.ac!==false){
    const center=(bays>1?1:.829)*w/bays
    rear.bar(center-.468,center+.468,2.414,2.726,0xe9e6e1,.247,.092)
    rear.bar(center-.412,center+.412,2.43,2.501,0x666968,.036,.323)
    rear.bar(center-.369,center+.368,2.461,2.496,white,.073,.324)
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
