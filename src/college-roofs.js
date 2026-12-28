// Each collector sits below an open row of concrete ribs. Their direction,
// the plant rooms and the intervening service terraces follow the upper
// campus panoramas 181/182. The pipes and individual units are inferred.
import {beam} from './spatial.js'
import {pi,site,signs} from './site.js'
import {edge,concrete,metal,frame,milk,roofPlant} from './envelope.js'

const lintel=0xd0cec7
function rake(s,u,v,w,d,h,a=0,step=2.41,shade=null){
  const k=s.k,f=site(k,[...s.p(u,v),s.angle+a],s.y(u,v)+h)
  const n=Math.max(1,Math.round(w/step)),pitch=w/n
  const bays=Math.max(1,Math.round(d/6.46))
  for(let i=0;i<=n;i++){
    const x=-w*.5+i*pitch
    // Beams, with a real reveal between them; no continuous dark fascia.
    f.post(x,0,.151,d,.676,1.134,concrete,lintel,0,true)
    for(const j of signs)f.post(x,(d*.5-.116)*j,.159,.218,.012,.713,concrete)
    if(i===n)break
    const left=x+.166,right=x+pitch-.284
    for(let j=0;j<bays;j++){
      const z=d*(j/bays-.5)+.252,Z=d*((j+1)/bays-.5)-.252
      k.art.put('solar',[f.q(left,z,.574),f.q(left,Z,.574),f.q(right,Z,.213),f.q(right,z,.213)],
        [[0,0],[(Z-z)/2.07,0],[(Z-z)/2.07,1],[0,1]],shade??((i+j)%5?0xe0d8d3:0xdddfee))
      f.panel([left,z],[left,Z],.053,.576,metal)
    }
  }
  for(let i=0;i<=bays;i++)f.post(0,(d-.14)*(i/bays-.5),w,.134,.51,.791,i===bays?lintel:metal)
}
function plantRoom(s,u,v,w,d,h,H,bg=0x9b9890){
  s.post(u,v,w,d,h-.04,h+H,bg,0xc4c1b8)
  const e=edge(s,[u-w*.5,v+d*.5],[u+w*.5,v+d*.5])
  e.panel(.22,w*.416,h+.063,h+Math.min(H-.2,2.132),'louver',.049,0x777679)
  e.panel(w*.562,w-.32,h+H*.56,h+H*.879,'screen',.048,0x4c4b49)
  for(const i of signs){
    s.post(u,v+i*(d*.5-.083),w,.18,h+H-.021,h+H+.195,lintel)
    s.post(u+i*(w*.5-.086),v,.177,d-.18,h+H-.021,h+H+.167,lintel)
  }
  s.patch(u,v,w-.42,d-.42,'roof',h+H+.026,0xe7e6d4)
  for(let i=-1;i<2;i++){
    const x=u+w*.23*i
    s.post(x,v-.182,.711,d*.61,h+H+.027,h+H+.102,milk)
    s.patch(x,v-.18,.616,d*.55,'louver',h+H+.117,0xaeaca9)
  }
}
function chase(s,x,z,w,y,a=0){
  const f=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+y)
  for(const j of [-.316,0,.316]){
    f.post(0,j,w,.145,.272,.492,0x838b90,0xbbbec3)
    f.post(w*.5,j,.148,.145,.02,.494,0x9d9a93)
  }
  for(let i=0;i<w;i+=3.28)f.post(i-w*.5,0,.192,1.29,.02,.297,concrete)
}
// The Diligentia roofs have separate rows, exposed pipe runs and an
// equipment court. Split every long bank at the open stair / service bays.
// A and C are seen from above in 181d and 182d, B obliquely in 181l/182b.
// The same outline is observed from both sides of the residence,
// against the eight window rows in 187 and 235. Keep the occupied
// storeys below the parapet. The service risers project above it.
export const diliRoof=28.427,diliCoping=29.918
export function diligentiaRoof(s){
  const cap=diliRoof+.059
  const panels=(g,x,z,w,d,n)=>rake(g,x,z,w,d,cap,0,w/n,0xc8bfb1)
  const core=(g,u,v,a=0)=>{
    const n=site(g.k,[...g.p(u,v),g.angle+a],g.y(u,v))
    n.patch(0,0,7.574,12.5,'roof',cap+.044,0xc4b8ac)
    plantRoom(n,-.64,-.09,4.473,4.336,cap,.982,0xb9b1a8)
    roofPlant(n,0,4.362,5.26,1.447,cap+.12,4)
    roofPlant(n,.11,-4.542,5.328,1.376,cap+.12,4)
    chase(n,2.96,.046,11.711,cap+.047,pi/2)
    for(const j of signs){
      n.post(0,6.157*j,7.661,.183,cap+.016,cap+.566,lintel)
      n.post(3.711*j,.1,.178,12.358,cap,cap+.657,lintel)
    }
  }
  // C. A narrow access strip separates the short bank from the plant.
  panels(s,-33.456,-6.834,18.309,13.648,8)
  panels(s,-47.021,-3.271,8.372,6.52,4)
  panels(s,-54.528,-6.831,5.834,13.62,3)
  panels(s,-50.57,-33.925,13.613,24.25,6)
  core(s,-47.134,-14.082)
  chase(s,-22.461,-6.624,12.952,cap+.034,pi/2)
  // B. The court is behind the short end of the garden bridge.
  panels(s,-12.807,-55.539,12.348,18.91,6)
  panels(s,-16.908,-72.473,4.186,13.758,2)
  panels(s,-10.356,-76.507,7.649,5.519,3)
  core(s,-7.935,-69.42,pi/2)
  panels(s,16.154,-72.752,29.731,13.172,12)
  chase(s,14.421,-72.693,12.969,cap+.19,pi/2)
  // A. The second bank rotates with the glazed side of the residence.
  // Leave the setback beside the level-four garden clear. The coping
  // turns at u=24.975, before the old easternmost support rib.
  panels(s,16.311,-12.286,16.9,6.54,8)
  panels(s,12.198,-5.062,8.674,6.583,4)
  panels(s,24.502,-5.096,12.413,6.391,5)
  const a=site(s.k,[...s.p(16.912,-39.32),s.angle+.48014],s.y(16.912,-39.32))
  panels(a,29.858,-3.988,6.674,18.207,3)
  panels(a,23.107,.092,6.029,10.822,3)
  panels(a,23.121,8.943,6.32,6.394,3)
  panels(a,28.574,12.744,4.732,14.118,2)
  panels(a,32.017,8.976,1.857,6.409,1)
  chase(a,26.077,13.13,10.346,cap+.21,pi/2)
  panels(a,13.082,-3.71,6.529,6.082,3)
  core(a,17.894,-9.619,pi/2)
}
// Three shallow collectors run parallel to the B wing. From the north
// square their triangular frames are visible against the sky (image038).
function northPanels(s,h){
  const {l:t}=edge(s,[8.151,-57.882],[39.943,-39.658])
  for(const [x,n] of [[.961,11],[13.791,8],[23.531,9]]){
    const w=1.062*n
    for(let col=0;col<=n;col++){
      const u=x+1.062*col
      const support=(v,d,b,H)=>t.post(u,v,.068,d,h+b,h+H,metal)
      support(.399,.077,.023,1.414)
      support(1.941,.079,.019,.761)
      if(col===n)break
      const p=(a,b,c)=>t.q(u+a,b,h+c)
      t.k.art.put('solar',[p(.009,.291,1.492),p(.009,2.112,.763),p(1.051,2.112,.763),p(1.051,.291,1.492)],
        [[0,0],[0,.985],[1,1],[1,0]],0xdfe1e9)
      t.k.quad(p(.009,.291,1.464),p(1.051,.291,1.464),p(1.051,2.112,.735),p(.009,2.112,.735),0x433d49)
      t.post(u+.531,.353,.043,.045,h+.081,h+1.421,metal)
      for(const sign of signs)beam(t.k,p(.531,.371,.102),p(.531+.463*sign,.336,1.438),.034,.039,0xbebfbc)
    }
    for(const [v,y] of [[.346,.16],[.314,1.437],[2.004,.704]])
      t.post(x+w/2,v,w,.096,h+y,h+y+.053,metal)
  }
}

export function museRoof(s,label,h){
  if(label==='A'){
    rake(s,-11.57,35.031,20.48,13.268,h)
    rake(s,7.45,39.07,16.26,6.27,h)
    rake(s,21.328,36.56,10.176,9.764,h)
    rake(s,32.32,35.58,9.046,12.41,h)
    plantRoom(s,1.39,31.76,4.41,4.94,h,2.82)
    roofPlant(s,9.61,32.34,9.59,3.61,h+.021,4)
    chase(s,10.44,34.97,10.63,h)
  }else if(label==='B'){
    rake(s,33.49,-7.924,19.51,11.336,h,pi/2)
    rake(s,34.919,-24.131,14.576,8.07,h,pi/2)
    northPanels(s,h)
    rake(s,20.437,-44.857,28.458,5.017,h,.52)
    rake(s,9.874,-46.739,11.79,6.114,h,.52)
    plantRoom(s,27.61,-18.17,4.512,5.01,h,3.11)
    roofPlant(s,27.737,-26.72,4.48,6.43,h+.036,2)
    chase(s,26.015,-7.93,12.89,h,pi/2)
    chase(s,25.13,-38.71,11.913,h,.525)
    plantRoom(s,24.97,-39.56,3.44,3.12,h,3.3)
  }else{
    rake(s,-41.887,-36.92,20.202,6.981,h)
    rake(s,-39.699,-46.798,14.021,4.249,h)
    rake(s,-21.293,-51.797,13.86,11.075,36.15,-1.05)
    rake(s,-14.48,-63.20,10.275,12.014,36.15,-1.05)
    plantRoom(s,-48.37,-45.281,4.838,5.71,h,2.819)
    roofPlant(s,-38.357,-42.77,7.93,3.11,h+.024,4)
    chase(s,-42.29,-40.55,17.81,h)
  }
}
export function harmoniaRoof(s,label,h){
  const red=0x923e41
  if(label==='A'){
    for(const x of [-13.384,17.067])rake(s,x,-52.714,16.333,7.138,h,pi/2)
    rake(s,8.364,-38.004,24.877,5.374,h)
    plantRoom(s,-5.387,-45.572,5.026,5.855,h,2.873,red)
    plantRoom(s,20.455,-42.875,5.416,3.528,h,3.124,red)
    roofPlant(s,6.683,-46.011,9.798,3.513,h+.041,3)
    chase(s,5.493,-41.198,20.086,h)
  }else if(label==='B'){
    // The upper loggia of B breaks the roof just before z=22.35.
    rake(s,12.976,8.779,25.496,6.822,h,pi/2)
    rake(s,25.091,.733,9.316,16.086,h,pi/2)
    rake(s,21.554,34.14,6.267,22.451,h,pi/2)
    plantRoom(s,31.121,11.838,5.103,4.629,h,3.797,red)
    plantRoom(s,29.731,29.835,7.074,5.678,h,3.562,red)
    roofPlant(s,29.274,20.724,4.325,7.471,h+.023,2)
    chase(s,25.649,18.691,13.453,h,pi/2)
    s.post(19.481,17.115,5.056,20.975,h-.032,h+.109,frame)
    for(const i of signs)s.post(19.481+i*2.524,17.12,.285,20.947,h+.027,h+1.017,red)
  }else if(label==='C'){
    rake(s,-31.049,44.288,34.283,6.198,h,pi/2)
    for(const z of [29.33,65.043])rake(s,-14.756,z,5.003,11.798,h,pi/2)
    plantRoom(s,-25.184,43.142,5.09,5.41,h,3.318,red)
    plantRoom(s,-30.017,64.434,6.63,4.711,h,3.497,red)
    roofPlant(s,-24.991,53.52,4.48,8.24,h+.02,2)
    chase(s,-27.634,53.467,14.39,h,pi/2)
  }else{
    rake(s,23.386,56.715,7.677,21.918,h,pi/2)
    rake(s,8.146,81.308,13.786,10.695,h)
    rake(s,29.474,82.413,6.469,8.271,h,pi/2)
    plantRoom(s,31.559,72.606,6.147,6.083,h,3.392,red)
    plantRoom(s,28.887,64.874,6.546,5.294,h,3.099,red)
    roofPlant(s,21.416,78.076,7.603,4.167,h+.026,3)
    chase(s,31.138,77.574,6.716,h,pi/2)
    chase(s,21.387,85.873,10.919,h)
  }
}
