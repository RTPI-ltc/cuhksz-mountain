// Public greenways and the three wooded ridges. Horizontal trail alignments
// come from the map. Risers and railings are illustrative slope treatments.
import {site,pi,signs,between,smooth} from './site.js'
import {origin,asphalt} from './streetscape.js'
import {pebble} from './residences.js'
import {randomStream} from './random.js'
import {boardwalk} from './boardwalk.js'
import {footway,trailClearance} from './trail.js'

function marker(k,a,b,title,en,offset,clear){
  const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])+pi/2
  const x=k.point(...a,offset,0,yaw)
  if(!clear(x,1.386)||!k.clear(...x,.42))return
  const s=site(k,[...x,yaw],k.at(...x))
  s.post(0,0,.17,.17,-.42,2.26,0x624c37)
  s.post(0,0,.22,.21,2.25,2.32,0x785b46)
  s.post(0,0,.36,.37,-.21,.26,0x898a83)
  for(let j=0;j<2;j++){
    const h=1.78-.37*j
    s.post(.07,0,1.42,.206,h,h+.34,j?0x63513a:0x385846)
    s.sign([-.62,.116],[.764,.116],h+.024,h+.316,j?en:title,'',{fg:'#f2e9cc',font:'500'})
    s.sign([.764,-.116],[-.62,-.116],h+.024,h+.316,j?en:title,'',{fg:'#f2e9cc',font:'500'})
  }
}

function trail(k,P,width,stairs=false,soil=false,clear){
  footway(k,P,width,stairs,soil,clear)
  const g=site(k,origin)
  let since=0
  for(let j=1;j<P.length;j++){
    const a=P[j-1],b=P[j],len=k.dist(a,b)
    if(len<.52)continue
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const pos=(u,v)=>k.point(...a,u,v,yaw)
    since+=len
    if(since>25.69){
      since%=25.69
      const v=(k.random()>.5?1:-1)*(width*.5+1.51)
      const pt=pos(len*.44,v),tree=pos(len*.45,v*1.58)
      if(clear(pt,1.635))pebble(g,...pt,-.11,1.04,.94,.83,0x8a8072,.21,yaw,7)
      const size=2.17+k.random(),tone=.42+k.random()*.4
      if(clear(tree,1.35))g.tree(...tree,size,tone,3)
    }
  }
}

function cycle(k,P,width=3.44,trim=true){
  const g=site(k,origin)
  g.path(P,width+.61,'granite',.184)
  g.path(P,width,'asphalt',.237,false,0xc5c9c1)
  if(!trim)return
  let cursor=0
  for(let j=1;j<P.length;j++){
    const a=P[j-1],b=P[j],len=k.dist(a,b)
    if(len<.11)continue
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    for(let u=-cursor;u<len;u+=6.45){
      if(u+2.38<0)continue
      const p=k.point(...a,Math.max(u,0),0,yaw),q=k.point(...a,Math.min(u+2.38,len),0,yaw)
      g.stripe(p,q,.096,0xe7d295,.274)
    }
    cursor=(cursor+len)%6.45
  }
}

function hillsidePond(k,P,r){
  k.art.area('Valley · wetland')
  const s=site(k,origin,73.06),g=site(k,origin)
  s.fill(P,'lagoon',0,0xadcbc1)
  // Timber walk beside the small pond on the west of the upper campus.
  boardwalk(k,r,73.06)
  const poolSide=r(1202271534)
  asphalt(g,poolSide,4.12,.212,'none')
  asphalt(g,r(1202271543),4.35,.209,'none')
  for(const id of [1204078536,1204078537,1204078538])g.path(r(id),2.2,'granite',.174)
  for(let j=0;j<P.length;j+=2){
    const [x,z]=P[j]
    if(k.at(x,z)>73.38)continue
    for(let n=0;n<7;n++){
      const p=x+k.random()*1.91-1,q=z+k.random()*2.67-1.3
      k.triangle(s.q(p,q,-.1),s.q(p+.2,q+.08,-.1),
        s.q(p-.21+k.random()*.47,q+.3,.5+k.random()*.87),n%2?0x61813d:0xa0aa66)
    }
  }
  k.flush('Upper valley pond · reed beds and raised walk')
}

function westRoads(k,r){
  k.art.area('Mingde Avenue')
  const g=site(k,origin),main=r(1202271533)
  asphalt(g,main,7.94)
  g.path(r(1202271537),2.69,'granite',.216)
  g.path(r(1202271542).slice(0,-1),4.84,'asphalt',.191)
  const cycleway=r(1202271544)
  g.path(cycleway,4.17,'granite',.231)
  g.path(cycleway,3.32,0xa6534c,.257)
  g.path(r(1202271540),3,'redPavers',.207)
  for(const id of [1202271535,1202271538])g.path(r(id),2.62,'sand',.218)
  for(let i=1;i<main.length;i++){
    const a=main[i-1],b=main[i],l=k.dist(a,b)
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.max(1,Math.floor(l/9.5))
    if(l<7.95)continue
    for(let j=0;j<n;j++){
      const u=(j+.5)*l/n
      for(const side of signs){
        const p=k.point(...a,u,side*(side===1?11.41:8.72),angle)
        g.tree(...p,2.87+k.random()*1.62,.21+k.random()*.6,2)
      }
    }
  }
  for(const lane of [[[-815,19],[-802,34],[-790,60]], [[-709,81.4],[-669,85.55],[-619,89.71]]]){
    g.path(lane,.5,'slate',.221)
  }
  k.flush('Mingde Avenue · lakeside walk and cycle lane')
}

export function ridges(k,items,roads){
  const r=id=>roads.find(t=>t.osmId===id).pts
  westRoads(k,r)
  hillsidePond(k,items.find(p=>p.osmId===1202300523).pts,r)
  const signsMap=new Map([[330013794,['大岭鼓','DALINGGU']],[1422038168,['神仙岭郊野径','SHENXIANLING']],
    [1422038169,['神仙岭郊野径','SHENXIANLING']],[1422038167,['神仙岭郊野径','SHENXIANLING']],
    [1202271524,['大运绿道','DAYUN GREENWAY']],[356871563,['大运绿道','DAYUN GREENWAY']],
    [330013769,['铜鼓岭','TONGGULING']],[1493918683,['园湖绿道','YUANHU GREENWAY']]])
  const paths=new Set([330013770,330013772,330013775,330013777,330013778,330013782,
    330013787,330013792,330013793,330013794,330013769,330013771,330013781,330013790,
    1202271524,1202271526,356871563,1422038167,1422038168,1422038169,1493922029,1493918682,1493918683,
    1493918684,1551643583,1551643584])
  const clear=trailClearance(roads.filter(t=>paths.has(t.osmId)))
  for(const road of roads){
    if(!paths.has(road.osmId)||road.tunnel)continue
    const {pts:P,type,osmId:id}=road
    const key='Ridge '+id+' · '+(road.name||'woodland walk')
    k.art.area(key)
    if(type==='cycleway')cycle(k,P,Math.max(3,road.width))
    else trail({...k,random:randomStream(id)},P,Math.max(1.64,road.width),type==='steps',type==='path',clear)
    k.passage('Ridge '+id,...P.map(p=>k.lift(p,k.at(...p)+.26)))
    const names=signsMap.get(id)
    if(names){
      for(let i=1;i<P.length-1;i+=31)marker(k,P[i],P[i+1],...names,road.width*.5+.81,clear)
    }
    k.flush(key)
  }
}
