// Off-campus landmarks in the sightline of the main walk (VR 1, 4, 8).
// OSM 166214606, 219058187 and 238462822 set centres, orientation and
// fold counts. The span envelopes follow sbp's project dimensions.
// Seat tiers, cantilevers, crest heights and joint spacing are illustrative.
import {site,pi,signs,arc} from './site.js'
import {beam} from './spatial.js'
const rim=0x77858b,wall=0x526675,base=0xb8b9b2
const glass='Dayun · triangulated glass'
function mesh(ctx,w,h){
  const g=ctx.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#ffffff')
  g.addColorStop(.73,'#dee4e4')
  g.addColorStop(1,'#d6e1e4')
  ctx.fillStyle=g
  ctx.fillRect(0,0,w,h)
  function stroke(u,v,x,y){
    ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(x,y);ctx.stroke()
  }
  for(let i=0;i<=14;i++){
    const f=i/14
    ctx.strokeStyle=i%7?'#75969c':'#5d7881';ctx.lineWidth=i%7?1.92:3.6
    stroke(.5*w*f,h*f,w-.5*w*f,h*f)
    stroke(w*f,0,w*(.5+.5*f),h*(1-f))
    stroke(w*(1-f),0,w*.5*(1-f),h*(1-f))
  }
}
function fold(k,a,b,c,color){
  k.art.put(glass,[a,b,c],[[0,1],[1,1],[.5,0]],color,[[0,1,2]],false)
}
function cluster(s,hall){
  const {k,q}=s,n=hall?16:20
  const A=hall?77.5:145,B=hall?77.5:135.5
  const spin=hall?-.1549:-.7721
  const fan=(i,f,h)=>{
    const t=spin+i*2*pi/n
    return q(f*A*Math.cos(t),f*B*Math.sin(t),h)
  }
  const point=(i,r,d,y)=>q(r*Math.cos(spin+i*2*pi/n),d*Math.sin(spin+i*2*pi/n),y)
  const crest=(i)=>fan(i,1,hall?37.14:56.77-4.54*Math.cos(2*(spin+i*2*pi/n)))
  const notch=(i)=>fan(i+.5,.936,hall?23.59:36.28-4.04*Math.cos(2*(spin+(i+.5)*2*pi/n)))
  const inner=i=>point(i,hall?24.3:95.57,hall?24.3:58.65,hall?35.13:44.83)
  const trough=i=>point(i+.5,hall?26.1:92.14,hall?26.1:56.53,hall?32.4:42.38)
  const foot=i=>fan(i,.859,hall?5.51:10.37)
  const baseP=i=>fan(i+.5,.828,hall?7.1:12.85)
  const name=hall?'Arena':'Stadium'
  const paving=arc(0,0,A+4.95,B+4.95,0,pi*2,80)
  s.base(paving,-2.31,.014,base,base)
  s.fill(paving,'granite',.073,0xc8cbc3)
  const raised=arc(0,0,A*.904,B*.909,0,pi*2,80)
  const l=hall?3.971:5.41
  s.path(raised,5.1,'ash',.085,true)
  for(let i=0;i<n;i++){
    const a=crest(i),b=crest(i+1),m=notch(i),u=foot(i),v=foot(i+1),d=baseP(i)
    const h=inner(i),j=inner(i+1),g=trough(i)
    fold(k,a,m,u,[0x6797a8,0x77a7b8,0x6b9ba9][i%3])
    fold(k,b,m,v,i%2?0x78a3b4:0x6ca1a9)
    fold(k,u,d,m,0x497587)
    fold(k,d,v,m,0x386579)
    fold(k,a,h,m,0xc5dadd)
    fold(k,h,g,m,i%2?0x89adbb:0xa7c7ca)
    fold(k,b,j,m,0xb9d5d8)
    fold(k,j,g,m,i%2?0x9cb9bc:0x789ca9)
    for(const [x,y] of [[a,m],[m,b],[m,u],[m,v],[m,d],[a,h],[h,g],[g,j],[u,a]])
      beam(k,x,y,.438,.441,rim)
    for(const e of [i,i+.5]){
      const f=fan(e,.818,.12),top=fan(e,.803,l)
      const start=e===i?u:d,end=e===i?d:v
      beam(k,f,start,.89,.896,0xa1a1a0)
      beam(k,top,end,.564,.561,0x7a8081)
      k.quad(f,fan(e+.5,.818,.12),end,start,e===i?0x344b56:0x3c5361)
    }
    // Closed, shallower roof on the circular indoor arena.
    if(hall){
      const o=q(0,0,33.84)
      fold(k,h,g,o,0xd5d9d7);fold(k,g,j,o,0xbfc9c9)
    }
  }
  if(!hall)bowl(s)
  for(let i=0;i<n;i++){
    const t=spin+(i+.5)*pi*2/n
    const local=site(k,[...s.p(A*.91*Math.cos(t),B*.92*Math.sin(t)),s.angle+t],s.y(0,0))
    if(i%2===0){
      for(let t=0;t<7;t++)local.post(-.91*t,0,.93,hall?8:16,.09,.291+t*.173,0x97988e,0xccc8bf)
    }else{
      local.post(.36,0,1.934,hall?6:12,.062,.588,0x8f908b,0x738456)
      local.patch(.36,0,1.828,hall?5.91:11.91,'hedge',.621)
    }
  }
  k.flush('Universiade · '+name+' · folded glazing and steel',false)
}
function bowl(s){
  const {k}=s
  // Sighted through the opening from campus. The OSM pitch keeps its
  // surveyed orientation. A low poly running track wraps the playing field.
  const strip=(a,b)=>[...arc(42,0,a,b,-pi/2,pi/2,36),...arc(-42,0,a,b,pi/2,1.5*pi,36)].map(([u,v])=>[u+2.997,v+.452])
  s.fill(strip(48.55,48.55),'rubber',.098)
  for(let i=0;i<=8;i++){
    const r=37.9+i*1.22
    s.path(strip(r,r),.109,0xffedcd,.124,true)
  }
  s.fill(strip(37.88,37.88),'lawn',.131)
  const rows=[[92.18,50.19,1.13,102.94,66.33,9.34],[104.769,67.36,10.34,112.36,78.737,18.09],[113.148,80.47,19.14,121.62,105.77,32.26]]
  const palette=[0x467e9b,0x468ba2,0x82b9ca,0x558ead,0xb1c8cd]
  for(const [a,b,h,c,d,H] of rows){
    const n=5,segments=80
    for(let j=0;j<segments;j++){
      const f=(x,t)=>s.q((a+(c-a)*t)*Math.cos(x*pi*2/segments),(b+(d-b)*t)*Math.sin(x*pi*2/segments),h+(H-h)*t)
      k.quad(f(j,0),f(j+1,0),s.q(a*Math.cos((j+1)*pi*2/segments),b*Math.sin((j+1)*pi*2/segments),h-1.671),
        s.q(a*Math.cos(j*pi*2/segments),b*Math.sin(j*pi*2/segments),h-1.671),rim)
      for(let v=0;v<n;v++){
        const a=v/n,b=(v+1)/n
        k.quad(f(j,a),f(j+1,a),f(j+1,b),f(j,b),v===0&&j%10===0?wall:palette[(v+7*j)%5])
      }
      if(j%2===0)beam(k,f(j,0),f(j,1),1.196,.42,0xc1c3bb)
    }
  }
}
function natatorium(s){
  const {k,q}=s,n=7
  s.post(0,0,92.09,176.67,-1.212,.24,base,0xbabdb7)
  s.post(0,0,73.49,162.96,.182,14.16,0x324b58)
  s.patch(0,0,102.06,185.4,'granite',.258,0xece8e3)
  for(let i=0;i<n;i++){
    const z=-88+i*176/n,Z=z+176/n,m=(z+Z)/2
    for(const j of signs){
      const a=q(j*39.3,z,23.18),b=q(j*39.3,Z,23.18),peak=q(j*46,m,31.96)
      const u=q(j*37.16,z,5.56),v=q(j*37.16,Z,5.56)
      fold(k,a,peak,u,0x6b9caf);fold(k,b,peak,v,0x598a9b)
      fold(k,u,v,peak,0x59818e)
      fold(k,peak,a,q(0,z,25.67),0xc1d8dc)
      fold(k,peak,b,q(0,Z,25.67),0xa7bcc1)
      fold(k,q(0,z,25.67),q(0,Z,25.67),peak,0x92b7b9)
      for(const [x,y] of [[a,peak],[b,peak],[u,peak],[peak,v]])beam(k,x,y,.22,.224,rim)
      beam(k,u,q(j*40,z,.253),.817,.841,base)
    }
  }
  for(const i of signs){
    const z=88*i
    for(const j of signs){
      fold(k,q(0,z,25.67),q(39.3*j,z,23.18),q(37.16*j,z,5.56),0x87aebc)
      fold(k,q(0,z,25.67),q(37.16*j,z,5.56),q(0,z,5.56),0x668c9a)
    }
  }
  k.flush('Universiade · natatorium',false)
}
export function universiade(k){
  const g=site(k)
  k.art.area('Universiade')
  k.art.illustration(glass,512,512,mesh)
  const local=(u,v,angle,h)=>site(k,[...g.p(u,v),g.angle+angle],h)
  cluster(local(1115.46,-97.39,-.743,53.5378),false)
  cluster(local(1399.21,-355.68,0,51.618),true)
  natatorium(local(1136.73,-613.59,.049,53.84))
}
