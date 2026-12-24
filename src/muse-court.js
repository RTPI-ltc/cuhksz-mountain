// Calibrated to the lawn panorama (69984403). The axial path has a
// continuous drain. The seats and standards sit on its two different edges.
import {site,signs,pi,arc,smooth} from './site.js'
import {museFrame,hatch} from './streetscape.js'
import {edge,milk,concrete,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {spray,topiary} from './horticulture.js'
import {breakPaint} from './road-paint.js'
import {word} from './lettering.js'

const grey=0xb5b2b1,granite=0xd6d3cc,yellow=0xe7c36c
const angle=-1.0457
const pathOrigin=[-11.14,-5.955]
function lamp(s,x,z,yaw=0,tall=4.386){
  const l=site(s.k,[...s.p(x,z),s.angle+yaw],s.y(x,z))
  const h=tall+.142
  l.post(0,0,.187,.168,-.087,1.274,0x93999d)
  l.post(0,0,.206,.181,.079,.272,0x7e7e87)
  for(const j of signs){
    l.post(.082*j,0,.032,.143,1.265,h-.312,0x9d9fa2)
    l.post(.059*j,0,.014,.106,1.28,h-.309,0xe8e6d8)
    l.post(0,j*.09,.092,.009,1.025,1.112,frame)
    l.post(0,j*.089,.094,.01,h-.351,h-.287,0xf6f2d9)
  }
  l.post(0,0,.188,.17,h-.324,h,0x656a70,grey)
  l.post(0,0,.146,.125,h-.344,h-.321,0xe8e2d2)
  l.diffuser(0,0,h-.354,.114,.108,4.93,4.575,1.45)
}
function stoneSeat(s,start,z,length,near=1.094,far=.698){
  const {q,k,post}=s,end=start+length,finish=0xdad6d3
  for(const [x,X] of [[start,start+near],[end-far,end]]){
    const face=(h,d)=>[q(x,z-d,h),q(x,z+d,h),q(X,z+d,h),q(X,z-d,h)]
    const P=face(.263,.171),U=face(.682,.307)
    for(let i=0;i<4;i++)k.quad(P[i],P[(i+1)%4],U[(i+1)%4],U[i],i%2?0xc8c6c5:finish)
    k.quad(...U,0xe2e1dd)
    post((x+X)/2,z,X-x-.117,.305,.137,.275,0x7d7773)
  }
  const mid=(start+near+end-far)*.5,w=length-near-far
  post(mid,z,w,.407,.107,.611,0xb7b2ad,0x423127)
  for(let i=0;i<6;i++){
    const v=z+.099*(i-2.5)
    post(mid,v,w-.024,.088,.604,.688,0x644b36,i%3===0?0x926945:0x815a3e)
    for(const x of [start+near+.098,end-far-.098])post(x,v,.017,.016,.687,.693,0x534434)
  }
  for(const i of signs)post(mid,z+i*.277,w,.031,.542,.637,0x5e4028)
}
function treeBrace(s,x,z,y,h,phase){
  for(let j=0;j<3;j++){
    const a=2.0944*j+phase,p=(r,H)=>s.q(x+Math.cos(a)*r,z+Math.sin(a)*r,y+H)
    beam(s.k,p(1.541,.03),p(.075,h),.068,.071,0x405e49)
    beam(s.k,p(.635,h*.621),p(.576,h*.667),.077,.079,0x9aa995)
  }
}
function winterTree(s,x,z){
  // In the winter panorama the buttressed tree by the bend is leafless.
  const {k}=s
  const p=(r,a,h)=>s.q(x+Math.cos(a)*r,z+Math.sin(a)*r,h+.135)
  const b=(a,c,d,r=.62)=>beam(k,a,c,d,d,0x503e33,d*r,d*r)
  const A=p(0,0,0),B=p(.105,2.56,2.618),C=p(.17,1.86,4.881)
  b(A,B,.348,.75)
  b(B,C,.258)
  b(C,p(.817,2,8.181),.137)
  for(let i=0;i<21;i++){
    const a=i*2.399,mid=i<9?B:C
    const reach=i<9?2.89+i*.114:4.831-i*.132
    const H=3.589+i*.227+.472*Math.sin(a)
    const M=p(reach*.53,a+.12,H),N=p(reach*.9,a,H+.979)
    b(mid,M,.131-i*.0021)
    b(M,N,.082-i*.0014)
    b(N,p(reach*1.12,a-.121,H+2.024),.042)
    for(const j of signs){
      const Q=p(reach*(j>0?.883:1.153),a+.267*j,H+1.432)
      b(j>0?M:N,Q,.038)
      b(Q,p(reach*1.18,a+.306*j,H+1.879),.021)
      b(Q,p(reach*.98,a+.218*j,H+2.289),.022)
      if((i+j)%4===0)spray(s,x+reach*Math.cos(a),z+reach*Math.sin(a),H+2.026,.627,.461,0x83743d,a,.43)
    }
  }
  treeBrace(s,x,z,.113,3.218,.37)
  column(s,x-.095,z+.072,.172,3.238,3.365,0x485145)
}
function walk(s,g,bunny){
  const {k}=s
  const P=site(k,[...s.p(...pathOrigin),s.angle+angle],82.10)
  const [x,z]=s.uv(P.p(-32.807,0)),[u,v]=s.uv(P.p(11.422,0))
  g.stripe([x,z],[u,v],3.493,'granite',.193,0xd9d8d5)
  g.stripe([x,z],[u,v],3.226,'guideBrick',.202,0xd1c6c0)
  for(const j of signs){
    const a=s.uv(P.p(-32.736,1.601*j)),b=s.uv(P.p(11.354,1.601*j))
    g.stripe(a,b,.098,granite,.211)
    g.stripe(s.uv(P.p(-32.723,1.52*j)),s.uv(P.p(11.354,1.52*j)),.031,0x807b73,.216)
  }
  for(let j=-23;j<8;j++){
    const a=s.uv(P.p(j*1.425+.018,0)),b=s.uv(P.p(j*1.425+1.419,0))
    g.stripe(a,b,.298,'granite',.219,0xdddedd)
    g.stripe(a,b,.152,'grill',.222,0xa4a1a1)
  }
  stoneSeat(P,1.543,1.416,4.233)
  stoneSeat(P,-10.425,-1.372,5.288,.826,1.146)
  stoneSeat(P,-25.84,-1.371,6.911)
  for(const d of [-25.71,-10.18,-1.91,8.76])lamp(P,d,-1.928,d===-1.91?.934:.061,4.375)
  lamp(s,5.88,-4.86,.731,4.316)
  lamp(s,-1.71,-16.012,-.085,4.545)
  lamp(s,-22.79,17.284,1.147,4.29)
  winterTree(s,1.337,-10.827)
  const hares=[[-2.982,-3.371,.721,-1.064],[-3.524,-3.342,.396,-.515],[-3.891,-3.481,.287,.416],
    [-7.667,-7.522,.292,-.63],[-7.438,-7.714,.269,2.241],[-3.013,6.523,.311,2.917],[-1.588,9.924,.32,1.13],
    [-5.775,10.176,.208,.926],[-13.3,1.606,.192,-1.39],[-31.715,-5.835,.64,-1.03],[-42.381,1.629,.24,2.5]]
  for(const [x,z,r,a] of hares)bunny(s,x,z,r,a,r>.6?0xb58558:r<.289?0xceced1:0xf9f7ef)
  for(const [x,z,r] of [[-37.1,2.469,4.793],[-33.717,.532,3.82],[-46.591,-3.292,3.384],
    [-30.136,9.941,3.87],[-34.54,16.108,4.358],[-42.54,11.446,3.52],[-28.339,14.713,2.92]]){
    g.tree(x,z,r,.32+.17*Math.sin(x),2,.126)
    treeBrace(g,x,z,.132,2.889,x*.611)
  }
  for(const [x,z,r] of [[-19.332,4.725,1.076],[-24.469,9.98,1.671],[-26.32,13.961,1.354],[-30.712,20.145,1.625]])
    topiary(g,x,z,r*.857,r,0x90b068)
  k.passage('Muse · seat-lined walk',...[-24,-19.21,-10.95,-5.37,1.774,7.31,11.29].map(u=>g.q(...s.uv(P.p(u,0)),.221)))
  k.flush('Muse · inlaid seats, offset kerbs, lawn ornaments and open lamps')
}

function ornaments(s,pebble){
  const l=edge(s,[13.664,17.847],[13.664,11.573]).l
  l.post(2.911,0,5.645,.518,.109,.298,grey,milk)
  word(l,'MUSE',2.911,.065,.26,5.487,1.214,.235,0xf3f2ef,0xc0bebb,1.037)
  for(const j of signs){
    const c=j===1?0x6fb5cd:0xa0b961
    const t=site(s.k,[...s.p(13.634,10.18+j*.557),s.angle-.217*j],82.29)
    const ball=(x,z,y,w,d,h,col,a=0)=>pebble(t,x,z,y,w,d,h,col,0,a)
    ball(0,0,.204,.394,.44,.207,0xddd3ac)
    ball(0,0,.583,.365,.42,.494,j===1?0xa5454b:0x276058)
    ball(.034,0,1.139,.383,.455,.342,0xeae7dc)
    ball(-.036,0,1.345,.351,.41,.195,c)
    ball(.336,0,1.094,.113,.182,.112,0xf8f7ec)
    ball(.434,0,1.147,.039,.047,.042,0x81463b)
    for(const i of signs){
      ball(.029,i*.156,1.703,.086,.107,.278,c,.265*i)
      ball(.092,i*.156,1.695,.035,.068,.219,0xe3ac9a,.264*i)
      ball(.372,i*.201,1.233,.044,.051,.072,0x39383a)
      ball(.19,i*.358,.608,.139,.127,.156,0xeae7df,.236*i)
      ball(.22,i*.233,.139,.192,.153,.112,0xeae7df)
    }
  }
  s.post(13.72,17.943,.29,.27,.071,.747,0x953132)
  column(s,13.72,17.943,.211,.727,.794,0xb53939)
  column(s,13.72,17.943,.118,.794,.858,0x783132)
}
function drive(s,g){
  const {k}=g
  // The kerb returns turn back to the road. The narrow inner drive has
  // no centre stripe, and the keep-clear marking abuts the three flights.
  const spine=smooth([[52.117,15.223],[39.77,15.214],[25.24,15.102],[20.02,14.416],[16.924,11.96],
    [15.731,8.392],[13.747,.564],[10.901,-11.902],[9.937,-15.14],[7.482,-17.717],
    [3.166,-18.426],[-9.334,-18.435],[-33.916,-18.435]],5,false)
  breakPaint(g,51.971,15.229,1.27,13.654)
  g.path(spine,5.493,'granite',.197)
  g.path(spine,4.886,'asphalt',.206)
  for(const j of signs){
    const border=(amount)=>spine.map(([x,z],i)=>{
      const a=spine[Math.max(0,i-1)],b=spine[Math.min(spine.length-1,i+1)]
      const t=Math.atan2(b[1]-a[1],b[0]-a[0])
      return [x+Math.sin(t)*amount*j,z-Math.cos(t)*amount*j]
    })
    const join=51.828-(j===1?5.497:4.143)
    const clipped=d=>[[join,15.228+d*j],...border(d).filter(p=>p[0]<join-.02)]
    g.path(clipped(2.211),.103,yellow,.236)
    g.path(clipped(2.522),.167,'granite',.228)
  }
  const pad=16.44,west=-51.881
  g.patch(-51.927,-15.998,1.082,10.582,'granite',.209)
  g.patch(west+pad/2,-15.88,pad+.343,10.571,'asphalt',.215)
  g.patch(-34.679,-15.88,3.793,10.553,'asphalt',.216)
  hatch(g,west+(pad+2.33)/2,-15.88,pad+2.33,10.343,0xe5c06f)
  g.patch(-52.141,-15.916,.267,10.624,'grill',.234)
  g.patch(-27.74,-13.462,10.113,4.912,'asphalt',.217)
  for(const x of [-32.671,-30.16,-27.648,-25.136,-22.623])g.patch(x,-13.452,.088,4.829,0xe5e3ce,.233)
  g.patch(-27.639,-11.117,10.112,.113,0xe8dec6,.235)
  // The edges of the two small turning flares sit on the same pavement
  // as the inner drive. There is an open gap to the through road.
  for(const j of signs){
    const start=15.228+j*2.44
    const R=j===1?5.497:4.143
    const corner=arc(51.828-R,start+j*R,R,R,-pi*.5*j,0,18)
    g.fill([...corner,[51.977,start],[51.977,15.205],[51.828-R,15.205]],'asphalt',.212)
    g.path(corner,.187,'granite',.228)
    const line=arc(51.828-R,start+j*R,R+.232,R+.232,-pi*.5*j,0,18)
    g.path(line,.099,yellow,.242)
  }
  k.passage('Muse · curved approach to the lawn',...[spine[1],spine[10],spine[16],spine[24],spine[34],spine[40],spine[45],spine[49],[-4.291,-18.42]].map(t=>g.q(...t,.219)))
  k.passage('Muse · across the service drive to Luna Marina',g.q(-6.91,-14.031,.22),g.q(-5.541,-16.18,.22),
    g.q(-6.852,-18.42,.219),g.q(-8.125,-20.951,.211),g.q(-10.082,-26.123,.206),
    g.q(-20.74,-26.123,.202),g.q(-20.74,-32.83,.202))
}
export function court(s,g,pebble,bunny){
  g.fill([[-51.92,-10.766],[-34.359,-10.678],[-22.605,-10.996],[-22.603,-15.957],
    [6.112,-15.958],[9.14,-10.904],[14.703,12.217],[16.924,14.5],[20.213,17.364],
    [27.517,17.366],[27.285,22.51],[-21.22,22.55],[-34.46,33.426],[-45.086,28.13],[-52.81,7.72]],
    'lawn',.156,0xd1dfc9)
  drive(s,g)
  walk(s,g,bunny)
  ornaments(s,pebble)
  s.k.flush('Muse · entry drive, MUSE letters and paired rabbits')
}
