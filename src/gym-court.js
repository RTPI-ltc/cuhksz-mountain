// University Sports Hall, not the newer badminton building across the court.
// Two sets of wall-mounted baskets and the folding tiers are visible from 79.
import {pi,signs} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {beam} from './spatial.js'
import {cream} from './sports-fixtures.js'

function wallBasket(s,x,z,m,panes){
  const {q,k}=s
  const p=(u,v,y)=>q(x+u,z-m*v,y),black=0x2c2927,red=0xd84726
  s.post(x,z-m*.138,3.331,.187,3.24,3.51,black)
  for(const i of signs){
    beam(k,p(i*1.526,.221,3.397),p(i*.37,2.475,3.276),.095,.077,black)
    beam(k,p(i*.64,.222,4.624),p(i*.35,2.486,3.368),.07,.063,black)
    beam(k,p(i*.64,.221,4.624),p(i*1.524,.222,3.397),.063,.059,black)
    for(const [r,lo,hi] of [[.906,2.891,3.978],[.296,3.065,3.505]]){
      beam(k,p(i*r,2.571,lo),p(i*r,2.571,hi),.036,.034,milk)
      const y=i<0?lo:hi
      beam(k,p(-r,2.573,y),p(r,2.573,y),.041,.039,milk)
    }
  }
  panes.push([p(-.903,2.565,2.894),p(.903,2.565,2.894),p(.903,2.565,3.981),p(-.903,2.565,3.981)])
  beam(k,p(0,2.448,3.04),p(0,2.819,3.04),.149,.059,red)
  const pt=(i,r,y)=>p(r*Math.cos(i*pi/7),2.99+r*Math.sin(i*pi/7),y)
  for(let j=0;j<14;j++){
    const a=pt(j,.226,3.05),b=pt(j+1,.226,3.05)
    beam(k,a,b,.023,.025,red)
    const c=pt(j+.5,.174,2.872)
    beam(k,a,c,.011,.014,cream)
    beam(k,b,c,.012,.011,cream)
    beam(k,c,pt(j,.133,2.587),.013,.01,cream)
  }
}

function hoops(s,panes){
  const {patch}=s
  const white=0xfff7ee,green=0x438065,red=0xb14436,dark=0x544538
  const cx=-75.196,cz=54.946
  patch(cx,cz,41.956,30.944,'oakDeck',.016,0xfff7dc)
  patch(-93.78,41.337,5.365,4.183,'terrazzo',.064,0xe5e3de)
  for(const m of signs){
    const x=cx+m*9.418
    const paint=(u,v,w,d,c=white,h=.035)=>patch(x+u,cz+v,w,d,c,h)
    const line=(u,v,r,a,b,c=white,dash=false)=>{
      const n=Math.max(16,Math.round((b-a)*r/.274))
      for(let j=0;j<n;j+=dash?2:1){
        const p=(i,d)=>s.q(x+u+Math.cos(a+(b-a)*i/n)*d,cz+v+Math.sin(a+(b-a)*i/n)*d,.046)
        s.k.quad(p(j,r),p(j+1,r),p(j+1,r+.064),p(j,r+.064),c)
      }
    }
    paint(0,0,15,.072)
    line(0,0,1.8,0,2*pi)
    // Red badminton service boxes on the light floor, green volleyball lines.
    for(const j of signs){
      paint(j*7.503,0,.077,27.983)
      paint(0,j*14.013,15.046,.076)
      paint(j*4.509,0,.072,18.04,green,.044)
      paint(0,j*9.01,9.028,.079,green,.048)
      paint(0,j*3.01,9.028,.063,green,.048)
      const t=j<0?pi/2:-pi/2
      line(0,j*12.452,6.751,t-1.342,t+1.342,dark,true)
      line(0,j*8.219,1.78,t-pi/2,t+pi/2)
      paint(0,j*8.211,4.93,.074)
      for(const i of signs){
        paint(i*2.456,j*11.129,.069,5.783)
        paint(i*6.584,j*12.451,.066,3.154,dark)
      }
      wallBasket(s,x,cz+j*15.417,j,panes)
      for(const u of [-3.52,3.52]){
        for(const dx of [2.582,3.054])paint(u+j*dx,0,.049,13.451,red,.047)
        for(const v of [1.982,5.962,6.717])paint(u,j*v,6.087,.053,red,.05)
        paint(u,j*4.395,.051,4.751,red,.052)
      }
    }
  }
  // The centre volleyball net can be withdrawn. Bases and uprights flank
  // the central crossing, as in the sports department's photograph.
  for(const m of signs){
    const v=cz+m*5.356
    s.post(cx,v,.725,.636,.011,.241,0x2b5194)
    s.post(cx,v,.135,.13,.111,2.559,0x243f7b)
  }
  for(let i=0;i<=10;i++)s.panel([cx,cz-5.342],[cx,cz+5.342],1.436+.098*i,1.453+.098*i,i===10?white:dark)
  for(let i=-27;i<=27;i++)s.panel([cx,cz+.194*i],[cx,cz+.194*i+.016],1.411,2.419,dark)
  s.post(cx,cz,.039,10.69,2.366,2.443,milk)
  s.k.flush('University Sports Hall · floor games and wall baskets')
}

function tiers(e,x,w,n=3){
  const f=e.l
  for(let i=0;i<n;i++){
    const dx=(n-i)*.298+.287,y=.252*i
    f.post(x,dx,w,.374,.009,y+.206,0x858587,0xaaa69e)
    f.post(x,dx+.048,w+.017,.348,y+.194,y+.239,0xd6d1c9)
    for(let v=0;v<w;v+=.537)f.post(x-w/2+v,dx+.221,.016,.014,y+.026,y+.204,0x494644)
  }
  for(const j of signs){
    const u=x+j*w/2
    f.post(u,.331,.047,.044,.08,1.57,metal)
    f.post(u,.921,.047,.043,.045,1.57,metal)
    f.post(u,.623,.044,.636,1.527,1.586,metal)
  }
}
function walls(s,panes){
  const x=-96.218,X=-54.344,z=39.449,Z=70.283
  // Two openings through the wall shared with the gallery. The LED
  // panel and stowed seats are opposite the lengthwise axis of the hall.
  const f=edge(s,[x,Z],[x,z])
  for(const [u,v] of [[-.003,2.11],[4.511,24.054],[26.542,27.113]]){
    f.bar(u,v,0,4.71,0x54514e,.222,-.108)
  }
  for(const u of [3.312,25.302]){
    f.bar(u-1.27,u+1.27,2.847,4.713,0x54514e,.231,-.11,milk,true)
    for(const d of signs)f.bar(u+d*1.236-.048,u+d*1.236+.048,0,2.931,frame,.293,-.144)
    const h=edge(s,[x,z],[x,Z])
    h.sign(f.w-u-.762,f.w-u+.771,3.102,3.489,'多功能馆','MULTIPURPOSE HALL',{bg:'#5d3565',fg:'#f9f6ea'},.159)
  }
  const back=edge(s,[X,z],[X,Z])
  const left=edge(s,[x,z],[X,z]),right=edge(s,[X,Z],[x,Z])
  for(const e of [left,right,f,back]){
    const u0=e===left?5.161:0,v0=e===f?27.103:e.w
    e.bar(u0,v0,4.662,14.282,0x9a5f30,.28,-.148)
    // A vertical grain on the upper walls, independent of the court floor.
    e.panel(u0+.022,v0-.024,4.731,11.113,'timber',.18,0xffe3a3)
    e.bar(u0+.008,v0-.008,4.573,4.718,0x413a31,.477,-.071)
    if(e!==f)e.bar(u0,v0,-.103,4.639,0x514c48,.246,-.135)
    if(e===f||e===back){
      const m=e.w*.5,w=e===f?10.694:6.619
      e.bar(m-w/2,m+w/2,4.511,8.109,0x262429,.24,.205)
      e.panel(m-w/2+.093,m+w/2-.103,4.632,8.021,0x1e1c22,.47)
      for(let i=-1;i<=1;i++)tiers(e,m+5.688*i,5.152,e===f?5:2)
    }else{
      for(const a of [4.997,16.02,26.67,37.39])if(a>u0)tiers(e,a,5.874)
      e.panel(19.727,22.04,.024,2.971,'timber',.153,0x504449)
      e.bar(20.838,20.892,.03,2.988,frame,.044,.158)
      for(const d of signs)e.bar(20.821+d*.105,20.874+d*.105,.911,1.115,metal,.121,.157)
    }
    for(let j=1;j<4;j++){
      const u=e.w*j/4
      if(e===f||e===back)e.bar(u-.211,u+.234,0,4.649,0x6a6662,.361,.09)
      if(e!==left||u>6.8)e.bar(u-.361,u+.36,6.14,6.61,frame,.327,.233)
    }
  }
  // The reception desk occupies a small notch at the outside corner.
  for(const e of [edge(s,[x,43.381],[-91.062,43.381]),edge(s,[-91.05,43.423],[-91.05,z])]){
    e.bar(0,e.w,.001,4.675,0x514c48,.097,-.017)
    e.bar(0,e.w,4.675,12.751,0x91542e,.122,-.02)
    e.panel(0,e.w,4.68,11.114,'timber',.163,0xffe3a3)
  }
  const a=edge(s,[x,z],[x,Z])
  a.panel(6.954,26.416,.081,6.951,'porcelain',.156,0xf0eeee)
  a.panel(3.793,4.371,.081,6.95,'porcelain',.156,0xf0eeee)
  a.panel(28.967,30.996,.081,6.95,'porcelain',.156,0xf0eeee)
  for(const v of [45.134,67.114]){
    s.k.passage('Sports Hall · gallery to court',s.q(-98.237,v),s.q(-95.884,v),s.q(-93.122,v))
  }
}

function truss(s){
  const {post,q,k}=s
  post(-75.192,54.899,42.089,31.024,12.314,12.683,0xa78e76,metal,0,true)
  const tr=0xd2c8b9
  for(let i=0;i<11;i++){
    const x=-94.38+i*3.841
    post(x,54.901,.157,30.933,10.311,10.439,tr,tr,0,true)
    for(const j of signs)post(x+j*.406,54.901,.133,30.923,11.639,11.781,tr,tr,0,true)
    for(let j=0;j<14;j++){
      const z=39.52+j*2.203
      for(const l of signs)for(const m of signs){
        beam(k,q(x,z+1.098,10.373),q(x+m*.406,z+1.098+l*1.091,11.705),.048,.054,tr)
      }
    }
    if(i%2===1){
      post(x+.951,54.956,1.042,30.749,11.103,11.793,0xc1ae92,tr,0,true)
      for(let j=0;j<4;j++){
        const z=43.889+j*7.354
        post(x+.95,z,.719,.641,10.987,11.264,0x918b84,tr,0,true)
      }
    }
  }
  for(let j=0;j<14;j++){
    const z=40.534+j*2.203
    post(-75.2,z,42.016,.092,10.211,10.306,tr,tr,0,true)
    if(j%2===0){
      for(let i=0;i<8;i++){
        const x=-93.116+i*5.069
        post(x,z,.066,.064,9.822,10.381,frame)
        post(x,z,.391,.4,9.716,9.939,metal,metal,0,true)
        s.diffuser(x,z,9.712,.356,.361,6.872,9.549,1.51)
      }
    }
  }
  k.flush('University Sports Hall · cross trusses and retractable tiers')
}
export function multiCourt(s,panes){
  s.k.art.area('Sports Hall · basketball and volleyball',0.1)
  hoops(s,panes)
  walls(s,panes)
  truss(s)
}
