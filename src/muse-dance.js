// Two adjacent studios, 233 and 234. The black-framed side door opens
// directly onto the deck. Keep the mirror planes separate from the barres.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'
import {pot,analogClock,lights} from './sports-fixtures.js'
import {beam,column,downlight} from './spatial.js'
import {mirror} from './training.js'
import {glassPair} from './passage-doors.js'
import {floor,portal,ivory,ink,snow,vent} from './muse-common.js'
import {railWindow,plain,casework} from './muse-study-furniture.js'
import {rimChair} from './muse-events.js'
import {egress} from './muse-practice.js'

const rail=0xb47636,iron=0x33343a
function vertical(s,x,z){
  column(s,x,z,.017,.018,1.075,ivory,9)
  column(s,x,z,.029,.918,.974,metal,9)
  column(s,x,z,.033,.048,.123,snow,9)
  column(s,x,z,.053,.017,.053,ivory,12)
}
function barre(s,x,z,w,yaw=0,braces=false){
  const t=room(s,x,z,yaw),{k,q}=t
  for(const i of signs){
    const u=i*(w/2-.096)
    vertical(t,u,0)
    if(braces){
      for(const j of signs){
        beam(k,q(u,0,.476),q(u,.244*j,.049),.025,.032,ivory)
        column(t,u,.244*j,.034,.014,.072,metal,8)
      }
      t.post(u,0,.055,.542,.041,.069,ivory)
      t.post(u,0,.063,.058,.641,.827,0xc65336)
    }
  }
  beam(k,q(-w/2,0,1.033),q(w/2,0,1.033),.056,.053,rail)
  beam(k,q(-w/2,0,1.057),q(w/2,0,1.057),.038,.013,0xd39e57)
}

function studioEntry(s,U,V,H,m,w,id,name){
  const t=room(s,V,0,-pi/2)
  portal(t,id,name,-U,-2.992,0,-m,89,w,6.77,false,H,0x434247)
  const e=edge(t,[-2.992,0],[-U,0])
  egress(e,m-2.992,false)
}
function studioA(s,{L,R,F,B,H,m,w,id,name}){
  const {k,post,q}=s
  floor(s,L,R,F,B,0xffeddc,'danceOak',H)
  const front=plain(s,L,F,-1.977,F,H)
  front.bar(.876,.939,1.284,1.423,iron,.031,.095)
  front.bar(.851,.933,1.764,1.85,0x255544,.032,.089)
  plain(s,1.045,F,R,F,H)
  const entry=edge(s,[-1.977,F],[-.897,F])
  for(const u of [.04,1.039])entry.bar(u-.037,u+.037,.009,2.575,iron,.176,-.079)
  glassPair('Muse C209 terrace',88,{frame:iron,single:true,handle:[.87,1.214]})(entry.l,.541,1.004,2.559)
  k.threshold(q(-1.436,F,.017),s.angle,.925)
  const fan=[]
  lights(s,fan,[-1.977,F],[-.897,F],1,2.554,H-.031,.063,iron,false)
  entranceGlass(k,fan,'Muse C209 · terrace fanlight').material.opacity=.145
  railWindow(s,id,-.897,F,1.045,F,[1.016],H,.211,.981,false,2.546)
  // Glass return. There is a break between the two sets of side lights
  // in the rear alcove, also visible in the right-hand mirror.
  plain(s,L,B,L,5.94,H)
  railWindow(s,'C209 seats',L,5.94,L,3.48,[.846,1.523],H,.18,1.048,false,2.536)
  plain(s,L,3.48,L,2.361,H)
  railWindow(s,'C209 side',L,2.361,L,-3.459,[1.224,1.846,2.479,3.683,4.346,4.994],H,.177,1.045,false,2.544)
  plain(s,L,-3.459,L,F,H)
  const mirrorWall=plain(s,R+.151,F,R+.151,2.957,H)
  mirror(mirrorWall,.077,mirrorWall.w-.053,H-.087)
  plain(s,R+.166,2.952,2.129,2.952,H)
  plain(s,2.129,2.951,2.129,3.344,H)
  plain(s,2.124,3.343,R,3.343,H)
  plain(s,L,2.991,-1.541,2.991,H)
  plain(s,-1.544,2.995,-1.544,3.312,H)
  plain(s,-1.544,3.31,L,3.31,H)
  plain(s,R,B,L,B,H)
  studioEntry(s,B,R,H,m,w,id,name)
  post(R-.117,3.139,.379,.342,.012,H,ivory)
  for(const z of [-2.367,1.954,4.791])vent(s,.103,z,H,.799)
  for(const x of [-2.001,2.91])for(const z of [-2.904,-.303,1.737,5.574])downlight(s,x,z,H,.046,3.218,H-.131,.628)
  for(const z of [-.943,.394])downlight(s,.132,z,H,.056,3.318,H-.147,.814)
  k.flush('Muse C209 · full height mirror and sliding window rails')
  for(const x of [-1.373,-.758,-.13,.485,1.09])rimChair(s,x,B-.407,0)
  for(const z of [1.637,2.268,3.98,4.608,5.233])rimChair(s,L+.411,z,-pi/2)
  casework(s,2.668,B-.264,1.214,.968,0,0)
  pot(s,2.388,3.715,1.311)
  column(s,-1.541,4.972,.25,.018,.056,snow,16)
  column(s,-1.541,4.972,.027,.057,.682,metal,9)
  column(s,-1.541,4.972,.31,.647,.69,snow,24)
  for(const x of [2.687,3.006])barre(s,x,1.432,2.146,pi/2,true)
  k.flush('Muse C209 · portable barres and seating alcove')
}
function studioB(s,{L,R,F,B,H,m,w,id,name}){
  const {post,k}=s
  floor(s,L,R,F,B,0xfff3d8,'blondeOak',H)
  railWindow(s,id,L,B,L,F,[1.432,2.852,3.614,4.783],H,.18,.946,false,2.605)
  const front=plain(s,L,F-.153,3.994,F-.153,H)
  mirror(front,.089,front.w-.093,H-.093)
  // The end of the wall steps forward by the window. Both planes
  // appear separately to the left and right of the cabinet in 234b.
  const end=plain(s,3.991,B+.166,-1.487,B+.166,H)
  mirror(end,.076,end.w-.04,H-.09)
  plain(s,-1.477,B+.157,-1.477,B-.181,H)
  plain(s,-1.481,B-.183,L,B-.183,H)
  const lip=plain(s,3.994,F,3.994,1.137,H)
  mirror(lip,.067,lip.w-.035,2.666)
  plain(s,3.983,1.134,R,1.134,H)
  const d=room(s,R,0,-pi/2)
  portal(d,id,name,-B,-1.121,0,-m,88,w,R-L,false,2.787,0x29272b)
  const surround=edge(s,[R,1.123],[R,B])
  egress(surround,m-1.123)
  plain(s,R,B,3.986,B,H)
  post(3.153,.098,1.003,5.875,2.637,H,ivory,ivory,0,true)
  post(R-.189,2.064,.549,1.949,2.781,H+.03,snow,ivory,0,true)
  const clock=edge(s,[.889,B-.108],[-.876,B-.108])
  analogClock(clock,.914,2.351,.144)
  // Spinner vents, twin recessed spotlights, cove and its return.
  for(const z of [.133,-1.978])vent(s,.207,z,H,.741)
  for(const x of [-1.071,1.396])for(const z of [-1.358,1.439]){
    post(x,z,.208,.324,H-.04,H-.008,ink)
    for(const i of signs)downlight(s,x,z+i*.074,H-.036,.054,2.867,H-.127,.477)
  }
  for(const z of [F+.235,B-.327]){
    post(-.245,z,4.226,.049,H-.07,H-.028,0xfff3bd)
    s.diffuser(-.245,z,H-.073,4.125,.072,3.321,H-.185,.892)
  }
  for(const u of [3.079,4.154])for(const v of [-1.418,.162,2.082])downlight(s,u,v,2.634,.051,2.39,2.391,.573)
  k.flush('Muse C210 · three mirror planes and clock')
  // White cubbies behind the back rail and a strip of dark mats at the sill.
  for(const y of [.06,.405,.824])post(-.012,B-.216,1.319,.428,y,y+.037,snow)
  for(const x of [-.649,.632])post(x,B-.214,.046,.428,.041,.853,ivory)
  for(let j=0;j<5;j++)post(L+.239,2.256,.468,.727,.019+j*.041,.059+j*.041,j%2?0x393f69:0x565980)
  barre(s,.635,-2.011,5.613)
  vertical(s,.617,-2.011)
  barre(s,.945,2.121,4.093)
  vertical(s,.105,2.121)
  barre(s,-2.131,-.075,4.37,pi/2)
  barre(s,3.396,-.589,2.856,pi/2)
  k.flush('Muse C210 · fixed white supports and wooden rails')
}
export function studios(s,p){
  if(p.id==='C209')studioA(s,p)
  else studioB(s,p)
}
