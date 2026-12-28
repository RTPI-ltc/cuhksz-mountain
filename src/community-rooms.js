// Reusable room-scale elements. Floor and ceiling heights are local to
// the actual storey, including the width and turn of each clear opening.
import {site,pi,signs} from './site.js'
import {edge,metal,frame} from './envelope.js'
import {lights} from './sports-fixtures.js'
import {beam,column} from './spatial.js'
export const room=(s,x,z,a=0,h=0)=>site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+h)
export const white=0xf5f3ea,ink=0x34343a,red=0xab3832,black=0x26252b
export function partition(s,panes,a,b,H,entries=[],stripe=true,h=2.443,mat=frame){
  const e=edge(s,a,b),l=e.l
  const band=typeof stripe==='number'?stripe-.954:0
  let start=0
  for(const [m,w,label,makeLeaves] of [...entries,[e.w,0,'']]){
    const x=m-w/2,r=m+w/2
    if(x>start+.06){
      const n=Math.max(1,Math.round((x-start)/(typeof stripe==='number'?.774:1.167)))
      lights(l,panes,[start,0],[x,0],n,.063,H-.035,.057,mat,false)
      e.bar(start,x,h-.04,h+.026,mat,.083,-.04)
      if(stripe){
        e.bar(start,x,.954+band,.987+band,red,.052,-.025)
        e.bar(start,x,.997+band,1.071+band,0xe9e7d9,.059,-.028)
        // Each decal must fit inside one pane with room for the
        // mullion, including sidelights beside a folded leaf.
        const half=Math.min(.262,(x-start)/n*.5-.139)
        if(half>.171)for(let i=0;i<n;i++){
          const u=start+(x-start)*(i+.5)/n
          e.sign(u-half,u+half,1.001+band,1.069+band,'逸夫書院   SHAW','',{fg:'#514d4a'},.042)
        }
      }
    }
    if(w===0)break
    l.post(m,0,w,.127,h-.04,h+.053,mat)
    if(H-h>.35)panes.push([l.q(x,0,h),l.q(r,0,h),l.q(r,0,H),l.q(x,0,H)])
    if(makeLeaves)makeLeaves(l,m,w,h)
    const count=makeLeaves?0:w>1.47?2:1
    for(let j=0;j<count;j++){
      const side=j?1:-1,u=m+side*w/2,d=w/count*.913
      for(const z of [0,-d])l.post(u,z,.064,.072,.036,h,mat)
      for(const y of [.02,h-.079])l.post(u,-d/2,.071,d,y,y+.071,mat)
      panes.push([l.q(u,-d,.047),l.q(u,0,.047),l.q(u,0,h-.064),l.q(u,-d,h-.064)])
      l.post(u,-d/2,.077,d,.942+band,.998+band,stripe?red:metal)
      for(const t of signs)l.post(u+t*.084,-d+.126,.024,.042,.749,1.388,metal)
      for(const y of [.761,1.359])l.post(u,-d+.126,.177,.042,y,y+.028,metal)
    }
    l.k.passage('Glazed doorway · '+(label||'gallery'),l.q(m,.466,.014),l.q(m,-.526,.014))
    if(label){
      const r=Math.min(1.17,w*.463)
      e.bar(m-r,m+r,h+.087,h+.473,0x51424d,.113,-.042)
      e.sign(m-r+.022,m+r-.022,h+.104,h+.454,label,'',{bg:'#51424d',fg:'#f8f5ed'},.088)
    }
    start=r
  }
  return e
}
export function ceiling(s,x,z,w,d,H,c=white,pitch=3.18,lattice=true){
  s.post(x,z,w,d,H,H+.109,c,c,0,true)
  const p=Math.round(w/.631),q=Math.round(d/.631)
  if(lattice){
    for(let i=1;i<p;i++)s.post(x+w*(i/p-.5),z,.015,d,H-.013,H+.006,0xb8b6b2)
    for(let i=1;i<q;i++)s.post(x,z+d*(i/q-.5),w,.013,H-.014,H+.006,0xb8b6b2)
  }
  const m=Math.max(1,Math.round(w/pitch)),n=Math.max(1,Math.round(d/pitch))
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const u=x+w*((i+.5)/m-.5),v=z+d*((j+.5)/n-.5)
    const W=lattice?.549:.171,D=lattice?1.166:.171
    s.post(u,v,W+.045,D+.045,H-.04,H+.008,0xa9a8a0)
    s.post(u,v,W,D,H-.047,H-.038,0xfffff1,white,0,true)
    s.diffuser(u,v,H-.054,W,D,pitch*1.266,H-.153,.959)
  }
}
export function piano(s,x,z,a=0,colour=black,{score=true,bench=.821,extension=0}={}){
  const f=room(s,x,z,a),{post}=f
  post(0,-.126,1.501,.331,.032,1.209,colour)
  post(0,-.061,1.562,.518,1.208,1.246,0x393032)
  post(0,.194+extension*.5,1.555,.383+extension,.633,.755,colour)
  if(extension)post(0,.148+extension*.5,1.453,extension+.093,.751,.784,colour)
  post(0,.068,1.463,.069,.729,.801,0xc39a5f)
  for(const m of signs){
    post(m*.701,.258+extension,.085,.095,.018,.75,colour)
    post(m*.694,.291+extension,.132,.15,.028,.123,colour)
    post(m*.719,.243+extension*.5,.095,.337+extension,.72,.827,colour)
  }
  for(let i=0;i<52;i++){
    const u=(i-25.5)*.0254
    post(u,.249+extension,.0242,.246,.749,.779,0xfff7e1)
    if(i<51&&![1,4].includes(i%7))post(u+.0127,.204+extension,.0136,.149,.778,.813,0x18171a)
  }
  post(0,.163,.762,.074,.852,.89,colour)
  if(score)for(const j of signs)post(.178*j,.108,.336,.025,.886,1.147,white)
  post(0,bench,.788,.364,.39,.491,colour)
  for(const j of signs)for(const t of signs)post(j*.318,bench-.004+.129*t,.05,.049,0,.411,colour)
}
export function percussion(s,x,z,a=0,lacquer=null){
  const f=room(s,x,z,a),{k,q,post}=f
  const d=(u,v,r,y,h)=>{
    column(f,u,v,.028,.025,y,metal,7)
    column(f,u,v,r,y,y+h,lacquer??0x873a24,12)
    for(const Y of [y,y+h])column(f,u,v,r+.008,Y-.016,Y+.015,metal,12)
    column(f,u,v,r-.017,y+h+.004,y+h+.019,0xe5ddc9,12)
  }
  for(const m of signs){
    d(m*.169,.281,.159,.666,.186)
    d(m*.489,-.016,.214,.396,.296)
    const u=m*.683
    column(f,u,.283,.013,.021,1.185,metal,6)
    column(f,u,.283,.285,1.143,1.166,0xdfae48,14,.068)
    for(const t of signs)beam(k,q(u,.283,.213),q(u+.15*t,.121,.03),.025,.025,metal)
  }
  d(.003,-.427,.171,.378,.056)
  const P=(i,v,r=.332)=>q(r*Math.sin(i*pi/8),v,.34+r*Math.cos(i*pi/8))
  for(let i=0;i<16;i++){
    k.quad(P(i,.084),P(i+1,.084),P(i+1,.503),P(i,.503),lacquer??0x813c28)
    k.triangle(P(i,.508),P(i+1,.508),q(0,.508,.34),ink)
    k.quad(P(i,.512),P(i+1,.512),P(i+1,.515,.311),P(i,.515,.311),metal)
  }
  post(0,.557,.045,.132,.022,.11,black)
}
export function picture(e,x,y,w,h,name,draw,d=.047){
  const {l:{q,k}}=e
  e.bar(x-w/2-.027,x+w/2+.027,y-h/2-.027,y+h/2+.027,0xa79478,.032,d-.041)
  k.art.illustration(name,768,384,draw)([q(x-w/2,d,y-h/2),q(x+w/2,d,y-h/2),
    q(x+w/2,d,y+h/2),q(x-w/2,d,y+h/2)])
}
