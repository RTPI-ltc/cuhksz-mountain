// The retaining garden opposite the clinic is visible in three directions
// in VR 137. The triangular green pockets further along the street follow
// the Phase I ground plan. The slope at the B end follows the terrain mesh.
import {site,pi,signs,arc} from './site.js'
import {groundcover} from './border.js'
import {edge,metal,frame,concrete} from './envelope.js'
import {timberPot} from './palms.js'
import {sapling} from './horticulture.js'
import {column} from './spatial.js'

function bank(s){
  const {k,q,post}=s
  const ring=(t,i)=>{
    const u=pi*i/16
    const ease=x=>Math.sign(x)*Math.pow(Math.abs(x),.528)
    const x=22.842+6.775*t*ease(Math.cos(u))
    const z=27.282+5.163*t*ease(Math.sin(u))
    const y=.096+.328*(1-t*t)*(1+.136*Math.sin(i*.249)*t)
    return [x,z,y]
  }
  for(let i=0;i<32;i++)for(let j=0;j<4;j++){
    const t=j*.25
    const P=[ring(t,i),ring(t,i+1),ring(t+.25,i+1),ring(t+.25,i)]
    k.art.put('lawn',P.map(p=>q(...p)),P.map(([x,z])=>[x/14,z/14]),0xe8e4bd,
      j?undefined:[[0,2,3]],false)
  }
  for(const [x,z,h,r] of [[22.319,28.326,.416,2.891],[18.98,28.416,.354,1.998],[26.262,26.887,.371,2.038]]){
    sapling(s,x,z,r*.629,h,x*.675)
  }
  for(const d of signs)post(28.679+d*.11,23.421,.086,.089,.029,3.774,metal)
  for(const v of [2.301,3.44,3.729])post(28.681,23.421,.337,.074,v,v+.076,metal)
  s.light(37.94,24.931,4.439)
  s.kerb([30.112,20.667],[30.112,31.827],.846,.029,.688,0x355232)
  s.patch(30.119,26.254,.869,11.21,'hedge',.716)
  groundcover(s,30.073,26.328,.68,11.169,.417,62,.476)
  s.bench(19.592,23.513,pi)
  s.bench(14.879,22.816,pi)
  // Equipment enclosure with aluminium grilles, service leaf and a fine
  // horizontal slot. Its footprint tucks into the laboratory return.
  post(15.107,36.39,18.166,6.496,-.281,13.216,0xd4cabb,0xb8b6a7)
  const side=edge(s,[24.209,33.162],[6.018,33.162])
  const west=edge(s,[5.993,33.137],[5.993,39.432])
  for(const e of [side,west]){
    e.panel(.04,e.w-.037,.012,13.204,'quartz',.042,0xfcf9ed)
    e.bar(.005,e.w-.027,13.171,13.456,concrete,.291,-.109)
    e.bar(.024,e.w-.03,11.59,11.69,0xacaba2,.148)
    e.bar(.012,e.w-.033,4.703,4.744,0xbcb8b3,.041,.046)
    e.panel(1.117,e.w-.749,9.807,10.19,'louver',.198,0x686868)
  }
  for(let j=0;j<5;j++){
    const x=2.04+j*1.286
    side.panel(x,x+1.253,.362,2.621,'louver',.127,0x717473)
    side.bar(x,x+.048,.202,2.735,frame,.171)
    side.bar(x+.224,x+.267,1.355,1.43,metal,.197)
  }
  side.panel(9.903,11.276,.249,2.672,'louver',.142,0x68676a)
  for(let i=0;i<3;i++)side.bar(14.16+i*.864,14.917+i*.864,.041,2.684,0xb5b1a7,.231,.118)
  for(const x of [14.262,14.788])side.bar(x,x+.031,.982,1.242,metal,.27,.212)
  const sign=edge(s,[14.319,24.045],[14.319,21.826])
  column(s,14.319,22.876,.061,.026,3.662,metal,8)
  for(const [r,d,c] of [[.623,.072,0xd2493e],[.551,.084,0x315a9c]]){
    for(let i=0;i<20;i++){
      const p=j=>sign.l.q(1.169+r*Math.cos(j*pi*.1),d,3.153+r*Math.sin(j*pi*.1))
      k.triangle(sign.l.q(1.169,d,3.153),p(i),p(i+1),c)
    }
  }
  // Fine white paint and diagonal strike belong to the same sign.
  const p=(u,v)=>sign.l.q(u,.099,v)
  k.art.illustration('Lower campus · no parking',160,160,(ctx,w,h)=>{
    ctx.fillStyle='#f9f7eb';ctx.font='bold 116px Arial';ctx.textAlign='center'
    ctx.fillText('P',w/2,h*.767)
    ctx.beginPath();ctx.moveTo(5,5);ctx.lineTo(w-5,h-5)
    ctx.strokeStyle='#cb342c';ctx.lineWidth=20;ctx.stroke()
  })([p(.768,2.752),p(1.57,2.752),p(1.57,3.554),p(.768,3.554)])
}


export function clinicGarden(s){
  s.patch(21.762,25.537,22.718,15.904,'granite',.054)
  s.patch(34.123,19.762,9.063,5.738,'granite',.052)
  s.patch(35.736,15.076,4.013,3.747,'asphalt',.039)
  // The flagstones turn beneath the green pots to meet the angled
  // crosswalk. Keep the bicycle strip on the building side of the line.
  const T=-.474
  const P=[[1.211,17.043],[1.211,21.634],[11.291,24.018],[14.676,24.018],[18.183,22.299],
    [27.758,22.419],[35.791,20.381],[35.791,17.043]]
  for(const [A,B] of [[1.211,11.291],[11.291,18.183],[18.183,27.758],[27.758,35.791]]){
    const points=P.filter(([x,z])=>x>=A&&x<=B&&z>17.1)
    const ring=[[A,17.043],...points,[B,17.043]]
    s.k.art.floor('granite',ring.map(p=>s.q(...p,.065)),ring.map(([x,z])=>s.k.point(0,0,x,z,T)),0xf2f5fc,true)
  }
  bank(s)
  // The far row of cycads marks the end of the straight service lane.
  s.patch(35.827,21.494,6.018,9.008,'granite',.068,0xf2f5fc,T)
  for(let i=0;i<3;i++)timberPot(s,36.197,18.824+2.417*i,17+i,.072,.612)
  for(let j=0;j<4;j++)s.post(35.989-2.083*j,27.289,.156,.145,.008,2.811,0xece5d9)
  s.post(32.83,27.289,6.539,.201,2.751,2.936,0xe9e4db,0xf5f0e5,0,true)
  for(let j=0;j<4;j++){
    const x=38.247-.891*j,z=18.934+j*.587
    column(s,x,z,.046,.067,.484,metal,8)
    column(s,x,z,.046,.38,.46,0x772123,8)
  }
  // A narrow curb leads back out to the north side of the service road.
  s.kerb([.023,16.978],[35.464,16.978],.117,.012,.142,0x9c9995,concrete)
  s.kerb([32.813,13.251],[35.716,13.251],.124,.016,.15,0x95928e,concrete)
  s.k.flush('Teaching D · garden and service enclosure')
}

function undercroft(s,i){
  const lo=i===1?-5.756:-6.31
  const [a,z,gap]=i===1?[432.213,100.81,451.456]:[502.146,101.111,522.232]
  // The lower wall follows the break of the upper plinth and returns
  // obliquely to meet the projecting end of the lecture rooms.
  const arm=i===1?461.642:534.212
  const end=i===1?114.49:115.469
  const P=[[a,z-.853],[gap,z-.853],[arm,end]]
  const U=[[gap-.791,z-.78],[arm-.053,end-.139],[arm+.291,end-.152],[arm+.351,z-.588]]
  s.base(U,-.684,-.057,concrete,0xcfbfad,true)
  s.fill(U,'terrazzo',.019)
  for(let j=0;j<2;j++){
    const p=P[j],q=P[j+1]
    const e=edge(s,p,q)
    e.bar(.013,e.w-.016,lo,-.456,0xb9aca2,.273,-.269)
    for(const y of [-.87,-1.161])e.panel(.021,e.w-.031,y,y+.049,0x998d84,.019)
    if(i===1){
      e.curtain(-5.152,-1.106,1,1.522,{band:.439,trim:frame,light:0})
    }else if(i===2&&j===0){
      e.panel(0,e.w,-5.301,-.713,'greyBrick',.054,0xe6e1d8)
    }
    e.bar(.01,e.w-.01,-.789,-.571,concrete,1.071)
  }
  s.rail([a+.297,z-.043],[gap-.072,z-.039],.049,1.166,frame,.842)
  s.rail([gap-.673,z+.187],[arm-.171,end-.103],.032,1.132,frame,.792)
  s.post((gap+a)/2,z-.041,gap-a,.215,-.269,.192,0xbaaf9c)
}


export function rearGarden(s,i){
  if(!i)return
  const g=site(s.k)
  undercroft(s,i)
  const a=i===1?432.421:502.363,b=i===1?461.506:534.011
  const z=i===1?101.138:101.535
  const patch=[[a,z],[a,z+13.46],[a+4.596,z+14.844],[b-1.683,z+13.438],[b-11.622,z]]
  g.fill(patch,'lawn',.182,0xf2f1d9)
  g.path(patch,.176,'granite',.217,true)
  for(let j=0;j<3;j++){
    const u=a+6.881+6.072*j
    g.tree(u,z+7.823,2.693+.087*j,.622,j?2:3)
    if(!j)g.tree(u+.463,z+3.622,1.578,.328,3)
  }
  g.stripe([a-1.911,119.632],[b-1.41,119.29],6.488,'granite',.176)
  g.stripe([a-1.946,122.67],[b-1.346,122.37],.128,'ash',.196)
  for(const u of [a+2.37,b-4.892])g.bench(u,117.728)
  for(const u of [a+1.81,b-8.095]){
    g.light(u,114.372)
    groundcover(g,u,114.016,4.23,1.089,.673,31,.102)
  }
  if(i===1){
    const v=x=>126.97-.00831*(x-325.9)
    for(const [l,r] of [[273.871,312.877],[321.64,363.248],[387.603,418.643],[423.69,484.53],[493.819,551.468],[562.24,575.061]]){
      g.kerb([l,v(l)],[r,v(r)],.189,.017,.282,0x8a8986,0xd5d1c6)
      g.stripe([l,v(l)-.713],[r,v(r)-.713],1.192,'granite',.192)
    }
  }
}
