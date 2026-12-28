// Classroom interiors share frames, ceiling panels and the same swing
// hardware. Dimensions are estimates in metres in each panorama's frame.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {threshold} from './harmonia-rooms.js'
import {lights} from './sports-fixtures.js'
import {column,beam} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'

export const ivory=0xf2f0e6,snow=0xf6f6ef,ink=0x29292c,ash=0x868883,timber=0xc59660
export const ceiling=3.553
export function partition(s,x,z,X,Z,color=ivory,H=ceiling,trim=0x797e84){
  const a=edge(s,[x,z],[X,Z])
  if(a.w<.03)return
  a.bar(0,a.w,-.03,H,color,.134,-.067)
  if(trim)a.bar(.001,a.w-.001,.006,.091,trim,.153,-.076)
  return a
}

// Room outline goes clockwise in plan. Positive local z is inside each
// window. A blind stands clear of the panes, with a roller and lower rail.
export function windows(s,id,x,z,X,Z,cuts,shades,options={}){
  const {sill=.087,head=3.428,rail=1.081,top=2.566,colour=ivory,
    H=ceiling,frost=false,seams=[]}=options
  const e=edge(s,[x,z],[X,Z]),{w,l}=e,panes=[]
  if(sill>.031)e.bar(0,w,-.028,sill,colour,.191,-.094)
  if(head<H)e.bar(0,w,head,H,colour,.207,-.099)
  const points=[0,...cuts,w]
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i]
    lights(l,panes,[a,0],[b,0],1,sill,head,.059,0x424447,false)
    if(frost)e.panel(a+.019,b-.019,sill+.018,head-.018,0xbac4c5,-.087)
    if(rail>sill&&rail<head)e.bar(a,b,rail-.041,rail+.03,ink,.173,-.09)
    if(top>sill&&top<head)e.bar(a,b,top,top+.045,0x424346,.154,-.081)
    if(i%2===1&&rail>.4){
      e.bar(a+.106,a+.158,rail+.166,rail+.193,metal,.076,.056)
      e.bar(a+.103,a+.134,rail+.056,rail+.192,0x555554,.064,.11)
    }
  }
  if(options.album)s.k.flush('Muse '+id+' · window returns')
  const blinds=seams.length?[0,...seams,w]:points
  for(let j=0;j<shades.length;j++){
    const a=blinds[j]+.019,b=blinds[j+1]-.018,y=shades[j]
    if(!y)continue
    e.bar(a,b,y,head+.051,j%2?0xe5e3d6:0xecece0,.019,.146)
    e.bar(a,b,head+.021,Math.min(head+.101,H-.012),0xddd9c8,.098,.114)
    e.bar(a,b,y-.027,y+.002,0xa8a79a,.034,.139)
    if(j%2===0)for(const d of [.019,.033])e.bar(a+d,a+d+.008,1.23,head,0x999a87,.008,.193)
  }
  if(options.album)s.k.flush('Muse '+id+' · roller blinds').edition='Muse art classes'
  if(sill>.12)e.bar(.019,w-.019,sill-.056,sill-.017,0xd2d3ce,.298,-.095)
  // Each wall was drawn with the positive normal toward the room so its
  // blinds are on the inside. Street reflection belongs on the reverse.
  const glass=entranceGlass(s.k,panes.map(p=>p.reverse()),'Muse '+id+' · casements')
  glass.material.forceSinglePass=true
  glass.material.opacity=frost?.36:.125
  glass.material.userData.exteriorTint=id.includes('locker')?0:.87
  return e
}

const meetingPlaque={
  rect:[.32,.687,1.414,1.65,.071],text:'洽谈室',style:{bg:'#30322c',fg:'#f1e8cb',serif:true},
  decorate(d,w){
    for(const j of signs){
      d.bar(.301,.705,1.395,1.669,0xb39b55,.021,j*.049-.011)
      for(const k of signs){
        const x=.503+.068*k
        d.l.post(x,j*.054,.013,.012,1.656,1.894,0x947545)
      }
      d.bar(.429,.576,1.893,1.913,0x756045,.016,j*.048-.008)
      for(const h of [1.232,2.154])d.bar(w-.293,w-.009,h,h+.063,0xb7b3a3,.012,j*.042-.006)
    }
  }
}
export function portal(s,id,label,L,R,z,m,turn=85,width=1.122,depth=6.42,paired=false,H=ceiling,wood=0x886e4d){
  const {k,q}=s
  const rise=id==='A110'?.289:id==='B212'?.113:0
  // B216 has its door closed in the seated view. Its leaf only
  // opens when approaching the handle from either side.
  threshold(s,id,label,L,R,z,m,H,turn,width,depth,id==='B216',L,R,wood,'Muse',id==='A111'?meetingPlaque:undefined,rise)
  const gate=k.swingDoors.at(-1)
  if(paired){
    // Keep both leaves in the open summer-tour position while looking
    // through the gap from the room across the hall (A109 / A113).
    const apply=gate.update
    gate.update=pos=>{
      const [u,v]=s.uv([pos.x,pos.z])
      if(Math.abs(u-m)<1.96&&v-z>0&&v-z<6.372){
        const [x,,z]=gate.centre
        apply({x,y:pos.y,z})
      }else apply(pos)
    }
  }
  const frame=edge(s,[R,z],[L,z]),a=R-m+width/2+.054
  if(a+.269<frame.w){
    frame.bar(a,a+.096,1.45,1.646,0xf7f6ee,.035,.082)
    frame.bar(a+.153,a+.244,1.44,1.543,0xd6d4c9,.028,.087)
    frame.bar(a+.009,a+.084,1.55,1.62,0x858780,.018,.117)
  }
  frame.bar(R-m-.204,R-m+.198,2.175+rise,2.236+rise,0x80847d,.072,.115)
  k.threshold(q(m,z,.018),s.angle,width-.101)
}
export function floor(s,L,R,F,B,hue=0xb9ccde,key='harmoniaVinyl',H=ceiling){
  const w=R-L,d=B-F
  s.patch((L+R)/2,(F+B)/2,w,d,key,.015,hue)
  s.post((L+R)/2,(F+B)/2,w,d,H,H+.079,ivory,ivory,0,true)
}
export function tileGrid(s,L,R,F,B,x,z,H=ceiling){
  const {post}=s,w=R-L,d=B-F
  for(let u=x+.294+Math.ceil((L-x-.294)/.588)*.588;u<R;u+=.588)
    post(u,(F+B)/2,.008,d,H-.009,H+.002,0xc3c4bb,ivory,0,true)
  for(let v=z+.294+Math.ceil((F-z-.294)/.588)*.588;v<B;v+=.588)
    post((L+R)/2,v,w,.009,H-.008,H+.002,0xc0c2bd,ivory,0,true)
}
export function panelLight(s,x,z,H=ceiling,w=.569,d=.57){
  s.post(x,z,w+.036,d+.036,H-.023,H-.009,0xd0d1cb,ivory,0,true)
  s.post(x,z,w,d,H-.043,H-.024,0xfffffa,snow,0,true)
  s.diffuser(x,z,H-.05,w,d,3.457,H-.116,.947)
}
export function vent(s,x,z,H=ceiling,r=.523){
  const {post}=s
  post(x,z,r+.051,r+.051,H-.066,H-.007,0xc4c4bb,ivory,0,true)
  post(x,z,r*.873,r*.873,H-.078,H-.056,0x666665,ash,0,true)
  for(let i=-4;i<=4;i++){
    post(x+i*r*.091,z,r*.025,r*.853,H-.088,H-.074,0xd0d0c7,ivory,0,true)
    post(x,z+i*r*.091,r*.842,r*.026,H-.084,H-.076,0x9a9a92,ivory,0,true)
  }
}
export function ac(s,x,z,a=0,H=ceiling){
  const t=room(s,x,z,a)
  t.post(0,0,1.343,.253,H-.556,H-.162,0xf2f3ef,snow,0,true)
  t.post(0,.131,1.284,.024,H-.536,H-.449,ink)
  t.post(0,.149,1.279,.042,H-.521,H-.498,0xb9bab7)
  t.post(-.524,.137,.108,.014,H-.407,H-.364,ash)
  t.post(.854,-.09,.104,.072,H-.483,H-.339,0xecebe2)
  let tail
  for(let i=0;i<10;i++){
    const p=t.q(.618+i*.027,.066,H-.391-.429*Math.sin(i*pi/9))
    if(tail)beam(t.k,tail,p,.012,.012,0x655d52)
    tail=p
  }
}
export function sensor(s,x,z,H=ceiling){
  column(s,x,z,.068,H-.072,H-.017,0xd9dbd4,8,.09,true)
  column(s,x,z,.041,H-.096,H-.072,0x8a8c85,8,.06,true)
  for(const j of signs)s.post(x+.361,z+j*.008,.015,.014,H-.063,H,0xb8a696)
}
