// A103. The two side recesses frame the tall divided window. The TV
// and writing board are both on steel bases, independent of the walls.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,metal,frame,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {sill,glassWall,tv,liner,graphite} from './north-rooms.js'
import {plant,horseshoe,roundBrass} from './duan-furniture.js'
import {glassPair} from './passage-doors.js'
import {cassette} from './minerva-fit.js'
const H=4.046,x0=-22.834,z0=1.194
const sand=0xd3a66d,ledge=0xcfa373,black=0x2e2724
function timber(e,T=2.271){
  e.bar(0,e.w,.014,H+.02,white,.094,-.094)
  e.panel(0,e.w,.063,T,'windAsh',.014,0xf1cead)
  e.bar(0,e.w,.013,.074,0xab8f6d,.029,.006)
  e.bar(0,e.w,T-.019,T+.008,ledge,.033,.009)
  const n=Math.ceil(e.w/1.37)
  for(let j=1;j<n;j++){
    const u=e.w*j/n
    e.bar(u,u+.009,.068,T,0x985f3c,.015,.009)
  }
}
function frameWindow(f,panes,start){
  const {post}=f
  const x=-2.324,X=.917,z=start+.087
  const wall=edge(f,[x,z],[X,z])
  sill(wall,panes,0,X-x,.044,3.922,2,graphite,false)
  for(let i=0;i<2;i++){
    const a=1.62*i
    wall.bar(a+.03,a+1.607,2.507,H,0xbbae8b,.037,.123)
    wall.bar(a+.03,a+1.607,2.49,2.532,metal,.042,.125)
  }
  for(const j of signs){
    const u=j<0?x-.204:X+.216
    post(u,z+.066,.413,.179,.016,H,white)
    post(u,z+.143,.414,.081,.027,2.24,sand)
    post(u,z+.013,.51,.046,.015,4.054,graphite)
  }
  post(1.373,z+.516,.784,.986,.022,H,white)
  post(1.372,z+1.031,.793,.063,.071,2.284,0xb98252)
  post(1.008,z+.525,.064,1.029,.027,2.284,0xca935e)
  plant(f,-1.427,-2.827,.018,1.313,0x914930)
  column(f,-1.447,-2.818,.035,.393,1.716,0x835736,8,.023)
  for(let j=0;j<6;j++){
    const a=j*2.41
    const u=-1.453+.212*Math.cos(a),v=-2.842+.193*Math.sin(a),y=1.049+j*.074
    beam(f.k,f.q(-1.447,-2.818,y-.263),f.q(u,v,y),.019,.016,0x655731)
    plant(f,u,v,y,.777,0x3b642b,true)
  }
  plant(f,.836,-2.991,.023,.965,0x95734f)
  post(-.704,-2.907,3.317,1.552,3.918,H,white,white,0,true)
  post(-1.576,-2.866,.19,.157,3.837,3.935,milk)
  column(f,-1.573,-2.866,.073,3.773,3.853,frame,10)
}

function dining(f){
  const {post,q}=f,x=-1.362,z=1.197
  post(x,z,1.069,3.688,.713,.767,0x954e2e)
  f.patch(x,z,3.688,1.069,'maple',.771,0xffc39c,pi/2)
  for(const j of signs){
    post(x,z+j*1.678,.923,.062,.041,.715,black)
    post(x,z+j*.942,.116,.267,.772,.78,ink)
    post(x+.037,z+j*.942,.016,.259,.773,.783,0x966951)
    for(let i=0;i<5;i++)horseshoe(f,x+j*.816,z-1.432+i*.716,-j*pi/2)
  }
  plant(f,x-.127,z-.194,.782,.449)
  roundBrass(f,.736,-1.564,.556,.744)
  plant(f,.734,-1.558,.762,.432,0xd6bea1)
  horseshoe(f,.184,-2.09,pi*.76)
  horseshoe(f,1.021,-.771,-pi*.167)
  // The mobile dry-erase panel is in front of the lower timber lining.
  const n=room(f,1.264,1.644,pi/2)
  for(const j of signs){
    const a=j*1.046
    n.post(a,0,.037,.048,.052,1.094,frame)
    n.post(a,0,.04,.676,.052,.099,frame)
    for(const t of signs)column(n,a,t*.263,.033,.021,.071,black,8)
  }
  n.post(0,0,2.674,.068,1.036,2.111,0xd0cbbc)
  n.post(0,.037,2.612,.024,1.057,2.089,0xf9f7ed)
  n.post(0,0,2.087,.047,.346,.369,black)
  n.post(0,.078,.968,.089,1.043,1.084,metal)
  for(let j=0;j<4;j++)n.post(-.341+j*.172,.088,.138,.019,1.086,1.109,[0x292f39,0xb0391d,0xffffff,0x405189][j])
  post(1.474,-.416,.314,.416,.024,.488,0xe1dfd6)
  post(1.474,-.416,.316,.419,.487,.517,0xa2a29b)
  for(let i=0;i<8;i++)post(1.46,-.532+i*.032,.211,.012,.514,.523,frame)
  post(1.629,.35,.049,.095,.191,.291,milk)
  f.k.passage('Duan A103 · past the whiteboard',q(.537,1.881),q(.462,.093),q(.086,-.705),q(-.284,-1.223),q(-.984,-1.778))
}
function shelving(f){
  const wall=room(f,-2.601,-.963,-pi/2),{post}=wall
  post(0,-.161,1.802,.051,.021,2.361,0xd1ae78)
  for(const j of signs)post(j*.891,0,.042,.382,.012,2.384,pineTone)
  for(let j=0;j<7;j++)post(0,0,1.802,.397,.023+.388*j,.057+.388*j,pineTone)
  for(const [a,b] of [[.036,.817],[1.212,1.599],[1.951,2.38]])post(0,0,.041,.379,a,b,pineTone)
  for(const i of signs)for(const y of [.811,1.981])post(i*.447,0,.038,.378,y,y+.362,pineTone)
  plant(wall,-.487,.063,1.609,.238)
  for(const j of [0,1])for(let m=0;m<4;m++){
    const u=.337+.092*m
    post(u,0,.073,.196,1.22+.388*j,1.419+.38*j+m*.019,[0x96804d,0x775939,0x3e5e3b,0xb14537][m])
    post(u,.103,.061,.012,1.252+.388*j,1.266+.388*j,0xf9e6b1)
  }
}
const pineTone=0xf1d59c
function fittings(f){
  const {post}=f
  cassette(f,-.981,.348,H)
  for(const z of [-2.121,.346,1.996]){
    for(const x of z===.346?[-1.732,-.218,.844]:[-1.726,-.224]){
      column(f,x,z,.078,H-.077,H-.011,milk,12)
      column(f,x,z,.059,H-.086,H-.062,0xfffaef,12)
      f.diffuser(x,z,H-.095,.166,.166,4.412,H-.413,1.084)
    }
    for(const x of [-2.41,1.175])column(f,x,z,.049,H-.044,H-.011,0xedddbf,9)
  }
  for(let j=0;j<6;j++)post(-1.607+.039*j,1.994,.021,.355,H-.055,H-.01,metal,frame,0,true)
  for(const x of [-2.491,1.539]){
    post(x,.512,.271,8.16,3.674,H,white,white,0,true)
    post(x,.512,.077,8.14,3.657,3.687,0xfff6dc,white,0,true)
  }
  tv(f,-.854,3.697,1.499,1.542,pi,true)
  post(-.947,3.771,.989,.511,.052,.096,frame)
}
export function seminar(g,panes,left,L){
  const f=room(g,x0,z0,-pi/2),{post,q,k}=f
  const z=left-x0+.085,Z=L-x0,x=-2.88,X=1.694
  liner(g,left,L,-.61,5.968,H)
  g.patch((L+left)/2,2.713,L-left-.194,6.272,'blondeOak',.016,0xfbeacb)
  frameWindow(f,panes,z)
  timber(edge(f,[x,Z],[x,z]))
  timber(edge(f,[X,z],[X,Z]))
  const entrance=glassWall(f,panes,[x,Z],[X,Z],H,[[.868-x,1.192,'A103  研讨室',glassPair('Duan A103',93,{single:true,frame:graphite,handle:[.731,1.417]})]],{outdoor:true,height:2.599})
  // The blinds are pulled down to the bar, except above the door.
  for(const u of [-2.337,-1.301,-.262]){
    post(u,Z-.085,1.028,.053,2.67,H,0xeee4cb)
    post(u,Z-.112,1.035,.04,2.635,2.695,metal)
  }
  entrance.bar(.03,3.12,.019,.097,frame,.088,-.057)
  post(1.596,Z-.071,.247,.163,.017,H,white)
  post(1.589,Z-.099,.251,.167,.038,2.285,sand)
  post(-3.83,(z+Z)/2,1.884,Z-z+.167,.006,H,0xc7b399)
  post(-3.817,Z,.189,.142,.024,H,frame)
  post(.853,Z-.257,1.074,.586,.019,.031,0x534d45)
  dining(f);shelving(f);fittings(f)
  k.passage('Duan A103 · seminar',q(.868,Z+1.383),q(.868,Z),q(.868,Z-.893),q(.537,1.881),q(.462,.093))
  k.flush('Duan · A103 seminar room and window recess')
}
