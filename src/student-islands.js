// Two green islands in the 1F panoramas. 102 looks at an oblique
// drinks frontage. 103 looks towards a separate clay-pot rice counter
// on the far side of the red seats.
import {pi,signs,arc} from './site.js'
import {edge,metal,frame} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {heartbeat,queue} from './food-hall.js'
import {column} from './spatial.js'
import {studentIslands} from './student-menu.js'
import {attendant,pass,tallWindow} from './handoff.js'
import {poster} from './poster-art.js'

const cream=0xfff4dc,lime=0xe1f1b8,bright=0xfffef9,tile=0x103a25,green=0x91ae36
export const teaFrame=[317.574,-65.982,-.47245]
export const potFrame=[322.731,-74.564,pi*.5]

function fascia(g,H,w,z,r,end=-3.694){
  const line=(v,R)=>[[-w/2,end],...arc(-w/2+R,v-R,R,R,pi/2,pi,8).reverse(),
    ...arc(w/2-R,v-R,R,R,0,pi/2,8).reverse(),[w/2,end]]
  // Worktops wrap the staff aisle. Keep the recessed floor clear under
  // both attendants and leave an opening at the back of the U.
  const counter=(v,R)=>{
    const a=w/2-(r<1?.791:1.104)
    return [...line(v,R),[a,end],[a,-.637],[-a,-.637],[-a,end]]
  }
  g.base(counter(z-.13,r-.143),.004,.093,ink)
  g.base(counter(z-.056,r-.086),.091,.937,r<1?lime:0xd1eed9)
  g.base(counter(z,r),.923,1.006,white,bright,true)
  g.post(0,end+.263,w-.353,.531,.006,1.006,metal)
  g.base(line(z+.221,r+.312),2.884,3.461,white,cream,true)
  g.base(line(z+.187,r+.287),3.461,H-.006,bright,cream,true)
  for(let j=0;j<4;j++)g.base(line(z+.241,r+.313),2.954+j*.135,3.027+j*.135,green)
  g.diffuser(0,z+.184,3.411,w-.632,.085,4.62,2.25,.942)
  g.diffuser(0,z+.023,.942,w-.472,.082,2.032,1.285,.612)
}
function tiles(g,x,z,w){
  g.post(x,z-.079,w,.146,1.003,2.965,tile)
  const n=Math.round(w/.127)
  for(let i=0;i<n;i++){
    const v=x+((i+.5)/n-.5)*w
    g.post(v,z,.009,.018,1.004,2.913,0x608270)
    if(i%4===1)g.post(v+.047,z,.007,.014,1.626,2.314,0xa4b0a2)
  }
  for(let y=1.26;y<2.85;y+=.269)g.post(x,z,w,.019,y,y+.007,0x57705c)
}
function till(g,x,z){
  g.post(x,z,.056,.059,1.002,1.201,metal)
  g.post(x,z,.411,.061,1.106,1.318,ink)
  g.post(x,z+.036,.36,.016,1.124,1.294,0x8eaeae)
  g.post(x-.211,z+.036,.091,.139,1.004,1.144,ink)
  g.post(x-.211,z+.109,.063,.029,1.063,1.12,0xb6efc4)
}
export function drinks(f,H){
  // Glazed green tile, green banded fascia and cream wave counter at
  // the round-ended drinks bar opposite the line, as seen in VR 102.
  const g=room(f,...teaFrame),{k,post,q}=g,w=7.439,u=w/2
  fascia(g,H,w,.273,.756)
  const e=edge(g,[-u,0],[u,0])
  e.bar(u-2.048,u+.144,2.973,3.433,0x55792f,.034,.51)
  e.sign(u-2.012,u+.114,2.971,3.409,'书亦烧仙草','',{fg:'#fffdf5',halo:'#514528',font:'900'},.556)
  for(const i of [0,1,2]){
    const a=i*2*pi/3
    const cell=room(g,-2.262+.078*Math.cos(a),.553,0,3.157+.078*Math.sin(a))
    column(cell,0,0,.079,0,.091,0xf9b0c3,8,.089)
  }
  for(const i of [-1,0,1])heartbeat(room(g,i*2.017,0),2.022,.24)
  for(const side of signs){
    post(side*(u-.288),-2.276,.563,2.806,1.006,2.663,tile)
    for(let i=0;i<5;i++)post(side*(u-.519+i*.106),-.862,.012,.012,.992,2.661,0x97a894)
  }
  tiles(g,0,-3.422,w)
  post(0,-3.111,w-.173,.613,1.002,1.224,metal)
  for(const [j,name] of ['烧仙草','鲜奶茶','水果茶'].entries()){
    const x=(j-1)*2.143
    post(x,-3.322,2.073,.061,1.873,2.444,ink)
    g.sign([x-.99,-3.268],[x+.99,-3.268],1.904,2.406,name,'',
      {fg:'#ece8de',bg:['#a6532b','#759151','#bc8355'][j]})
    post(x,-2.999,.641,.391,1.228,1.737,0x393b3b)
    for(const m of signs){
      const l=x+m*.214
      column(g,l,-2.781,.088,1.229,1.341,white,7,.116)
      post(l,-2.754,.069,.181,1.447,1.593,metal)
    }
  }
  for(const j of [-1,1]){
    const x=j*1.687
    for(let i=0;i<5;i++)column(g,x,-.219,.078,1.006+i*.046,1.141+i*.046,white,8,.093)
    post(x+.351,-.329,.053,.06,1.003,1.215,metal)
    post(x+.351,-.334,.455,.051,1.096,1.343,ink)
    post(x+.351,-.295,.401,.026,1.114,1.318,0x9bb9ba)
  }
  for(let i=-2;i<=2;i++){
    const x=i*1.523
    post(x,-1.011,.867,.175,2.87,2.892,bright,bright,0,true)
    g.diffuser(x,-1.011,2.846,.894,.178,3.111,2.521,.869)
    post(x,-1.819,.039,.041,3.456,H,frame)
  }
  post(1.195,.727,.749,.053,.191,1.754,0xe9e2cc)
  for(const x of [0.854,1.536]){
    post(x,.735,.05,.05,.043,1.744,0xfbf7df)
    post(x,.739,.064,.478,.027,.087,frame)
    for(const v of [.553,.929])column(g,x,v,.058,.003,.074,ink,6)
  }
  poster(g,q(0.867,.766,.235),q(1.521,.766,.235),q(1.521,.766,1.544),q(0.867,.766,1.544),3)
  g.sign([0.859,.77],[1.531,.77],1.562,1.701,'书亦烧仙草','',{fg:'#50732a'})
  for(let j=0;j<3;j++){
    const t=room(g,-2.692+j*.746,.019)
    post(-2.692+j*.746,.024,.311,.098,1.001,1.392,frame)
    poster(t,t.q(-.139,.064,1.035),t.q(.139,.064,1.035),t.q(.139,.064,1.363),t.q(-.139,.064,1.363),j+1)
  }
  // Tall hot case on the left and a tray of printed drink cups.
  const side=room(g,-u+.177,-2.591,pi/2)
  side.post(0,0,1.466,.504,1.002,1.177,ink)
  side.post(0,-.052,1.408,.452,1.598,1.642,ink)
  for(const v of signs)side.post(v*.694,0,.041,.496,1.119,1.611,ink)
  for(const j of [0,1])for(let m=-2;m<=2;m++){
    const x=m*.232
    if(m===0)side.post(0,0,1.35,.481,1.171+j*.231,1.201+j*.231,metal)
    column(side,x,.036,.102,1.202+j*.231,1.264+j*.231,(j+m)%2?0xdca460:0xe9dc97,8,.086)
  }
  for(let j=0;j<5;j++){
    const x=-.766+j*.164
    column(g,x,.068,.058,1.004,1.208,j%2?white:0xe6bea2,9,.078)
    column(g,x,.068,.084,1.208,1.228,white,9)
  }
  // Leave a break between the sample cups and the freestanding placard.
  pass(g,studentIslands[0][0],.397,.143,1.006,{view:{...tallWindow,spread:1.112,back:1.736}})
  attendant(g,-.596,-1.347,2,0,.013)
  k.passage('Student Centre · drinks island',f.q(322.021,-61.441),f.q(319.136,-62.871),q(.397,1.779),q(.397,1.131))
  return [f.q(319.136,-62.871),q(.397,1.779),q(.397,1.131)]
}


export function clayPots(f,H){
  const g=room(f,...potFrame),{post,k,q}=g,w=7.031
  fascia(g,H,w,.319,1.482,-3.789)
  const title={fg:'#f7ffed',halo:'#437e43',font:'800'}
  g.sign([-1.862,.576],[.696,.576],2.938,3.416,'煲不同  煲仔饭','CLAY POT RICE',title)
  g.sign([.754,.576],[1.937,.576],2.944,3.409,'拌饭','RICE BOWLS',title)
  for(const j of [-1,0,1])heartbeat(room(g,j*1.344,0),1.35,.291)
  tiles(g,0,-2.869,w-.254)
  post(0,-3.281,w-.214,.923,1.001,2.932,tile)
  for(const d of signs){
    const m=room(g,d*2.615,-2.41,d<0?pi/2:-pi/2)
    tiles(m,0,0,2.533)
    post(d*3.027,-2.383,.829,1.878,1.004,2.894,tile)
    till(g,d*.849,-.03)
    for(let j=0;j<2;j++){
      const u=d*(1.246+j*.376)
      for(let i=0;i<7;i++)post(u,.013,.345,.346,1.004+i*.039,1.039+i*.039,0x6cac47)
    }
    for(let j=0;j<4;j++)column(g,d*(2.004+j*.086),-.142,.04,1.004,1.177,metal,7,.046)
    const x=d*1.198
    post(x,-.525,2.351,1.047,2.416,2.851,0x949488,0xc4b8ad,0,true)
    for(const m of signs){
      const u=x+m*.431
      post(u,.167,.774,.076,2.385,2.858,ink)
      post(u,.226,.721,.066,2.413,2.817,m>0?0xb1d9d4:0xd9c7a1)
      for(let j=0;j<6;j++)post(u,.256,.613-j*.033,.023,2.447+j*.056,2.469+j*.056,j%2?0x6e704c:0x978566)
      column(g,u,-2.168,.221,1.121,1.378,frame,12)
      column(g,u,-2.168,.237,1.378,1.425,0x865734,12,.085)
    }
    post(x,-2.273,2.319,.829,1.001,1.151,metal)
  }
  post(0,-3.719,w-.051,.198,1.006,2.927,white)
  const end=room(g,-3.506,-2.196,pi/2)
  for(let j=0;j<3;j++){
    const u=(j-1)*.536
    end.post(u,-.011,.415,.162,2.147,2.568,ink)
    end.sign([u-.181,.085],[u+.181,.085],2.177,2.541,['取餐','餐具','回收'][j],'',{bg:'#2b493b',fg:'#ffffee'})
  }
  for(let i=0;i<13;i++)end.post(.232,-.264,.441,.356,1.005+i*.031,1.032+i*.031,0x6faf38)
  for(let j=0;j<3;j++)for(let m=0;m<3;m++)
    column(end,-.636+j*.186,-.23,.064,1.006+m*.065,1.172+m*.065,metal,8,.086)
  for(let j=-2;j<=2;j++){
    const x=.843*j
    column(g,x,-.393,.043,2.873,2.901,bright,8)
    g.diffuser(x,-.379,2.821,.119,.098,2.388,2.479,.607)
  }
  pass(g,studentIslands[1][0],0,.189,1.006,{side:-1,
    view:{rise:.962,zoom:1,back:1.682,spread:1.293}})
  attendant(g,-1.214,-1.36,6,0,.013)
  attendant(g,1.454,-1.392,5,0,.013)
  // A short return at the end leaves a continuous path between the
  // pier and this island, then across the back of the red tables.
  queue(f,[[322.894,-78.547],[324.041,-78.857],[325.126,-78.811]],ink)
  queue(f,[[322.298,-77.426],[322.232,-76.609],[322.196,-75.686]],ink)
  k.passage('Student Centre · red seats to clay pots',f.q(319.569,-79.541),f.q(321.642,-79.541),f.q(321.642,-74.671),q(-.091,1.111))
  k.flush('Youranju · oblique drinks bar and clay-pot island')
  // Walk past the pier beside the red seats before facing the island.
  return [f.q(321.678,-73.695),q(0,1.177)]
}
