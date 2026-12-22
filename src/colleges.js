// Reference photographs, plans and descriptions (not redistributed):
// Shaw, east and west: https://www.archiposition.com/items/20190905014221
// Muse: https://muse.cuhk.edu.cn/page/76 and the 2024 college handbook, p. 1
// https://registry.cuhk.edu.cn/sites/default/files/2024-08/思廷书院新生手册2024.pdf
// Harmonia: https://harmonia.cuhk.edu.cn/page/25 and /page/38
// Ground floors retain occupied rooms behind the arcade. Exact setbacks, paving,
// planters and furnishings are interpretive. Coordinates in each court are metres.
const base = new Map([
  [675768172,4.5],[675768171,4.5],[675768170,4.5],
  [544062479,4.4],[675768168,4.4],[675768169,4.4],
  [544131075,3.78],[544131076,3.78],[544131077,3.78],
  [544131084,3.86],[671517724,3.86],[671517725,3.86],[671517726,3.86]
])
export function collegeBase(p) {
  return p.kind==='building' ? (base.get(p.osmId)||0) : 0
}

export function colleges(kit,items) {
  const {at,mid,point,dist,lift,ring,oval,block,box,line,sides,cap,quad,flush}=kit
  const towers=new Map(items.filter(collegeBase).map(p=>[p.osmId,p]))
  const porcelain=0xeae7de, clay=0xaf4936, bronze=0xb98d56, slate=0x535c63
  const teak=0x946441, ochre=0xe4ad3a, zinc=0x878e90, teal=0x405c68
  const level=p=>at(...mid(p.pts))
  // Recessed lobbies, exposed columns, floor beams and outward-facing louvers.
  for(const p of towers.values()){
    const shaw=p.name.startsWith('逸夫'), muse=p.name.startsWith('思廷')
    const accent=shaw?ochre:muse?0x6c8064:clay
    const y=level(p), top=y+collegeBase(p)
    const P=ring(p.pts)
    const inside=([x,z])=>{
      let yes=false
      for(let i=0,j=P.length-1;i<P.length;j=i++){
        const [u,v]=P[i],[a,b]=P[j]
        if((z<v)!==(z<b)&&x<(a-u)*(z-v)/(b-v)+u)yes=!yes
      }
      return yes
    }
    // A shallow soffit ties the columns to the body of each residence.
    block(P,top-.23,top,0xc7c5bf,0xc7c5bf,true)
    P.forEach((a,i)=>{
      const b=P[(i+1)%P.length], length=dist(a,b)
      if(length<4)return
      const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
      const loc=(s,t)=>point(...a,s,t,yaw)
      const split=Math.max(1,Math.ceil((length-2.6)/7.2))
      for(let j=0;j<=split;j++){
        const u=1.3+(length-2.6)*j/split
        const q=loc(u,-1.32)
        if(!inside(q))continue
        const ground=at(...q)
        if(ground>top-.55)continue
        box(...q,.55,.55,yaw,ground-.37,top-.2,porcelain)
        box(...q,.63,.63,yaw,ground-.3,ground+.42,slate)

      }
      line(loc(.1,-.42),loc(length-.1,-.42),.56,top-.51,top-.2,porcelain)
      if(length<12) return
      const center=shaw?([544062479,675768168,675768169].includes(p.osmId)?[280,79]:[390,108]):muse?[-546,-141]:[-366,-48]
      if(dist(loc(length/2,1),center)>dist(loc(length/2,0),center))return
      // Projecting frames around the Shaw dormitory windows. The divisions
      // match the same storey count and bay spacing as the parent facade.
      const floors=Math.round(p.levels*(p.height-collegeBase(p))/p.height)
      const fh=(p.height-collegeBase(p)-.55)/floors
      const n=Math.round(length/3.65), w=length/n
      const panel=(l,r,low,high,c,d=.34)=>{
        const A=loc(l,d), B=loc(r,d)
        quad(lift(A,low),lift(B,low),lift(B,high),lift(A,high),c)
      }
      if(shaw && length>23){
        const west=[544062479,675768168,675768169].includes(p.osmId)
        for(let j=0;j<floors;j++){
          const floor=top+j*fh
          for(let k=0;k<n;k++){
            const u=k*w
            if(west && j>=2 && k===((j>>1)%2?1:n-2)){
              // Recessed sky terrace represented by shadow, return and rail.
              panel(u+.06,u+w-.06,floor+.11,floor+fh-.04,0x3e454a,.61)
              panel(u+.1,u+.63,floor+.1,floor+fh-.1,ochre,.65)
              panel(u+.1,u+w-.1,floor+.14,floor+.76,0x734254,.67)
              panel(u+.09,u+w-.09,floor+.96,floor+1.05,zinc,.7)
            }else{
              const s=u+.17*w,t=u+.83*w
              const low=floor+.2*fh, high=floor+.83*fh
              panel(s-.12,s+.02,low,high,porcelain)
              panel(t-.02,t+.12,low,high,porcelain)
              panel(s-.12,t+.12,high-.04,high+.1,porcelain)
              panel(s-.12,t+.12,low-.08,low+.06,zinc)
              if((k+j)%2===0){
                const A=loc(s-.12,.1),B=loc(t+.12,.1)
                quad(lift(A,high),lift(B,high),lift(loc(t+.12,.39),high),lift(loc(s-.12,.39),high),porcelain)
              }
            }
          }
        }
      }else if(!shaw && length>18){
        for(let k=0;k<n;k++){
          const start=(k+.18)*w
          for(let j=0;j<floors;j++){
            const h=top+j*fh
            panel(start,start+.55,h+fh*.2,h+fh*.855,0x6e7c7d)
            for(let r=0;r<3;r++){
              const y1=h+fh*(.24+r*.21)
              panel(start-.05,start+.6,y1,y1+.1,0xcacac0,.38)
            }
          }
        }
      }
      if(!muse && length>=21){
        for(let j=0;j<5;j++){
          const q=loc(.32+j*.235,-.02)
          box(...q,.102,.89,yaw,top-.25,y+p.height-.42,accent)
        }
      }
    })
  }
  flush('Residences · shaded galleries and window screens')

  // Each local grid is aligned to its buildings, independent of the street grid.
  function court(x,z,yaw){
    const pos=(u,v)=>point(x,z,u,v,yaw)
    const floor=(u,v)=>at(...pos(u,v))
    const add=(u,v,w,d,lo,hi,c,top=c,bottom=false)=>
      box(...pos(u,v),w,d,yaw,lo,hi,c,top,bottom)
    function room(id,u,v,w,d,color=teal){
      const p=towers.get(id)
      if(!p)return
      const top=level(p)+collegeBase(p)-.23
      const lo=Math.min(level(p)-1.1,...p.pts.map(q=>at(...q)-1))
      add(u,v,w,d,lo,top,color)
      for(const side of [-1,1]){
        const n=Math.ceil(w/2.2),m=Math.ceil(d/2.2)
        for(let i=0;i<=n;i++)add(u+w*(i/n-.5),v+side*d*.5,.115,.16,lo,top,zinc)
        for(let i=1;i<m;i++)add(u+side*w*.5,v+d*(i/m-.5),.16,.115,lo,top,zinc)
      }
      add(u,v,w+.21,d+.21,top-.68,top-.51,porcelain)
      add(u,v,w+.2,d+.2,lo,Math.min(top-.8,level(p)+.36),slate)
    }
    function pave(u,v,w,d,material=0xb9b5aa){
      const n=Math.ceil(w/1.7),m=Math.ceil(d/1.7)
      const vert=(i,j)=>{
        const q=pos(u+w*(i/n-.5),v+d*(j/m-.5))
        return lift(q,at(...q)+.126)
      }
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const col=(i===0||j===0||i===n-1||j===m-1)?0x989a94:
          ((i+2*j)%7===0?0xb3ada1:material)
        quad(vert(i,j),vert(i,j+1),vert(i+1,j+1),vert(i+1,j),col)
      }
    }
    // Supported bridge or canopy, with parapets only on walkable decks.
    function canopy(u,v,w,d,h,deck=true,openSide=false){
      add(u,v,w,d,h-.49,h,porcelain,deck?0xb7b6aa:0x858d92,true)
      const across=w>d, n=Math.max(1,Math.ceil(Math.max(w,d)/6))
      for(const side of [-1,1]){
        if(deck && !openSide){
          const du=across?0:side*(w/2-.13), dv=across?side*(d/2-.13):0
          for(const dy of [.15,1.06])add(u+du,v+dv,across?w:.14,across?.14:d,h+dy-.11,h+dy,slate)
        }
        for(let i=0;i<=n;i++){
          const t=i/n-.5
          const X=u+(across?t*(w-1.1):side*(w/2-.5))
          const Z=v+(across?side*(d/2-.5):t*(d-1.1))
          const lo=floor(X,Z)-.38
          if(lo<h-.49)add(X,Z,.43,.43,lo,h-.47,porcelain)
        }
        if(deck && !openSide)for(let j=0;j<=n*3;j++){
          const t=j/(n*3)-.5
          add(u+(across?t*w:side*(w/2-.13)),v+(across?side*(d/2-.13):t*d),.103,.103,h,h+1.06,slate)
        }
      }
      if(!deck)for(let j=0;j<=n*3;j++)add(u+w*(j/(n*3)-.5),v,.13,d+.1,h,h+.18,porcelain)
    }
    function planter(u,v,r,tree=false){
      const [a,b]=pos(u,v),h=floor(u,v)
      const border=oval(a,b,r,r,0,16),soil=oval(a,b,r-.23,r-.23,0,16)
      block(border,h-1.3,h+.48,0x939189,0xd1c9b9)
      block(soil,h+.48,h+.52,0x527148)
      if(!tree)return
      add(u,v,.21,.21,h+.48,h+3.84,0x67513d)
      for(let i=0;i<4;i++){
        const [x0,z0]=pos(u+Math.cos(i*2.1)*.71,v+Math.sin(i*2.1)*.71)
        let prev=oval(x0,z0,.45,.43,0,7)
        const low=h+2.27+i*.39
        for(let j=1;j<4;j++){
          const radius=[0,1.25,1.14,.24][j]
          const next=oval(x0,z0,radius,radius*.94,0,7)
          sides(prev,low+.69*(j-1),low+.69*j,[0x3e693d,0x497b40,0x719345][j-1],next)
          prev=next
        }
        cap(prev,low+2.07,0x80a94a)
      }
    }
    function seat(u,v){
      const h=floor(u,v)
      for(const s of [-1,1])add(u+s*.97,v,.16,.52,h-.56,h+.51,slate)
      for(let i=-2;i<=2;i++)add(u,v+i*.13,2.55,.112,h+.49,h+.62,teak)
    }
    return {room,canopy,pave,planter,seat,add,floor,pos}
  }
  // Shaw east: three residential wings, a two-level colonnaded podium,
  // screened edge and two open courts. Keep the south-west corner permeable.
  {
    const c=court(390,108,.751)
    c.room(675768172,6.7,-17.2,23.1,29.7)
    c.room(675768171,-27.3,-7.5,10.5,36.1)
    c.room(675768170,-.1,25.3,37,10.4)
    c.pave(-13.97,-6.3,11.24,46.6)
    c.pave(6.6,9.96,29.65,14.8)
    c.canopy(-14,-20.3,12.5,6.7,63.36)
    c.canopy(-12.12,6.65,15.8,5.3,63.36)
    c.canopy(-1,9.88,6.8,16.1,63.39,true,true)
    // Interrupt the handrails at the access stair and at the crosswalk.
    for(const [u,v,d] of [[-4.26,13.52,8.4],[-4.26,2.89,2.1],[2.29,12.24,10.87],[2.29,2.31,.87]]){
      for(const dy of [.18,1.06])c.add(u,v,.12,d,63.26+dy,63.39+dy,slate)
      const n=Math.ceil(d/1.6)
      for(let j=0;j<=n;j++)c.add(u,v+d*(j/n-.5),.09,.09,63.39,64.45,slate)
    }
    c.canopy(18.84,9.93,5.26,16.22,63.39)
    for(let i=0;i<22;i++)c.add(21.48,2.83+i*.67,.46,.118,57.8,63.28,bronze)
    c.planter(-14,-6,2.54,true)
    c.planter(9,10,2.19,true)
    c.seat(-14,-9.4)
    c.seat(9,13.3)
    c.add(-14,-27,6.6,2.32,58.41,59.23,slate,0x769157)
    for(let i=0;i<21;i++)c.add(4.23+i*.366,4.76, .37,3.39,58.45,63.38-i*.225,0xb8b5ab)
    c.add(3.53,4.76,1.2,3.39,62.97,63.38,porcelain)
  }
  flush('Shaw East · podium, courts and double colonnade')
  // Shaw west: a planted hill-facing court and a lower campus-facing court.
  {
    const c=court(280,79,.75)
    c.room(544062479,13.7,-26,28.6,9.7)
    c.room(675768168,-10.5,14.6,10.1,27.5)
    c.room(675768169,-33.2,22.98,19.65,10.52)
    c.pave(6,-6,14,25)
    c.pave(12,10,26,7)
    c.pave(-27,9.1,13,11.9)
    c.canopy(2.42,-11,5.2,16.5,68.86)
    c.canopy(-.09,-.28,6.19,4.98,68.86)
    c.canopy(-20.42,22.8,3.12,6.18,68.88)
    c.planter(9.4,29.1,1.6)
    c.planter(12.6,17.4,1.8)
    c.planter(16.7,2.5,1.67)
    c.planter(-27.3,8.5,1.87,true)
    c.seat(-27.3,11.5)
    c.seat(12.5,9.1)
    c.seat(17,10.2)
  }
  flush('Shaw West · garden terraces')
  // Muse: a steel entrance canopy and a sloping garden, following the two
  // existing mapped footpaths. Preserve the grass in the heart of the court.
  {
    const c=court(-546,-141,-.451)
    c.room(544131075,8.65,35.66,50.9,10.24)
    c.room(544131076,32.05,-19,11.38,33.5)
    c.room(544131077,-21.15,-41.66,58.74,17.37)
    c.room(544131077,-6.9,-55.65,21,9.85,0x818178)
    c.pave(1.3,24.55,40.5,7)
    c.pave(-16,-22.96,55.9,12.69)
    c.pave(20,-18.3,7.4,30)
    c.pave(31.5,14.2,17.8,27.8)
    c.canopy(31.9,14.27,11.42,28.55,90.19,false)
    for(let i=0;i<10;i++)c.add(31.9,1+i*2.94,11.67,.19,89.29,89.71,slate)
    for(const q of [[6.3,-21.8],[-28.1,-20.4],[17.7,-7.4]])c.planter(...q,1.81)
    for(const q of [[-8,24],[12,24],[-16,-24.4],[-5,-24.4]])c.seat(...q)
    // Freestanding MUSE lettering facing the entrance path.
    const glyphs=[
      [[0,0],[0,1],[.45,.42],[.9,1],[.9,0]],
      [[0,1],[0,.18],[.2,0],[.7,0],[.9,.18],[.9,1]],
      [[.9,1],[0,1],[0,.54],[.9,.46],[.9,0],[0,0]],
      [[.9,1],[0,1],[0,0],[.9,0],null,[0,.5],[.76,.5]]]
    const baseHeight=c.floor(.5,17.9)+.64
    c.add(.5,17.9,8.3,.67,baseHeight-1.6,baseHeight,slate)
    glyphs.forEach((g,j)=>{
      for(let k=1;k<g.length;k++){
        const a=g[k-1],b=g[k]
        if(!a||!b)continue
        const dx=(b[0]-a[0])*1.55,dy=(b[1]-a[1])*1.94
        const magnitude=Math.hypot(dx,dy)
        const stroke=(p,s,v)=>lift(c.pos(-3.18+j*2+p[0]*1.55-s*dy/magnitude,17.9+v),baseHeight+p[1]*1.94+s*dx/magnitude)
        for(const v of [-.12,.12])quad(stroke(a,.12,v),stroke(a,-.12,v),stroke(b,-.12,v),stroke(b,.12,v),0xfcf4de)
        for(const s of [-.12,.12])quad(stroke(a,s,-.12),stroke(a,s,.12),stroke(b,s,.12),stroke(b,s,-.12),0xe9d7ab)
      }
    })
  }
  flush('Muse · garden, lettering and covered entrance')
  // Harmonia: red and white screens around a terraced lawn. The ground rises
  // by about five metres between the A/B and C/D entrances.
  {
    const c=court(-366,-48,-.397)
    c.room(544131084,4.9,-40.3,33.6,10)
    c.room(671517724,21.5,4,17.25,37)
    c.room(671517725,-12.6,34.34,39.5,11.18)
    c.room(671517725,-12,56.75,36.8,8.9)
    c.room(671517725,-27.35,46.6,9.14,13.2)
    c.room(671517726,30.18,70.03,7.86,34.1)
    c.room(671517726,16.89,56.91,12,9.4)
    c.room(671517726,13.25,86.16,20.3,8.75)
    c.pave(3.48,-4.26,8.63,27.72)
    c.pave(-8,21.77,31.37,8.18)
    c.pave(-8.55,46.69,20.8,6.4)
    c.pave(6.26,-24.97,28,13.87)
    c.canopy(17.35,-25.11,6.48,15.38,81.14,false)
    for(const q of [[-12.5,-25],[-10.9,-19.4],[1.4,-16.3],[-2.9,-3.9]])c.planter(...q,1.84)
    for(const q of [[-12,22],[-6,22],[-5,-28.65],[4,-6.9]])c.seat(...q)
    c.planter(-15,21.8,1.72,true)
    // Step from the terrace down the slope. Each tread touches the terrain.
    for(let j=0;j<30;j++){
      const v=18.42-j*.573
      c.add(4.42,v,4.89,.575,c.floor(4.42,v)-.93,Math.max(c.floor(4.42,v)+.21,82.43-j*.169),j%6?0xc5bbaf:0xb5a496)
    }
  }
  flush('Harmonia · stepped garden and portico')
}
