// Paint uses flat strips. Equipment, spectators and stands use solid geometry.
export function athletics(kit,items) {
  const {at,point,rect,oval,mid,dist,lift,cap,sides,block,box,quad,flush,cream,stone,dark}=kit
  const pi=Math.PI, white=0xfff5de, blue=0x327795, red=0xd34b32
  const signs=[-1,1]
  function court(x,z,a,h) {
    const loc=(u,v)=>point(x,z,u,v,a)
    const solid=(u,v,w,d,b,t,c,top=c)=>box(...loc(u,v),w,d,a,h+b,h+t,c,top)
    const patch=(u,v,w,d,c=white,y=.06)=>cap(rect(...loc(u,v),w,d,a),h+y,c)
    function arc(u,v,r,from=0,to=2*pi,n=20,w=.12,y=.068,c=white) {
      const p=(theta,radius)=>lift(loc(u+radius*Math.cos(theta),v+radius*Math.sin(theta)),h+y)
      for(let i=0;i<n;i++){
        const t=from+i*(to-from)/n,b=t+(to-from)/n
        quad(p(t,r),p(t,r+w),p(b,r+w),p(b,r),c)
      }
    }
    function outline(w,d,u=0,v=0,th=.13,y=.06){
      for(const s of signs){
        patch(u+w*s/2,v,th,d+th,white,y)
        patch(u,v+d*s/2,w-th,th,white,y)
      }
    }
    // Mesh threads sit in a vertical plane. This keeps a net cheaper than solid bars.
    function net(u,r,low,high,cols,rows,c=dark){
      const q=(v,y)=>lift(loc(u,v),h+y)
      for(let i=0;i<=cols;i++){
        const v=2*r*i/cols-r
        quad(q(v,low),q(v+.023,low),q(v+.023,high),q(v,high),c)
      }
      for(let i=0;i<=rows;i++){
        const b=low+(high-low)*i/rows,t=b+(i===rows?.055:.024)
        quad(q(-r,b),q(r,b),q(r,t),q(-r,t),i===rows?white:c)
      }
    }
    function athlete(u,v,c,run=false) {
      const skin=0xb77d5d
      for(const s of signs){
        solid(u+.11*s,v+s*.115,.15,.16,0,.77,dark)
        solid(u+s*.11+.035,v+s*.115,.26,.17,0,.11,white)
        solid(u+s*(run?.18:.05),v+s*.26,.13,.125,run?.94:.8,1.35,skin)
      }
      solid(u,v,.35,.45,.72,.91,dark)
      solid(u,v,.34,.44,.91,1.39,c)
      solid(u,v,.29,.29,1.39,1.65,skin)
      solid(u,v,.31,.31,1.65,1.75,0x393333)
    }
    function tennis(w,d,volley=false) {
      const length=Math.min(w*.935,volley?18:23.77)
      const width=Math.min(d*.902,volley?9:10.97)
      patch(0,0,length,width,volley?0xe0af70:0x307da0,.018)
      outline(length,width)
      const line=length*(volley?3/18:6.4/23.77)
      for(const s of signs){
        if(!volley)patch(0,s*width*.375,length,.105)
        patch(s*line,0,.11,width*(volley?1:.75))
        solid(0,s*(width/2+.37),.11,.11,0,volley?2.55:1.14,dark)
        if(!volley)patch(s*(length/2-.21),0,.42,.11)
      }
      if(!volley)patch(0,0,line*2,.11)
      net(0,width/2+.37,volley?1.43:.04,volley?2.43:1.02,29,4)
    }
    function basketball(w,d){
      const L=Math.min(28,w*.92),W=Math.min(15,d*.94)
      const k=Math.min(L/28,W/15),r=6.75*k,dy=6.56*k,t=Math.asin(dy/r)
      outline(L,W)
      patch(0,0,.12,W)
      arc(0,0,1.8*k)
      for(const s of signs){
        const base=s*L/2,hoop=base-s*1.575*k
        patch(base-s*2.9*k,0,5.8*k,4.9*k,0xa65149,.02)
        outline(5.8*k,4.9*k,base-s*2.9*k,0,.11,.052)
        arc(base-s*5.8*k,0,1.8*k,0,2*pi,16)
        const center=s>0?pi:0
        arc(hoop,0,r,center-t,center+t,18)
        const gap=(1.575+Math.sqrt(6.75**2-6.56**2))*k
        for(const j of signs)patch(base-s*gap/2,dy*j,gap,.12)
        const post=base+s*.48,back=hoop+s*.365
        solid(post,0,.21,.24,0,3.37,blue)
        solid((post+back)/2,0,Math.abs(post-back),.16,3.22,3.4,blue)
        solid(back,0,.11,1.8,2.9,3.95,white)
        solid(back-s*.07,0,.045,.6,3.09,3.53,dark)
        solid(back-s*.101,0,.025,.5,3.15,3.48,cream)
        solid(hoop+s*.3,0,.19,.09,3,3.06,red)
        arc(hoop,0,.214,0,2*pi,10,.062,3.05,red)
        for(const j of signs)solid(hoop,j*.2,.03,.03,2.67,3.05,cream)
      }
    }
    function football(w,d,main=false) {
      const L=Math.min(104,w),W=Math.min(66,d),k=Math.min(L/104,W/66)
      for(let i=-5;i<=5;i++)patch(i*L/11,0,L/11,W,i%2?0x5d9e50:0x68aa5b,.033)
      outline(L,W,0,0,.21,.093)
      patch(0,0,.2,W,white,.093)
      arc(0,0,9.15*k,0,pi*2,32,.19,.099)
      for(const s of [-1,0,1])cap(oval(...loc(s*(L/2-11*k),0),.24,.24,a,10),h+.098,white)
      for(const s of signs) {
        const end=L/2*s
        for(const [l,b] of [[16.5,40.3],[5.5,18.3]]){
          patch(end-s*l*k,0,.18,b*k,white,.09)
          for(const j of signs)patch(end-s*l*k/2,j*b*k/2,l*k,.18,white,.09)
        }
        const theta=s>0?pi:0
        arc(end-s*11*k,0,9.15*k,theta-.926,theta+.926,12,.17,.098)
        const half=k<.6?1.5:3.66,top=k<.6?2:2.44,depth=k<.6?1:1.92
        for(const j of signs){
          solid(end,j*half,.14,.14,0,top,white)
          solid(end+s*depth,j*half,.075,.075,0,top,cream)
          solid(end+s*depth/2,j*half,depth,.086,top-.08,top,cream)
          if(main){
            solid(end,j*W/2,.08,.08,0,1.6,white)
            solid(end+.32,j*W/2,.6,.05,1.16,1.58,0xf0bf4b)
          }
        }
        solid(end,0,.15,2*half+.14,top,top+.14,white)
        net(end+s*depth,half,.05,top,18,6,cream)
      }
    }
    function stadium(){
      function loop(r){
        const ps=[]
        for(const s of signs)for(let i=0;i<=32;i++){
          const t=(.5-i/32)*pi
          ps.push(loc(s*(42+r*Math.cos(t)),s*r*Math.sin(t)))
        }
        return ps
      }
      block(loop(47.5),h-1,h,0xab6248,0xd05e44)
      for(let k=0;k<=8;k++){
        const r=36.5+1.22*k
        sides(loop(r),h+.038,h+.038,0xf2d4ba,loop(r+.13))
        if(k<8)patch(-41+k*7.64,-37.17-k*1.22,.19,1.2,white,.047)
      }
      patch(42,41.42,.23,9.9)
      for(let i=-4;i<=4;i++)patch(i*8.7,41.42,.14,1.22)
      cap(loop(36.42),h+.015,0x5b9c55)
      football(104,66,true)
      // The sports hall starts at v=-60.4. Keep a passage behind the terraces.
      for(let j=0;j<6;j++){
        const v=-49-j,top=.39*(j+1)
        solid(0,v,76,1,-.75,top,stone,cream)
        for(const section of [-3,-1,1,3])
          solid(section*9.46,v-.15,17.15,.46,top,top+.23,j%3===0?0x568597:0x386e86)
      }
      for(const s of signs){
        for(const j of signs) {
          const u=54*s,v=46*j
          solid(u,v,.49,.49,-2,20,stone)
          solid(u,v,4.8,.6,20,22,dark)
          for(let k=-2;k<=2;k++)for(let l=0;l<2;l++)
            solid(u+k*.91,v-j*.34,.8,.19,20.18+l*.9,20.93+l*.9,white)
        }
        for(const [u,v] of [[44,1],[23,-14],[15,15],[2,-4],[-7,8]])
          athlete(u*s,v*s,s>0?blue:red,true)
      }
      for(const [u,v] of [[-9,37.1],[-14,38.4],[-21,39.6],[28,-40.8],[31,-42.1]])
        athlete(u,v,u<0?0xf1b331:white,true)
    }
    return {stadium,tennis,basketball,football,athlete}
  }
  for(const p of items.filter(p=>p.kind==='pitch')){
    const pts=p.pts
    if(p.type==='track'){
      court(177,477,.724,at(...mid(pts))+.27).stadium()
      continue
    }
    const samples=pts.flatMap((v,i)=>[v,mid([v,pts[(i+1)%pts.length]])])
    const heights=[...samples,mid(pts)].map(q=>at(...q))
    const h=Math.max(...heights)+.17
    const color=p.type==='tennis'?0x48979b:p.type==='basketball'?0xc6745f:0x64a077
    block(pts,Math.min(...heights)-.55,h,stone,color)
    if(!p.type)continue
    // Some mapped polygons cover several courts. Partition those into playing bays.
    let bays=[pts]
    if(p.osmId===1136229455)bays=[[0,1,4,5],[1,2,3,4]].map(ii=>ii.map(i=>pts[i]))
    if(p.osmId===1136229454)bays=[[pts[0],pts[2],pts[3],pts[4]]]
    for(const bay of bays){
      if(bay.length!==4)continue
      const dimensions=[0,1].map(i=>(dist(bay[i],bay[i+1])+dist(bay[i+2],bay[(i+3)%4]))/2)
      const [nw,nd]=p.osmId===544137309?[2,2]:p.osmId===544137307||p.osmId===1462059173?[3,1]:
        p.type==='volleyball'?[3,1]:[1,1]
      const first=dimensions[0]>=dimensions[1]?0:1
      const width=dimensions[first]/nw,depth=dimensions[1-first]/nd
      const A=mid([bay[first],bay[(first+3)%4]]),B=mid([bay[first+1],bay[first+2]])
      const a=Math.atan2(B[1]-A[1],B[0]-A[0])
      for(let i=0;i<nw;i++)for(let j=0;j<nd;j++){
        const center=point(...mid(bay),width*(i-(nw-1)/2),depth*(j-(nd-1)/2),a)
        const c=court(...center,a+(width<depth?pi/2:0),h)
        const w=Math.max(width,depth),d=Math.min(width,depth)
        // The eastern upper court is tapered. Keep both support poles on the slab.
        if(p.type==='basketball')c.basketball(w,p.osmId===1280431230?d*.95:d)
        if(p.type==='tennis'||p.type==='volleyball')c.tennis(w,d,p.type==='volleyball')
        if(p.type==='soccer')c.football(w*.93,d*.93)
        if(p.zone!=='context' && ['tennis','basketball'].includes(p.type))
          for(const s of signs)c.athlete(s*7,s*1.4,s>0?red:white)
      }
    }
  }
  flush('Sport · running track and courts')
}
