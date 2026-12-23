// Reference photographs, plans and descriptions (not redistributed):
// Shaw, east and west: https://www.archiposition.com/items/20190905014221
// Ground floors retain occupied rooms behind the arcade. Exact setbacks, paving,
// planters and furnishings are interpretive. Coordinates in each court are metres.
import {site,rectCorners} from './site.js'
import {edge} from './envelope.js'
const base = new Map([
  [675768172,4.5],[675768171,4.5],[675768170,4.5]
])
function collegeBase(p) {
  return p.kind==='building' ? (base.get(p.osmId)||0) : 0
}

export function colleges(kit,items) {
  const {at,mid,point,dist,lift,ring,oval,block,box,line,quad,flush}=kit
  const towers=new Map(items.filter(collegeBase).map(p=>[p.osmId,p]))
  const porcelain=0xeae7de, bronze=0xb98d56, slate=0x535c63
  const teak=0x946441, zinc=0x878e90, teal=0x405c68
  const level=p=>at(...mid(p.pts))
  // Recessed lobbies, exposed columns, floor beams and outward-facing louvers.
  for(const p of towers.values()){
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
    // A's upper slab has a stair opening and B's belongs to the restaurant.
    if(p.osmId===675768170)block(P,top-.23,top,0xc7c5bf,0xc7c5bf,true)
    P.forEach((a,i)=>{
      const b=P[(i+1)%P.length], length=dist(a,b)
      if(length<4)return
      const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
      const loc=(s,t)=>point(...a,s,t,yaw)
      const split=Math.max(1,Math.ceil((length-2.6)/7.2))
      for(let j=0;j<=split;j++){
        const center=1.3+(length-2.6)*j/split
        // Move the middle support at Shaw C to the side of the foyer.
        const u=p.osmId===675768170&&Math.abs(center-length/2)<.01&&b[0]<a[0]?center-3.192:center
        const q=loc(u,-1.32)
        if(!inside(q))continue
        const ground=at(...q)
        if(ground>top-.55)continue
        box(...q,.55,.55,yaw,ground-.37,top-.2,porcelain)
        box(...q,.63,.63,yaw,ground-.3,ground+.42,slate)

      }
      line(loc(.1,-.42),loc(length-.1,-.42),.56,top-.51,top-.2,porcelain)
    })
  }
  flush('Shaw · shaded galleries and columns')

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
      const tag=new Map([[675768172,'A'],[675768171,'B'],[675768170,'C']]).get(id)
      const floorLevel=level(p)
      const s=site(kit,[x,z,yaw],floorLevel),corners=rectCorners(u,v,w,d)
      const faceIndex=({A:0,B:2,C:3})[tag]
      for(const [i,a] of corners.entries()){
        const e=edge(s,a,corners[(i+1)%4])
        const n=Math.ceil(e.w/2.2),H=top-floorLevel
        const entry=i===faceIndex||id===675768171&&i===0
        const X=id===675768171?e.w*.42:e.w*.511
        e.curtain(.37,H-.64,1,e.w/n,{d:.06,trim:slate,fins:.054,light:2,
          openings:entry?[e.doorCut(X,4.86,2.82,.173)]:[]})
        e.pane(.06,e.w-.06,H-.503,H-.112,0x9e9e9e,.067,n)
        if(!entry)continue
        e.door(X,4.86,2.82,.173,4,.214,false)
        const restaurant=tag==='B'
        const ridge=restaurant&&i===2||tag==='C'?1.477:.333
        e.bar(X-3.585,X+3.585,3.05,3.759,restaurant?0x513f36:slate,ridge,.034,porcelain,true)
        e.sign(X-2.886,X+2.886,3.089,3.722,restaurant?'逸帆风顺    ·    2F':'逸夫书院　'+tag+' 座','',
          {fg:'#ffedc2',serif:restaurant},ridge+.061)
        e.sign(X+3.095,X+4.151,.843,2.768,tag,'SHAW',{bg:restaurant?'#dab034':'#e0dbcb',fg:'#333237'},.185)
        for(let j=0;j<2;j++){
          const outer=restaurant&&i===2
          const x=X-3.65-j*.712
          if(outer)e.bar(x-.336,x+.338,1.271,2.229,slate,.114,1.265)
          e.sign(x-.331,x+.332,1.312,2.176,j?'公告':'书院','NOTICE',{bg:j?'#3f7382':'#994054'},outer?1.403:.187)
        }
      }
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
    function canopy(u,v,w,d,h,deck=true,openSide=false,abut=false){
      add(u,v,w,d,h-.49,h,porcelain,deck?0xb7b6aa:0x858d92,true)
      const across=w>d, n=Math.max(1,Math.ceil(Math.max(w,d)/6))
      for(const side of [-1,1]){
        if(deck && !openSide){
          const du=across?0:side*(w/2-.13), dv=across?side*(d/2-.13):0
          for(const dy of [.15,1.06])add(u+du,v+dv,across?w:.14,across?.14:d,h+dy-.11,h+dy,slate)
        }
        // At a building entrance the gallery rests on the edge of the
        // upper slab. Keep the last bay open across the doorway.
        for(let i=0;i<=(abut?n-1:n);i++){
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
      kit.plant(a,b,2.86,.44,2,h+.51)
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
    c.room(675768171,-27.3,-7.5,10.5,36.1)
    c.room(675768170,-.1,25.3,37,10.4)
    c.pave(-13.97,-6.3,11.24,46.6)
    c.pave(6.6,9.96,29.65,14.8)
    c.canopy(-14,-20.3,12.5,6.7,63.36,true,false,true)
    c.canopy(-12.12,4.62,15.8,1.631,63.087,true,true)
    for(const [a,b] of [[-20.02,-15.17],[-12.71,-4.22]]){
      c.add((a+b)/2,7.371,b-a,3.879,62.87,63.36,porcelain,0xb7b6aa,true)
      for(const dy of [.15,1.06])c.add((a+b)/2,9.17,b-a,.14,63.25+dy,63.36+dy,slate)
      for(const x of [a+.21,b-.21])c.add(x,8.94,.37,.37,58.11,62.88,porcelain)
    }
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
}
