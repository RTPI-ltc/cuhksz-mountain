// The transverse aisle in 103 has the service desk against the narrow
// windows and a separate dish return in front of the eastern service core.
import {signs,pi} from './site.js'
import {room,ink,white} from './community-rooms.js'
import {metal,frame} from './envelope.js'
import {column} from './spatial.js'
import {poster} from './poster-art.js'
import {returnTrolley} from './food-hall.js'

const pearl=0xf1f3ea,bronze=0xa4885b,ice=0xe7ffff
function alarm(g,u,v){
  g.post(u,v,.776,.133,.213,1.965,metal)
  g.post(u,v+.082,.709,.046,.246,1.932,white)
  g.post(u,v+.114,.642,.018,.274,.701,0x777477)
  g.post(u,v+.122,.389,.033,1.06,1.623,0xbb3938)
  g.sign([u-.254,v+.151],[u+.254,v+.151],.728,.942,'消火栓','',{fg:'#b24438'})
  g.sign([u-.284,v+.137],[u+.284,v+.137],1.69,1.85,'火警 119','',{fg:'#b24438'})
}
function desk(f){
  const g=room(f,299.603,-79.554,-pi/2),{post,q}=g
  post(0,.069,3.832,.621,.013,1.083,0xa5a89b,white)
  post(0,.098,3.911,.676,1.076,1.127,white)
  post(0,.211,3.884,.347,.031,.127,metal)
  g.sign([-.843,.407],[.843,.407],.306,.973,'服务台','Service desk',{fg:'#f4ffff',halo:'#66968d'})
  post(1.3,.387,.855,.079,.312,1.053,ink)
  post(1.3,.44,.773,.023,.369,.996,frame)
  post(1.298,-.023,.073,.064,1.11,1.524,ink)
  post(1.298,-.02,.746,.082,1.296,1.687,ink)
  post(1.298,.034,.688,.034,1.361,1.621,0x526764)
  for(const d of [-1,0,1]){
    const u=-1.33+d*.258
    column(g,u,.178,.107,1.129,1.494,metal,8)
    column(g,u,.178,.109,1.49,1.536,d?ink:bronze,8)
    post(u,.285,.113,.051,1.156,1.301,0x56894d)
  }
  post(2.373,.027,.721,.651,.004,1.013,0x94998c)
  post(2.373,.362,.656,.04,.076,.84,white)
  post(2.373,.356,.518,.074,.859,.939,ink)
  g.diffuser(.09,.221,1.811,2.961,.073,3.032,1.553,.816)
  const m=room(f,309.871,-79.081,-pi/2)
  m.post(0,0,2.239,.115,2.577,3.005,bronze)
  m.post(0,0,2.242,.133,2.644,2.984,0x72827d)
  m.sign([-1.067,.078],[1.067,.078],2.664,2.96,'← 洗手间    服务台 ↑','',{fg:'#fffdf1'})
  for(const d of signs)m.post(d*.863,0,.024,.039,2.976,3.642,bronze)
  f.k.passage('Youranju · service desk',f.q(315.116,-79.556),f.q(300.739,-79.556))
  return q(0,1.236)
}
function returns(f,H){
  const g=room(f,334.672,-78.961,pi/2),{post,q}=g
  // Pale wall, small tiles, black louvres and a pair of back-of-house
  // doors. The arcade access remains in front of the service core.
  post(22.03,-4.909,.226,9.846,.021,H,pearl)
  post(7.473,-.124,29.111,.224,.017,H,pearl)
  post(7.473,.041,29.113,.093,.006,.101,metal)
  post(7.473,.035,29.114,.065,1.143,1.191,0x857869)
  g.panel([-6.996,.019],[21.938,.019],.119,1.154,'vitreous')
  for(const u of [3.751,17.443]){
    post(u,.078,1.895,.07,.041,2.284,frame)
    for(const d of signs){
      post(u+.463*d,.129,.909,.052,.072,2.225,u<5?0x433d39:0xe2dfbc)
      post(u+d*.101,.2,.053,.059,.946,1.11,metal)
    }
  }
  post(11.138,.114,2.514,.148,.121,2.207,ink)
  for(let n=0;n<24;n++)post(11.138,.201,2.42,.038,.163+n*.082,.193+n*.082,frame)
  post(11.137,.202,.066,.066,.121,2.198,metal)
  alarm(g,13.743,.093)
  // Backlit return board over the stainless scraping bench.
  post(0,.088,3.412,.139,1.643,2.977,ink)
  post(0,.154,3.336,.042,1.679,2.945,0xf0e3cc)
  g.sign([-1.261,.191],[1.261,.191],2.036,2.657,'餐具回收处','TRAY RETURN',{fg:'#422c27',serif:true,font:'800'})
  for(const d of signs){
    poster(g,q(d*1.282-.271,.19,1.729),q(d*1.282+.271,.19,1.729),
      q(d*1.282+.271,.19,1.971),q(d*1.282-.271,.19,1.971),d>0?1:3)
  }
  post(0,.411,4.516,.779,.017,.913,metal)
  post(0,.435,4.593,.84,.899,.974,0x9f9ea0,0xd6d8ce)
  for(const t of [-1,0,1]){
    const x=t*1.48
    post(x,.426,1.38,.605,.976,.999,ink)
    post(x,.833,1.385,.037,.046,.875,0x9d9e99)
    post(x,.857,.651,.037,.263,.821,0x89547d)
    g.sign([x-.302,.882],[x+.302,.882],.453,.654,['餐盘','餐具','碗碟'][t+1],'',{fg:'#fffcee'})
  }
  for(let j=-1;j<=1;j++){
    const x=j*1.318
    post(x,.438,.082,.081,3.178,H,frame)
    column(g,x,.438,.132,3.041,3.207,ink,9,.082)
    column(g,x,.438,.124,3.017,3.045,ice,9)
    g.diffuser(x,.453,3.011,.23,.188,2.779,2.646,1.173)
  }
  // Face the upright cooler towards the return aisle rather than the wall.
  const m=room(f,334.139,-83.795,pi/2)
  m.post(0,-.164,2.126,.756,0,2.071,frame)
  m.post(0,.187,2.009,.09,.36,1.863,0xe7eee9)
  m.post(0,.222,2.102,.116,1.804,2.017,0xbf5841)
  m.sign([-.903,.303],[.903,.303],1.81,2,'冷藏饮品','',{fg:'#fff8dd'})
  for(let i=0;i<4;i++){
    m.post(0,.402,1.967,.38,.437+.327*i,.49+.327*i,white)
    for(let j=0;j<8;j++){
      const u=(j-3.5)*.211,h=.497+.327*i
      column(m,u,.403,.073,h,h+.167,[0xc1d574,0xc9a370,0x88b656,0xdaddb6][(j+i)%4],6)
      column(m,u,.403,.047,h+.165,h+.201,0xe3e9d4,6)
    }
  }
  f.k.passage('Youranju · tray return',f.q(325.242,-79.556),f.q(333.034,-79.556))
}
export function serviceEnds(f,H){
  desk(f)
  returns(f,H)
  const e=room(f,317.089,-70.842,pi),{post}=e
  post(0,-.111,6.866,.193,.009,H,pearl)
  post(0,-.003,6.871,.058,.01,.184,metal)
  for(const u of [-1.985,1.985])post(u,.014,.047,.091,.211,H,0xe3e5e1)
  const m=room(f,319.836,-52.04,pi)
  alarm(m,2.346,.072)
  returnTrolley(f,332.821,-73.464,pi/2)
  f.k.flush('Youranju · dish return and service desk')
}
