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

export function painting(c,w,h){
  c.fillStyle='#faf1d9';c.fillRect(0,0,w,h)
  c.save()
  c.beginPath();c.rect(w*.085,h*.054,w*.83,h*.886);c.clip()
  c.fillStyle='#9a9577';c.fillRect(0,0,w,h)
  for(let i=0;i<8;i++){
    c.beginPath();c.moveTo(0,h)
    for(let j=0;j<=64;j++){
      const a=j/64
      c.lineTo(w*a,h*(.051+.117*i+.063*Math.sin(7*i+12*a)+.021*Math.cos(14*i+30*a)+.024*Math.sin(j*79.1)))
    }
    c.lineTo(w,h)
    c.fillStyle=['#404344','#5e624c','#81805e','#655a44','#393834','#836e4f','#735438','#7a795d'][i]
    c.fill()
  }
  for(let i=0;i<49;i++){
    const x=(.47+.108*Math.cos(i*.09))*w,y=h*(.425+.008*i)
    c.fillStyle=i%4?'#cec4ac':'#f6d796'
    c.fillRect(x-w*.032,y,w*(.04+.006*i),2)
  }
  c.restore()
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
  const t=room(f,11.313,-4.082,.297+pi)
  t.post(0,0,.834,.362,.044,.083,ink)
  t.post(0,0,.102,.124,.066,1.169,ink)
  t.post(0,0,1.413,.086,.941,1.762,ink)
  edge(t,[-.661,.046],[.661,.046]).panel(.011,1.315,.985,1.725,0x25453f,.009)
  for(const y of [.182,.683])post(11.702,-7.693,.446,.924,y,y+.131,0x565451,0x807d72)
  for(const d of signs)for(const w of signs){
    post(11.702+.201*d,-7.693+.438*w,.037,.037,.054,.825,ink)
    post(11.702+.201*d,-7.693+.438*w,.064,.073,.008,.077,ink)
  }
}
// A short cream television wall screens the entrance when standing
// at the cashier. Its length is inferred from the left cube face.
export function plantAtBar(f){
  const {post}=f
  post(12.327,-5.227,.469,3.742,0,2.96,0xe3d5b8)
  post(12.087,-5.309,.029,3.592,.012,.072,tea)
  post(12.355,-7.837,.308,1.524,.012,2.721,0xecdab7)
  post(12.379,-9.558,1.623,.463,1.027,2.937,0xeedfc1)
  const cashier=edge(f,[13.184,-9.795],[11.612,-9.795])
  cashier.bar(.078,1.492,1.542,2.322,ink,.118,-.011)
  cashier.panel(.104,1.465,1.572,2.283,0x436350,.117)
  cashier.sign(.123,1.437,1.593,2.261,'龟苓膏','TAITSING',{fg:'#fde9c1',bg:'#465b4b'},.12)
  post(12.048,-8.965,.593,.739,1.005,2.883,0xe9d9bd)
  // Two small certificates and a pot of dried branches on the return.
  const a=edge(f,[18.289,-12.36],[18.289,-10.512])
  const e=edge(f,[18.562,-12.357],[17.271,-12.357])
  e.bar(0,1.234,.984,2.701,oak,.145,-.138)
  for(const x of [.343,.944]){
    e.bar(x-.264,x+.264,1.291,1.628,tea,.055,.021)
    e.panel(x-.228,x+.224,1.329,1.594,x<.5?0xb59244:0x943a2a,.083)
    for(let k=0;k<3;k++)e.panel(x-.17,x+.144-.021*k,1.389+.041*k,1.405+.041*k,0xf1d794,.089)
  }
  a.bar(.026,a.w,.982,2.693,oak,.077,-.01)
  const t=room(f,17.909,-12.187)
  column(t,0,0,.117,.995,1.228,0x9f6f44,9,.082)
  for(let i=0;i<7;i++){
    const x=.161*Math.sin(i*33),z=.132*Math.cos(i*27),y=1.373+i*.025
    beam(f.k,t.q(0,0,1.182),t.q(x,z,y),.009,.009,tea)
    column(t,x,z,.04,y-.021,y+.041,i%2?0xb16f3a:0xcd9041,6,.022)
  }
}
