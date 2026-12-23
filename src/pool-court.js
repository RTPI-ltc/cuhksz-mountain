// Central Avenue: VR 15/16. Furnishings, banners and the white installation
// are interpreted as seen at the date of the tour, not a permanent inventory.
import {signs,arc,pi,between} from './site.js'
import {beam,column} from './spatial.js'
import {edge} from './envelope.js'
import {topiary} from './horticulture.js'

function whiteIsland(s){
  const {k,q,post}=s
  const x=454.01,z=-12.61
  const point=(u,v,h)=>q(x+u,z+v,h)
  // Three wind-swept crests share a shallow base on individual dark legs.
  const base=arc(x,z,2.449,2.835,0,2*pi,39)
  s.base(base,.279,.367,0xc1bfbc,0xeeeae6,true)
  for(let j=0;j<20;j++){
    const a=.1*j*pi
    post(x+2.354*Math.cos(a),z+2.73*Math.sin(a),.047,.049,-.029,.286,0x2d3135)
  }
  const P=(i,j)=>{
    const a=(j%52)*pi/26,t=i/15
    const u=t*2.41*Math.cos(a),v=t*2.828*Math.sin(a)
    function hill(x,z,w,d,h){
      const r=(u-x)**2/w**2+(v-z)**2/d**2
      return h*Math.exp(-r)
    }
    const y=.373+(1-t**7)*(hill(.58,-.93,.942,1.046,1.69)+hill(-.942,1.24,.712,.913,1.42)+hill(.524,.61,1.14,1.157,.584))
    return point(u,v-.533*(y-.38),y)
  }
  for(let i=0;i<15;i++)for(let j=0;j<52;j++){
    k.triangle(P(i,j),P(i+1,j+1),P(i+1,j),0xfbfafa)
    if(i)k.triangle(P(i,j),P(i,j+1),P(i+1,j+1),0xf7f7fa)
  }
  for(const m of signs)post(x-.9,z+m*1.184,.049,.049,.422,3.147,0xe5dfd5)
  post(x-.99,z,1.841,3.86,3.069,3.244,0xebebef,0xf7f6f2,-.02,true)
  for(let j=0;j<4;j++){
    const u=x-2.17+j*1.37
    column(s,u,-8.022,.042,.067,1.088,0x343538,8)
    post(u,-8.022,.368,.326,.106,.211,0x33353a)
  }
  post(x-.125,-8.02,4.17,.076,.976,1.039,0xa53841)
  k.flush('Library terrace · white island')
}

function promenade(s){
  const {post,patch}=s
  const v=u=>-9.57+(u-444)*.016
  const a=[401.716,v(401.716)+.866],b=[499.914,v(499.914)+.866]
  s.stripe(a,b,.837,'limestone',.19)
  s.stripe(a,b,.559,0xb5afa2,.201)
  const n=Math.ceil((b[0]-a[0])/.167)
  for(let j=0;j<n;j++){
    const p=between(a,b,(j+.5)/n)
    patch(...p,.043,.556,0x353639,.214)
  }
  for(let j=0;j<8;j++){
    const u=406.43+12.179*j,z=v(u)+1.576
    post(u,z,.276,.167,.127,.223,0x999b9a)
    for(const m of signs){
      post(u+.099*m,z,.036,.091,.187,1.071,0x908f93)
      post(u+.099*m,z,.025,.098,.966,1.043,0xfffdea)
    }
    post(u,z,.24,.119,1.029,1.124,0xb7b6b1)
  }
  // The pool is separated from the lawn by a row of round shrubs in
  // chestnut planters, following the diagonal, not the edge of the grass.
  for(let j=0;j<18;j++){
    const u=465.61+1.972*j,z=-45.603+2.077*j
    post(u,z,.742,.742,.116,.661,0x653625,0x443322,.798)
    for(let i=0;i<6;i++)post(u,z,.757,.757,.165+i*.085,.173+i*.085,0x50281f,0x583529,.798)
    post(u,z,.81,.81,.614,.669,0x753e2c,0x8b5341,.798)
    post(u,z,.684,.684,.671,.685,0x533e32,0x533e32,.798)
    post(u,z,.098,.104,.681,1.012,0x574531)
    topiary(s,u,z,1.141,.564+.051*Math.sin(j*1.733))
  }
  const face=edge(s,[398.672,19.76],[401.269,-16.902])
  face.bar(.28,face.w-.28,5.591,8.649,0x5c324d,.063,.034)
  face.sign(.357,face.w-.351,5.642,8.589,'Welcome to The Chinese University of Hong Kong, Shenzhen','',
    {bg:'#633658',fg:'#f6eee8',font:'500'},.126)
  for(const h of [5.663,8.561])face.panel(.318,face.w-.314,h,h+.032,0xd3ab7e,.146)
  for(const x of [399.52,466.17,500.32]){
    for(let j=0;j<9;j++)patch(x,-.372-j*.471,.683,.066,0x9c9a95,.167)
  }
}

export function reflectingGarden(s,g){
  promenade(s)
  whiteIsland(s)
  const {k}=s
  // Axial break in the grass in front of Teaching C. Light kerbs and
  // square-jointed flagstones continue across the two bordering walks.
  for(const [x,w] of [[481.263,1.327],[493.75,1.326]]){
    g.stripe([x+.177,1.062],[x-.107,21.993],w,'limestone',.193)
    for(const m of signs)g.stripe([x+.177+w*m*.5,1.051],[x-.107+w*m*.5,21.981],.064,'granite',.211)
    for(let j=0;j<13;j++)g.patch(x+.166-.022*j,1.267+1.683*j,w-.054,.029,0x888682,.217,0xffffff,.013)
  }
  const h=482.887,t=24.099
  // Fire hydrant and linear drainage covers along the edge of the walk.
  for(const [r,b,y,c] of [[.17,.123,.244,0x4b4440],[.121,.221,.917,0xc6342b],[.146,.869,.927,0xbd2a1f],
    [.126,.919,.977,0xb02d28],[.062,.961,1.044,0xda4234]])column(g,h,t,r,b,y,c,10)
  g.post(h,t,.531,.147,.592,.751,0xbe2a23)
  for(const m of signs)g.post(h+m*.239,t,.047,.181,.576,.787,0x933025)
  for(const x of [410.72,421.327,468.81,491.684,504.59]){
    g.patch(x,25.031,4.993,.271,'louver',.213,0x646461,.013)
    for(let j=0;j<10;j++)g.patch(x-2.281+j*.504,24.997+.0065*j,.019,.282,0x4d4d47,.224)
  }
  // The saplings have slender bifurcating trunks, high twiggy crowns and
  // three green stays. Alternate their height and branch direction.
  for(const side of signs){
    for(let j=0;j<11;j++){
      const x=404.754+j*9.123,v=10.26+(x-399)*.013+side*(8.823+.311*Math.sin(j))
      const r=2.83+.42*Math.sin(3.76*j+side)
      g.tree(x,v,r,.302+.143*(j%5),5,.114)
      g.fill(arc(x,v,.434,.441,0,pi*2,13),'earth',.178,0x917858)
      for(let i=0;i<3;i++){
        const t=i*2.0944+j*.138+.127*side+1.215,u=Math.cos(t),w=Math.sin(t)
        const p=g.q(x+u*1.683,v+w*1.683,.144)
        beam(k,p,g.q(x+u*.093,v+w*.093,2.614),.058,.069,0x2a6956)
        g.patch(x+u*1.683,v+w*1.683,.289,.212,'granite',.204)
      }
      if(j%2){
        const u=x-3.999,z=v+side*.249
        g.post(u,z,.162,.16,.063,6.818,0x9d9da4)
        g.post(u,z,.28,.226,.127,.599,0x737783)
        g.post(u,z,.333,.19,5.072,6.962,0x747483)
        g.post(u,z+side*.072,.236,.092,5.17,6.881,0xd7dad2)
      }
    }
  }
  s.k.flush('Central Avenue · grass court, planted trees and path lights')
}
