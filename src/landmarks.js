// The two buildings enclose the sunken plaza. Horizontal dimensions below are
// local metres. Floor heights and details are approximations from site photos.
export function drawLandmark(p, kit) {
  const library = p.osmId === 544063811
  if (!library && p.osmId !== 556004687) return false
  const {at, point, mid, dist, lift, ring, block, box, line, quad, cream, stone, brass} = kit
  const y = at(...mid(p.pts))
  const frames = 0x383f48, zinc = 0x656469, roof = 0xc3c4c0
  const panes = [0x557887, 0x3d5663, 0x77949e, 0x546e7e, 0x577583, 0x354f5e]
  const mix = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]
  const shape = (pts,lo,hi,c,top=c,soffit=false) => block(ring(pts),y+lo,y+hi,c,top,soffit)
  const beam = (a,b,w,lo,hi,c) => line(a,b,w,y+lo,y+hi,c)
  const post = (p,w,d,ang,lo,hi,c) => box(...p,w,d,ang,y+lo,y+hi,c)
  // The positive transverse axis points away from a clockwise perimeter.
  function edge(a,b) {
    const l=dist(a,b), angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    const loc=(u,v)=>point(...a,u,v,angle)
    const sheet=(s,t,lo,hi,c,v=.065)=>{
      const A=loc(s,v),B=loc(t,v)
      quad(lift(A,y+lo),lift(B,y+lo),lift(B,y+hi),lift(A,y+hi),c)
    }
    return {l,angle,loc,sheet}
  }
  function windows(a,b,lo,hi,n,style,step) {
    const {l,angle,loc,sheet}=edge(a,b)
    if(l<1.35)return
    const full=style==='glass'||style==='timber'
    const count=Math.max(1,Math.round(l/step)), w=l/count, h=(hi-lo)/n
    for(let j=0;j<n;j++){
      const sill=lo+j*h, bottom=sill+h*(full?.025:.2), top=sill+h*(full?.96:.77)
      if(full)sheet(0,l,sill,sill+.19,frames)
      for(let i=0;i<count;i++){
        const left=i*w, right=left+w
        const color=panes[(i*3+j*5+count+i%5)%panes.length]
        if(full){
          sheet(left+.045,right-.045,bottom,top,color)
          sheet(left+.045,right-.045,top-.42,top,0x405566,.081)
          sheet(left+.045,right-.045,bottom+.32,bottom+.42,0x7a9197,.085)
        }else{
          const gap=w*(style==='brick'?.235:.165)
          const s=left+gap,t=right-gap
          sheet(s-.12,t+.12,bottom-.1,top+.11,0x373d42)
          sheet(s,t,bottom,top,color,.085)
          sheet(s,s+.14,bottom,top,style==='brick'?0x939392:0xba7844,.11)
          if(style==='metal')sheet(s,t,bottom+.36,bottom+.47,frames,.12)
          if(style==='metal')sheet((s+t)/2-.046,(s+t)/2+.046,bottom,top,0x343b44,.12)
        }
      }
    }
    if(full)for(let i=0;i<=count;i++){
      if(style==='timber')post(loc(w*i,.245),.17,.55,angle,lo,hi,brass)
      else sheet(w*i-.07,w*i+.07,lo,hi,0xbbb9b1,.115)
    }
  }
  function rim(pts,lo,hi,c,w=.34){
    pts.forEach((a,i)=>beam(a,pts[(i+1)%pts.length],w,lo,hi,c))
  }
  function curve(a,b,c,num) {
    return Array.from({length:num},(_,i)=>{
      const t=(i+1)/num
      return mix(mix(a,b,t),mix(b,c,t),t)
    })
  }

  if(library) {
    // Separate the glazed podium from the reading rooms, keeping the front
    // edge just inside the reservoir of the reflecting pool.
    const lower=ring([[496,-81],[514,-88],[526,-87],[529,-98],[529,-128],
      [553,-128],[552,-123],[563,-126],[575,-131],[574,-117],[564,-110],
      [554,-105],[561,-97],[566.53,-91],[566.53,-62.6],[546,-62.6],
      [539,-61],[523,-58],[513,-59]])
    shape(lower,-3,14.1,0x606064,0xaaa89f)
    for(let i=0;i<lower.length;i++){
      const a=lower[i],b=lower[(i+1)%lower.length]
      const broad=a[0]>566 && b[0]>566 && dist(a,b)>24
      const doors=a[1]===-62.6 && b[1]===-62.6
      const wall=a[1]<-105 && b[1]<-105
      windows(a,b,-.88,14.08,3,doors?'glass':wall?'brick':'timber',broad?1.29:doors?1.68:wall?2.5:1.95)
    }
    rim(lower,13.83,14.14,0x94918a)
    const upper=ring([[482,-85],[500,-102],[515,-88],[515,-85],
      ...curve([515,-85],[535,-87],[554,-105],5),[562,-97],[567,-91],[567,-62],
      [554,-62],...curve([554,-62],[544,-63],[536,-53],4),
      [527,-43],[523,-38],[516,-45],[487,-77]])
    shape(upper,14.1,28.1,zinc,roof,true)
    rim(upper,14.05,14.38,frames)
    rim(upper,27.88,28.55,0x77777b,.48)
    for(let i=0;i<upper.length;i++){
      const a=upper[i],b=upper[(i+1)%upper.length]
      const end=a[0]===567 && b[0]===567
      const view=Math.max(a[1],b[1])<=-85 && Math.min(a[0],b[0])<490
      windows(a,b,14.32,27.6,3,view?'glass':'metal',end?2.07:2.34)
      if(end||view){
        // Raised ends bring daylight down into the tall reading rooms.
        const {loc,l}=edge(a,b)
        const A=loc(0,-13),B=loc(l,-13)
        const A0=lift(A,y+28.12),B0=lift(B,y+28.12)
        const aa=lift(a,y+30.9),bb=lift(b,y+30.9)
        quad(A0,B0,bb,aa,roof)
        quad(lift(a,y+28),lift(b,y+28),bb,aa,zinc)
        quad(lift(a,y+28.04),A0,lift(A,y+28.17),aa,zinc)
        quad(B0,lift(b,y+28.04),bb,lift(B,y+28.17),zinc)
        beam(a,b,.47,30.79,31.05,0x919395)
      }
    }
    // The light monitor folds above the stacks. Its glazed faces meet along
    // a raised spine and have narrow aluminium glazing bars.
    const monitor=[[511,-68],[520,-70],[530,-76],[540,-84],[550,-88]]
    for(let i=1;i<monitor.length;i++){
      const a=monitor[i-1],b=monitor[i]
      const q=(v,t,h)=>{const [x,z]=mix(a,b,t);return [x,y+h,z+v]}
      for(const s of [-1,1]){
        quad(q(5*s,0,28),q(5*s,1,28),q(5*s,1,29.35),q(5*s,0,29.35),0x72787b)
        quad(q(5*s,0,29.35),q(5*s,1,29.35),q(0,1,30.5),q(0,0,30.5),0x8aabb8)
        for(let t=0;t<1;t+=.2)
          quad(q(5*s,t,29.4),q(5*s,t+.02,29.4),q(0,t+.02,30.56),q(0,t,30.56),cream)
        for(const t of [0,1])if((i===1&&!t)||(i===monitor.length-1&&t))
          quad(q(0,t,28),q(5*s,t,28),q(5*s,t,29.35),q(0,t,30.5),0x7e888b)
      }
    }
    // A narrow colonnade and a glass lobby occupy the overhang at the bridge.
    const porch=ring([[514,-60],[516,-45],[523,-38],[527,-43],[538,-55],[542,-62]])
    shape(porch,-3,9.98,frames,0xbcb7aa)
    for(let i=0;i<porch.length;i++)windows(porch[i],porch[(i+1)%porch.length],0,9.93,2,'timber',1.72)
    for(const q of [[492,-85],[501,-77],[508,-67],[517,-57],[523,-42]])
      post(q,1.08,1.08,.72,-3,14.17,cream)
    // Entrance terrace, four double doors, cantilevered canopy and stair rails.
    post([554,-60.1],21.6,5.15,0,-2,3.37,0xbab7ae)
    post([554,-60.5],20.9,4.47,0,7.72,8.18,0xa08f79)
    for(const x of [544.6,563.4])post([x,-58.77],.29,.29,0,3.36,7.8,frames)
    for(let j=-4;j<=4;j++){
      const x=554+j*1.78
      post([x,-62.27],.11,.16,0,3.36,7.73,frames)
      if(j===4)continue
      post([x+.89,-62.43],1.64,.12,0,3.39,7.07,j%3?0x324b57:0x95765a)
      post([x+.89,-62.3],.088,.12,0,3.35,7.1,0xc3b8a8)
      post([x+.74,-62.18],.08,.15,0,4.54,5.3,brass)
    }
    for(let i=0;i<22;i++)post([554,-57.3+i*.485],21.6,.491,0,-2,3.37-i*.197,i%3?0xb9b6ac:0xc7c4bc)
    for(const x of [543.58,550.5,557.5,564.42]){
      for(let i=0;i<=21;i+=3)post([x,-57.3+i*.485],.088,.088,0,3.32-i*.197,4.35-i*.197,frames)
      for(const h of [.58,.96]){
        const pt=(t,k)=>[x,y+3.37+h-.197*t+k,-57.3+t*.485]
        quad(pt(0,0),pt(21,0),pt(21,.09),pt(0,.09),frames)
      }
    }
  } else {
    // Local axes follow the edges of the plaza. The lower two levels recede
    // under the reading terraces and leave a three-storey portal facing south.
    const a=-.818, pos=(u,v)=>point(410.8,-6,u,v,a)
    const slab=(x1,z1,x2,z2,lo,hi,c,top=c,bottom=false)=>
      box(...pos((x1+x2)/2,(z1+z2)/2),x2-x1,z2-z1,a,y+lo,y+hi,c,top,bottom)
    const brick=0x858687, red=0x984532
    const wing=(pts,lo,hi,n,style='brick')=>{
      const P=ring(pts.map(t=>pos(...t)))
      shape(P,lo,hi,brick,roof,true)
      for(let i=0;i<P.length;i++)windows(P[i],P[(i+1)%P.length],Math.max(0,lo),hi-.17,n,style,2.35)
      rim(P,hi-.1,hi+.42,0xa7a59f)
    }
    // The principal side and back bars surround two smaller light courts.
    wing([[0,0],[3.1,69.6],[15.4,65.9],[15.4,0]],-3,24,6)
    wing([[15.4,0],[15.4,12],[49,12],[49,0]],-3,23.94,6)
    wing([[34,12],[34,46],[47.8,46],[48.8,12]],-3,23.98,6)
    wing([[15.4,46],[15.4,65.9],[26.4,62.7],[33.4,60.6],[47.6,60.7],[47.8,46]],15.65,24.02,2)
    slab(15.4,12,34,46,-3,8.05,frames,0xbcafa0)
    slab(15.4,25,34,33,8.05,23.9,red,roof)
    slab(15.4,14,34,18,8.05,17.37,red)
    slab(16,18,33,24,8.05,8.35,0x728b57)
    slab(16,34,33,45,8.05,8.35,0x829361)
    slab(15.4,46,47.6,50,-3,8.1,frames,stone)
    windows(pos(15.4,50),pos(47.6,50),0,8.1,2,'glass',1.8)
    for(let j=0;j<26;j++)slab(18,50+j*.4,31,50.41+j*.4,-2,5.26-.206*j,0xbdbab1)
    slab(17.2,48,31.6,50,4.9,5.29,stone)
    for(let i=0;i<4;i++)slab(33.4+i*4.31,59.3,34+i*4.31,59.9,-2,15.7,cream)
    slab(33,49,47.7,60.7,7.4,8.6,0xb89972,cream,true)
    for(let i=0;i<25;i++)slab(33.5+i*.57,59.98,33.65+i*.57,60.45,8.6,15.65,brass)
    for(let j=0;j<4;j++)slab(15.2,46+j*4.2,15.65,46.65+j*4.2,0,15.6,red)
    for(let i=0;i<26;i++)slab(15.4+i*.7,32.98,15.58+i*.7,33.36,8.05,23.9,0xb7684d)
    slab(35,14,45,18,23.98,24.79,stone,0x9ea9aa)
  }
  return true
}
