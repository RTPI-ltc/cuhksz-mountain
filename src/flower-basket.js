// The temporary floral display in the university's two Central Avenue
// panoramas. The stone platform, corner lights and hoop share one centre.
import {arc,pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {spray} from './horticulture.js'

const rose=[0xf95483,0xf31d5b,0xff86a6,0xcb0c51,0xffbfd3]
const crown=[0xf48b9a,0xfcafca,0xffdecb,0xfff5ec,0xffcee6,0xeddefc,0xcac6ff]
const white=0xfffcec,metal=0xb2b4b6

// Draw alternating rosettes into the basket wall. Use a repeating run of
// ten panels so there is no repeated seam at the front of the display.
function rosettes(k){
  return k.art.illustration('Central Avenue · flowering pedestal',512,512,g=>{
    g.fillStyle='#324129';g.fillRect(0,0,512,512)
    let seed=326
    const noise=()=>{seed=seed*16807%2147483647;return seed/2147483647}
    const leaf=(x,y,a,w,d,c)=>{
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,d,a,0,pi*2);g.fill()
    }
    for(let i=0;i<8900;i++)leaf(512*noise(),512*noise(),noise()*pi,2+noise()*5,1+noise()*3,
      ['#212e20','#5a6137','#571435','#352518','#671144','#799055','#34272a'][i%7])
    for(let j=0;j<9;j++)for(let i=0;i<7;i++){
      const x=(i+.28+.5*(j%2))*512/7,y=(j+.5)*512/9
      for(let l=0;l<5;l++){
        const a=l*pi*.4
        leaf(x+9*Math.cos(a),y+9*Math.sin(a),a,11,7,l%2?'#cb3f79':'#e5638e')
        leaf(x+11*Math.cos(a),y+11*Math.sin(a),a,5,3,'#ef9bac')
      }
      leaf(x,y,0,6,5,'#912f41')
      leaf(x-4,y+1,0,3,3,'#f1c25c')
    }
  })
}

function stoneLamp(s,u,v){
  const {post}=s
  post(u,v,.476,.45,.52,.589,0x716d65,metal)
  post(u,v,.353,.366,.582,.67,metal)
  post(u,v,.314,.317,.655,.921,white)
  for(const a of signs){
    for(const b of signs)post(u+.156*a,v+.157*b,.022,.022,.642,.977,metal)
    for(const b of signs){
      beam(s.k,s.q(u+.162*a,v,b>0?.908:.678),s.q(u+.162*a,v+.122,.793),.024,.021,metal)
      beam(s.k,s.q(u+.162*a,v,b>0?.908:.678),s.q(u+.162*a,v-.122,.793),.024,.021,metal)
      beam(s.k,s.q(u,v+.162*a,b>0?.908:.678),s.q(u+.122,v+.162*a,.793),.024,.021,metal)
      beam(s.k,s.q(u,v+.162*a,b>0?.908:.678),s.q(u-.122,v+.162*a,.793),.024,.021,metal)
    }
  }
  post(u,v,.365,.352,.911,.968,metal)
  post(u,v,.439,.44,.963,1.006,0x77766b,0xd0cfc2)
}

function plinth(s,u,v){
  const {post,patch}=s
  for(let j=0;j<3;j++){
    const w=9.636-j*.942,t=.238+.143*j
    post(u,v,w,w,j===0?-.04:t-.161,t,0xa1988e,0xbdb6aa)
    patch(u,v,w,w,'sand',t+.01,0xf6ebe0)
    for(const side of signs){
      const end=side*(w*.5-.033)
      post(u,v+end,w+.027,.089,t-.04,t+.006,0xc4b4a2)
      post(u+end,v,.089,w+.023,t-.04,t+.006,0xc4b4a2)
      for(let i=-2;i<=2;i++){
        const offset=w*(i+.5)/6
        post(u+offset,v+end,.007,.087,t-.153,t-.043,0x7a776e)
        post(u+end,v+offset,.087,.007,t-.153,t-.043,0x7a776e)
      }
    }
  }
  for(const i of signs)for(const j of signs)stoneLamp(s,u+i*2.89,v+j*2.89)
}

export function flowerBasket(s,u,v){
  const {k,q,base,fill}=s
  plinth(s,u,v)
  const at=(a,r,h)=>q(u+Math.cos(a)*r,v+Math.sin(a)*r,h)
  const head=(a,r,h,w,d,c,tilt=0)=>spray(s,u+r*Math.cos(a),v+r*Math.sin(a),h,w,d,c,a+pi*.5,tilt)
  for(const [r,h,key] of [[2.033,.682,'pink'],[1.505,.781,'gold'],[.993,.863,'pink']]){
    const loop=arc(u,v,r,r,0,pi*2,44)
    base(loop,.534,h,0x63773c)
    fill(loop,key,h+.017)
  }
  for(let j=0;j<144;j++){
    const a=j*2*pi/144,r=2.071
    const x=u+r*Math.cos(a),z=v+r*Math.sin(a)
    s.post(x,z,.035,.057,.522,.726,white,white,a)
    if(j%3===0){
      for(const h of [.573,.687])beam(k,at(a,r-.021,h),at(a+pi/24,r-.021,h),.021,.023,white)
    }
    const tone=rose[j%5]
    head(a,1.948,.781+.023*Math.sin(7*j),.347,.197,tone,-.55)
    head(a,1.68,.804,.268,.241,rose[(j+2)%5],1.23)
    if(j%2===0)head(a,1.32,.895,.358,.185,j%3?0xffb624:0xffdd3c,1.24)
  }

  const n=40,blossoms=rosettes(k)
  for(let i=0;i<n;i++){
    const a=i*2*pi/n,b=(i+1)*2*pi/n
    const skirt=(r,t,h,H,key)=>{
      const face=[at(b,r,h),at(a,r,h),at(a,t,H),at(b,t,H)]
      if(key==='bouquet'&&h<1){
        const x=(i%10)*.098+.01
        blossoms(face,0xffffff,[[x+.098,.01],[x,.01],[x,.99],[x+.098,.99]])
      }else if(typeof key==='string')k.art.skin(key,face,.222,H-h,0xffffff,i*.158)
      else k.quad(...face,key)
    }
    skirt(.681,1.085,.814,2.39,'bouquet')
    skirt(1.084,1.061,2.385,2.684,0x36502f)
    skirt(1.063,.58,2.681,3.147,'pink')
    skirt(.582,.005,3.141,3.214,'bouquet')
    if(i%5===0)head(a,.855,1.639,.167,.602,0x54692a,-.205)
    // The rounded crown overhangs the basket. Slender trails hang from
    // the lip, breaking up the silhouette when seen from the flagpoles.
    for(let j=0;j<4;j++){
      const t=a+j*.191,r=1.221-.31*j,h=2.657+.272*j-.044*j*j+.091*Math.sin(i*7+j*3)
      const col=crown[(i+3*j)%7]
      head(t,r,h,.528,.551,col,j*.47)
      head(t+.072,r+.023,h+.065,.391,.351,crown[(i*5+j)%7],j*.26-.447)
      head(t+.014,r+.086,h+.038,.223,.248,i%9?col:0xffcd5a,.053)
      if(j<2)head(t+.17,r+.041,h-.193,.367,.34,0x45752b,-.17)
    }
    if(i%3){
      const count=4+i*7%9
      for(let j=0;j<count;j++){
        const t=a+.04*Math.sin(j*.94+i),r=1.325-.008*j,h=2.624-.092*j
        head(t,r,h,.161,.205,0x305638)
        head(t,r+.029,h-.034,.124,.151,crown[(i+j)%7],.09)
      }
    }
  }
  // Two narrow braided bands form the handle. At the ends it changes
  // from a flat hoop to paired gold-coloured sockets amongst the blooms.
  const hoop=(t,d)=>q(u+.959*Math.cos(t),v+.065*Math.cos(27*t+d),2.584+1.359*Math.sin(t)+.042*Math.sin(t*27+d))
  for(let i=0;i<48;i++)for(const d of [0,pi]){
    beam(k,hoop(i*pi/48,d),hoop((i+1)*pi/48,d),.091,.083,i%2?0x506434:0xd8c77d)
    const t=i*pi/48
    spray(s,u+.959*Math.cos(t),v+.072*Math.sin(i*5+d),2.584+1.361*Math.sin(t),.142,.14,i%3?0xe3caa2:0x44603c,i*.8,.16)
  }
  for(const m of signs)column(s,u+m*.958,v,.089,2.486,2.86,0xa36832,9)
}
