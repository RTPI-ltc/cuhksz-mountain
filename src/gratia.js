// Details visible at Gratia Lounge. The images on the wall, scroll and
// poster rail are drawn locally, with no copied photograph or face.
import {room,picture} from './community-rooms.js'
import {pi,signs,arc} from './site.js'
import {edge,milk,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {pot} from './sports-fixtures.js'

const oak=0x9f5437,honey=0xd7ae74,lace=0xc29658,tea=0x72422e,ink=0x302c2a,ivory=0xf4f0e4

export function wovenChair(f,c){
  const {q,k,post}=f
  const bar=(x,z,h,u,v,y,w,d,t=c)=>beam(k,q(x,z,h),q(u,v,y),w,d,t)
  post(0,.013,.434,.398,.389,.447,c,0xe1c391)
  for(const m of signs){
    const x=m*.218
    bar(x,-.247,.013,x,.214,.616,.043,.058)
    bar(x,.252,.013,x,-.206,.573,.042,.049)
    bar(x,-.218,.584,x,.222,.632,.042,.053)
    bar(x,.193,.442,x,.271,.844,.039,.044)
    post(m*.244,-.009,.014,.044,.313,.356,lace)
  }
  post(0,.27,.472,.043,.819,.865,c)
  post(0,.227,.455,.044,.598,.639,c)
  post(0,.211,.414,.051,.299,.343,c)
  for(let i=-7;i<=7;i++)bar(i*.026,.232,.631,i*.026,.258,.823,.011,.009,lace)
  for(let i=1;i<=7;i++)post(0,.228+i*.0045,.412,.014,.626+i*.024,.636+i*.024,honey)
}

// A new mountain landscape with a gilt pavilion. Keep the long paper
// margin and the dark frame visible around the print on the oak pier.
function landscape(c,w,h){
  c.fillStyle='#f5f0dc';c.fillRect(0,0,w,h)
  c.save()
  c.beginPath();c.rect(w*.086,h*.061,w*.828,h*.857);c.clip()
  const bg=c.createLinearGradient(0,0,0,h)
  for(const [p,k] of [[0,'#d7cfaf'],[.14,'#645c4f'],[.38,'#343434'],[.62,'#867660'],[.85,'#98a887']])bg.addColorStop(p,k)
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  let seed=94872
  const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const grove=(x,y,r,k)=>{
    c.fillStyle=k
    c.beginPath();c.ellipse(w*x,h*y,w*r,h*r*.216,.8*rng()-.4,0,2*pi);c.fill()
  }
  for(let j=0;j<6;j++){
    const d=j*.067
    for(let t=0;t<160;t++){
      const u=rng(),v=.11+d+Math.sin(u*8+j*.82)*.018+Math.sin(u*21+.38*j)*.012
      grove(u,v+rng()*.115,.036+rng()*.06,['#54503f','#47493b','#534a38','#32342f','#453b30','#342c25'][j])
      grove(u,v+rng()*.044,.014,'#c6ab6942')
    }
  }
  for(let i=0;i<160;i++){
    const v=.469+rng()*.19,u=.49+Math.sin(v*55)*.055
    c.fillStyle=i%4?'#e5d5b36f':'#fff4d5bb'
    c.fillRect((u-.016-rng()*.198)*w,v*h,w*(.032+rng()*.451),.5+rng()*3)
  }
  for(const m of signs)for(let i=0;i<550;i++){
    const x=rng()*.488,y=.711-.176*x+rng()*.126+.021*Math.sin(27*x)
    grove(.5+x*m,y,.011+rng()*.054,['#a6773a','#80502d','#533e2e','#534535','#ca8b3f','#d8aa55'][i%6])
  }
  for(let j=0;j<4;j++){
    const r=(.264-.038*j)*w,y=(.672-.041*j)*h
    c.fillStyle='#602c16';c.fillRect(.5*w-r*.559,y,r*1.118,h*.023)
    for(let i=-2;i<3;i++){
      c.fillStyle='#f7cd67';c.fillRect(.5*w+i*r*.219-1,y,3,.022*h)
    }
    c.beginPath();c.moveTo(.5*w-r,y-h*.012)
    c.quadraticCurveTo(.5*w-r*.583,y,.5*w,y-h*.045)
    c.quadraticCurveTo(.5*w+r*.583,y,.5*w+r,y-h*.012)
    c.lineTo(.5*w+r*.708,y+.004*h);c.lineTo(.5*w-r*.708,y+.004*h);c.closePath()
    c.fillStyle='#db9d34';c.fill();c.strokeStyle='#f9df95';c.lineWidth=1.8;c.stroke()
  }
  c.fillStyle='#e7b95e';c.fillRect(w*.498,h*.457,2,h*.061)
  for(let i=0;i<130;i++){
    c.fillStyle=i%4?'#f1d0a155':'#5967516e'
    c.fillRect(rng()*w,h*(.828+.11*rng()),w*(.015+rng()*.31),rng()*2)
  }
  c.fillStyle='#943317';c.fillRect(.81*w,.873*h,w*.047,h*.015)
  c.restore()
}
export function landscapeScroll(e,x,y,w,h,d){
  const {k,q}=e.l
  e.bar(x-w/2-.028,x+w/2+.028,y-h/2-.028,y+h/2+.028,0x492d25,.036,d-.042)
  k.art.illustration('Lai En · landscape scroll',256,816,landscape)([
    q(x-w/2,d,y-h/2),q(x+w/2,d,y-h/2),q(x+w/2,d,y+h/2),q(x-w/2,d,y+h/2)])
}

export function photoRail(e){
  const {k,q}=e.l
  // Panorama 264f has an exhibition hung in the window facing the courts.
  e.bar(.347,12.636,2.355,2.413,metal,.041,-.479)
  // All eleven photographs share one material and draw call. The small
  // atlas is regenerated entirely from this model by tools/window-prints.
  const print=k.art.illustration('Gratia · campus views',1936,224,(c,w,h)=>{
    if(k.art.prints)c.drawImage(k.art.prints,0,0,w,h,0,0,w,h)
    else{
      c.fillStyle='#355a54';c.fillRect(0,0,w,h)
      c.font='bold 18px sans-serif';c.fillStyle='#ffedb1'
      for(let j=0;j<11;j++)c.fillText('DILIGENTIA',26+j*176,132)
    }
  })
  for(let i=0;i<11;i++){
    const x=1.103+i*1.089,z=-.457
    for(const t of signs)e.l.post(x+t*.272,z,.008,.009,1.692,2.372,metal)
    e.bar(x-.378,x+.378,1.033,1.941,milk,.028,z)
    // Front of the display faces inward (+X in the lounge).
    const a=(i+.003)/11,b=(i+.997)/11
    print([[.356,1.054],[-.356,1.054],[-.356,1.919],[.356,1.919]].map(([d,y])=>q(x+d,z-.006,y)),
      0xffffff,[[a,0],[b,0],[b,1],[a,1]])
  }
}
// Irregular cells with a cool lower edge and warm upper corner. The
// college wall contains people. Small campus motifs stand in for them.
function opal(c,w,h){
  const sites=[],n=21,r=10
  const rand=j=>.5+.5*Math.sin(186.667*j+7.143)
  c.fillStyle='#433a2d';c.fillRect(0,0,w,h)
  for(let j=-1;j<=r;j++)for(let i=-1;i<=n;i++){
    const id=j*27+i
    sites.push([(i+.16+.687*rand(11*id))*w/n,(j+.17+.659*rand(id*19+5))*h/r])
  }
  for(const [id,[x,y]] of sites.entries()){
    let points=[[0,0],[w,0],[w,h],[0,h]]
    for(const [u,v] of sites){
      const dx=u-x,dy=v-y
      if(dx*dx+dy*dy>17300||(!dx&&!dy))continue
      const side=([a,b])=>(2*a-x-u)*dx+(2*b-y-v)*dy,clip=[]
      for(let i=0;i<points.length;i++){
        const a=points[i],b=points[(i+1)%points.length],A=side(a),B=side(b)
        if(A<=0)clip.push(a)
        if((A<0&&B>0)||(A>0&&B<0))clip.push([a[0]+(b[0]-a[0])*A/(A-B),a[1]+(b[1]-a[1])*A/(A-B)])
      }
      points=clip
    }
    if(points.length<3)continue
    const t=x/w,d=y/h
    const hue=70-74*t+171*d-122*t*d+45*Math.sin(t*4.6+d*4.7)+21*rand(id)
    const light=35+24*rand(id*23)+16*rand(id*13+3)
    c.beginPath()
    for(const [a,b] of points)c.lineTo(a,b)
    c.closePath()
    const grad=c.createLinearGradient(x-10,y-20,x+8,y+21)
    grad.addColorStop(0,'hsl('+hue+' 79% '+(light+13)+'%)')
    grad.addColorStop(1,'hsl('+(hue+14)+' 66% '+(light-9)+'%)')
    c.fillStyle=grad;c.fill()
    c.strokeStyle='#433d32';c.lineWidth=2.3;c.stroke()
    c.save()
    c.clip()
    if(id%5===1){
      c.fillStyle='#fff4dfad';c.fillRect(x-12,y-6,24,13)
      c.fillStyle='#322f4b94'
      for(let j=-1;j<=1;j++)c.fillRect(x+j*7-2,y-3,4,11)
      c.fillStyle='#f6efd9ca';c.fillRect(x-14,y-11,28,4)
    }
    for(let j=0;j<24;j++){
      const r=rand(7*j+id)*17,t=6.283*rand(31*j+5*id)
      c.beginPath();c.arc(x+r*Math.cos(t),y+r*Math.sin(t),2.47*rand(j*27)+.31,0,2*pi)
      c.fillStyle=j%3?'#fff7ed38':'#353b471a';c.fill()
    }
    c.restore()
  }
}

export function mosaicCorner(f,g){
  const e=edge(f,[27.167,-11.631],[27.167,-5.126])
  e.bar(.015,e.w,-.025,2.716,0xe2d2a6,.212,-.211)
  picture(e,3.208,1.335,6.245,2.578,'Gratia · colour mosaic',opal,.043)
  e.l.diffuser(3.207,.271,2.615,6.17,.086,3.678,2.417,.733)
  const wall=edge(f,[27.217,-5.177],[27.217,-2.349])
  wall.bar(.011,wall.w,-.114,2.704,ivory,.184,-.134)
  const t=room(f,23.019,-11.992,.529)
  t.post(.14,0,1.937,.873,.051,.401,oak,honey)
  t.base(arc(-.795,0,.441,.438,0,pi*2,18),.043,.401,oak,honey)
  t.post(.389,.118,1.446,.091,.396,.827,tea)
  t.post(.362,-.105,1.332,.421,.376,.478,0x86704e)
  t.post(-.724,0,.459,.427,.412,.826,0x4b3721)
  column(t,-.716,0,.063,.817,1.08,0xbca378)
  column(t,-.716,0,.206,.957,1.228,0xf8eace,10,.134)
  t.diffuser(-.708,0,1.035,.245,.203,1.412,.957,.946)
  pot(f,25.911,-11.052,.918)
  for(const s of signs)t.post(.18+.493*s,.112,.012,.012,1.715,2.69,metal)
  const print=edge(t,[.67,.094],[-.315,.094])
  print.bar(.001,.966,.538,2.334,0xd0cec2,.01,.002)
  print.sign(.017,.95,.643,2.248,'时光画廊','GRATIA',{bg:'#c4c8bd',fg:'#545c56'},.016)
  const shelf=edge(g,[-55.543,-32.17],[-47.761,-32.17])
  for(let i=0;i<5;i++){
    const x=.664+1.552*i
    shelf.bar(x-.61,x+.611,.082,1.18,0xb08056,.44,-.347,honey)
    for(const j of signs)shelf.bar(x+.298*j-.279,x+.298*j+.279,.168,1.157,0xdcb581,.031,.117)
    if(i%2)pot(shelf.l,x,.007,.882)
  }
  f.k.passage('Gratia Lounge · by the coloured glass',f.q(19.959,-10.347),f.q(21.164,-10.361),f.q(22.993,-10.343),f.q(22.881,-5.279))
}
// The two shelf groups are visible in both the tour and the two SME
// event photographs. The screen is stowed above the central pier.
export function shelfRoom(f){
  const {post}=f
  const e=edge(f,[12.134,-3.782],[1.956,-3.782]),m=e.l
  e.bar(0,e.w,0,2.977,oak,.188,-.159)
  e.panel(.023,10.137,.063,2.912,'timber',.032,0xb17250)
  for(let i=1;i<48;i++)e.bar(.212*i,.212*i+.006,.077,2.949,tea,.006,.037)
  e.bar(0,e.w,.006,.079,tea,.191,-.041)
  for(const [b,u] of [.693,5.665].entries()){
    for(let i=0;i<3;i++){
      const y=.736+i*.469
      e.bar(u,u+3.832,y-.048,y,honey,.343,.007,0xffeac5,true)
      e.bar(u+.018,u+3.814,y-.069,y-.044,0xfff3c2,.036,.261)
      m.diffuser(u+1.936,.213,y-.077,3.706,.093,2.806,.745,1.167)
      const paper=[0x407269,0xe8c078,0x823e27,ivory,ink]
      for(let j=0;j<6;j++){
        const n=b*9+i*7+j,x=u+.398+.582*j
        if(n%8===2)continue
        if(n%4===1){
          column(m,x,.202,.076,y,y+.138,ivory,8,.121)
          column(m,x,.202,.121,y+.137,y+.219,ivory,8,.052)
          column(m,x,.202,.052,y+.216,y+.29,ivory,8,.059)
        }else if(!i||n%4===2){
          e.bar(x-.121,x+.134,y,y+.257,paper[n%5],.116,.119)
          e.panel(x-.095,x+.113,y+.018,y+.235,ivory,.238)
          e.panel(x-.068,x+.08,y+.047,y+.164,paper[(n+2)%5],.24)
        }else{
          for(let a=0;a<4;a++)e.bar(x-.123+a*.059,x-.07+a*.059,y,y+.197+.037*(a%3),paper[(n+a)%5],.156,.069)
        }
      }
    }
  }
  for(const x of [.236,9.809])e.bar(x-.116,x+.116,2.139,2.806,ink,.217,.094)
  e.bar(3.187,6.962,2.567,2.714,milk,.188,.367,milk,true)
  e.bar(3.251,6.901,2.527,2.573,ink,.066,.413)
  const r=room(f,7.146,-8.687)
  r.post(0,0,.058,.056,2.442,2.854,metal)
  r.post(0,0,.464,.382,2.341,2.472,ink,milk,0,true)
  r.post(.103,.207,.107,.035,2.364,2.426,0x546675)
  // Mobile display and low trolley used by the shop.
  const t=room(f,11.249,-4.137,.297+pi)
  t.post(0,0,.834,.362,.044,.083,ink)
  t.post(0,0,.102,.124,.066,1.169,ink)
  t.post(0,0,1.413,.086,.941,1.762,ink)
  edge(t,[-.661,.046],[.661,.046]).panel(.011,1.315,.985,1.725,0x25453f,.009)
  for(const y of [.101,.497,.871])post(12.077,-8.042,.446,.924,y,y+.093,0x37342f,0x766d64)
  for(const d of signs)for(const w of signs){
    post(12.077+.201*d,-8.042+.438*w,.037,.037,.054,1.019,ink)
    post(12.077+.201*d,-8.042+.438*w,.064,.073,.008,.077,ink)
  }
}
// A short cream television wall screens the entrance when standing
// at the cashier. Its length is inferred from the left cube face.
export function plantAtBar(f){
  const {post}=f
  // On the left face of the panorama the counter ends before the short
  // TV wall. The corridor along its side leads to the display shelves.
  post(12.411,-5.234,.523,3.744,0,2.958,0xe9ddc7)
  post(12.137,-5.309,.029,3.592,.012,.072,tea)
  post(12.918,-8.233,.795,2.799,0,2.914,0xf1e6cf)
  post(12.509,-8.233,.022,2.801,0,.048,ink)
  post(13.47,-9.476,1.898,.281,0,2.927,0xf1e6cf)
  post(13.46,-9.629,1.961,.035,0,.049,tea)
  post(13.45,-9.637,1.306,.083,1.561,2.336,ink)
  const pass=edge(f,[12.511,-9.611],[12.511,-6.927])
  pass.bar(1.246,1.388,1.119,1.366,ink,.032,.008)
  pass.panel(1.261,1.376,1.194,1.351,0x729b94,.047)
  // Framed certificates and a pot of dried branches on the return.
  const a=edge(f,[18.525,-12.067],[18.525,-10.512])
  const e=edge(f,[18.549,-12.064],[17.227,-12.064])
  e.bar(0,e.w,.991,2.671,oak,.149,-.138)
  for(let i=1;i<17;i++)e.panel(i*.077,i*.077+.005,1,2.642,tea,.013)
  a.bar(.019,a.w,.987,2.686,oak,.073,-.063)
  // The three framed boards sit under a small picture light.
  const p=edge(f,[17.353,-12.061],[17.353,-11.554])
  p.bar(.009,.503,.999,2.65,oak,.081,-.074)
  for(const [i,x] of [.242,.655,1.076].entries()){
    const y=1.563
    e.bar(x-.185,x+.185,y,y+.286,tea,.042,.017)
    e.panel(x-.162,x+.161,y+.017,y+.269,[0xe4d4a1,0x8c2b27,0xfff1dc][i],.061)
    for(let k=0;k<3;k++)e.panel(x-.116,x+.117-.031*k,y+.074+.05*k,y+.088+.05*k,i===1?0xebc27d:0x9e7957,.063)
  }
  e.bar(.382,.934,1.997,2.026,0xc39148,.12,.007)
  e.l.diffuser(.652,.084,1.992,.462,.077,1.57,1.704,.797)
  for(const x of [17.275,17.689,18.103]){
    post(x,-11.443,.039,.041,1.01,2.628,oak)
    if(x>17.3){
      post(x-.208,-11.46,.374,.016,1.02,2.621,0x9c825b)
      for(let i=1;i<10;i++)post(x-.411+i*.039,-11.477,.006,.012,1.02,2.612,0xc2aa84)
    }
  }
  for(const y of [1.103,1.574,2.101,2.621])post(17.683,-11.488,.856,.029,y,y+.027,oak)
  const t=room(f,17.926,-12.114)
  column(t,0,0,.117,.995,1.228,0x9f6f44,9,.082)
  for(let i=0;i<7;i++){
    const x=.161*Math.sin(i*33),z=.132*Math.cos(i*27),y=1.373+i*.025
    beam(f.k,t.q(0,0,1.182),t.q(x,z,y),.009,.009,tea)
    column(t,x,z,.04,y-.021,y+.041,i%2?0xb16f3a:0xcd9041,6,.022)
  }
}
