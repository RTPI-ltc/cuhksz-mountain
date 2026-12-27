// President's collection, glazed reading room and outdoor terrace, 3F.
import {arc,pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {winterFrame,inside,terraceRim} from './library-plan.js'
import {edge,metal,milk} from './envelope.js'
import {chair} from './hall-furniture.js'
import {lights,pot} from './sports-fixtures.js'
const white=0xf6f9f8,black=0x212830,silver=0x9c9fa1,wood=0x99623b

function tulip(s,x,z,a,c=white){
  const f=inside(s,x,z,0,a),dark=c===black
  const {q,k}=f
  for(const j of signs){
    beam(k,q(.249*j,-.241,.013),q(.089*j,.122,.414),.023,.02,silver)
    beam(k,q(.219*j,.245,.013),q(.093*j,-.128,.406),.023,.022,silver)
    for(const t of signs)f.post((t>0?.219:.249)*j,t*.242,.029,.031,0,.031,black)
  }
  // A flared seat sweeps up into the back. In the window lounge the
  // darker shells are broader and shallower.
  const ring=(i,r)=>{
    const t=i*pi/6,v=Math.cos(t),u=Math.sin(t)
    const h=dark?.159+.129*v:.045+.421*Math.max(0,v)**2.8
    const w=dark?.395:.286
    return q(u*w*r,(w+.012)*v*r,.414+h*r**3.28)
  }
  for(let j=0;j<12;j++){
    k.triangle(q(0,0,.413),ring(j,.713),ring(j+1,.713),c)
    k.quad(ring(j,.713),ring(j,1),ring(j+1,1),ring(j+1,.713),c)
    const lip=p=>[p[0],p[1]-.017,p[2]]
    k.quad(ring(j,1),lip(ring(j,1)),lip(ring(j+1,1)),ring(j+1,1),dark?0x6c655a:0xcad3d0)
  }
}

function round(g,x,z,a,n=3,dark=false){
  const {k}=g
  const h=dark?.532:.615
  k.span?.(g,'cafe',x,z,dark?2.551:2.107,dark?1.173:2.104,a)
  column(g,x,z,.203,.024,h-.062,white,10,.032)
  column(g,x,z,.058,.077,h,white,8)
  g.base(arc(x,z,.34,.34,0,2*pi,14),.016,.045,0xc4c2bf,white)
  const r=dark?.35:.459
  g.base(arc(x,z,r,r,0,2*pi,18),h-.032,h,0xe5e3da,white,true)
  g.patch(x+.037,z+.042,.063,.093,0x607783,h+.005,0xffffff,.439)
  for(let j=0;j<n;j++){
    const t=a+j*pi*2/n,r=dark?.818:.769
    tulip(g,x-r*Math.sin(t),z+r*Math.cos(t),t+.207*Math.cos(x*4+j*3.16),dark?black:white)
  }
}

function cabinet(g){
  const a=inside(g,-10.295,1.95,0,-pi/2)
  a.post(0,0,3.437,.683,.002,3.062,0x563527)
  a.post(-2.801,0,2.311,.445,0,3.059,wood)
  a.post(-3.009,.27,.948,.137,.712,2.543,0xe5d1af)
  a.post(-3.009,.351,.866,.041,.765,2.464,0x9ca792)
  a.post(1.936,.136,.496,.474,0,3.053,0x604336)
  a.sign([-1.636,.354],[1.652,.354],2.593,3.021,'校長藏書　分享空間','',
    {fg:'#f4e6cf',bg:'#573a2f',font:'500',serif:true})
  for(let j=0;j<25;j++){
    const t=1.812+j%4*.079,v=2.794-Math.floor(j/4)*.311
    a.panel([t,.381],[t+.027,.381],v-.214,v,0xceb694)
  }
  for(let i=0;i<4;i++)a.post(1.047*(i-1.5),.37,.059,.265,.053,2.598,wood)
  for(let j=0;j<=6;j++){
    const h=.162+.401*j
    a.post(0,.382,3.204,.282,h,h+.041,wood,0xbe885a)
    if(j===5){
      for(let i=0;i<7;i++)pot(inside(a,-1.277+i*.414,.398,h+.038),0,0,.268)
    }else if(j<5){
      for(let i=0;i<3;i++)for(let n=0;n<9;n++){
        const k=i*567+j*479+n*119
        if(k%9===3)continue
        const tone=[0xe4d1b5,0xc7c6b5,0x6d4744,0x937056,0x596269,0xa19786,0xccd1cc][(k+j+i+n)%7]
        a.post((i-1)*1.049+(n-4)*.106,.361,.089,.157,h+.046,h+.313+.051*Math.sin(k),tone)
      }
    }
  }
}

function garden(g,panes){
  const glass=(a,b,n)=>{
    lights(g,panes,a,b,n,.032,3.776,.112,0x848991,false)
    const e=edge(g,a,b)
    e.bar(0,e.w,3.561,4.013,0xe7e8e5,.321,-.161,milk,true)
  }
  const v=-5.19
  glass([-11.703,-3.271],terraceRim[0],1)
  glass(terraceRim[0],[-2.039,v],4)
  glass([-.135,v],terraceRim[3],3)
  glass(terraceRim[3],[6.942,-2.387],2)
  const x=-1.087
  g.post(-2.316,v,.572,.372,.01,3.946,0xd0d3cf)
  g.post(x,v,1.925,.21,2.566,2.699,silver)
  // One leaf is held open on the terrace side. Leave a genuinely
  // walkable gap between the jambs, without a sheet of invisible glass.
  lights(g,panes,[-2.036,v],[-.122,v],1,2.722,3.652,.081,metal,false)
  for(const side of signs){
    const u=x+side*.913
    lights(g,panes,[u,v],[u+.052*side,v-.846],1,.059,2.556,.083,silver,false)
    g.post(u-side*.071,v-.649,.029,.031,.793,1.65,metal)
  }
  g.post(x,v,1.771,.211,0,.067,metal)
  g.k.threshold(g.q(x,v,.067),g.angle,1.597)
  const l=-10.372,r=4.757,b=-11.682
  g.patch((l+r)/2,b*.5+v*.5,r-l-.01,v-b-.01,'oakDeck',.034,0xd4d0c8)
  const rail=(a,B)=>{
    const e=edge(g,a,B),n=Math.ceil(e.w/1.583)
    for(let i=0;i<=n;i++)e.l.post(i*e.w/n,0,.054,.064,.037,1.129,metal)
    for(const h of [.126,1.123])e.bar(0,e.w,h-.042,h+.035,metal,.093,-.048)
    for(let i=1;i<n*6;i++)e.l.post(i*e.w/(6*n),0,.016,.017,.149,1.11,silver)
  }
  for(let i=1;i<4;i++)rail(terraceRim[i-1],terraceRim[i])
  for(const [u,z] of [[-7.958,-8.858],[-4.738,-7.59],[1.031,-9.448],[3.271,-6.883]]){
    g.k.span?.(g,'cafe',u,z,2.137,2.146)
    for(let i=0;i<4;i++){
      const t=pi*(.11+i*.5)
      chair(g,u-.831*Math.sin(t),z+.831*Math.cos(t),t,black)
    }
    g.base(arc(u,z,.547,.547,0,pi*2,15),.732,.792,black,0x444140,true)
    g.post(u,z,.142,.13,.031,.748,black)
    if(z<-8){
      g.post(u,z,.046,.047,.73,2.841,black)
      column(g,u,z,.302,1.172,2.763,0x484d54,10,.105)
      g.post(u,z,.226,.231,2.725,2.858,0x4e5158)
    }
  }
  for(const u of [-10.055,4.31])pot(g,u,-10.72,1.231)
  for(const u of [-8.156,-2.972,3.491])pot(g,u,-4.521,1.538)
  g.k.passage('Library · 3F outdoor reading terrace',g.q(0,-.23),g.q(x,-1.056),g.q(x,-4.618),
    g.q(x,v,.067),g.q(x,-6.088,.034),g.q(x,-10.941,.034))
}

export function winterGarden(s,panes){
  const g=winterFrame(s)
  const edgePoints=[[-11.701,-3.278],terraceRim[0],terraceRim[3],[6.945,-2.391],[8.556,.711],
    [8.206,3.813],[5.486,5.581],[.845,6.184],[-4.061,5.565],[-9.891,4.389],[-11.351,1.996]]
  g.fill(edgePoints,'blondeOak',.027,0xffeed7)
  garden(g,panes)
  cabinet(g)
  column(g,-1.956,5.909,.435,.008,5.747,0xdddeda,18)
  g.post(-1.943,5.904,.928,.926,3.632,4.21,0xdcdedc)
  for(const [x,z,t] of [[.968,1.817,.128],[-1.746,1.699,.711],[-4.914,-.34,.291],[-7.126,3.193,.843],
    [-7.384,-1.723,1.383],[4.107,2.864,.917],[5.838,-.132,.144],[3.086,-1.249,.561],
    [2.094,4.293,1.563],[-.597,4.559,-.275],[-5.044,5.134,.096]])round(g,x,z,t)
  round(g,1.953,-4.009,pi/2,2,true)
  round(g,-5.901,-4.041,pi/2,2,true)
  for(const [u,v] of [[-3.456,.142],[2.84,-2.716],[.641,3.478]]){
    g.patch(u,v,.128,.188,0x8d8279,.034)
    g.patch(u,v,.1,.152,0x5f554b,.038)
  }
  g.k.passage('Library · 3F winter garden',g.q(-3.19,7.972),g.q(-3.19,5.073),g.q(-3.19,-.543),g.q(0,-.23))
}
