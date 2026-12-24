// Each collector sits below an open row of concrete ribs. Their direction,
// the plant rooms and the intervening service terraces follow the upper
// campus panoramas 181/182. The pipes and individual units are inferred.
import {pi,site,signs} from './site.js'
import {edge,concrete,metal,frame,milk,roofPlant} from './envelope.js'

const lintel=0xd0cec7
function rake(s,u,v,w,d,h,a=0,step=2.41){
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
        [[0,0],[(Z-z)/2.07,0],[(Z-z)/2.07,1],[0,1]],(i+j)%5?0xe0d8d3:0xdddfee)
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
    rake(s,20.316,-47.105,28.458,6.622,h,.523)
    rake(s,10.5,-47.41,12.09,6.42,h,.523)
    plantRoom(s,27.61,-18.17,4.512,5.01,h,3.11)
    roofPlant(s,27.737,-26.72,4.48,6.43,h+.036,2)
    chase(s,26.015,-7.93,12.89,h,pi/2)
    chase(s,25.13,-38.71,11.913,h,.525)
    plantRoom(s,24.97,-39.56,3.44,3.12,h,3.3)
  }else{
    rake(s,-41.887,-35.719,20.202,8.24,h)
    rake(s,-39.699,-48.11,14.021,6.287,h)
    rake(s,-22.97,-46.85,22.03,12.232,h,-1.139)
    rake(s,-15.649,-62.539,11.341,12.074,h,-1.139)
    plantRoom(s,-48.37,-45.769,4.838,6.117,h,3.06)
    roofPlant(s,-38.357,-42.77,7.93,3.11,h+.024,4)
    chase(s,-42.29,-40.55,17.81,h)
  }
}
export function harmoniaRoof(s,label,h){
  const red=0x923e41
  if(label==='A'){
    for(const x of [-10.5,20.18])rake(s,x,-52.787,12.18,6.66,h,pi/2)
    rake(s,5.317,-36.79,21.42,5.751,h)
    plantRoom(s,-4.481,-43.129,4.944,5.63,h,2.892,red)
    plantRoom(s,19.4,-42.441,6.96,4.63,h,3.218,red)
    roofPlant(s,6.617,-43.62,7.43,3.577,h+.024,3)
    chase(s,4.73,-40.756,19.23,h)
  }else if(label==='B'){
    rake(s,13.61,-2.23,28.513,6.456,h,pi/2)
    rake(s,24.07,-13.2,7.214,13.53,h,pi/2)
    rake(s,20.018,21.3,6.34,18.993,h,pi/2)
    plantRoom(s,28.211,-4.238,5.19,5.56,h,3.86,red)
    plantRoom(s,27.694,14.13,7.09,5.77,h,3.661,red)
    roofPlant(s,28.117,4.43,4.34,7.44,h+.017,2)
    chase(s,25.211,3.49,13.106,h,pi/2)
    s.post(20.674,3.44,5.098,23.28,h-.032,h+.109,frame)
    for(const i of signs)s.post(20.674+i*2.544,3.44,.286,23.46,h+.028,h+1.008,red)
  }else if(label==='C'){
    rake(s,-31.049,44.288,34.283,6.198,h,pi/2)
    for(const z of [29.33,64.105])rake(s,-14.756,z,5.003,11.798,h,pi/2)
    plantRoom(s,-25.184,43.142,5.09,5.41,h,3.318,red)
    plantRoom(s,-30.017,64.434,6.63,4.711,h,3.497,red)
    roofPlant(s,-24.991,53.52,4.48,8.24,h+.02,2)
    chase(s,-27.634,53.467,14.39,h,pi/2)
  }else{
    rake(s,21.163,55.861,7.89,21.28,h,pi/2)
    rake(s,9.806,87.655,13.412,12.924,h)
    rake(s,29.836,90.989,6.568,8.912,h,pi/2)
    plantRoom(s,31.512,73.73,6.122,6.137,h,3.341,red)
    plantRoom(s,28.6,64.59,6.41,5.137,h,3.1,red)
    roofPlant(s,22.916,87.1,7.604,4.128,h+.023,3)
    chase(s,31.112,82.021,7.27,h,pi/2)
    chase(s,22.448,90.361,10.92,h)
  }
}
