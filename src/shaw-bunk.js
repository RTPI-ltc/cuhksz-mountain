// Undergraduate sample room, VR 99. The panorama identifies no room,
// building, or floor. This is an accessible exhibit in the north bay
// above D's common floor. It carries no invented room number.
import {pi,signs} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {ceiling,room,white,ink} from './community-rooms.js'
import {curtain} from './minerva-fit.js'
import {stair} from './teaching.js'

const up=3.961,H=3.084,door=-.628,cx=-11.936
const oak=0xd2b886,birch=0xe4cda2,wood=0xb99763,front=0xe1c698,rail=0xbcc6c9

function highBed(s,left,south){
  // Local u runs along the bed. z grows out toward the clear aisle.
  const {post}=s
  const w=1.947,cab=left&&south?1:-1,c=!left&&!south?.628:.438,a=cab*(.946-c/2)
  post(0,.036,w,.049,.019,1.735,birch)
  post(0,.471,w,.922,1.729,1.811,0x929994,0xa49e90,0,true)
  for(const i of [-1,0,1]){
    post(i*.738,.471,.037,.928,1.682,1.729,rail)
    post(0,.469+i*.43,w,.039,1.671,1.746,0x7a817b)
  }
  for(const m of signs){
    const u=m*.967
    for(const v of [.055,.884]){
      const end=south&&m===(left?1:-1)&&v>.8
      const U=end?m*.652:u,V=end?(left?.982:1.083):v
      post(U,V,.046,.046,.019,2.186,rail)
      post(U,V,.063,.065,.014,.094,frame)
      if(end)post(U,(V+.822)*.5,.057,V-.765,1.692,1.747,rail)
    }
    post(u,.485,.044,.882,1.962,2.009,rail)
    for(let j=0;j<6;j++)post(u,.094+.151*j,.029,.028,1.776,2.032,rail)
    post(u,.452,.044,.766,.142,1.683,oak)
    post(u,.452,.036,.781,.077,.15,wood)
  }
  post(0,.893,1.973,.041,1.739,1.906,rail)
  post(0,.916,1.886,.019,1.801,1.889,birch)
  post(0,.898,1.962,.042,2.053,2.082,rail)
  for(let j=0;j<7;j++)post(-.957+j*.319,.893,.03,.041,1.853,2.065,rail)
  // Tall sliding wardrobe with a slatted return and a recessed pull.
  post(a,.361,c,.67,.039,1.714,oak)
  post(a,.708,c-.014,.028,.063,1.694,front)
  post(a-cab*(c*.5-.058),.728,.028,.014,1.05,1.179,0x635443)
  if(south)for(let i=0;i<5;i++)post(a,.73,.276,.015,1.346+.053*i,1.365+.053*i,0x96764b)
  post(a-cab*(c*.5+.012),.398,.037,.74,.014,1.71,wood)
  const x=-cab*c*.5,D=1.896-c
  post(x,.437,D,.797,.718,.767,wood,birch,0,true)
  post(x,.257,D,.412,1.117,1.145,oak)
  post(x,.261,D,.419,1.417,1.443,oak)
  for(let i=0;i<=3;i++)post(x+D*(i/3-.5),.26,.024,.411,i===2&&!left?.763:1.131,1.698,oak)
  const chest=x+(left?1:-1)*(D/2-.198)
  post(chest,.381,.378,.628,.024,.713,oak)
  for(let j=0;j<3;j++){
    const h=.071+j*.208
    post(chest,.712,.364,.027,h,h+.192,front)
    post(chest,.741,.082,.024,h+.123,h+.139,ink)
  }
  column(s,x,.205,.042,.766,.771,0x595448,9)
  // Wooden chair slides partly under the desk.
  const u=x+(left?-.078:.107)
  for(const i of signs)for(const j of signs)post(u+i*.199,.799+j*.163,.042,.038,.017,.416,wood)
  post(u,.799,.466,.414,.386,.438,oak,0xdfbd7a)
  for(const i of signs)post(u+i*.189,1.012,.044,.058,.385,.72,wood)
  post(u,1.014,.426,.047,.594,.708,0xd2a353)
  post(u,1.042,.166,.019,.637,.682,0x78522f)
  post(u,.679,.409,.027,.387,.649,0xd2ac6e)
}
function treadChest(s,left){
  // Four different drawer depths step up between the two bed frames.
  for(let i=0;i<4;i++){
    const y=.329*(i+1),w=.218
    s.post(0,.129+w*(3-i),.735,w,.026,y,oak,birch)
    s.post(0,.238+w*(3-i),.689,.019,y-.299,y-.037,front)
    s.post(0,.25+w*(3-i),.146,.022,y-.121,y-.093,0x6c5530)
  }
  s.post(0,.944,.746,.05,.026,.323,oak)
  s.post(0,.939,.669,.072,.134,.156,0x8a7047)
  s.post(0,.018,.734,.064,.028,1.734,wood)
  for(const i of [left?1:-1]){
    s.post(i*.338,left?.47:.561,.038,left?.888:1.072,.017,1.827,birch)
    beam(s.k,s.q(i*.295,.19,1.702),s.q(i*.295,.766,1.204),.036,.033,rail)
    for(const [v,h] of [[.189,1.706],[.764,1.204]])s.post(i*.328,v,.094,.044,h-.019,h+.019,rail)
  }
}
function sleepingBay(s,p,hill){
  const {post}=s
  hill(s,p,-17.076,-10.085,H,[[-12.918,-12.347],[-11.718,-11.122]],-7.488,1.012,2.918)
  post(-13.661,-4.124,.164,6.871,.012,H,white)
  post(-10.232,-4.037,.157,6.983,.012,H,white)
  post(-10.148,-.169,.114,2.917,.014,H,white)
  post(-15.258,door,3.539,.145,.013,H,white)
  post(-12.611,door,1.822,.153,.018,H,white)
  post(-10.539,door,.703,.148,.017,H,white)
  post(-11.281,door,.98,.152,2.093,H,white,white,0,true)
  for(const x of [-11.722,-10.859])post(x,door,.065,.204,.017,2.184,0xc5d499)
  post(-11.287,door,.986,.216,2.064,2.143,0xbfce91)
  post(-10.748,-1.168,.069,.989,.026,2.068,oak)
  post(-10.789,-1.49,.127,.075,.956,1.014,metal)
  post(-11.958,-3.996,3.452,6.817,.001,.024,0xd6bea5,0xe5d8c2)
  for(let i=-1;i<=1;i++)post(-11.93+i*.646,-4.028,.007,6.698,.024,.028,0xbdae96)
  const roof=room(s,cx,-3.985)
  roof.post(0,0,3.369,6.918,H,H+.041,white,white,0,true)
  for(const i of signs){
    const left=i===-1,rot=left?-pi/2:pi/2
    for(const v of [left?-2.966:-3.066,-5.819])highBed(room(s,cx+1.641*i,v,rot,.026),left,v< -5)
    treadChest(room(s,cx+1.649*i,-4.532,rot,.026),left)
    curtain(s,cx+.977*i,-7.012,.713,2.877,0xc1b9a4,1.003)
  }
  // Pale desks and open entry cupboard. The shelf on the right of
  // the opening in 99l has both a door and two shoe cubbies.
  const e=edge(s,[-12.621,-.744],[-13.574,-.744])
  e.bar(.014,.951,.109,1.925,oak,.464,-.011)
  e.bar(.027,.942,.697,1.074,0x877354,.026,.438)
  for(const y of [.682,.866,1.053])e.bar(.018,.949,y,y+.028,birch,.044,.447)
  for(const v of [.421,.528])e.bar(v,v+.019,1.224,1.347,ink,.018,.456)
  post(cx,-6.883,3.101,.644,2.684,H,white,white,0,true)
  post(cx,-6.49,1.178,.296,2.679,3.019,0xeaeae6,white,0,true)
  post(cx,-6.326,1.077,.051,2.708,2.761,metal)
  post(cx,-6.289,.981,.047,2.711,2.728,0x4d585b)
  post(cx,-7.165,2.577,.052,2.848,2.896,frame)
  post(cx-.192,-3.993,.038,5.843,2.941,2.98,0x965954)
  for(const v of [-2.491,-5.827]){
    post(cx,v,.362,.734,2.987,3.067,0xe1e3dc,white,0,true)
    post(cx,v,.326,.696,2.975,3.002,0xfffee8,white,0,true)
  }
  s.diffuser(cx,-4.14,2.966,.475,1.212,3.617,2.876,.811)
}

export function upperRoom(s,p,hill){
  const {post,k,q}=s
  const a=-15.974,b=-14.08,z=1.014,Z=4.345,half=up*.5
  // Open a real slot in the floor above each run. The side walls stop
  // before the turn. The landing and its nosing form one surface.
  post(-12.664,4.132,.141,6.651,.023,up+H,white)
  post(-16.85,3.694,.143,5.272,.023,up+H,white)
  post(-14.671,6.085,4.316,.132,.022,up+H,white)
  post(-13.125,3.46,.792,5.025,.025,up+H,white)
  post(-14.98,5.202,3.761,1.729,half-.241,half,0xa19b90,0xcecac1,0,true)
  stair(s,a,z,.023,half-.023,Z-z,1.493,pi/2)
  stair(s,b,Z,half,half,Z-z,1.48,-pi/2)
  for(const [u,h] of [[a,up],[b,.018]])post(u,z,1.758,.167,h,h+1.129,white)
  post(-15.035,.999,.346,.206,.021,up+1.071,white)
  post(-13.223,1.038,.748,.206,.021,up+1.071,white)
  post(-14.671,-3.306,4.847,8.658,up-.196,up,0xbbbab3,0xede2ce,0,true)
  post(-11.194,-3.306,2.127,8.658,up-.196,up,0xbbbab3,0xede2ce,0,true)
  post(-11.321,2.877,2.481,3.775,up-.196,up,0xbbbab3,0xede2ce,0,true)
  post(-11.241,1.105,2.789,.154,up-.02,up+H,white)
  post(-11.359,.994,2.531,.061,up+.738,up+.804,wood)
  post(-11.359,.957,2.531,.043,up+.571,up+.606,metal)
  post(-11.074,.943,.291,.073,up+.411,up+.537,frame)
  post(-15.237,door,3.57,.079,up+.745,up+.816,wood)
  const landing=edge(s,[-13.211,6.016],[-16.781,6.016])
  landing.bar(.963,2.665,half+1.315,half+1.761,0x453e4c,.055,-.024)
  landing.sign(1.007,2.621,half+1.344,half+1.728,'4F  ·  样板房','SAMPLE ROOM',{fg:'#f6f1e3'},.049)
  const corridor=edge(s,[-13.562,door+.098],[-10.058,door+.098])
  corridor.bar(.293,1.988,up+1.342,up+1.755,0x4d3d51,.045,-.013)
  corridor.sign(.326,1.953,up+1.365,up+1.732,'本科生样板房','模型展示位置',{fg:'#f6f5e9'},.052)
  const g=room(s,0,0,0,up)
  sleepingBay(g,p,hill)
  ceiling(g,-14.688,2.562,4.347,6.414,H,white,2.747)
  ceiling(g,-11.384,.253,2.608,1.793,H,white,2.747)
  k.passage('Shaw D · exhibit stair',q(a,.032,.023),q(a,z,.117),q(a,Z,half),
    q(a,5.172,half),q(b,5.172,half),q(b,Z,half+.021),q(b,z,up),g.q(b,.182,.018))
  k.passage('Shaw D · residence exhibit',g.q(b,.182,.018),g.q(-11.267,.182,.018),g.q(-11.267,door,.023),
    g.q(-11.267,-1.479,.028),g.q(cx,-1.534,.028),g.q(cx,-3.291,.028),g.q(cx,-5.662,.028))
}
