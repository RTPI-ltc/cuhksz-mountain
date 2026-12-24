// At the junction by Youranju the two lines of flags meet at right
// angles. The wraps and the first three flag pairs are legible in VR 101.
// Exhibition prints change regularly and are original illustrations.
import {lowerGrid,site,pi} from './site.js'
import {edge} from './envelope.js'
import {table} from './hall-furniture.js'
import {pot} from './sports-fixtures.js'
import {parkedBikes} from './bike-park.js'
import {piercedPlan} from './slab.js'
import {windPrint} from './wind-prints.js'
import {studentFlags} from './gallery-art.js'
import {beam} from './spatial.js'

const ink=0x393335,bronze=0x927853,ivory=0xf1ece0
function couplet(f,a,b,lines,colour){
  const e=edge(f,a,b),w=e.w
  e.bar(0,w,.85,4.91,colour,.029)
  e.sign(.212,w-.212,3.967,4.176,'博文','約禮',{fg:'#603947',serif:true},.056)
  for(const [i,text] of lines.entries()){
    const x=i?.069:w/2+.014
    e.sign(x,x+.278,1.049,3.795,text,'',{fg:'#332841',vertical:true,serif:true,font:'700'},.056)
  }
}
function pillars(f){
  const {post}=f
  const colours=[0xd3be57,0x92ae67]
  for(const x of [328.217,335.838]){
    const left=x<332,v=-44.063
    post(x,v,.711,.712,-.309,5.138,ivory)
    post(x,v,.726,.731,-.092,.112,0xc0bbae)
    const L=x-.363,R=x+.363,B=v-.364,F=v+.364
    const main=['中西結合順應世界潮流','文理融合領導時代發展']
    const green=['春茂其華秋結其實','業精於勤行成於思']
    const side=['大鵬展翅迎南來薰風','龍崗會師集各路英豪']
    couplet(f,[R,B],[L,B],left?green:main,colours[+left])
    couplet(f,[L,F],[R,F],left?main:green,colours[+!left])
    couplet(f,[R,F],[R,B],left?side:main,colours[0])
    couplet(f,[L,B],[L,F],green,colours[1])
  }
  const x=328.319,z=-44.78
  post(x,z,.649,.541,.001,.932,0x514d4d,0x35373b)
  post(x,z,.686,.561,.936,.993,ink)
  post(x+.332,z,.037,.361,.716,.861,0x1c2727)
  pot(f,336.189,-45.611,1.437)
}
function exhibits(f){
  const {k,post}=f
  const count=6
  for(let j=0;j<count;j++){
    const x=327.336-j*.139,z=-41.587+j*2.18
    for(const m of [-1,1]){
      post(x,z+m*1.01,.68,.151,-.045,.014,ink)
      post(x,z+m*1.01,.052,.062,.012,2.226,ink)
    }
    post(x,z,.053,2.054,.451,2.344,0x403e39)
    for(const m of [-1,1]){
      const q=(u,h)=>f.q(x+m*.048,z-u*m,h)
      const prints=site(k,[...f.p(x,z),f.angle-pi/2*m],f.y(x,z))
      const u=m===1?.848:-.848
      f.sign([x+m*.056,z+u],[x+m*.056,z-u],1.982,2.313,
        ['校园摄影展','书院生活','山与湖','校园四季','学生作品','身边的风景'][j],
        '',{bg:'#e59951',fg:'#4e3833'})
      for(let i=0;i<4;i++){
        const a=i%2*.939-.901,h=.519+(i>>1)*.708
        k.quad(q(a,h),q(a+.847,h),q(a+.847,h+.661),q(a,h+.661),ivory)
        windPrint(prints,a+.423,.067,h+.089,.775,.487,(j*4+i)%10)
      }
    }
  }
  parkedBikes(f,[328.614,-42.101],[328.614,-41.291],1,-.017,11)
  k.flush('Student Centre · exhibition and parking')
}
function umbrellas(f){
  const {post,q,k}=f
  for(const [j,z] of [-41.348,-36.148,-30.978].entries()){
    const x=337.51+j*.031
    post(x,z,.076,.076,-.062,2.668,0x393338)
    post(x,z,.61,.61,-.051,.108,0x5c5a58)
    for(const m of [-1,1])table(f,x+m*1.088,z,ink,0x423c3a,pi/2,3)
    const radius=2.088
    const tip=q(x,z,2.814)
    for(let n=0;n<4;n++){
      const at=(i,h)=>q(x+(i<2?-radius:radius),z+(i===0||i===3?-radius:radius),h)
      const a=at(n,2.298),b=at((n+1)%4,2.298)
      k.triangle(a,b,tip,n%2?0x38343c:0x454143)
      k.quad(a,b,at((n+1)%4,2.16),at(n,2.16),0x34323b)
      beam(k,q(x,z,2.567),a,.026,.028,bronze)
    }
  }
}
export function studentArcade(k){
  const floor=site(k,lowerGrid,59.662),street=site(k,lowerGrid,59.569)
  k.art.area('Student Centre · arcade')
  pillars(floor)
  studentFlags(floor)
  for(const x of [328.294,330.586,332.658,334.671]){
    floor.post(x,-47.996,.181,7.461,4.63,5.134,0xe3ded4,ivory,0,true)
  }
  floor.post(331.572,-45.311,6.739,.233,4.604,5.104,0xe0dbce,ivory,0,true)
  k.flush('Youranju · inscribed gallery pillars')
  exhibits(street)
  // The seating stands on the paved café terrace. The adjacent
  // planted roof and the tree pits belong to the sunken garden.
  const deck=site(k,lowerGrid,59.601)
  piercedPlan(deck,[[335.338,-42.976],[339.858,-42.976],[339.858,-29.163],[335.338,-29.163]],
    [],0,'granite',.073,0xd6d3cd,0xfaf5eb)
  umbrellas(deck)
  k.flush('Youranju · shade tables')
  const q=floor.q
  k.passage('Youranju · flags to yellow wall',q(331.718,-34.781),q(331.961,-42.441),
    q(331.996,-46.635),q(325.092,-46.569),q(325.092,-53.134))
}
