// C211, panorama 232. The yellow settees face away from one another.
// The side window beside the round table is set into a separate bay.
import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {room} from './community-rooms.js'
import {downlight} from './spatial.js'
import {pot,analogClock} from './sports-fixtures.js'
import {bolster} from './harmonia-rooms.js'
import {floor,portal,ivory,ink,snow,vent,sensor} from './muse-common.js'
import {railWindow,plain,bulletin,waste} from './muse-study-furniture.js'
import {petal,coffee} from './muse-pool.js'
import {egress} from './muse-practice.js'

const lemon=0xffc832,lapis=0x1b3f96,red=0x9b1531,aqua=0x127f71,birch=0xc49055
function seats(s,x,z,w,a,c,n=2){
  const f=room(s,x,z,a)
  f.post(0,0,w-.091,.74,.038,.366,c)
  f.post(0,0,w-.173,.697,.016,.067,ink)
  const d=(w-.204)/n
  for(let i=0;i<n;i++){
    const u=-(w-.204)/2+d*(i+.5)
    bolster(f,u,-.069,d-.009,.681,.343,.152,c,.021)
    bolster(f,u,.306,d-.006,.202,.565,.499,c,.019)
  }
  for(const j of signs)bolster(f,j*(w-.108)*.5,0,.127,.856,.423,.781,c)
}
function cabinet(s,x,z,w,h,divs,open=false){
  const {post}=s
  post(x,z-.207,w,.046,.04,h,0xb88658)
  for(const y of [h,.066,...(h>1?[.874,1.419,1.981,2.414]:[])]){
    post(x,z,w,.418,y-.039,y+.009,birch,0xdfb780,0,true)
  }
  for(let j=0;j<=divs;j++)post(x-w*.5+w*j/divs,z,.031,.409,.036,h,birch)
  if(open){
    post(x,z,.585,.411,.231,.256,birch)
    return
  }
  for(let j=0;j<4;j++){
    const u=x-w*.5+w*(j+.5)/4
    post(u,z+.201,w/4-.01,.04,.074,.84,0xcfa06a)
    post(u+w*(j%2?-.09:.09),z+.247,.025,.028,.612,.754,0x58534d)
  }
}
function screen(s,F){
  const e=edge(s,[-1.867,F],[1.91,F])
  e.bar(0,e.w,.026,2.878,0x8c7f6f,.213,-.043)
  for(const [u,v] of [[0,1.008],[2.812,3.777],[1.006,2.816]]){
    for(const [y,h] of u===1.006?[[.026,.725],[1.875,2.873]]:[[.026,2.873]])
      e.bar(u+.007,v-.008,y,h,0xb1a390,.041,.169)
  }
  e.bar(1.046,2.763,.781,1.823,0x1f1f22,.061,.178)
  e.panel(1.064,2.747,.808,1.799,0x342e30,.241)
  e.bar(1.87,1.923,.39,.774,ink,.026,.178)
  e.bar(1.877,1.932,.78,.786,0xbba783,.022,.245)
  cabinet(s,.031,F+.431,1.812,.465,3,true)
  s.post(.184,F+.478,.419,.177,.467,.512,ink)
}
function board(s){
  const g=room(s,-2.777,-2.642,pi/2)
  for(const i of signs){
    g.post(i*.888,0,.041,.041,.096,2.003,metal)
    g.post(i*.888,0,.043,.531,.053,.103,metal)
    for(const j of signs)g.post(i*.889,j*.206,.056,.087,.014,.059,ink)
  }
  g.post(0,0,1.816,.042,.571,2.03,0x717171)
  g.post(0,.018,1.767,.056,.602,2.006,ivory,snow)
  g.post(0,0,1.658,.153,.535,.587,metal)
  g.post(.094,.092,.19,.025,.587,.62,ink)
}
function cove(s,{L,R,F,B,H}){
  const {post}=s
  post(.021,-1.764,3.991,6.079,H-.109,H,0xfff3d8,ivory,0,true)
  for(const x of [-2.047,2.121]){
    post(x,-1.759,.111,6.071,H-.073,H-.014,0xffefc1)
    s.diffuser(x,-1.773,H-.083,.101,5.98,3.433,H-.149,1.631)
  }
  post(.037,1.298,4.115,.106,H-.071,H-.013,0xffefbd)
  s.diffuser(.031,1.316,H-.093,4.193,.121,3.241,H-.133,1.075)
  post(-2.816,.581,1.828,3.019,2.611,H+.012,ivory,snow,0,true)
  for(const x of [L+.434,L+1.235])downlight(s,x,-.618,2.607,.058,3.055,2.419,.822)
  for(const z of [-3.309,-1.341,.486,1.848]){
    downlight(s,2.601,z,H,.061,3.513,H-.118,.627)
    if(z< -1.3)downlight(s,-2.661,z,H,.047,3.446,H-.106,.741)
  }
  for(const z of [-2.791,-.082])vent(s,.293,z,H-.118,.633)
  sensor(s,.494,-.885,H-.119)
}
export function lounge(s,p){
  const {L,R,F,B,H,id,name,m,w}=p
  const {k,post}=s
  floor(s,L,R,F,B,0xeadfbf,'lunaTile',H)
  plain(s,R,B,L,B,H,ivory)
  plain(s,L,F,R,F,H,ivory)
  plain(s,R,F,R,F+.289,H)
  railWindow(s,'C211 blue',R,F+.289,R,-1.348,[.841,1.467,2.32],H,.117,1.058,false,2.561)
  plain(s,R,-1.351,R,-.516,H,ivory)
  railWindow(s,'C211 tea',R,-.518,R,B,[1.268,1.924],H,.196,1.021,false,2.593)
  const side=room(s,L,0,pi/2)
  portal(side,id,name,F,B,0,m,88,w,R-L,false,2.624,0x77593c)
  const inside=edge(s,[L,B],[L,F])
  bulletin(inside,B-.876,1.467,.349)
  egress(inside,B-m)
  waste(s,L+.236,.47,.516)
  analogClock(edge(s,[R,B-.054],[L,B-.054]),R+.209,2.425,.156)
  // Two short returns mark the change from the lounge to the entrance.
  post(-2.831,-1.322,1.692,.261,.014,H,ivory)
  post(2.721,-1.312,1.231,.153,.016,H,ivory)
  cove(s,p)
  screen(s,F)
  cabinet(s,-2.716,F+.271,1.574,2.441,2)
  board(s)
  k.flush('Muse C211 · television wall and two window bays')
  for(const j of signs)seats(s,.036,1.655*j,1.744,j===1?0:pi,lemon)
  seats(s,-1.526,-2.304,1.636,-pi/2,red)
  seats(s,-1.533,-3.547,.877,-pi/2,aqua,1)
  seats(s,2.013,-3.363,1.402,pi/2,lapis)
  seats(s,2.054,-2.074,.893,pi/2,lapis,1)
  // The low rectangular tea table sits between the five colours.
  post(.266,-2.921,1.421,1.193,.419,.478,0xb6814d,0xdfad6d)
  for(const u of signs)for(const v of signs)post(.266+.647*u,-2.921+.541*v,.073,.073,.019,.438,birch)
  pot(s,2.648,F+.423,1.13)
  pot(s,2.661,-.931,1.071)
  coffee(s,2.256,.876)
  for(const [x,z,a,c] of [[1.611,1.491,-.873,snow],[2.744,.094,2.513,snow],[2.746,1.319,.992,lemon],[1.565,.592,-2.091,lemon]])
    petal(s,x,z,a,c)
  k.flush('Muse C211 · colour groups and round table')
}
