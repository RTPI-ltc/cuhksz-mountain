// The School of Medicine is represented at the date of the university VR
// photographs, rather than as a finished development. Roof centres were
// estimated from sight lines from the Music School, Upper Campus and lake.
import {site,pi,signs,arc,rectCorners,between,smooth} from './site.js'
import {shell,edge,volume,frame,concrete,metal,milk} from './envelope.js'
import {origin,asphalt} from './streetscape.js'
import {beam} from './spatial.js'
const yellow=0xe5a431,net=0x336865,ply=0xb76d53,slab=0xa49e92

function towerCrane(k,x,z,y,a,length=52){
  const s=site(k,[x,z,a],y)
  const b=k.at(x,z)-y-1.41
  const rim=rectCorners(0,0,1.87,1.87)
  for(let j=0;j<4;j++){
    s.post(...rim[j],.15,.15,b,2.25,yellow)
    const p=rim[j],q=rim[(j+1)%4]
    k.art.put('truss',[s.q(...p,b),s.q(...q,b),s.q(...q,0),s.q(...p,0)],
      [[0,0],[0,1],[-b/3.34,1],[-b/3.34,0]])
  }
  for(let h=b+4;h<-.4;h+=13.42)s.post(0,0,1.96,1.96,h,h+.15,0xbc7b27)
  s.post(0,0,3.21,3.52,-2.84,-2.48,yellow)
  s.post(0,0,2.46,2.42,-.29,.28,0xb87520)
  s.post(1.54,-.41,1.02,1.27,-2.51,-.51,0xf3eee7)
  s.post(1.54,-.41,1.08,1.31,-2.05,-.74,0x446c7d)
  s.post(-12.45,0,4.15,2.05,-1.23,.5,slab)
  s.post(-10.14,0,1.45,2.29,-1.23,.67,0xeed673)
  s.post(-7.61,0,3.1,2.08,.1,1.45,yellow)
  for(const i of signs){
    const v=.92*i
    s.panel([-14.5,v],[length,v],.01,1.71,'truss')
    s.post((length-14.55)*.5,v,length+14.64,.134,-.045,.094,yellow)
    s.post((length-14.55)*.5,v,length+14.64,.118,1.68,1.801,yellow)
    beam(k,s.q(0,0,8.57),s.q(1.41*i,v,1.76),.163,.199,yellow)
    for(const u of [-12.84,length*.49,length*.85]){
      beam(k,s.q(0,0,8.42),s.q(u,v,1.73),.052,.053,0x4c4c44)
    }
  }
  s.post(length*.71,0,1.3,1.82,-.67,.02,yellow)
  s.post(length*.71,0,.041,.047,-8.71,-.65,frame)
  s.post(length*.71,0,.36,.36,-9.34,-8.69,yellow)
}

function skeleton(s,P,b,t,screen,color=0xffffff,roof='roof',bars=true){
  const {k}=s
  const E=shell(s,P,b,t,0x4a4742,roof,0xffffff,b>0)
  for(const e of E){
    const w=e.w
    if(screen>b){
      e.panel(0,w,b,screen,0x47423f,.035)
      const n=Math.max(1,Math.ceil(w/7))
      for(let j=0;j<n;j++)e.bar(w*j/n,w*j/n+Math.min(.52,w*.18),b,screen,concrete,.66,.04)
      for(let h=screen-4.63;h>b-.4;h-=4.63){
        e.bar(0,w,h,h+.42,concrete,.84,.04,slab)
        e.panel(0,w,h+.42,h+1.49,0x9e4942,.368)
      }
    }
    e.panel(0,w,screen,t+.95,'scaffolding',.176,color)
    for(let h=screen;h<t;h+=11.47)e.panel(0,w,h,h+.31,0x744934,.187)
    e.panel(0,w,t+.92,t+1.09,net,.22)
    if(bars){
      for(let u=.96;u<w;u+=3.63){
        e.l.post(u,-.81,.064,.067,t,t+1.41+1.27*k.random(),0x6e523a)
      }
    }
  }
  return E
}

function housing(k,x,z,a,w,d,y,n,wrap=-1){
  const s=site(k,[x,z,a],y)
  const top=n*3.72+2.15,b=wrap<0?10.36:wrap*3.72
  const E=volume(s,0,0,w,d,-2.21,top,0xa09f9a,'roof')
  for(let j=0;j<4;j++){
    const e=E[j]
    e.panel(0,e.w,-1,b,'zinc',.064,0xb8b6aa)
    e.panel(0,e.w,b,b+8.33,'scaffolding',.084,0xabaea8)
    e.panel(0,e.w,b+8.33,top,j%2?0x48505a:0xeae9ea,.12)
    if(j%2===0){
      for(let h=top-4.18;h>b+8;h-=3.72)e.panel(e.w*.27,e.w*.74,h,h+1.66,0x344250,.156)
    }else{
      for(let h=top-3.72;h>b+7.55;h-=3.72){
        e.panel(.08,e.w-.08,h,h+1.39,0xdedfe0,.191)
        e.panel(.18,e.w-.18,h+1.39,h+1.84,0x85888d,.183)
      }
      for(const u of [0,e.w*.273,e.w*.601,e.w-1.42])e.bar(u,u+1.43,b+8,top+.32,0xf7f5ed,.62,.18)
      if(j===3){
        const v=e.w*.29
        e.bar(v,v+3.72,-.3,top+2.25,0x34577b,1.62,.23)
        for(let h=1;h<top;h+=3.72){
          e.panel(v+.2,v+3.51,h,h+1.54,0x2c3337,1.92)
          e.panel(v+1.59,v+2.14,h+.5,h+1.06,0xc69832,1.94)
        }
      }
    }
    e.panel(0,e.w,top-1.49,top+.52,0xf1efed,.25)
  }
  s.post(0,0,w*.29,d*.57,top,top+4.15,0xcfceca,0xe1e0df)
  s.post(w*.27,0,w*.12,d*.42,top,top+1.27,concrete)
}

function drums(k,x,z,y,r,height,screen){
  const s=site(k,[x,z,0],y),P=arc(0,0,r,r,0,2*pi,32)
  const E=shell(s,P,-4.1,height,'zinc',0x79746d,0xbbbebf)
  for(const e of E){
    e.panel(-.11,e.w+.11,screen,height+.92,'scaffolding',.23,0xc2dfc6)
    for(let i=screen+3.83;i<height-.3;i+=8.72)e.panel(-.11,e.w+.12,i,i+2.03,0x8b4840,.29)
  }
  const a=arc(0,0,r-.61,r-.61,0,2*pi,40),b=arc(0,0,r*.41,r*.41,0,2*pi,40)
  for(let j=0;j<a.length;j++){
    const next=(j+1)%a.length
    s.kerb(a[j],a[next],.47,height,height+1.87,concrete)
    s.kerb(b[j],b[next],.47,height,height+2.09,0xaa9b92,concrete)
    s.kerb(a[j],b[j],.381,height+.35,height+1.52,concrete)
  }
  s.base(arc(0,0,r*.41,r*.41),height-.1,height+.16,0x4b4641)
}

function fencing(g,points){
  const k=g.k
  for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j],n=Math.ceil(k.dist(a,b)/5.27)
    for(let i=0;i<n;i++){
      const p=between(a,b,i/n),q=between(a,b,(i+1)/n)
      g.panel(p,q,-.29,2.96,'zinc',0xe0e7e2)
      g.panel(p,q,2.96,3.18,0x4d7492)
      g.post(...p,.167,.167,-.36,3.21,0x677a83)
    }
  }
}

function yard(g,x,z,w,d,t){
  // On the rising shore the temporary works deck sits above its highest
  // corner. Do not let the hillside protrude through the fencing or crates.
  let level=g.y(x,z)
  for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){
    level=Math.max(level,g.y(...g.k.point(x,z,(j/8-.5)*w,(i/8-.5)*d,t)))
  }
  const s=site(g.k,[x,z,t],level+.06)
  s.post(0,0,w,d,-10.6,.11,0x9a8e76)
  s.patch(0,0,w,d,'earth',.146)
  s.patch(w*.14,d*.21,w*.52,d*.41,'teal',.17,0x72cfbb)
  for(let j=0;j<6;j++){
    const u=w*(s.k.random()-.5)*.69,v=d*(s.k.random()-.5)*.54
    s.post(u,v,1.2+s.k.random()*3,2.4,.172,.31+s.k.random()*1.32,[0x9d5842,ply,slab,0x437877][j%4])
  }
  s.post(-w*.15,-d*.36,w*.45,d*.14,.19,2.88,0x958274,0xeeeadf)
  s.post(-w*.15,-d*.36,w*.45+.42,d*.14+.3,2.88,3.04,0x4a7894,0x649abc)
}

function north(k,g){
  k.art.area('Medical campus · north works')
  const s=site(k,origin,69.84)
  const perimeter=[[-1045,311],[-1004,343],[-966,328],[-932,293],
    [-909,258],[-867,237],[-835,215],[-781,204],[-754,209],[-728,213],[-676,190],
    [-672,150],[-701,129],[-680,101],[-743,94],[-787,96],[-814,72],[-837,32],[-860,28],
    [-899,46],[-921,75],[-901,102],[-903,122],[-926,148],[-941,176],[-964,196],[-989,206]]
  g.fill(perimeter,'earth',.146)
  fencing(g,[...perimeter,perimeter[0]])
  // Green-netted, staggered accommodation blocks stepping down to the west.
  const blocks=[[-1004,309,-.47,33,25,48,0xcddbd8],
    [-958,269,-.383,31,32,65,0xe3f3ed],[-973,223,-.37,38,27,63,0xadc4bb],
    [-913,201,-.55,35,31,61,0xcdebe6],[-868,92,-.42,39,36,69,0xcadbd3],
    [-840,139,-.41,37,34,62,0xf0f8f1],[-874,162,-.39,26,26,56,0xb6d6c6]]
  const apron=[[-987,307],[-968,196],[-920,176],[-864,196],[-884,235],
    [-906,244],[-915,255],[-940,259],[-958,300]]
  skeleton(s,apron,-2.41,13.18,8.46,0xa4c6bd)
  const podium=site(k,[-911,223,-.545],69.84)
  const podiumP=[[-35,-19.5],[33,-19.5],[33,17],[20,17],[20,23.39],[-15,23.39],[-24,11.8],[-35,11.8]]
  skeleton(podium,podiumP,13.21,31.91,13.33,0xd7dbce)
  for(let j=0;j<blocks.length;j++){
    const [x,z,a,w,d,t,col]=blocks[j]
    const f=site(k,[x,z,a],69.84)
    const P=[[-w*.5,-d*.5],[-w*.5,d*.5],[-w*.12,d*.5],[-w*.12,d*.39],
      [w*.18,d*.39],[w*.18,d*.5],[w*.5,d*.5],[w*.5,-d*.5]]
    skeleton(f,P,-3.77,t,10.71+(j%3)*1.48,col,'roof',false)
    skeleton(f,rectCorners(0,-1.21,w*.46,d*.46),t,t+3.14,t,0xd0ebe6,0x8e9891,false)
    if(j===1||j===5||j===3){
      f.post(0,d*.5,4.17,2.88,-.4,t-6.54,0x37619d)
      for(let i=.9;i<t-10;i+=3.52){
        f.post(0,d*.5+1.49,3.48,.05,i,i+1.56,frame)
        f.post(0,d*.5+1.57,3.48,.1,i+1.59,i+2.05,0x8496a6)
      }
    }
    if(j===0)k.flush('North shore · low west tower')
  }
  // A broad segmented arc open towards the hill, with a circular void.
  const fan=site(k,[-745.37,122.1,.042],68.57)
  const curved=[...arc(0,0,79.8,83.16,.47,2.69,24),...arc(0,0,31.27,32.12,.47,2.69,15).reverse()]
  const building=skeleton(fan,curved,-3.43,18.08,1.45,0xe2d1d1,'shuttering')
  for(const e of building)if(e.w>14)e.bar(.31,e.w-.31,16.44,16.74,net,.41)
  for(const t of [.72,1.12,1.49,1.81,2.18,2.48]){
    const x=54*Math.cos(t),z=54*Math.sin(t)
    fan.post(x,z,49,.61,18.12,18.42,0x7e4e3d,0x7e4e3d,t)
    if(t===1.49||t===2.18)fan.post(x,z,19.89,13.56,18.43,19.31,0x965c4b,0xa0a298,t)
  }
  fan.base(arc(1,7,14.5,14.5),0,1.08,concrete,0x848781)
  fan.path(arc(1,7,14.1,14.1),.7,0x615f5d,1.17,true)
  const roundRoad=[[-913,268],[-863,244],[-833,223],[-785,212],[-759,215],[-718,220],
    [-666,197],[-635,158],[-608,130],[-564.5,112.9]]
  g.path(smooth(roundRoad,3,false),6.98,'asphalt',.23)
  g.path(smooth([[-907,174],[-890,144],[-895,120],[-901,84],[-871,34]],4,false),6.11,'ash',.24)
  const apronRoad=[[-1021,336],[-974,328],[-943,291],[-915,259],
    [-867,230],[-841,201],[-815,174],[-803,133],[-756,104],[-670,122]]
  g.path(smooth(apronRoad,3,false),10.58,'earth',.217)
  for(const d of [[-858,200,29,23,-.32],[-823,189,27,23,.33],[-890.5,129,18,18,-.47],
    [-761,105,32,20,.14],[-903,78,21,32,-.28],[-1029,288,25,27,.2]])yard(g,...d)
  for(const d of [[-981,280,152,-.94],[-889,180,149,2.93,46],[-806,115,158,-.32],
    [-728,199,124,-.51,62],[-762,133,116,2.17,43]])towerCrane(k,...d)
  // Close the gaps between the raised walk, the marsh and the hoarding.
  for(let i=0;i<114;i++){
    const t=k.random(),x=-1001+413*t,z=(x<-875?325-(x+1001)*.64:x<-738?244-(x+875)*.12:231+(x+738)*.056)
    const p=z+13*k.random()
    if(x>-780&&g.y(x,p)>64.25&&Math.abs(x+856)>5.91)g.tree(x,p,2.64+k.random()*2.2,.29+k.random()*.5)
  }
  k.flush('Shenxian Lake · northern residences and curved podium under construction')
}

function south(k,g,r){
  k.art.area('Medical campus · south works')
  const fence=[[-920,551],[-903,523],[-864,506],[-829,471],[-813,474],
    [-773,498],[-745,489],[-711,448],[-678,478],[-635,491],[-590,495],
    [-549,521],[-521,562],[-468,664],[-463,735],[-523,816],[-597,849],
    [-681,753],[-737,684],[-784,635],[-853,620],[-914,592]]
  fencing(g,[...fence,fence[0]])
  const s=site(k,origin,71.98)
  const grade=[[-913,553],[-867,511],[-838,489],[-819,480],[-783,502],[-746,496],
    [-711,456],[-677,485],[-635,493],[-594,499],[-553,527],[-524,565],
    [-474,666],[-477,739],[-578,803],[-723,679],[-813,620],[-882,611]]
  s.base(grade,-17,-.46,0x958d82,0xaa9b8b)
  s.fill(grade,'terrazzo',-.446,0xdebca8)
  for(let i=0;i<11;i++){
    const a=grade[i],b=grade[i+1]
    const surface=edge(s,b,a)
    surface.panel(0,surface.w,-8,-.45,'zinc',.06,0xd1cfc4)
    surface.panel(0,surface.w,-.45,.25,0x8e655a,.062)
  }
  s.path(grade,4.31,'ash',-.42,true)
  const line=r(1202271546)
  asphalt(g,smooth(line,2,false),6.17,.235)
  // South-bank reading rooms. They are separate drums on one swept base.
  const link=[[-735,503],[-719,487],[-672,498],[-640,500],[-632,546],[-697,541],[-732,537]]
  const walls=shell(s,link,-1,8.49,0x5a4f4a,'roof')
  for(const e of walls){
    e.bar(0,e.w,6.36,7.25,0xad5040,.58)
    for(let j=.47;j<e.w;j+=4.86)e.bar(j,j+.61,-.39,6.46,concrete,.76)
  }
  drums(k,-650.21,522.51,71.89,23.8,37.4,14.17)
  drums(k,-714.62,515.73,79.91,17.73,19.64,5.87)
  // Cluster of white towers stepping down to the water behind the greenway.
  const towers=[[-781,546,.047,51.6,18.93,15],[-838.6,513.5,-.42,53.3,18.61,12],
    [-834.3,570.51,-.76,46.58,19.7,16],[-883.7,550.6,-.79,41.3,19.35,13],
    [-832.1,606.42,-.19,44.62,18.6,14]]
  for(const [x,z,a,w,d,n] of towers)housing(k,x,z,a,w,d,71.37,n,n===12?3:4)
  // Teaching and research blocks under green sheeting. Corridor widths and
  // those rear wings occluded by the front row are approximate.
  const frames=[[-581.6,583.7,-.491,52,95,32],[-660.4,597.6,-.46,63,67,36],
    [-531.9,660.63,-.49,81,67,21],[-604,705.1,-.49,81,67,24],
    [-526.2,731.7,-.49,85,34,19],[-690.4,668.5,-.49,51,46,25],
    [-509.3,486.5,-.52,28.54,63,22]]
  for(let j=0;j<frames.length;j++){
    const [x,z,a,w,d,t]=frames[j],f=site(k,[x,z,a],j===6?62.21:71.51)
    skeleton(f,rectCorners(0,0,w,d),-4,t,j%2?-.3:7,j%2?0xb4c17f:0xb3c7a7,'roof',false)
    if(j!==6){
      f.post(0,0,w*.58,d*.56,t,t+.09,0x797677)
      f.post(w*.24,d*.28,w*.33,d*.21,t,t+3.42,slab,0xd9c7ae)
    }
    if(j===2||j===3||j===5){
      skeleton(f,rectCorners(-4.67,j===5?0:-9,w*.63,d*.39),t,t+39.5,t,0xd4d59c)
      f.post(-6,-9,18.71,9.43,t+39.5,t+43.21,metal,concrete)
    }
  }
  for(const q of [[-760,510,19,22,-.33],[-714,472,21,21,.066],
    [-597,518,20,24,-.54],[-802,578,18,31,.54],[-525,597,21,32,-.48]]){
    const [x,z,w,d,a]=q
    yard(site(k,origin,71.56),x,z,w,d,a)
  }
  for(let j=0;j<38;j++){
    const i=1+j%8,a=grade[i],b=grade[i+1]
    const [x,z]=between(a,b,.15+.7*k.random())
    if(j%4)s.post(x,z+3.37+k.random()*2,1.34+k.random()*3.51,1.5,-.43,.25+k.random()*1.4,j%2?0x8c5743:0xd9d5ce)
    if(i<6)g.tree(x,z-7.65-k.random()*4,2.74+k.random(),.34)
  }
  for(const q of [[-763,528,147,-.84,51],[-870,577,148,-.05],[-661,564,124,-.97],
      [-559,604,144,2.59],[-517,701,151,-.18],[-629,688,159,3.14],[-486,470,106,-.54,29]]){
    towerCrane(k,...q)
  }
  k.flush('Shenxian Lake · south works, two circular volumes and white towers')
}

export function lakesideCampus(k,roads){
  const g=site(k,origin)
  north(k,g)
  south(k,g,id=>roads.find(q=>q.osmId===id).pts)
}
