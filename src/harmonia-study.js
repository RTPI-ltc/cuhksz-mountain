// Furnishings in A107 and A110 share the light blue resilient floor.
// The TV and calligraphy racks sit at right angles to the long windows.
import {edge,metal} from './envelope.js'
import {room,white} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {scroll} from './dili-studios.js'
import {schoolDesk} from './dili-workshops.js'
import {beam,column} from './spatial.js'
import {pi,signs} from './site.js'
import {bistro,studyChair} from './harmonia-reading.js'
import {soft,wood,bolster,couch} from './harmonia-rooms.js'
import {pot,analogClock,ball} from './sports-fixtures.js'

const charcoal=0x2e2b32,ochre=0xe89850,marine=0x164b81,orange=0xda7d53

function artPrint(c,w,h,theme=0){
  c.fillStyle=theme===2?'#d3dfeb':theme===1?'#f3d9b8':'#f2ead8'
  c.fillRect(0,0,w,h)
  for(let i=0;i<12;i++){
    c.save()
    c.translate(w*(.116+(i*.157)%.76),h*(.41+.22*Math.sin(i*14.37)))
    c.rotate(Math.sin(i*5.12+theme))
    c.fillStyle=['#a44828','#426753','#d5b657','#40526a'][(i*(1+theme)+theme)%4]
    c.globalAlpha=.82
    c.beginPath()
    c.ellipse(0,0,w*.028,h*(.17+(i%3)*.035),.56,0,pi*2)
    c.fill()
    c.restore()
  }
  c.fillStyle='#aa432f'
  c.fillRect(w*.084,h*.815,w*.047,h*.075)
}

export function art(e,x,y,w,h,d=.062){
  const {q,k}=e.l
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2
  e.bar(l-.019,r+.019,b-.019,t+.019,0x413535,.036,d-.039)
  const theme=Math.abs(Math.round(x*5+y*8))%3
  k.art.illustration('Harmonia · leaf prints '+theme,384,324,(c,w,h)=>artPrint(c,w,h,theme))([q(l,d,b),q(r,d,b),q(r,d,t),q(l,d,t)])
}

export function study(s){
  for(const x of [-1.748,1.684])for(const z of [-2.646,.298]){
    schoolDesk(s,x,z,2.118,1.171,0xe9e9e5)
    for(const i of signs)for(const j of signs){
      const u=x+i*.526
      studyChair(s,u,z+j*.829,j>0?0:pi,[0x9dc747,0xf49528,0x1c85aa][Number(x<0)+Number(j===i)])
    }
    pot(room(s,x,z,0,.766),0,0,.216)
  }
  for(const i of signs){
    const e=i>0?edge(s,[3.192,-4.29],[3.192,1.929]):edge(s,[-3.327,1.929],[-3.327,-4.29])
    for(let j=0;j<4;j++)art(e,.78+1.409*j,1.725,.334,.441,.073)
  }
  const {post}=s
  for(const x of [-1.93,-.03,1.86]){
    post(x,-1.178,.877,.185,2.747,2.815,0x3d4b3d)
    for(const j of signs)post(x+.325*j,-1.165,.014,.014,2.791,3.187,metal)
    for(let i=0;i<4;i++)pot(room(s,x-.301+i*.201,-1.172,0,2.79),0,0,.145)
  }
}

export function tvUnit(s,x,z,a,w=1.583,size=w,lo=.616){
  const g=room(s,x,z,a),{post}=g
  for(const i of signs){
    for(const j of signs)post(i*w*.448,j*.196,.041,.054,.012,.154,wood)
    post(i*w*.349,0,w*.302,.485,.128,.538,0xdad4c1)
    post(i*w*.349,.242,w*.281,.026,.16,.511,0xf0ead9)
  }
  post(0,0,w,.49,.119,.172,0xd0c6ad)
  post(0,0,w,.49,.513,.567,0xe9e0cc)
  post(0,.015,.391,.206,.556,.598,charcoal)
  post(0,.016,.126,.092,.586,lo+.02,charcoal)
  post(0,.016,size*.944,.061,lo,1.544,0x17151c)
  const e=edge(g,[-size*.5,.052],[size*.5,.052])
  e.panel(size*.043,size*.958,lo+.031,1.503,0x161c28,.026)
  e.panel(size*.143,size*.922,lo+.108,lo+.132,0x252a37,.028)
  e.panel(.497*size,.511*size,lo+.006,lo+.016,0xcd3b33,.046)
  const loop=[[0,.594],[-.198,.623],[-.282,.601],[-.364,.575],[-.571,.59],[-.635,.622],[-.672,.575]]
  for(let j=1;j<loop.length;j++){
    const p=i=>g.q(loop[i][0],.123,loop[i][1])
    beam(g.k,p(j-1),p(j),.009,.009,charcoal)
  }
}

export function foosball(s,x=-2.292,z=-3.611,a=0){
  const g=room(s,x,z,a),{post,q,k}=g
  const w=1.425,d=.723
  post(0,0,w,d,.659,.757,wood,0x357254)
  for(const i of signs){
    post(i*.702,0,.055,d,.732,.896,wood)
    post(0,i*.353,w,.054,.644,.887,0x9e6038)
    post(i*.702,0,.063,.226,.759,.838,0x2d3030)
    for(const j of signs)post(i*.558,j*.258,.083,.087,.013,.715,charcoal)
  }
  for(let i=0;i<8;i++){
    const x=-.571+i*.162,n=[1,2,3,4,4,3,2,1][i],t=i%2?1:-1
    beam(k,q(x,-.553,.823),q(x,.557,.823),.019,.019,metal)
    post(x,.526*t,.036,.134,.803,.839,charcoal)
    for(let j=0;j<n;j++){
      const z=.556*((j+.5)/n-.5)
      post(x,z,.063,.051,.771,.868,t>0?0xa73731:0x155595)
      column(g,x,z,.027,.864,.906,0xdcae7d,6)
    }
  }
  ball(g,.162,.085,.783,.027,0xf1f1e7)
}

function wedge(s,x,z,a,c){
  const g=room(s,x,z,a)
  const P=[[-.343,-.181],[.163,-.308],[.351,.133],[.319,.222],[-.164,.314],[-.36,-.043]]
  g.base(P,.039,.429,c,c,true)
  g.base(P.map(([x,z])=>[x*.984,z*.984]),.428,.453,c,c)
}

export function seminar(s){
  couch(s,.337,-3.617,2.382,pi,0xe1c59c)
  couch(s,-1.497,-1.497,2.291,pi/2,0xe9ce9b)
  for(let j=0;j<3;j++){
    bolster(s,.038+j*.304,-3.433,.325,.174,.652,.429,0x31343c,.038)
    bolster(s,-1.362,-1.623+j*.267,.181,.311,.677,.463,j===0?0xf2eee9:charcoal)
  }
  for(const i of signs)for(const j of signs)s.post(-.196+.287*i,-1.817+.973*j,.063,.065,.013,.398,0xa7753c)
  s.post(-.196,-1.817,.648,2.028,.398,.449,0xb98449,0xe8be7c,0,true)
  for(const [x,z,c] of [[-.483,-3.394,0xc62933],[1.066,-3.391,0xe5e1d8],[-1.338,-.914,0xad302b]]){
    const right=x>-1
    bolster(s,x,z,right?.385:.196,right?.146:.411,.646,.346,c,right?.097:.011)
  }
  for(let i=0;i<4;i++)wedge(s,-1.036+.63*i,1.927,(i-1.75)*.151,i===2?orange:marine)
  for(let i=0;i<3;i++)wedge(s,.977+.269*i,-2.493+i*.717,.879-i*.233,orange)
  bistro(s,2.582,-3.304,.381,.698,white)
  for(const i of signs){
    const z=-3.31+i*.641
    column(s,2.537,z,.236,.018,.037,metal,9,.206)
    column(s,2.537,z,.044,.029,.428,metal,8)
    bolster(s,2.537,z,.638,.616,.449,.139,0xc34128)
    bolster(s,2.539,z+i*.212,.657,.163,.636,.418,0xb23927,.128*i)
  }
  tvUnit(s,2.983,-1.011,pi/2,1.664)
  foosball(s)
  const rear=edge(s,[-3.193,-4.166],[3.127,-4.166])
  analogClock(rear,3.099,2.392,.159)
  const wall=edge(s,[-3.402,1.528],[-3.402,-4.166])
  for(let j=0;j<5;j++)art(wall,1.65+.79*j,1.586+.166*Math.sin(7*j),.325,.224,.061)
  column(s,1.545,1.859,.114,.011,.215,0x666064,9,.157)
}

export function deskEasel(s,x,z,a,bare=false){
  const g=room(s,x,z,a,.775),{k,q,post}=g
  for(const i of signs){
    beam(k,q(.226*i,.132,0),q(.122*i,-.065,.693),.031,.032,wood)
    beam(k,q(.224*i,.132,.004),q(.211*i,-.249,.008),.036,.029,wood)
  }
  beam(k,q(0,-.267,.011),q(0,-.031,.591),.031,.029,wood)
  beam(k,q(0,.168,.058),q(0,-.115,.916),.042,.035,wood)
  post(0,.157,.569,.111,.075,.104,0xd8a567)
  post(0,-.022,.236,.117,.591,.622,wood)
  if(bare)return
  const P=[q(-.232,.146,.109),q(.232,.146,.109),q(.232,-.006,.582),q(-.232,-.006,.582)]
  const Q=P.map(p=>[p[0]+.018*Math.sin(g.angle),p[1],p[2]-.018*Math.cos(g.angle)])
  k.quad(...P,0xece3d0)
  k.quad(...Q.reverse(),0xbf9e71)
  for(const i of signs)beam(k,q(.232*i,.146,.109),q(.232*i,-.006,.582),.014,.013,0xd2ad78)
}

export function inkKit(s,x,z,delta){
  const g=room(s,x,z,0,.777),{q,post,k}=g
  post(0,0,.511,.121,.017,.049,0x463123)
  for(const i of signs)post(.216*i,0,.028,.041,0,.421,0x4a3022)
  post(0,0,.521,.051,.372,.408,0x352418)
  for(let j=0;j<7;j++){
    const z=j*.013-.022,x=.054*(j-3)
    column(g,x,z,.011,.118-.027*Math.cos(j),.363,0x8e572d,5)
    beam(k,q(x,0,.361),q(x+.008,-.022,.388),.006,.006,0xd7b569)
    column(g,x,z,.003,.073,.13,charcoal,6,.014)
  }
  for(let j=0;j<3;j++){
    const dz=delta*(.191+.099*j)
    column(g,.096,dz,.041,.008,.137+.033*(j%2),0x272631,7,.036)
    column(g,.096,dz,.024,.135+.033*(j%2),.165+.033*(j%2),0x8b302a,7)
    post(.097,dz+.039,.051,.011,.039,.107,j===1?0xb58b3f:soft)
  }
}

function cabinet(s,x,z,a,w){
  const g=room(s,x,z,a),{post}=g
  post(0,-.232,w,.035,.014,2.103,0xd4c9ae)
  post(0,0,w,.49,.04,.798,0xe5d9bf)
  for(const i of signs){
    post(i*w*.251,.253,w*.491,.023,.077,.773,0xeae1c9)
    post(i*.061,.283,.014,.041,.456,.599,metal)
    post(i*w*.494,0,.032,.476,.017,2.104,soft)
  }
  for(let j=0;j<4;j++)post(0,0,w,.483,.786+j*.435,.823+j*.435,0xe6dbc4)
  for(let i=0;i<4;i++){
    const u=w*(.132*i-.41)
    column(g,u,.065,.046,1.267,1.395+i*.042,i===1?0xb24438:0x484149,8)
    post(u,.066,.143,.084,.817,.879,0xc79760)
  }
}

export function studio(s){
  for(const i of signs){
    const x=i*1.561
    for(const t of signs){
      const z=-1.246+t*1.087
      schoolDesk(s,x,z,1.216,2.151,0xe4d3ae,.776)
      if(i>0)s.patch(x,z,1.158,2.045,'libraryFelt',.782,0xb8b2a6)
    }
    for(let j=0;j<4;j++){
      const z=-2.885+1.064*j
      if(i===-1)deskEasel(s,x+.116,z,-pi/2)
      else{
        inkKit(s,x+j*.03,z,-1)
        chair(s,2.332,z-.295,-pi/2,0xc38a45,true)
      }
    }
  }
  cabinet(s,2.154,2.226,pi,1.794)
  cabinet(s,-2.451,2.181,pi,1.372)
  column(s,-.669,2.173,.118,.016,.304,0x35536b,9,.153)
  column(s,-.669,2.173,.146,.291,.327,charcoal,9,.157)
  const east=edge(s,[3.294,-3.952],[3.294,1.721])
  for(let j=0;j<3;j++)scroll(east,3.01+.714*j,j===1?1.814:1.987,.568,j===1?1.472:1.051,.034,j)
  art(east,2.021,1.981,1.134,.855,.047)
  const west=edge(s,[-3.248,2.264],[-3.248,-3.886])
  for(let i=0;i<8;i++)art(west,2.228+.762*(i%4),1.369+.551*Math.floor(i/4),.653,.402,.072)
  for(const h of [1.134,1.693])west.bar(1.806,4.921,h,h+.031,wood,.153,.005)
  for(let j=0;j<4;j++)postStack(s,-2.69,-2.944+j*1.225)
  for(let i=0;i<5;i++){
    const x=-1.228+.695*i
    s.post(x,-3.799,.649,.069,.051,.398,0x4886a6)
    const f=edge(s,[x-.313,-3.749],[x+.313,-3.749])
    f.panel(.016,.603,.101,.383,i%2?0x477f9d:0x5389bb,.016)
    f.panel(.037,.236,.204,.337,0xf5d57d,.022)
    f.panel(.277,.569,.281,.334,0xc2dcec,.024)
    f.panel(.277,.466,.191,.239,0xe0e7dd,.033)
  }
  for(let j=0;j<3;j++)s.post(3.227,1.544+j*.076,.041,.046,.796,2.781,0x9e4137)
}

function postStack(s,x,z){
  const g=room(s,x,z,pi/2)
  g.post(0,0,.406,.381,.463,.504,0xb5783c)
  for(const i of signs)for(const j of signs)g.post(i*.164,j*.174,.046,.047,.011,.469,0xa36b3f)
}
