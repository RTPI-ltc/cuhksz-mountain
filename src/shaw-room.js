// Shared fittings in the meeting centre. Frames stand in real wall gaps,
// so the same openings are used when looking, walking and taking a tour.
import {metal,frame,edge} from './envelope.js'
import {room} from './community-rooms.js'
import {signs} from './site.js'
import {beam} from './spatial.js'
import {hinge} from './passage-doors.js'
import {entranceGlass} from './teaching-halls.js'

const oak=0xbe9267,bronze=0xb97944
export function deck(s,a,b,z,Z,h,c=oak,d=.286,key='maple',tint=0xffffff){
  const x=(a+b)/2,v=(z+Z)/2,w=b-a,dep=Z-z
  s.post(x,v,w,dep,h-d,h-.014,c,c,0,true)
  s.patch(x,v,w-.006,dep-.004,key,h,tint)
}

export function flight(s,x,z,a,w,d,b,h,n,c=bronze,key='maple',rails=false){
  // The run is along +x in this frame.
  const t=room(s,x,z,a),{post,patch,k,q}=t
  const size=d/n
  for(let i=0;i<n;i++){
    const v=(i+.5)*size,y=b+(i+1)*(h-b)/n
    post(v,0,size+.007,w,y-.353,y-.012,c,c,0,true)
    patch(v,0,size+.003,w-.004,key,y)
    patch(v-size*.38,0,.034,w-.046,key==='maple'?0x997244:0x969590,y+.004)
  }
  if(rails)for(const m of signs){
    const u=(w/2-.043)*m
    for(let j=0;j<=5;j++){
      const y=b+(h-b)*j/5
      post(d*j/5,u,.058,.057,y-.164,y+1.031,frame)
    }
    for(const v of [.337,.641,1.028])
      beam(k,q(0,u,b+v),q(d,u,h+v),.066,.061,v>1?bronze:frame)
  }
}


export function exitLight(e,x,y){
  e.bar(x-.242,x+.242,y-.118,y+.119,frame,.167,-.031)
  e.panel(x-.207,x+.207,y-.088,y+.09,0x339855,.149)
  e.sign(x-.188,x+.184,y-.063,y+.063,'安全出口','',{fg:'#f9fff5'},.167)
}


export function pair(s,id,x,z,a,w,h,b=0,{colour=0x30282a,lit=false,vision=false,into=1,trim=0x313133}={}){
  const f=room(s,x,z,a,b),{k,q,post}=f
  for(const m of signs)post(m*(w/2-.037),0,.091,.262,0,h,trim)
  post(0,0,w,.26,h-.103,h+.022,trim)
  if(lit)exitLight(edge(f,[-1,.07],[1,.07]),1,h+.21)
  k.threshold(q(0,0,.014),f.angle,w-.176)
  k.flush(id+' · transom and jambs')
  for(const m of signs){
    const X=m*(w/2-.082),name=id+(m<0?' L':' R'),c=colour
    const d=edge(f,[X,0],[m*.006,0]),u=d.w
    let panel=null
    if(vision){
      const left=u-.373,right=u-.195
      d.bar(.003,u,.019,1.12,c,.084,-.042)
      d.bar(.003,u,1.855,h-.105,c,.084,-.042)
      d.bar(.003,left,1.12,1.855,c,.084,-.042)
      d.bar(right,u,1.12,1.855,c,.084,-.042)
      for(const t of [left,right])d.bar(t-.011,t+.011,1.096,1.887,frame,.092,-.046)
      const p=d.l.q
      panel=[p(left,0,1.119),p(right,0,1.119),p(right,0,1.857),p(left,0,1.857)]
    }else d.bar(.003,u,.017,h-.105,c,.087,-.043)
    for(const n of signs){
      d.bar(u-.161,u-.124,.873,1.301,metal,.037,n*.098-.021)
      for(const Y of [.91,1.247])d.bar(u-.163,u-.12,Y,Y+.038,metal,.079,n*.067-.04)
    }
    d.bar(.021,u-.006,.044,.076,trim,.094,-.047)
    const leaf=k.flush(name+' · swinging leaf',false)
    const glass=panel?entranceGlass(k,[panel],name+' · vision panel'):null
    hinge(f,name,X,0,m*.006-X,-m*into*89,false,leaf,glass,0)
  }
}
