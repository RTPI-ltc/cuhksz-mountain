import {districtSport,stadiumIds} from './surroundings.js'
import {upperSports,meshFence} from './upper-sports.js'
import {column} from './spatial.js'
import {site,lowerGrid} from './site.js'
import {basket,athlete as player} from './sideline.js'
// Paint uses flat strips. Equipment, spectators and stands use solid geometry.
export function athletics(kit,items) {
  const {at,point,rect,oval,mid,dist,lift,cap,sides,block,box,quad,flush,cream,stone,dark}=kit
  kit.art.area('Campus athletics')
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
    function outline(w,d,u=0,v=0,th=.13,y=.06,c=white){
      for(const s of signs){
        patch(u+w*s/2,v,th,d+th,c,y)
        patch(u,v+d*s/2,w-th,th,c,y)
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
    const slab=site(kit,[x,z,a],h)
    const athlete=(u,v,c,run=false)=>player(slab,u,v,c,run)
    // All courts share one open weave. Make the headband, strap and
    // hardware visible from both sides. ITF Rules of Tennis 2026, rule 1.
    function tennisNet(width,d){
      const r=Math.min(width*.5+.914,d*.5-.124),beam=0x324843,metal=0x7e8584
      const top=v=>.018+.914+.156*(v/r)**2
      const q=(v,y,u=0)=>lift(loc(u,v),h+y)
      for(const s of signs){
        solid(0,s*r,.103,.101,.005,1.112,beam,metal)
        solid(0,s*r,.18,.182,.002,.048,beam)
        solid(0,s*(r-.035),.134,.102,.277,.313,metal)
        solid(.061,s*r,.069,.053,.699,.819,metal)
      }
      for(let i=-8;i<8;i++){
        const v=i*r/8,V=(i+1)*r/8,A=top(v),B=top(V)
        const uv=(t,b)=>[t/.72,b/.72]
        kit.art.put('racquetNet',[q(v,.045),q(V,.045),q(V,B-.062),q(v,A-.062)],
          [uv(v,0),uv(V,0),uv(V,B-.096),uv(v,A-.096)])
        quad(q(v,.033),q(V,.033),q(V,.054),q(v,.054),dark)
        quad(q(v,A-.071),q(V,B-.071),q(V,B),q(v,A),white)
        quad(q(v,A,-.012),q(V,B,-.012),q(V,B,.012),q(v,A,.012),white)
      }
      solid(0,0,.028,.05,.023,.938,0xf2ede2)
    }
    function tennis(w,d,volley=false,tone=0x307da0) {
      const length=Math.min(w*.935,volley?18:23.77)
      const width=Math.min(d*.902,volley?9:10.97)
      patch(0,0,length,width,volley?0xe0af70:tone,.018)
      outline(length,width,0,0,volley?.079:.057,.035)
      const line=length*(volley?3/18:6.4/23.77)
      for(const s of signs){
        if(!volley)patch(0,s*width*.375,length,.05,white,.035)
        patch(s*line,0,volley?.069:.05,width*(volley?1:.75),white,.035)
        if(volley)solid(0,s*(width/2+.37),.11,.11,0,2.55,dark)
        else patch(s*(length/2-.061),0,.109,.051,white,.035)
      }
      if(volley)net(0,width/2+.37,1.43,2.43,29,4)
      else {
        patch(0,0,line*2,.05,white,.035)
        tennisNet(width,d)
      }
    }
    function basketball(w,d,paint=false,lane=0xa65149,publicCourt=false,shaw=false){
      const L=Math.min(28,w*.92),W=Math.min(15,d*.94)
      const k=Math.min(L/28,W/15),r=6.75*k,dy=6.56*k,t=Math.asin(dy/r)
      const stroke=publicCourt?.057:.12
      outline(L,W,0,0,publicCourt?stroke:.13)
      patch(0,0,stroke,W)
      if(paint)cap(oval(...loc(0,0),1.8*k,1.8*k,a,24),h+.024,0xb94542)
      arc(0,0,1.8*k,0,2*pi,40,publicCourt?stroke:.084)
      for(const s of signs){
        const base=s*L/2,hoop=base-s*1.575*k
        if(publicCourt)slab.patch(base-s*2.9*k,0,5.8*k,4.9*k,'acrylicCourt',.02,lane)
        else patch(base-s*2.9*k,0,5.8*k,4.9*k,lane,.02)
        outline(5.8*k,4.9*k,base-s*2.9*k,0,publicCourt?stroke:.11,.052)
        arc(base-s*5.8*k,0,1.8*k,s>0?pi/2:-pi/2,s>0?pi*1.5:pi/2,22,publicCourt?stroke:.083)
        arc(hoop,0,1.243*k,s>0?pi/2:-pi/2,s>0?pi*1.5:pi/2,19,.062)
        const center=s>0?pi:0
        arc(hoop,0,r,center-t,center+t,48,publicCourt?stroke:.089)
        const gap=(1.575+Math.sqrt(6.75**2-6.56**2))*k
        for(const j of signs)patch(base-s*gap/2,dy*j,gap,stroke)
        basket(slab,base,hoop,s,paint,shaw)
      }
    }
    function football(w,d,main=false) {
      const L=Math.min(104,w),W=Math.min(66,d),k=Math.min(L/104,W/66)
      const turf=site(kit,[x,z,a],h)
      for(let i=-5;i<=5;i++)turf.patch(i*L/11,0,L/11,W,'lawn',.033,main?(i%2?0xf1efb9:0xf7eeb5):i%2?0xc8f9d2:0xe0ffcf)
      const line=main?0xc8c690:white
      outline(L,W,0,0,main?.126:.19,.093,line)
      patch(0,0,main?.115:.17,W,line,.093)
      arc(0,0,9.15*k,0,pi*2,32,main?.117:.161,.099,line)
      for(const s of [-1,0,1])cap(oval(...loc(s*(L/2-11*k),0),.24,.24,a,10),h+.098,white)
      for(const s of signs) {
        const end=L/2*s
        for(const [l,b] of [[16.5,40.3],[5.5,18.3]]){
          patch(end-s*l*k,0,main?.114:.17,b*k,line,.09)
          for(const j of signs)patch(end-s*l*k/2,j*b*k/2,l*k,main?.114:.17,line,.09)
        }
        const theta=s>0?pi:0
        arc(end-s*11*k,0,9.15*k,theta-.926,theta+.926,12,.124,.098,line)
        const half=k<.6?1.5:3.66,top=k<.6?2:2.44,depth=k<.6?1:1.92
        for(const j of signs){
          solid(end,j*half,.14,.14,0,top,white)
          solid(end+s*depth,j*half,.075,.075,0,top,cream)
          solid(end+s*depth/2,j*half,depth,.086,top-.08,top,cream)
        }
        solid(end,0,.15,2*half+.14,top,top+.14,white)
        net(end+s*depth,half,.05,top,18,6,cream)
      }
    }
    function stadium(pts){
      function loop(r){
        const ps=[]
        for(const s of signs)for(let i=0;i<=32;i++){
          const t=(.5-i/32)*pi
          ps.push(loc(s*(42.195+r*Math.cos(t)),s*r*Math.sin(t)))
        }
        return ps
      }
      const run=site(kit,[x,z,a],h)
      // The two smaller pitches run across the faint full-size markings.
      // The long-side goals sit on the grass with their nets clear of lane 1.
      function transverse(cx){
        const paint=0xd6d3a1,w=43.4,l=65.8
        const p=(u,v,a,b)=>patch(cx+u,v,a,b,paint,.117)
        p(0,0,w,.106)
        arc(cx,0,5.94,0,pi*2,31,.102,.122,paint)
        cap(oval(...loc(cx,0),.154,.154,a,9),h+.123,paint)
        for(const j of signs){
          p(w*.5*j,0,.106,l)
          p(0,l*.5*j,w,.106)
          const v=l*.5*j,spot=v-8*j
          p(0,v-j*11.11,25.368,.109)
          for(const i of signs)p(i*12.684,v-j*5.555,.106,11.11)
          const t=j<0?pi/2:-pi/2
          arc(cx,spot,5.991,t-1.024,t+1.024,12,.105,.123,paint)
          cap(oval(...loc(cx,spot),.171,.171,a,10),h+.122,paint)
          const x=2.51,back=v+j*1.68
          for(const i of signs){
            solid(cx+i*x,v,.105,.104,.018,2.135,white)
            solid(cx+i*x,back,.064,.063,.022,2.101,cream)
            for(const y of [.075,2.084])solid(cx+i*x,v+j*.84,.067,1.686,y,y+.052,white)
          }
          solid(cx,v,5.121,.097,2.072,2.172,white)
          solid(cx,back,5.07,.073,.028,.106,stone)
          for(let i=-13;i<=13;i++){
            const X=cx+x*i/13
            quad(run.q(X,back,.081),run.q(X+.015,back,.081),run.q(X+.015,back,2.081),run.q(X,back,2.081),cream)
            quad(run.q(X,v,2.085),run.q(X+.015,v,2.085),run.q(X+.015,back,2.085),run.q(X,back,2.085),cream)
          }
          for(let i=0;i<=10;i++){
            const y=.077+.2*i
            quad(run.q(cx-x,back,y),run.q(cx+x,back,y),run.q(cx+x,back,y+.018),run.q(cx-x,back,y+.018),cream)
            for(const m of signs)quad(run.q(cx+m*x,v,y),run.q(cx+m*x,back,y),run.q(cx+m*x,back,y+.016),run.q(cx+m*x,v,y+.016),cream)
          }
        }
      }
      // A paved strip and chain-link screen follow the mapped field
      // boundary. Gates at the ends keep the stadium and service path open.
      const rim=pts.map(run.uv)
      run.base(rim,-1.22,-.047,0xa59d95,0x9a6762)
      for(let i=0;i<=28;i++){
        if(i===3||i===4||i===20)continue
        const a=rim[i],b=rim[(i+1)%rim.length]
        if(i===14||i===19){
          const left=i===14?.301:.199,right=left+3.321/dist(a,b)
          const point=t=>a.map((c,j)=>c+(b[j]-c)*t)
          meshFence(run,a,point(left),2.544,-.094,3.673,0x485950)
          meshFence(run,point(right),b,2.544,-.094,3.673,0x485950)
        }else meshFence(run,a,b,i<12?2.837:2.544,-.094,3.673,0x485950)
      }
      block(loop(47.5),h-1,h-.014,0xa15247,0xb44934)
      const P=loop(47.5),mid=loop(36.45)
      for(let j=0;j<P.length;j++){
        const t=(j+1)%P.length
        const strip=[P[j],P[t],mid[t],mid[j]]
        kit.art.floor('rubber',strip.map(b=>lift(b,h)),strip,0xffffff,true)
      }
      const rail=36.5,width=1.22,lanes=9
      for(let i=0;i<lanes;i++){
        const v=-rail-width*(i+.5)
        const t=kit.art.illustration('Track lane '+(i+1),64,88,(g,w,h)=>{
          g.font='900 77px Arial';g.fillStyle='#fff9f3'
          g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),w/2,h*.545)
        })
        const m=(u,r)=>run.q(u,v+r,.071)
        t([m(40.932,.381),m(40.932,-.381),m(41.981,-.381),m(41.981,.381)])
        patch(40.8,v,.056,.808,white,.053)
        // Staggered turn starts and exchanges along the back straight.
        const r=-v,phi=(i===0?0:2*pi*(i*width-.1))/(r-.409)
        const line=(a,d=.069,l=1.204,c=white)=>{
          const ux=-42.195-r*Math.sin(a),vz=r*Math.cos(a)
          cap(rect(...loc(ux,vz),d,l,a+Math.PI),h+.058,c)
        }
        line(phi)
        line(phi+.143,.071,.58,0xedcd46)
        for(const [x,cl] of [[-34.57,0xf8d85b],[-14.921,0x65a9c2],[25.29,0xebaf3d]]){
          patch(x+i*.144,v-.415,.106,.372,cl,.054)
          patch(x+i*.144,v+.422,.093,.367,white,.054)
        }
        for(const x of [-36.26,21.413,36.143])patch(x,-v,.072,.403,0xe3d8d3,.047)
      }
      for(let k=0;k<=lanes;k++){
        const r=rail+width*k
        sides(loop(r),h+.038,h+.038,0xf7dcd4,loop(r+(k===0?.124:.068)))
      }
      for(const d of signs)patch(42.195,-d*41.99,.105,10.981,white,.052)
      run.patch(0,0,84.39,72.96,'lawn',.007,0xf1f3b8)
      for(const d of signs){
        const p=loop(36.49).slice(d===1?33:0,d===1?66:33)
        kit.art.floor('rubber',p.map(b=>lift(b,h+.001)),p,0xd2b1ac)
        run.patch(d*47.301,0,10.29,69.886,'lawn',.017,0xeaf2b5)
        // Landing mat and runway marks on the end aprons.
        run.post(d*63.3,0,3.916,6.318,.017,.763,0x27548b,0x3a69a8)
        for(const i of signs)solid(d*61.23,3.287*i,.069,.079,0,2.573,0xb3b9be)
        solid(d*61.23,0,.067,6.487,1.564,1.611,0xe4b051)
        for(const m of signs){
          const t=d>0?pi:0
          arc(d*54,0,16.4,t+pi+m*.079,t+pi+m*.441,10,.058,.05,0xe4ae8b)
        }
      }
      football(104,66,true)
      for(const cx of [-26.07,26.07])transverse(cx)
      for(const s of signs){
        for(const j of signs) {
          const u=62.9*s,v=45.61*j
          column(run,u,v,.48,-2,21.8,0xaaa8a3,11,.236)
          column(run,u,v,.718,-.16,1.14,0xbab6af,11,.681)
          for(let k=-1;k<=1;k++){
            solid(u+k*1.117,v,.103,.195,19.377,23.404,stone)
            for(let l=0;l<4;l++){
              const y=19.581+l*.967
              solid(u+k*1.117,v-j*.211,1.016,.478,y,y+.797,0x57595b)
              solid(u+k*1.117,v-j*.468,.864,.079,y+.059,y+.732,0xc8c6b7)
            }
          }
          for(let i=0;i<5;i++)solid(u,v,3.548,.682,19.446+i*.969,19.583+i*.969,0xa7a4a3)
        }
        for(const [u,v] of [[43,4],[24,-13],[16,15],[8,8],[-12,6]])
          athlete(u*s,v*s,s>0?blue:red,true)
      }
      for(const [u,v] of [[-9,37.1],[-14,38.4],[-21,39.6],[28,-40.8],[31,-42.1]])
        athlete(u,v,u<0?0xf1b331:white,true)
    }
    return {stadium,tennis,basketball,football,athlete}
  }
  for(const p of items.filter(p=>p.kind==='pitch')){
    if(p.zone==='upper'||stadiumIds.has(p.osmId))continue
    const pts=p.pts
    if(p.type==='track'){
      court(177,477,.724,at(...mid(pts))+.27).stadium(pts)
      continue
    }
    if(p.zone==='lower'&&p.type==='basketball'){
      // VR 23. The two courts have a continuous red surround with
      // two green rectangles. The common sideline is free of netting.
      const s=site(kit,lowerGrid,56.997)
      const x=p.osmId===732726602?152.329:170.185,z=61.683
      s.post(x,z,17.856,34.539,-2.531,-.023,0x888377)
      s.patch(x,z,17.856,34.539,'acrylicCourt',-.011,0xce554e)
      s.patch(x,z,15.051,28.052,'acrylicCourt',.006,0x428f75)
      const f=court(...s.p(x,z),s.angle+pi/2,57.012)
      f.basketball(33.84,17.856,true,0xc85448,true,true)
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
      const [nw,nd]=p.osmId===1462059173?[3,1]:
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
  upperSports(kit,court)
  districtSport(kit,court)
}
