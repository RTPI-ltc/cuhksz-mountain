// Street views 54–56. The tea kiosk has an open door to the upper
// arcade, not to the service court. Art for the menus is drawn locally.
import {handoff} from './handoff.js'
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {column} from './spatial.js'
import {raised} from './cast-type.js'
import {bulletin,entranceGlass,pivot} from './teaching-halls.js'
import {coffeeTable,woodPlanter} from './campus-shops.js'
import {parkedBikes} from './bike-park.js'
import {poster} from './poster-art.js'
const teak=0x7b4d37,ochre=0xc38946,ink=0x212127,cream=0xece5d9

export function lightbox(e,x,z,w,h,title,sub,bg,fg,d=.191){
  e.bar(x,x+w,z,z+h,frame,.069,d-.092)
  e.sign(x+.025,x+w-.025,z+.027,z+h-.022,title,sub,{fg,bg,serif:true},d)
}

function tea(s,panes){
  const {k,post,patch,q}=s,x=408.476,z=40.373
  const left=400.391,right=410.411
  const center=(left+right)*.5,w=right-left
  post(center,z+4.368,w,8.929,-.64,-.006,0xb1aba0,0xaaa9a6,0,true)
  patch(center,z+4.368,w-.042,8.91,'polished',.021,0xe0d8c9)
  post(center,z+4.37,w,8.751,3.492,4.619,0xe0dcd2,0xdfddda,0,true)
  post(center,z+8.751,w,.196,-.039,3.649,cream)
  post(right-.083,z+4.369,.153,8.728,-.014,3.618,cream)
  // Door, glass returns, slender bronze window frames.
  const face=edge(s,[right,z],[left,z])
  face.bar(0,w,2.829,4.523,teak,.217,-.081)
  face.panel(0,w,2.877,4.498,'deck',.173,0xc39171)
  for(let j=.031;j<w;j+=.133)face.panel(j,j+.012,2.865,4.505,0x65452f,.196)
  raised(face,'一 瓯 茶',2.742,5.121,3.34,4.043,.179,.069,0xf3d4ac,teak,600)
  raised(face,'A CUP OF TEA',5.412,9.434,3.393,3.823,.179,.053,0xffe3b0,teak,400)
  const sign=arc(1.893,3.647,.457,.457,0,2*pi,28)
  for(let i=0;i<sign.length;i++){
    const f=([u,h])=>face.l.q(u,.209,h)
    k.triangle(f(sign[i]),f(sign[(i+1)%sign.length]),face.l.q(1.893,.209,3.647),0xfff7ed)
  }
  face.sign(1.518,2.279,3.349,3.922,'一瓯茶','A CUP OF TEA',{fg:'#4d3e36',serif:true},.241)
  for(const xx of [left,left+1.187,left+2.34,left+3.47,left+4.69,left+5.877,x-.948,x+.953,right-.066]){
    post(xx,z,.072,.169,.002,2.859,ink)
  }
  for(const [a,b] of [[left,x-.963],[x+.95,right]])panes.push([q(a,z,.024),q(b,z,.024),q(b,z,2.841),q(a,z,2.841)])
  panes.push([q(left,z,.043),q(left,z+8.704,.043),q(left,z+8.704,3.48),q(left,z,3.48)])
  for(let j=0;j<7;j++)post(left,z+1.239*(j+1),.083,.068,-.04,3.477,ink)
  pivot(site(k,[...s.p(x,z),s.angle],s.y(x,z)+.022),panes)
  const window=edge(s,[407.381,z],[400.642,z])
  for(const [i,word] of ['冷泡茶','奶盖茶','果茶'].entries()){
    const u=.121+i*1.751
    lightbox(window,u,.723,1.641,1.159,word,'一瓯茶  /  A CUP OF TEA',i===1?'#f9eedb':'#d6ebe5',i===1?'#863325':'#1a463f',.108)
    window.panel(u,u+1.641,.731,.784,0x298e79,.122)
  }
  for(const x of [402.11,404.149,406.219])coffeeTable(s,x,z-.823,.37,false,pi/2-.078,.011)
  for(const x of [401.431,403.789,406.21])coffeeTable(s,x,32.694,.357,false,-.048,.012)
  // Two legs of the timber service counter and a pair of order screens.
  for(const [x,v,w,d] of [[405.827,44.116,5.466,1.127],[408.112,45.311,.897,1.427]]){
    post(x,v,w,d,.026,1.025,ochre)
    post(x,v,w+.136,d+.139,1.025,1.109,ink)
    for(let u=x-w/2+.022;u<x+w/2;u+=.19)post(u,v,.015,d+.012,.078,1.015,0x94663e)
    for(let r=v-d/2+.101;r<v+d/2;r+=.197)post(x,r,w+.012,.018,.078,1.014,0x976237)
  }
  for(let j=0;j<2;j++){
    const u=407.643+j*.879
    post(u,44.305,.037,.052,2.798,3.518,metal)
    post(u,44.305,.84,.081,2.242,2.837,ink)
    post(u,44.305,.787,.097,2.288,2.79,0x708eae)
    for(let i=0;i<5;i++)post(u,44.247,.589,.021,2.328+i*.081,2.348+i*.081,0xa6c8df)
  }
  post(408.191,44.02,.463,.329,1.109,1.37,frame)
  post(408.24,43.956,.514,.105,1.358,1.669,ink)
  for(let i=0;i<6;i++){
    column(s,405.077+i*.239,43.956,.078,1.114,1.374,i%2?0xa87944:0xdbc9ac,8,.1)
    column(s,405.077+i*.239,43.956,.109,1.36,1.399,i%2?ink:0xece7dc,8)
  }
  post(405.124,48.122,7.967,.975,.031,1.064,0x7a6451)
  for(let i=0;i<3;i++){
    const h=1.704+.521*i
    post(405.106,48.619,7.336,.44,h,h+.057,teak)
    for(let j=0;j<12;j++)post(402.191+j*.515,48.581,.23,.124,h+.064,h+.366,[0x917451,0x655853,0xcbbe99,0xeee7e4][(i+j)%4])
  }
  for(let i=0;i<4;i++){
    const x=401.466+i*2.049
    post(x,41.792,.026,.032,2.662,3.56,ink)
    column(s,x,41.792,.193,2.476,2.675,ink,9,.108)
    s.diffuser(x,41.792,2.467,.172,.176,4.97,2.54,1.561)
    column(s,x,41.792,.155,2.467,2.503,0xfff0cf,8)
  }
  handoff(s,20,404.132,43.655,1.109,{reverse:true,turn:true})
  k.passage('Cup of Tea',q(408.476,z-2.556),q(x,z+2.264),q(404.132,z+2.264))
}

function helpDesk(s,panes){
  const {k,post,patch}=s,x=349.967,z=39.541
  const X=345.468,T=365.635
  const e=edge(s,[T,z],[X,z])
  const at=T-x,r=.929
  post((T+X)*.5,z+5.825,T-X,11.647,-.716,-.006,0x9f9991,0xcfcabc,0,true)
  patch((T+X)*.5,z+5.838,T-X-.08,11.647,'polished',.016,0xc7cbce)
  for(const [a,b] of [[0,at-r],[at+r,e.w]])e.bar(a,b,-.081,5.12,cream,.275,-.255)
  e.bar(at-r,at+r,3.297,5.126,cream,.282,-.253)
  e.pane(at-1.664,at+1.711,2.575,3.296,0xc6d2df,.044,4)
  e.pane(at+.959,at+1.711,.02,2.611,0xb1bdc9,.049)
  e.curtain(4.166,7.011,1,1.628,{left:.217,right:e.w-.249,trim:ink})
  pivot(site(k,[...s.p(x,z),s.angle],s.y(x,z)+.026),panes)
  post(X+.124,z+5.624,.231,11.348,-.247,5.113,cream)
  post(T-.128,z+5.624,.227,11.364,-.239,5.119,cream)
  post((T+X)*.5,z+11.458,T-X,.256,-.282,4.991,cream)
  post((T+X)*.5,z+5.658,T-X,11.384,3.605,4.643,0xcdccca,milk,0,true)
  post(351.5,46.71,8.51,.823,-.031,1.06,0x414762)
  post(351.5,46.71,8.714,.874,1.053,1.136,0xbcb6b6,milk)
  for(let i=0;i<4;i++){
    const x=348.633+i*1.934
    post(x,46.926,.114,.331,1.12,1.239,ink)
    post(x,46.926,.532,.059,1.207,1.535,frame)
    s.diffuser(x,44.849,3.522,.118,1.396,5.58,3.52,1.637)
    post(x,44.849,.127,1.421,3.522,3.661,0xfffee5,milk,0,true)
  }
  const sign=edge(s,[355.746,50.77],[347.144,50.77])
  sign.sign(.45,7.7,1.829,2.866,'ITSO  服务台','ITSO SERVICE DESK',{fg:'#48305a'},.077)
  lightbox(e,at-2.008,1.338,.857,.749,'ITSO 服务台','ITSO SERVICE DESK','#fffdfc','#44304c',.114)
  lightbox(e,at-3.044,1.344,.875,.746,'医学院','教务及学生事务办公室','#fdfcfc','#372141',.121)
  const logo=edge(s,[356.867,z-.462],[353.791,z-.462])
  raised(logo,'MED',.899,3.011,.011,.897,-.186,.157,0x832473,0x63205f)
  logo.bar(0,.949,.003,.184,0xf7f5f1,.272,-.21)
  for(const [h,r,d,col] of [[.599,.439,.007,milk],[.599,.34,.023,0x6a4472],[.599,.269,.031,0x5d906b],[.599,.114,.049,milk]]){
    const p=(i,t=1)=>logo.l.q(.466+r*t*Math.cos(i*pi/16),d,h+r*t*Math.sin(i*pi/16))
    for(let i=0;i<32;i++)k.triangle(p(0,0),p(i),p(i+1),col)
  }
  // The property counter returns at the corner. Green parcel table against
  // the outside jamb, with temporary notices in front of the return window.
  const side=edge(s,[X,z+.338],[X,z+10.712])
  side.door(3.88,2.213,2.757,.019,2,.171,false)
  lightbox(side,1.174,1.376,1.274,.806,'物业服务中心','CUSTOMER SERVICE','#fdf9fa','#58315e')
  lightbox(side,1.174,.984,1.274,.374,'失物招领处','LOST AND FOUND','#fdf9fa','#58315e')
  post(346.552,z-.438,1.361,.682,.749,.829,0x389988,0x559a85)
  post(346.433,z-.183,.983,.184,.829,1.422,0x278588)
  for(const i of signs){
    post(346.431,z-.294,.733,.044,1.139+i*.113,1.187+i*.113,metal)
    for(const j of signs)post(346.55+i*.621,z-.438+j*.261,.05,.051,.003,.757,ink)
  }
  e.curtain(.472,2.861,1,1.222,{left:.271,right:8.308,trim:frame})
  for(let j=0;j<6;j++)bulletin(e,.557+j*1.245,.758,1.042,.239,j+1)
  k.passage('ITSO',s.q(x,z-2.398),s.q(x,z+5.161))
}

function arcadeFurnishings(s){
  const {k,post,patch}=s
  for(const [u,v] of [[423.511,32.22],[495.025,33.491],[358.657,33.896],[408.301,34.095],[548.843,33.886]]){
    woodPlanter(s,u,v,.766,.72,.014)
    for(let j=0;j<25;j++){
      const angle=2.409*j,r=.342+.234*Math.sin(j*13.325),h=1.264+.286*Math.cos(j)
      const pt=(t,y,w)=>s.q(u+r*t*Math.sin(angle)+w*Math.cos(angle),v+r*t*Math.cos(angle)-w*Math.sin(angle),y)
      k.quad(pt(0,.635,0),pt(.62,h,.057),pt(1,h-.222,0),pt(.62,h,-.057),[0x234427,0x324c29,0x3a6127][j%3])
    }
  }
  parkedBikes(s,[383.2,32.041],[388.454,32.041],6,.009,91)
  parkedBikes(s,[441.542,32.557],[447.233,32.557],8,.009,83,[3])
  parkedBikes(s,[519.6,34.896],[527.11,34.896],9,.009,77,[4])
  // Narrow drainage cuts just in front of the deck. The tall glass gate
  // to Teaching C looks along the narrow paver strips across the lawn.
  for(const [a,b,v] of [[345,380.823,29.674],[381,448.818,30.584],[449,518.792,31.467],[519,572.986,32.361]]){
    const w=b-a
    post((a+b)*.5,v,w,.911,-.719,-.022,0xa8a39b,0xc9c3b9)
    for(let i=0;i<w/.188;i++)patch(a+.188*i,v,.036,.928,0x474445,-.009)
  }
}

export function teachingRetail(k){
  k.art.area('Teaching shops')
  const s=site(k,lowerGrid,59.661),panes=[]
  arcadeFurnishings(s)
  tea(s,panes)
  helpDesk(s,panes)
  k.flush('Teaching · A Cup of Tea and ITSO reception')
  entranceGlass(k,panes)
}
