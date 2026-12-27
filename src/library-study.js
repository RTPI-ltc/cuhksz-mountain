// Fifth-floor reading room, the turn to the research floor and the
// crescent of glazing over the three-storey library entrance.
import {pi,arc,signs} from './site.js'
import {edge,milk,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {inside,levels,studyGallery} from './library-plan.js'
import {lights,pot} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {bentwood} from './library-seats.js'
import {shelf} from './library-fixtures.js'

const ash=0xc49151,rim=0xe0b672,oak=0xa46a38,grey=0xa9aaa8,porcelain=0xfff9e8
const mid=levels[5]-levels[4],glassTop=3.007

// The light wood dividers curve down at the entrance to each carrel.
// Every other pair shares a back with the bay in the next row.
function carrels(g,x,z,n,flip=false){
  const a=inside(g,x,z,0,flip?pi/2:-pi/2)
  const w=1.029
  g.k.span?.(a,'desk',0,.252,n*w+.033,1.317)
  for(let i=0;i<=n;i++){
    const u=(i-n*.5)*w
    const P=[[-.419,.041],[-.419,1.372],[.14,1.372],[.362,1.327],[.543,1.166],[.584,.957],[.584,.084]]
    const at=(i,t)=>a.q(u+t*.019,...P[i])
    for(const t of signs){
      for(let j=1;j<P.length-1;j++)a.k.triangle(at(0,t),at(j,t),at(j+1,t),ash)
    }
    for(let j=0;j<P.length;j++){
      const m=(j+1)%P.length
      a.k.quad(at(j,1),at(m,1),at(m,-1),at(j,-1),rim)
    }
    if(i===n)continue
    const t=u+w/2
    a.post(t,-.405,w,.047,.102,1.369,oak)
    a.post(t,-.034,w,.765,.706,.763,ash,rim)
    a.post(t,-.215,w*.974,.358,1.021,1.058,ash)
    a.post(t,-.366,.189,.046,.854,.972,porcelain)
    for(const r of signs)a.post(t+r*.041,-.34,.023,.009,.906,.925,0x5c534e)
    a.post(t-.333,-.269,.075,.083,1.076,1.147,porcelain)
    const colour=[0x693347,0x3e5274,0x76522b][(i+(flip?1:0))%3]
    chair(a,t,.513,Math.cos(i*3.217)*.069,colour,true)
    a.post(t,.723,.343,.029,.463,.813,colour)
  }
}

function circle(g,x,z,people=0,t=0,r=.873){
  const s=inside(g,x,z,0,t)
  const w=people?2*r+1.043:2*r-.04
  s.k.span?.(s,'desk',0,0,w,w)
  s.base(arc(0,0,r,r,0,2*pi,24),.731,.79,oak,0xddaa72)
  for(const sign of signs)for(const f of signs){
    const u=sign*r*.592,v=f*r*.592
    column(s,u,v,.033,.029,.741,0xb1b4ba,7)
    column(s,u,v,.037,.019,.076,0x353533,7)
  }
  for(let j=0;j<people;j++){
    const a=pi*2*j/people+.157
    bentwood(s,-Math.sin(a)*(r+.218),Math.cos(a)*(r+.218),a,j%2?0x443125:0x563325)
  }
}

function goldTiles(f,text,start,gap,y,d=.093){
  const {k,q}=f.l
  for(const [j,ch] of Array.from(text).entries()){
    const u=start+gap*j,w=Math.min(gap*.713,.682),t=w/2
    f.bar(u-t,u+t,y-t,y+t,ash,.076,d)
    const tile=k.art.illustration('Library · tile '+ch,128,128,(c,W,H)=>{
      c.fillStyle='#d1ad74';c.fillRect(0,0,W,H)
      for(let j=0;j<30;j++){
        c.fillStyle='rgba(93,55,26,'+(.056+.05*Math.sin(j*64))+')'
        c.fillRect(0,j*4,128,2)
      }
      c.font='96px "Kaiti SC", STKaiti, KaiTi, "Songti SC", serif'
      c.fillStyle='#292329';c.textBaseline='middle';c.textAlign='center'
      c.fillText(ch,64,69,117)
    })
    const p=(x,h)=>q(u+x,d+.081,y+h)
    tile([p(-t,-t),p(t,-t),p(t,t),p(-t,t)])
  }
}

function pod(s,x,z,a){
  const g=inside(s,x,z,0,a)
  column(g,0,0,.24,0,.06,grey,12)
  column(g,0,0,.052,.032,.559,metal,8)
  const pt=(i,j,v=0)=>{
    const t=(i/10-.5)*4.089,b=(j/6-.5)*pi
    const r=(.523+v)*Math.cos(b)
    return g.q(Math.sin(t)*r,.112+Math.cos(t)*r,.868+(.634+v)*Math.sin(b))
  }
  for(let j=0;j<6;j++)for(let i=0;i<10;i++){
    g.k.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),0xf9f5eb)
    if(i===0||i===9){
      const at=i===0?0:10
      beam(g.k,pt(at,j),pt(at,j+1),.024,.036,0xf2f0eb)
    }
  }
  g.base(arc(0,-.017,.425,.364,0,2*pi,12),.364,.489,0xc5beb4,0xc8a889)
}

function chairs(s){
  for(const x of [429.57,431.394]){
    const a=inside(s,x,-62.772,0,pi-.046)
    for(const t of signs){
      beam(s.k,a.q(t*.276,-.267,0),a.q(t*.276,.107,.451),.055,.056,oak)
      beam(s.k,a.q(t*.276,.279,0),a.q(t*.276,-.094,.45),.055,.056,oak)
    }
    const Q=[[-.343,.476],[-.094,.395],[.201,.393],[.282,.471],[.317,.683],[.286,.813]]
    for(let i=1;i<Q.length;i++){
      const q=(j,d,h)=>a.q(.337*d,Q[j][0],Q[j][1]+h)
      s.k.quad(q(i-1,-1,0),q(i-1,1,0),q(i,1,0),q(i,-1,0),oak)
      s.k.quad(q(i-1,-1,.041),q(i-1,1,.041),q(i,1,.041),q(i,-1,.041),0xe9a326)
      for(const t of signs)s.k.quad(q(i-1,t,0),q(i,t,0),q(i,t,.041),q(i-1,t,.041),ash)
    }
  }
  const u=inside(s,430.474,-62.781)
  u.post(0,0,1.031,.538,.354,.391,ash,rim)
  for(const t of signs){
    u.post(t*.394,0,.026,.488,.019,.041,grey)
    u.post(t*.394,.156,.026,.026,.033,.377,grey)
  }
  const guide=inside(s,428.134,-62.911,0,-2.684)
  guide.post(0,0,.626,.431,.007,.041,0x534d39)
  guide.post(0,0,.57,.076,.033,1.77,0x57483c)
  guide.post(0,.044,.548,.019,.105,1.742,porcelain)
  guide.sign([-.24,.058],[.24,.058],1.419,1.698,'5F','图书馆',{fg:'#642f48',bg:'#eeeadd'})
  for(let i=0;i<10;i++)guide.panel([-.219,.057],[.173,.057],1.346-i*.099,1.36-i*.099,0x736d65)
}

function highWindow(g){
  const f=edge(g,[425.872,-78.727],[437.337,-73.601])
  const r=f.l
  f.bar(-.178,f.w+.345,2.762,4.982,porcelain,.201,-.052)
  goldTiles(f,'結合傳統與現代',2.772,1.064,3.359,.17)
  for(let j=0;j<=8;j++)r.post(j*f.w/8,0,.062,.119,.009,2.782,0x9fa1a1)
  for(const x of [1.55,2.92,4.299,6.937,8.334,9.754])pod(r,x,.86,pi)
  for(const x of [.509,11.499])pot(r,x,.764,1.174)
  const wing=edge(g,[437.318,-73.831],[437.318,-62.928])
  wing.bar(-.025,wing.w+.116,2.64,mid,porcelain,.198,-.044)
  goldTiles(wing,'融會中國與西方',1.168,1.395,3.401,.196)
  // The open section in this partition gives access to the computers.
  const b=wing.l
  const l=5.146,r0=7.427
  for(const [u,U] of [[.008,l],[r0,10.9]]){
    for(const v of [u,U])b.post(v,0,.091,.157,.008,2.647,grey)
    b.post((u+U)/2,.018,U-u,.112,2.509,2.636,grey)
  }
  return [b,l,r0]
}

function longCases(g){
  // The nearest four rows of the tall collection are empty in the VR.
  const show=inside(g,421.612,-63.21,0,pi)
  const {q,k}=show
  const n=8,step=.858
  for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*step
    show.post(x,0,step+.008,.136,.018,4.118,oak)
    for(let j=0;j<11;j++)show.post(x,.178,step+.032,.387,.121+j*.356,.154+j*.356,ash)
    const a=x-step/2,b=x+step/2
    k.art.put('stacks',[q(a,.286,1.588),q(b,.286,1.588),q(b,.286,4.014),q(a,.286,4.014)],
      [[0,0],[.5,0],[.5,1.4],[0,1.4]],0xffeed1)
  }
  for(let j=0;j<=n;j++)show.post((j-n/2)*step,.144,.048,.471,.069,4.056,ash)
  show.post(0,.123,step*n+.089,.532,4.035,4.209,oak,rim)
  const end=inside(g,425.109,-62.97,0,.391)
  end.post(0,0,.213,1.263,.017,mid,ash)
  end.post(-.321,.386,.854,.491,.009,mid,ash)
  const c=edge(g,[421.429,-53.378],[425.352,-61.907])
  c.bar(0,c.w,.003,mid,ash,.137,-.078)
  // Low open cabinets along the partition.
  const a=inside(g,436.891,-71.227,0,pi/2)
  a.post(0,.023,4.956,.198,.016,2.702,oak)
  for(let i=0;i<=6;i++)a.post(i*.822-2.466,.187,.032,.318,.024,2.667,ash)
  for(let j=0;j<=7;j++)a.post(0,.189,4.996,.412,.138+j*.361,.179+j*.361,ash)
  for(let j=0;j<5;j++)pot(inside(a,-1.74+j*.854,.197,2.352),0,0,.246)
}

function lightsAndCarpet(g){
  const H=mid-.486
  g.fill([[401.39,-82.181],[423.896,-81.736],[424.392,-77.508],[436.989,-72.366],
    [436.938,-62.313],[401.441,-62.283]],'studyCarpet',.016,0xf4f6ff)
  const [a,b,c,d]=studyGallery
  const top=mid+2.052
  g.post((a[0]+c[0])/2,(a[1]+b[1])/2,c[0]-a[0],b[1]-a[1],top,top+.177,porcelain,milk,0,true)
  for(const [p,t] of [[d,a],[a,b],[b,c],[c,d]]){
    const f=edge(g,p,t)
    f.bar(0,f.w,mid+1.79,top+.059,0xeee9da,.294,-.17)
  }
  for(let j=0;j<10;j++){
    const x=402.44+2.385*j
    for(let l=0;l<5;l++){
      const v=-80.348+l*3.696
      if(x>424.9&&v< -78)continue
      g.post(x,v,1.842,.204,H-.026,H+.043,0xf4f3ed,milk,0,true)
      g.diffuser(x,v,H-.044,1.801,.176,4.011,4.695,1.18)
      if(j<9)g.post(x+1.153,v,.441,.201,H-.028,H+.02,0x736d68,grey,0,true)
    }
  }
  for(let j=0;j<4;j++)for(let l=0;l<4;l++){
    const x=426.903+2.844*j,v=-71.632+2.475*l
    g.post(x,v,.307,2.052,top-.084,top+.035,0x683e25,milk,0,true)
    g.diffuser(x,v,top-.096,.278,1.987,4.406,top+.168,1.834)
  }
}

export function graduateStudy(g,panes){
  lightsAndCarpet(g)
  longCases(g)
  const [b,l,r]=highWindow(g)
  for(const [x,X,n] of [[.064,l,4],[r,10.864,3]])lights(b,panes,[x,0],[X,0],n,.02,2.605,.052,grey,false)
  for(const [x,z] of [[423.871,-72.562],[434.138,-63.109],[434.263,-73.101],[410.099,-72.782]]){
    const h=x>430&&z>-70?6.657:4.358
    column(g,x,z,.402,.012,h,0xcac5b9,16)
    column(g,x,z,.415,.017,.13,0xb1ada1,16)
  }
  chairs(g)
  circle(g,430.198,-68.812,0,-.046,1.094)
  circle(g,428.463,-72.035,3,.019,.732)
  circle(g,433.125,-71.04,3,-.016,.738)
  circle(g,435.44,-71.41,0,.03,.671)
  circle(g,426.028,-74.541,0,.14,.646)
  for(const x of [423.616,419.553,415.471,411.303,407.371,403.998]){
    for(const z of [-69.026,-77.177]){
      if(z< -75&&x<406)continue
      carrels(g,x,z,z>-72?3:4)
      carrels(g,x-.944,z,z>-72?3:4,true)
    }
  }
  shelf(g,[401.82,-69.26],[401.82,-79.172],9,.513)
  pot(g,436.333,-68.199,1.184)
  pot(g,434.183,-63.957,1.168)
  g.k.passage('Library · 5F graduate study entry',g.q(426.236,-65.776),g.q(426.457,-67.472),g.q(431.101,-67.335),
    g.q(436.662,-67.365),g.q(438.491,-67.377))
  g.k.passage('Library · 5F carrels',g.q(426.236,-65.776),g.q(417.042,-65.816),g.q(405.213,-65.716))
  g.k.flush('University Library · 5F carrels and study gallery')
}
