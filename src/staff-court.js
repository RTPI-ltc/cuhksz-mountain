// Shared parking terrace by Residence 1. VR 181 and 182 show the pale
// elevated apron, long canopy, two different drive levels and narrow
// tree island between them. The recessed mouth and shutter are inferred.
import {site,pi,signs} from './site.js'
import {edge,concrete,milk,frame,metal} from './envelope.js'
import {beam} from './spatial.js'
import {arrow,asphalt} from './streetscape.js'
import {flax,groundcover} from './border.js'
import {breakPaint} from './road-paint.js'

const pale=0xdfded7,grey=0x898a88,yellow=0xe2ba55
const siteGrid=[-747.126,-217.185,-.009]
function arm(s,x,z,d){
  const {post}=s
  post(x,z,.362,.459,.165,1.296,0xd89230,0x56514a)
  post(x,z+.18,.142,.152,1.22,1.876,frame)
  post(x,z+.223,.237,.21,1.681,2.015,frame)
  post(x,z+.332,.176,.016,1.762,1.926,0x758289)
  post(x,z+.338,.082,.019,1.778,1.882,0x292832)
  post(x+.167*d,z-.07,.084,.118,.936,1.113,0x939398)
  for(let j=0;j<13;j++)post(x+(.228+.225*j)*d,z,.226,.062,1.013,1.124,j%2?milk:0xb64031)
}
function portal(k,s){
  // The 4 m deep sliver at the hairpin dictates the sloped side wall.
  const slab=[[-19.76,-15.482],[-19.76,1.027],[4.935,1.027],[1.821,-11.29],[-5.17,-14.728]]
  s.base(slab,-.721,.14,0x96918d,0xc8c3bd,true)
  s.fill(slab,'granite',.164)
  const front=edge(s,[-19.76,1.027],[4.935,1.027])
  front.bar(0,front.w,-.771,.41,0xf0ede8,.268,0,concrete,true)
  front.panel(0,front.w,-.691,-.513,0x918783,.291)
  s.base([[-19.74,-15.41],[-19.74,.954],[-4.579,.954],[-4.579,-14.246]],-8.6,-.643,pale)
  s.panel([-17.59,.982],[-4.813,.982],-6,-.785,'granite')
  for(let i=0;i<4;i++){
    const x=-7.052-i*2.274
    s.panel([x-1.006,.994],[x+.987,.994],-3.454,-1.39,'louver',0x696a69)
  }
  const side=[[4.941,1.02],[1.817,-11.27],[1.457,-11.124],[4.172,1.02]]
  s.base(side,-6.712,-.598,pale)
  const wall=edge(s,side[1],side[0])
  wall.bar(.066,wall.w,-.733,.557,pale,.17)
  s.rail(side[0],side[1],.521,1.038,metal,1.697)
  const rear=edge(s,[-4.571,-7.422],[2.083,-7.422])
  rear.bar(0,rear.w,-6.98,-.64,0x46454a,.528)
  rear.panel(.087,rear.w-.086,-5.53,-1.112,'louver',.537,0x42464b)
  for(let i=0;i<4;i++)rear.panel(.123+i*1.648,.186+i*1.648,-5.417,-1.063,frame,.56)
  for(const x of [-3.932,2.797]){
    for(let i=0;i<2;i++){
      const u=x===2.797?x-i*.582:x
      const z=-.283-i*3.717
      s.post(u,z,1.193,.158,-.856,-.715,0xfdf7e2)
      s.diffuser(u,z,-.881,1.1,.121,2.11,2.745,.24)
    }
  }
  const a=site(k,siteGrid)
  a.path([[0,1.087],[0,-2.315],[-.557,-5.283],[-1.27,-8.416]],7.933,'asphalt',.224)
  a.path([[0,15.128],[0,8.193],[-.027,.029],[-.447,-3.122]],.138,0xedbe5e,.265)
  a.stripe([-3.893,4.43],[3.89,4.43],.164,milk,.271)
  arrow(a,-1.997,9.42,pi/2)
  arrow(a,2.032,9.46,-pi/2)
  for(const i of signs)arm(a,.348*i,2.368,i)
  for(const x of [-4.357,4.459]){
    s.post(x,1.024,.357,.356,-5.952,-.726,0x484952)
    for(let j=0;j<7;j++)s.post(x,1.201,.312,.043,-4.474+j*.358,-4.322+j*.358,yellow)
  }
  front.sign(17.54,21.51,-.483,.247,'P    停车场','',{fg:'#ffffff',bg:'#503564'},.299)
  for(const u of [17.649,21.591]){
    front.panel(u,u+1.378,-1.256,-.752,0x272b2d,.247)
    front.panel(u+.29,u+1.051,-1.11,-.955,u>18?0x69d994:0xe87263,.282)
  }
  a.path([[-4.208,-.127],[-4.208,-7.283]],1.161,'ash',.255)
  s.rail([-19.738,1.073],[4.911,1.073],.429,1.026,0x626566,1.88)
  const island=[[-4.714,1.14],[-4.685,9.76],[-4.575,21.331],[-4.393,28.734]]
  a.path(island,1.387,'hedge',.533)
  for(let i=1;i<island.length;i++)a.kerb(island[i-1],island[i],1.338,-.588,.518,0x386136)
  for(let i=0;i<4;i++){
    const z=3.815+i*7.488
    a.tree(-5.821,z,2.738+.31*Math.cos(z),.62,4)
    groundcover(a,-5.669,z,.817,3.98,.812,6,.157)
  }
  // Retaining wall at the foot of the little loading bridge.
  const P=[[5.126,.857],[5.562,5.723],[5.628,10.619],[5.679,15.734]]
  for(let i=1;i<P.length;i++){
    a.kerb(P[i-1],P[i],.352,-.589,.693,pale)
    a.rail(P[i-1],P[i],.643,.948,frame,1.327)
  }
}
function upperApron(k,g,s){
  // A long light metal roof, open along both sides.
  const cover=site(k,[-780.23,-218.362,-.025],97.919)
  cover.post(0,0,21.174,4.266,-1.21,.092,grey,concrete)
  for(let j=-3;j<=3;j++){
    const x=j*3.292
    cover.post(x,-1.582,.161,.177,.047,2.589,frame)
    beam(k,cover.q(x,-1.877,2.472),cover.q(x,1.901,2.93),.147,.193,grey,.121,.078)
    beam(k,cover.q(x,-1.582,1.436),cover.q(x,.493,2.772),.12,.134,grey)
  }
  const q=(x,z,d=0)=>cover.q(x,z,2.868+.112*z+d)
  k.quad(q(-10.231,-2.087),q(-10.231,2.087),q(10.437,2.087),q(10.437,-2.087),0x969896)
  for(let j=0;j<=21;j++){
    const x=-10.22+j*.983
    beam(k,q(x,-2.092,.016),q(x,2.102,.016),.038,.043,0xc6cbca)
  }
  for(const z of signs)beam(k,q(-10.23,2.091*z),q(10.43,2.091*z),.126,.185,0xb4b7ba)
  g.patch(-777.052,-227.126,28.37,16.782,'paving',.118,0xe7e1d6)
  s.post(-17.229,-12.625,5.481,4.809,-4.865,.122,0xbdbdb0)
  s.patch(-17.341,-12.47,5.106,4.478,'granite',.177)
  const x=-11.63
  for(let j=0;j<5;j++){
    const u=x-6.327*j,z=-8.473-1.55*Math.cos(j*.96)
    s.planter(u,z,3.221,1.87,.392)
    s.tree(u,z,2.747+.184*j,.328+j*.083,4,.346)
    for(const side of signs)flax(s,u+side*.953,z,.729,.591)
  }
  s.path([[-35.143,-1.567],[-30.746,-2.187],[-24.09,-2.712],[-11.721,-1.071],
    [-.436,-1.157]],2.876,'paving',.207)
  // Join the northern access to the apron beside the lobby. The two
  // surfaces merge into the same continuous road along the western end.
  const park=[[-764.29,-254.74],[-747.522,-254.124],[-742.96,-253.93]]
  g.path(park,13.66,'granite',.153)
  asphalt(g,park,6.227,.201,'none')
  g.patch(-749.366,-262.68,22.644,6.159,'asphalt',.174)
  g.path([[-760.131,-262.651],[-743.794,-262.549]],.129,milk,.251)
  g.path([[-782.813,-237.96],[-762.459,-237.791],[-762.161,-250.114],[-761.195,-263.527]],3.447,'granite',.186)
  for(let i=0;i<6;i++){
    const x=-760.116+2.944*i
    g.stripe([x,-262.665],[x,-259.572],.086,milk,.244)
    if(i%2===0)g.tree(x,-267.119,3.145,.44+i*.072,3)
  }
  g.path([[-745.705,-237.217],[-741.94,-227.317],[-735.359,-204.938]],1.054,'granite',.188)
  for(const [u,v] of [[-745.97,-235.323],[-743.63,-226.797],[-741.029,-218.863],[-739.638,-212.163]]){
    g.tree(u+.33,v,2.417,.594,4)
    groundcover(g,u,v,1.149,3.19,.812,9,.197)
  }
  for(const x of [-727.285,-733.419])g.light(x,-249.118,5.432)
  breakPaint(g,-732.812,-204.612,12.214,8.611,-1.799)
  breakPaint(g,-719.749,-253.823,11.199,8.283,-1.249)
  for(const j of [-1,0,1]){
    g.stripe([-736.318,-218.026+j*.416],[-728.609,-215.581+j*.416],.167,yellow,.287)
    g.stripe([-745.498,-253.106+j*.413],[-740.409,-253.036+j*.413],.151,yellow,.253)
  }
  k.flush('Staff Residence 1 · ramp, forecourt and canopy')
}

export function staffCourt(k){
  const s=site(k,siteGrid,97.93),g=site(k,[0,0,0])
  portal(k,s)
  k.flush('Faculty parking · lower aperture and guard rail')
  upperApron(k,g,s)
}
