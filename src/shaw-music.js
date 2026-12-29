// Music hall beside the lobby (VR 144). Coordinates run east from the
// entrance. The platform and shell are in the same frame as the east stair.
import {edge,frame,metal,milk} from './envelope.js'
import {signs,pi} from './site.js'
import {room,white} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {plaque} from './meeting-boards.js'
import {theatre} from './theatre-seating.js'
import {deck,pair,flight} from './shaw-room.js'
import {batten,flood} from './shaw-lights.js'

const maple=0xbd824e,dusk=0x3f2f28,ash=0xe2d4c8,seat=0xe1d0bf,black=0x1d191e
const stage=.527,lip=-26.613,base=.016,side=8.987,upper=4.8,crest=7.096
const first=-24.641,top=-17.617,aisle=3.907,high=3.469
const boards='concertBoards',tint=0xab7054,balcony=-19.167

// Two entrance levels. The stair under the upper seats starts just
// beyond the pair under the east stair, one metre below the rear aisle.
function entry(s){
  const {post,k,q}=s
  const pale=0xd7cfc5
  deck(s,-10.486,-7.591,-15.272,-12.496,base,pale,.33,'porcelain')
  flight(s,-7.632,-13.906,0,2.212,1.544,base,1,6,maple,'maple',true)
  deck(s,-6.113,side,-15.278,-12.492,1,pale,.297,'porcelain')
  deck(s,-10.366,side,-15.208,-12.352,upper,pale,.283,'porcelain')
  // Leave the doors at the head of the two aisles clear of the chair backs.
  for(const m of signs){
    const x=aisle*m
    pair(s,'Shaw concert stalls '+(m<0?'west':'east'),x,-15.157,pi,1.543,2.337,1,
      {colour:0x8b5335,lit:true})
  }
  for(const [a,b] of [[-10.238,-4.668],[-3.141,3.138],[4.673,side]]){
    post((a+b)/2,-15.155,b-a,.217,.669,4.781,dusk)
    s.panel([b,-15.282],[a,-15.282],1.04,4.477,'louver',0x3e322d)
  }
  post(0,-15.311,6.131,.157,1.374,2.665,black)
  for(let i=-3;i<4;i++)post(i*.842,-15.402,.824,.046,1.429,2.573,0x544d4a)
  for(const x of [-8.127,-4.041,.211,4.069]){
    post(x,-13.897,.952,.111,4.429,4.522,milk,milk,0,true)
    s.diffuser(x,-13.898,4.421,.924,.115,4.736,4.23,.832)
  }
  k.passage('Shaw music · through the sound lock',q(-20.362,-13.017,.013),
    q(-16.444,-14.139,.013),q(-12.244,-14.139,.013),q(-10.816,-14.139,.013),
    q(-9.029,-13.906,base),q(-7.686,-13.906,base),q(-6.068,-13.906,1),
    q(-aisle,-13.906,1),q(-aisle,-15.158,1),q(-aisle,-16.189,1))
  // Upper cross passage behind the stepped rows. The central landing
  // serves both doors. Their exact jamb positions are estimated.
  pair(s,'Shaw music upper',-9.161,-12.479,0,1.672,2.364,upper,{vision:true,lit:true})
  post(-9.13,-12.449,2.074,.196,7.143,11.63,tint)
  post(-8.224,-12.456,.417,.204,upper,7.337,tint)
  post(-10.008,-12.466,.211,.214,upper,9.851,tint)
  post(-.633,-12.485,14.882,.173,4.798,10.91,0xb69778)
  post(-9.122,-14.016,2.143,.197,upper,10.845,tint)
  flight(s,-8.113,-13.253,0,1.283,3.614,upper,crest,14,maple,'maple')
  beam(k,q(-8.105,-12.754,5.827),q(-4.524,-12.754,8.069),.057,.071,metal)
  deck(s,-4.504,4.584,-13.902,-12.603,crest,maple,.297,'maple')
  deck(s,4.571,side,-13.915,-12.601,crest,maple,.308,'maple')
  for(const x of [-7.58,-4.223,.43,4.532]){
    post(x,-13.25,.75,.123,9.682,9.751,milk,milk,0,true)
    s.diffuser(x,-13.26,9.671,.76,.128,3.568,4.473,.931)
  }
  for(const [a,b] of [[-side,-4.181],[-2.738,2.739],[4.192,side]]){
    post((a+b)/2,-13.918,b-a,.174,4.738,11.652,dusk)
    // Narrow downlights on the dark rear wall of the gallery.
    const bands=[5.271,7.666,8.718,9.467,9.726,11.57]
    for(let j=1;j<bands.length;j++){
      const count=Math.ceil((b-a)/.318),level=bands[j],start=bands[j-1]
      const spot=(x,h)=>{
        const w=.178+.249*Math.max(0,9.523-h)
        const d=Math.abs(x/1.537-Math.round(x/1.537))*1.537
        const v=Math.round(Math.exp(-((d/w)**2)-((h-8.761)**2)/1.215)*97)
        return 0x232428+v*0x10101
      }
      for(let i=0;i<count;i++){
        const x=b+(a-b)*i/count,X=b+(a-b)*(i+1)/count
        const points=[[x,start],[X,start],[X,level],[x,level]]
        k.art.skin('louver',points.map(([u,h])=>q(u,-14.021,h)),x-X,level-start,
          points.map(p=>spot(...p)),(b-x)/k.art.surfaces.louver[0],start/k.art.surfaces.louver[1])
      }
    }
  }
  for(const m of signs){
    const x=m*high
    post(x,-13.908,1.493,.177,4.78,crest-.02,tint)
    post(x,-13.908,1.493,.177,crest+2.366,11.73,black)
    pair(s,'Shaw concert balcony '+(m<0?'west':'east'),x,-13.917,pi,1.469,2.382,crest,
      {colour:0x875d3e,lit:true})
    deck(s,x-.726,x+.725,-14.177,-13.687,crest,maple,.232,'maple')
  }
  k.passage('Shaw music · short upper stair',q(-11.519,-12.281,upper),
    q(-11.519,-11.138,upper),q(-9.161,-11.138,upper),q(-9.161,-12.48,upper),
    q(-9.161,-13.253,upper),q(-8.126,-13.253,upper),q(-4.484,-13.253,crest),q(-high,-13.253,crest))
  k.passage('Shaw music · behind the balcony',q(-high,-13.253,crest),q(high,-13.253,crest))
  k.flush('Shaw centre · music hall locks at two levels')
}

// The centre row faces the platform. The ends of the shorter fan rows
// sit closer to the stage, on the same tread as the corresponding centre.
function musicRows(s){
  const {post,k,q,patch}=s
  const chairs=theatre(s,'Concert hall','concert')
  const place=(x,z,h,n,a=0)=>{
    const cloth=h>2?0xc4af8d:h>.53?0xb2a090:z>first+.79?0xc9b3a6:seat
    chairs.row(x,z,h,Array(n).fill(cloth),a)
  }
  const width=[3,3,5,6,6,6,6,6],height=[base,base,.25,.4,.55,.7,.85,1]
  deck(s,-side,side,-27.996,first+1.577,base,maple,.304,'rakedOak',0x99613c)
  for(const [j,n] of width.entries()){
    const z=first+1.05*j,h=height[j]
    if(j>=2){
      deck(s,-side,side,z-.525,z+.526,h,maple,.234,'rakedOak',0x99613c)
      for(const m of signs)patch(m*aisle,z-.491,.921,.052,0x91643e,h+.006)
    }
    place(0,z,h,12)
    for(const m of signs)place(m*(4.659+(n-1)*.274),z-.052-(n-1)*.023,h,n,-m*.082)
    if(j>=2&&j<7)for(const m of signs)post(m*8.863,z,.117,.341,h+.031,h+.096,0xd38652)
  }
  // Small dark numbers printed on the light fabric in the first rows.
  for(let j=0;j<2;j++)for(let i=0;i<12;i++){
    const x=(i-5.5)*.55,z=first+j*1.05,h=base+.499
    k.art.sign([q(x+.064,z-.156,h),q(x-.064,z-.156,h),q(x-.064,z-.055,h+.009),q(x+.064,z-.055,h+.009)],
      String(i+1),'',{fg:'#574839',font:'500'})
  }
  deck(s,-side,side,first+7.5*1.05,-15.132,1,maple,.316,'rakedOak',0xbcafad)
  const a=[5,8,9,9],Y=[5.016,5.554,6.105,6.631]
  for(const [j,n] of a.entries()){
    const z=top+1.037*j,h=Y[j],b=z-.518
    place(0,z,h,10)
    for(const m of signs)place(m*(4.251+(n-1)*.274),z-.045-(n-1)*.019,h,n,-m*.079)
    for(const [x,X] of [[-side,-high-.626],[-high+.626,high-.626],[high+.626,side]]){
      post((x+X)/2,z,X-x,1.038,4.279,h-.014,tint,maple,0,true)
      patch((x+X)/2,z,X-x-.004,1.041,'maple',h)
    }
  }
  for(const m of signs){
    // One continuous stepped gangway with a level landing inside each
    // door. Both wings share the same tread and riser dimensions.
    const x=m*high
    flight(s,x,-18.141,pi/2,1.267,3.777,4.9,crest,14)
    deck(s,x-.63,x+.63,-14.369,-14.123,crest,maple,.262,'maple')
  }
  deck(s,-side,side,balcony,top-.518,4.9,maple,.454,'maple')
  post(0,-17.069,side*2,4.228,3.037,4.523,0xcf9c75,0xd6a480,0,true)
  post(0,balcony,side*2,.271,3.068,5.194,0x9f644c)
  s.panel([side,balcony-.147],[-side,balcony-.147],3.136,5.139,'acousticOak',[0x9c7266,0x915c59,0xbf9585,0xd4ad99])
  for(const h of [3.124,5.169,5.547])post(0,balcony-.086,17.933,.094,h,h+.071,h>5.3?dusk:maple)
  for(let j=-10;j<=10;j++)post(.867*j,balcony-.084,.039,.042,5.187,5.578,metal)
  for(const m of signs){
    batten(s,6.64*m,balcony-.369,3.985,4.457,9,false,pi)
    post(6.67*m,balcony-.331,4.828,.034,4.564,4.631,black)
    const x=m*aisle
    const risers=Y.map((_,i)=>{
      const at=i*1.037+top+.14
      const n=Math.min(14,Math.ceil((at+18.141)*14/3.777))
      return q(m*high,at,4.9+(crest-4.9)*n/14)
    })
    k.passage('Shaw music · '+(m<0?'west':'east')+' stalls',q(x,-16.189,1),
      ...height.map((h,i)=>q(x,first+i*1.05,h)).reverse(),q(x,-25.746,base))
    k.passage('Shaw music · '+(m<0?'west':'east')+' balcony',q(m*high,-13.253,crest),
      q(m*high,-14.153,crest),...risers.reverse(),
      q(m*high,-18.57,4.9))
  }
  k.passage('Shaw music · above the lights',q(-high,-18.57,4.9),q(0,-18.57,4.9),q(high,-18.57,4.9))
  chairs.finish()
  k.flush('Shaw music · fan rows, aisle steps and balcony')
}

// A shallow polygonal apron projects towards the first centre row.
// The narrow stairs at the ends of the aisle stay below the side doors.
function platform(s){
  const {post,patch,k,q}=s
  const shape=[[-5.993,-34.132],[-6.799,-28.568],[-6.643,-27.192],
    [-4.702,lip],[4.702,lip],[6.643,-27.192],[6.799,-28.568],[5.993,-34.132]]
  s.base(shape,-.249,stage-.017,0x8c4b33)
  // Light from the central bank falls off near both wings. Keep the
  // flooring coordinates continuous across strips of the same apron.
  for(let j=0;j<3;j++){
    const [x,z]=shape[j],[X,Z]=shape[j+1]
    const p=(t,u)=>[u*(x+t*(X-x)),z+t*(Z-z)]
    for(let i=-8;i<8;i++)for(let l=0;l<3;l++){
      const v=i/8,w=v+.125,a=l/3,b=(l+1)/3
      const strip=[p(a,v),p(a,w),p(b,w),p(b,v)]
      s.fill(strip,boards,stage,strip.map(([x,z])=>{
        const r=Math.exp(-x*x/24-(z+29.753)**2/24)
        return 0xa49181+0x10101*Math.round(82*r)
      }))
    }
  }
  for(let j=1;j<shape.length;j++){
    const e=edge(s,shape[j-1],shape[j])
    e.bar(0,e.w,stage-.038,stage+.006,0xb46b45,.027,-.014)
  }
  for(const m of signs){
    const x=m*5.114
    flight(s,x,-26.014,-pi/2,1.148,.881,base,stage,3,0x99583d,'danceOak')
    patch(3.541*m,-27.176,.431,.336,0x20202e,stage+.013)
    patch(3.541*m,-27.183,.336,.268,0x393440,stage+.027)
    patch(3.541*m,-27.218,.077,.021,0x67563c,stage+.033)
    for(let i=0;i<4;i++){
      column(s,m*(.162+1.281*i),-25.794,.054,base+.002,base+.014,metal,8)
      column(s,m*(.162+1.281*i),-25.794,.031,base+.014,base+.021,0x9ee2ba,8)
    }
    k.passage('Shaw music · '+(m<0?'west':'east')+' to the stage',q(m*aisle,-25.746,base),
      q(x,-25.746,base),q(x,-26.899,stage),q(x,-27.676,stage),
      q(.033,-27.276,stage),q(.033,-30.44,stage))
  }
  k.passage('Shaw music · apron crossing',q(-aisle,-25.746,base),q(0,-25.746,base),q(aisle,-25.746,base))
  k.flush('Shaw music · maple stage and access from both side aisles')
}

// Divide the lining into alternating facets. The lower part has a
// perforated face below the timber. Clip the lining around the side door.
function shell(s){
  const {post,k,q}=s
  const top=10.814,level=3.526
  const facets=(a,b,n,lo=0)=>{
    const u=(b[0]-a[0])/n,v=(b[1]-a[1])/n,d=Math.hypot(u,v)
    const at=i=>[a[0]+i*u+(i%2?.047*v/d:0),a[1]+i*v-(i%2?.047*u/d:0)]
    for(let i=1;i<=n;i++){
      const A=at(i-1),B=at(i),f=edge(s,A,B)
      f.bar(0,f.w,lo-.019,top,dusk,.184,-.183,dusk,true)
      // Paint the reflected light from the stage into the vertices of
      // the perforated oak. This needs no shadow maps for extra lamps.
      const brightness=(x,z,h)=>{
        const wash=Math.exp(-x*x/21-(z+33.745)**2/7-(h-1.024)**2/1.73)
        const side=Math.exp(-((Math.abs(x)-7)**2)/1.74-(h-4.718)**2/12.765)
        const rim=Math.exp(-((h-8.962)**2)/1.446)*(.7+.3*Math.cos(x*5.933))
        const value=Math.round(144+16*Math.cos(x*1.9+z*2)-29*Math.max(0,z+23)/9+37*side+48*rim)
        const grey=Math.max(82,Math.min(255,value))
        const channel=(f,scale)=>Math.round(grey*scale+(f-grey*scale)*Math.min(1,wash*1.732))
        const lower=h<level+.001
        return (channel(255,lower?.804:1)<<16)+(channel(255,lower?.623:1)<<8)+channel(172,lower?.678:1)
      }
      const cuts=[lo,...[.537,1.411,2.37,level,5.939,8.963,9.792,top].filter(y=>y>lo)]
      for(let j=1;j<cuts.length;j++){
        const lower=cuts[j-1],upper=cuts[j],high=lower>=level
        const shade=[brightness(...A,lower),brightness(...B,lower),brightness(...B,upper),brightness(...A,upper)]
        const key=high?'acousticFolds':'soundPanel',d=high?.009:.007
        const pts=[[-.003,lower],[f.w+.003,lower],[f.w+.003,upper],[-.003,upper]].map(([x,y])=>f.l.q(x,d,y))
        k.art.skin(key,pts,f.w+.006,upper-lower,shade,0,high?(lower-level)/6.345:lower/3.538)
      }
      f.bar(0,f.w,level-.021,level+.025,0x784939,.044,-.019)
    }
  }
  // Orient each segment with its textured side towards the audience.
  facets([-5.536,-33.914],[5.536,-33.914],14)
  for(const m of signs){
    const edgeStrip=(x,z,X,Z,n,lo=0)=>{
      const a=[x*m,z],b=[X*m,Z]
      facets(m>0?a:b,m>0?b:a,n,lo)
    }
    edgeStrip(5.536,-33.914,6.782,-28.713,8)
    edgeStrip(6.782,-28.713,7.087,-27.409,2)
    edgeStrip(7.087,-27.409,7.51,-25.794,2,m<0?2.178:0)
    edgeStrip(7.51,-25.794,8.894,-21.324,8)
    edgeStrip(8.894,-21.324,side,-15.132,10)
    post(m*9.076,-19.731,.088,8.946,0,11.016,dusk)
    const screens=room(s,m*6.334,-29.326,m>0?.229:-.229)
    screens.post(0,0,.239,.827,3.522,3.954,black)
    screens.post(0,0,.104,.098,3.954,4.243,black)
    screens.post(m*.103,0,.083,1.019,4.219,4.267,black)
    post(m*4.636,-33.113,.552,.191,.757,1.177,black)
    post(m*4.636,-33.011,.437,.019,.893,.94,0x676974)
    post(m*6.91,-26.499,.077,.058,7.483,10.599,black)
    beam(k,q(m*6.964,-26.496,7.594),q(m*6.597,-26.496,6.656),.477,.379,black)
    post(m*7.343,-25.543,.07,.072,2.88,3.229,0xd3c6a4)
    post(m*7.327,-25.534,.04,.075,2.953,3.11,0x6f4334)
  }
  const shield=edge(s,[-5.52,-33.842],[5.52,-33.842])
  plaque(shield,5.443,6.143,2.54)
  // The door at the left of the stage opens into the small wedge-shaped
  // passage behind the shaped lining and continues to the reception area.
  deck(s,-10.372,-6.681,-29.104,-25.663,.014,0x99643d,.293,'rakedOak',0xb49f91)
  post(-8.821,-29.069,3.211,.136,0,3.664,0x785541)
  post(-8.909,-25.727,2.868,.131,0,3.657,0x805c4a)
  post(-8.741,-27.506,3.334,3.429,3.33,3.671,0x9c674c,ash,0,true)
  pair(s,'Shaw music splay',-7.299,-26.597,pi/2+.256,1.679,2.193,.014,
    {lit:true,into:-1,colour:0x513328})
  k.passage('Shaw music · wing door',q(-11.519,-25.218,.013),q(-11.519,-27.965,.013),
    q(-10.371,-27.965,.013),q(-8.638,-27.965,.014),q(-7.299,-26.597,.014),
    q(-6.454,-26.185,base),q(-5.114,-25.746,base))
  k.flush('Shaw music · perforated walnut, crest and wing door')
}

function reflector(s){
  const {k,q,post}=s
  const rows=[-33.417,-29.963,-26.569,-23.067,-19.421,-15.279]
  const ceiling=(x,z)=>9.702+.0054*x*x+.022*(z+27)
  // A slight crown bows each individual reflector. The lighting slots
  // separate real sheets, visible as such from the top gallery.
  for(let j=0;j<rows.length;j++){
    const a=rows[j],b=rows[j+1]??-13.181
    const w=v=>Math.min(9.09,5.817+.254*(v+33.51))
    const at=(u,v)=>[w(v)*u,v+.0032*u*u*w(v)**2]
    const sheet=(u,v,offset)=>{
      const [x,z]=at(u,v)
      return q(x,z,ceiling(x,z)+offset)
    }
    for(let i=0;i<18;i++){
      const l=i/9-1,r=(i+1)/9-1
      k.quad(sheet(l,a+.184,0),sheet(r,a+.184,0),sheet(r,b-.138,0),sheet(l,b-.138,0),0xb4856e)
      k.quad(sheet(l,a+.184,.108),sheet(r,a+.184,.108),sheet(r,a+.184,0),sheet(l,a+.184,0),0xa5786c)
    }
    for(let i=0;i<12;i++){
      const [x,z]=at(i/6-.916,a),y=ceiling(x,z)
      column(s,x,z,.123,y-.039,y+.109,black,10)
      column(s,x,z,.089,y-.063,y-.022,0xfffff9,10)
      s.diffuser(x,z,y-.066,.166,.163,3.466,9.991,.638)
      k.art.batten(q(x,z,y-.101),.087,s.angle,1.472,2.231)
    }
  }
  post(0,-23.883,18.813,21.722,10.336,10.668,black,black,0,true)
  // Bright centre cluster and dimmer outer lamps seen from VR 144f.
  const bank=[.441,.307,.602,.432,.927,.613,2.61,2.984,3.012,3.276,2.824,2.666,1.903,.734,1.317,.829,.521,.417,.286]
  batten(s,-.267,-21.262,10.536,7.324,bank.length,bank,pi)
  for(const m of signs){
    post(m*4.888-.267,-21.262,.067,.069,7.494,10.543,black)
    flood(s,m*3.191,-21.301,7.181,pi)
  }
  k.flush('Shaw music · curved acoustic canopy and battens')
}

export function shawMusic(hall){
  hall.k.art.area('Shaw centre · music hall',.244)
  const s=room(hall,19.6,0)
  entry(s)
  musicRows(s)
  platform(s)
  shell(s)
  reflector(s)
}
