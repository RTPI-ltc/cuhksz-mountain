// Architectural details in the local coordinates of an exterior wall.
// On clockwise footprints the outward normal is local +v.
import {pi,rectCorners,site} from './site.js'

export const metal=0x858b90, concrete=0xc6c6c1, frame=0x363c40, milk=0xeeeae3
export const shades=[0xe8eef4,0xccdfed,0xf4f3ef,0xb6ccdc,0xc8d4d6,0xd5dde3,0xe2ebe8,0xbbc6ca,0xf5f6f7]
// Bounds of the backing plate of edge.door, in facade coordinates. Keep
// the sill, jambs and transom covering 1 cm of the neighbouring glazing.
function doorCut(x,width,height=3.2,lo=0){
  return [x-width*.5-.12,x+width*.5+.12,lo+.01,lo+height+.17]
}

// Cut all parts of a curtain wall at the same jambs. A bay crossing a
// lintel keeps the glass above the door, with the same mullion spacing.
function outside(openings,draw,a,b,c,d,args,start=0){
  if(b-a<.004||d-c<.004)return
  for(let i=start;i<openings.length;i++){
    const [x,X,y,Y]=openings[i]
    if(b<=x||a>=X||d<=y||c>=Y)continue
    if(a<x)outside(openings,draw,a,x,c,d,args,i+1)
    if(b>X)outside(openings,draw,X,b,c,d,args,i+1)
    if(c<y)outside(openings,draw,Math.max(a,x),Math.min(b,X),c,y,args,i+1)
    if(d>Y)outside(openings,draw,Math.max(a,x),Math.min(b,X),Y,d,args,i+1)
    return
  }
  draw(a,b,c,d,...args)
}

export function edge(s,a,b){
  const {k}=s
  const yaw=Math.atan2(b[1]-a[1],b[0]-a[0]),w=k.dist(a,b)
  const P=s.p(...a),l=site(k,[...P,s.angle+yaw],s.y(...a))
  const panel=(x,X,lo,hi,c,d=.025,tint=0xffffff)=>{
    if(X-x<.004||hi-lo<.004)return
    l.panel([x,d],[X,d],lo,hi,c,tint)
  }
  const bar=(x,X,lo,hi,c,depth=.34,offset=.0,top=c,soffit=false)=>
    l.post((x+X)*.5,offset+depth*.5,X-x,depth,lo,hi,c,top,0,soffit)
  const sign=(x,X,lo,hi,text,sub='',options={},d=.14)=>
    l.sign([x,d],[X,d],lo,hi,text,sub,options)
  function pane(x,X,lo,hi,tint=0xffffff,d=.065,bays=1,rows=1,finish='glass'){
    if(X-x<.001||hi-lo<.001)return
    k.art.skin(finish,[l.q(x,d,lo),l.q(X,d,lo),l.q(X,d,hi),l.q(x,d,hi)],bays,rows,tint)
  }
  // A curtain wall has its own spandrel rhythm and structural posts, distinct
  // from the painted or stone surface behind it.
  function curtain(lo,hi,rows=2,size=1.67,{left=0,right=w,d=.065,fins=.095,
      trim=0xc0beb8,band=.19,light=1,step=1,opaque=false,openings=[]}={}){
    const clip=draw=>openings.length?(a,b,c,d,...args)=>outside(openings,draw,a,b,c,d,args):draw
    const glass=clip(pane),plate=clip(panel),post=clip(bar)
    const n=Math.max(1,Math.round((right-left)/size)),dx=(right-left)/n,dy=(hi-lo)/rows
    // Move the nearest mullion onto the jamb where cutting the regular
    // module would leave a thin strip of glass. Keep the end posts fixed.
    const grid=Array.from({length:n+1},(_,i)=>left+i*dx)
    for(const [a,b] of openings)for(const x of [a,b]){
      const i=Math.round((x-left)/dx)
      if(i>0&&i<n&&Math.abs(grid[i]-x)<Math.min(.62,.34*dx))grid[i]=x
    }
    for(let j=0;j<rows;j++){
      const y=lo+j*dy
      for(let i=0;i<n;i++){
        const val=shades[(i*7+j+Math.floor(i/4))%shades.length]
        const tint=light===1?val:light===0?0x9caebc:0xe8eff4
        glass(grid[i],grid[i+1],y,y+dy,tint,d+((i+j)%3)*.003)
        if(opaque&&(i*3+j*7)%13===1)
          plate(grid[i],grid[i+1],y+dy*.6,y+dy,0x88969c,d+.024)
      }
      if(band>0)plate(left,right,y,y+band,trim,d+.035)
    }
    if(!fins)return
    for(let i=0;i<=n;i+=step){
      const x=grid[i],end=i===0||i===n
      const a=end?.11:fins<.16?.036:.067
      if(fins>.16)post(x-a,x+a,lo,hi,trim,fins,d-.028)
      else plate(x-a,x+a,lo,hi,trim,d+fins)
    }
  }
  function reveal(x,X,y,Y,dep=.3,tint=0xffffff,m=0x9a948b,div=1,d=.065,finish='glass'){
    if(finish==='glass')pane(x,X,y,Y,tint,d,div)
    else panel(x,X,y,Y,finish,d,tint)
    const q=l.q
    for(const t of [x,X])k.quad(q(t,d-.03,y),q(t,d+dep,y),q(t,d+dep,Y),q(t,d-.03,Y),m)
    for(const [t,c] of [[Y,0x454344],[y,0xabaaa6]])k.quad(q(x,d,t),q(X,d,t),q(X,d+dep,t),q(x,d+dep,t),c)
    const rim=.066
    panel(x-rim,x,y,Y,m,d+dep)
    panel(X,X+rim,y,Y,m,d+dep)
    panel(x-rim,X+rim,Y,Y+rim,m,d+dep)
    panel(x-rim,X+rim,y-rim,y,metal,d+dep)
  }
  function windows(lo,hi,rows,{bay=2.54,width=.46,height=.59,sill=.214,margin=0,dep=.12,
      trim=0x716b63,div=1,relief=true,blinds=false,lintel=false,face=0,openings=[]}={}){
    const n=Math.max(1,Math.round((w-2*margin)/bay)),step=(w-2*margin)/n
    const dy=(hi-lo)/rows
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      const x=margin+(i+.5)*step,r=step*width*.5
      const y=lo+dy*(j+sill),Y=y+dy*height
      // An individual punched window must fit entirely within a clear bay.
      if(openings.some(([a,b,c,d])=>x+r>a&&x-r<b&&Y>c&&y<d))continue
      const tint=shades[(i*3+Math.floor(i/2)+j*2)%shades.length]
      // face is the outward distance of the outermost cladding layer.
      if(relief)reveal(x-r,x+r,y,Y,dep,tint,trim,div,face+.065)
      else{
        panel(x-r-.07,x+r+.07,y-.08,Y+.09,trim,face+.06)
        pane(x-r,x+r,y,Y,tint,face+.091,div)
      }
      if(blinds&&(i*3+j*13)%8===1)panel(x-r,x+r,Y-(.3+(j%3)*.18)*dy*height,Y,0x98a3a3,face+.128)
      if(lintel)bar(x-r-.08,x+r+.08,Y,Y+.122,trim,dep+.16,face+.04)
    }
  }
  function door(x,width,height=3.2,lo=0,leaves=4,d=.26,hood=true){
    const a=x-width/2,b=x+width/2
    k.threshold(l.q(x,d,lo),l.angle,width)
    panel(a-.13,b+.13,lo,lo+height+.18,frame,d-.03)
    for(let j=0;j<leaves;j++){
      const X=a+(b-a)*j/leaves,D=(b-a)/leaves
      pane(X+.046,X+D-.046,lo+.06,lo+height,0xc4cbd0,d,1,1,'portal')
      const t=X+(j%2?.17:D-.17)
      bar(t-.031,t+.031,lo+.83,lo+1.67,0xcdc6af,.106,d)
    }
    panel(a,b,lo+height-.52,lo+height-.425,metal,d+.026)
    if(hood)bar(a-.46,b+.46,lo+height+.22,lo+height+.4,metal,1.82,d-.12,concrete,true)
  }
  return {a,b,l,w,yaw,panel,bar,pane,sign,curtain,reveal,windows,door,doorCut}
}

export function shell(s,poly,b,t,skin,roof=0xa5a5a1,tint=0xffffff,soffit=false){
  const P=s.k.ring(poly)
  s.base(P,b,t,typeof skin==='string'?0x9a9691:skin,typeof roof==='string'?0x8d9089:roof,soffit)
  if(typeof roof==='string')s.fill(P,roof,t+.014)
  const edges=P.map((a,j)=>edge(s,a,P[(j+1)%P.length]))
  if(typeof skin==='string')for(const e of edges)e.panel(0,e.w,b,t,skin,.019,tint)
  return edges
}
export function volume(s,u,v,w,d,lo,hi,skin,roof,tint,soffit){
  return shell(s,rectCorners(u,v,w,d),lo,hi,skin,roof,tint,soffit)
}
export function parapet(s,P,h,c=concrete,width=.32,high=.615){
  const {k}=s
  for(let j=0;j<P.length;j++){
    const a=s.p(...P[j]),b=s.p(...P[(j+1)%P.length])
    if(k.dist(a,b)<.01)continue
    const y=s.y(...P[j])
    k.line(a,b,width,y+h-.14,y+h+high,c)
  }
}
export function roofPlant(s,u,v,w,d,y,r=3){
  s.post(u,v,w,d,y,y+1.55,0xb4b3a8,0xcacac3)
  const f=edge(s,[u-w*.5,v+d*.5],[u+w*.5,v+d*.5])
  f.panel(.28,w-.28,y+.17,y+1.34,'screen',.048,0xc5cccf)
  for(let j=0;j<r;j++){
    const x=u+w*((j+.5)/r-.5),w2=Math.min(w/(r*2.8),d*.328)
    s.base(Array.from({length:12},(_,i)=>[x+w2*Math.cos(i*pi/6),v+w2*Math.sin(i*pi/6)]),y+1.54,y+1.74,metal,frame)
    for(let a=0;a<3;a++)s.post(x,v,w2*1.77,.073,y+1.74,y+1.81,metal,metal,a*pi/3)
  }
}
