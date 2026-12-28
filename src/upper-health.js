// 上园社康站, 92540952. The university lists Minerva B2. The footprint
// beyond the public room, the light court and the link to the campus lift
// are a possible fit under the existing deck, not a surveyed plan.
import {pi,signs,rectCorners} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {white,ink,room} from './community-rooms.js'
import {piercedPlan,pierced} from './slab.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {lightGrid} from './north-rooms.js'
import {groundcover} from './border.js'
import {splitAC} from './shared-kitchen.js'
import {pot,analogClock} from './sports-fixtures.js'
import {clinicFittings,clinicSides,registration} from './health-desk.js'

export const b2Level=87.843
const centre=[-2.274,40.395],H=3.418
const wall=0xf7f8ec,wood=0xe7d5a8,green=0x375439
const violet='#582e60',paper='#fcfbf4'

function landing(b,opening){
  const {post,k,q}=b
  // The B3 soffit ends at 87.614 m. Leave the shaft open to B1.
  piercedPlan(b,[[-17.366,34.402],[-17.366,43.71],[3.238,43.71],[3.238,37.97],[.849,37.97],[.849,36.041],[-5.212,36.041],[-5.212,37.322],[-6.948,37.322],[-6.948,34.402]],
    [rectCorners(-13.71,36.2865,3.008,2.895)],0,'clinicVinyl',.213,0xc0bcb0,0xf2f4f1)
  pierced(b,-12.205,39.031,10.538,9.281,3.363,3.465,wall,white,[opening])
  post(-12.203,34.501,10.44,.154,.005,H,wall)
  post(-7.109,43.601,20.496,.139,.003,H,wall)
  post(-17.287,39.033,.174,9.242,.005,H,wall)
  post(-10.391,35.985,.215,3.056,.001,H,wall)
  // Return the wall all the way to the pharmacy jamb. Otherwise a
  // pedestrian can walk between the lift shaft and the back of the clinic.
  post(-8.497,36.001,3.238,2.953,.001,H,wall)
  post(-6.999,37.523,.085,3.033,.008,H,wall)
  post(-6.116,37.494,1.864,.147,.004,H,wall)
  post(-5.219,36.827,.138,1.502,.006,H,wall)
  post(-6.941,40.479,.189,3.397,.006,H,wall)
  post(-6.111,38.114,1.804,1.431,3.107,H,wall,wall,0,true)
  post(-6.927,40.476,.212,3.317,3.103,H,wall,wall,0,true)
  post(-5.925,42.897,2.247,1.618,3.195,3.387,wall,wall,0,true)
  const turn=edge(b,[-7.097,37.556],[-7.097,42.139])
  turn.bar(.036,4.561,.019,.148,frame,.038,.021)
  turn.bar(.057,4.52,.149,.963,wood,.032,.014)
  turn.bar(.789,3.864,1.542,2.206,0x472343,.039,.023)
  turn.sign(.819,3.834,1.567,2.184,'上园社康站  →','COMMUNITY HEALTH STATION',{fg:paper,bg:violet},.071)
  for(const u of [.674,3.955])turn.bar(u,u+.074,.148,3.183,metal,.056,.011)
  for(const u of [-6.479,-5.32]){
    post(u,42.847,.554,.458,3.131,3.207,white,white,0,true)
    b.diffuser(u,42.847,3.129,.466,.397,3.399,2.958,.981)
  }
  for(const i of signs){
    post(-13.71+i*2.461,37.382,1.947,.344,.005,H,0xeba846)
    post(-13.71+i*2.483,37.563,1.945,.033,.006,.162,ink)
  }
  post(-13.71,37.411,3.051,.274,2.692,H,0xf2b153)
  const l=edge(b,[-17.2,37.576],[-10.312,37.576])
  l.bar(.271,1.722,1.241,1.935,0x474346,.036,.018)
  l.sign(.308,1.691,1.273,1.911,'B2   厚含書院','MINERVA COLLEGE',
    {fg:'#fffbe8',bg:'#504744'},.071)
  const a=edge(b,[-7.239,43.485],[-17.218,43.485])
  a.bar(.128,9.941,.016,.234,frame,.054,.006)
  a.bar(3.784,8.183,1.235,2.171,0x503951,.091,.04)
  a.sign(3.821,8.143,1.274,2.131,'←   上园社康站','B2     COMMUNITY HEALTH STATION',
    {fg:paper,bg:violet},.138)
  for(const x of [1.913,8.937])a.bar(x,x+.072,.019,3.281,metal,.02,.012)
  lightGrid(b,-16.996,-7.604,37.419,43.536,3.364,3,2,'panel')
  pot(b,-16.607,42.746,.931)
  post(-17.147,40.311,.149,5.581,.025,.95,wood)
  post(-17.165,40.312,.208,5.58,.931,.972,frame)
  for(let j=0;j<4;j++){
    const v=38.901+j*.696
    post(-16.765,v,.603,.658,.391,.481,0x8eafb7)
    post(-16.995,v,.118,.657,.476,.906,0x9bbcc1)
    post(-16.767,v,.113,.056,.014,.412,metal)
    post(-16.77,v,.563,.061,.016,.067,frame)
  }
  post(-17.113,37.77,.116,.361,.013,H,wall)
  post(-17.147,43.31,.125,.469,.015,H,wall)
  k.flush('Minerva · B2 lift hall and gallery')
  k.passage('Minerva · B2 through to registration',q(-13.71,39.45),q(-13.71,42.666),q(-8.133,42.666),
    q(-4.94,42.61),q(-4.581,42.482),q(-4.013,41.772),q(-4.003,40.531),q(-2.505,40.518))
}

function threshold(s,glass){
  const {post}=s,z=-4.968
  const e=edge(s,[-2.307,z],[2.882,z])
  // The left pane is partly obscured. The two black transoms and
  // green exit lamp belong to the doors on the right.
  for(const [a,b] of [[0,1.788],[3.426,5.087]]){
    for(const u of [a,b])e.bar(u-.041,u+.041,0,H,ink,.117,-.069)
    const mid=(a+b)/2,t=a===0?2.892:2.317
    e.bar(mid-.031,mid+.031,a===0?.017:t,H,ink,.122,-.064)
    e.bar(a,b,t-.043,t+.044,ink,.124,-.064)
    for(const [l,r] of [[a,mid],[mid,b]]){
      const p=(x,y)=>e.l.q(x,0,y)
      glass.push([p(l,t),p(r,t),p(r,H),p(l,H)])
      if(a===0)glass.push([p(l,.03),p(r,.03),p(r,t),p(l,t)])
    }
  }
  e.bar(.019,1.761,2.863,H,0xc5bda6,.045,.067)
  e.bar(.03,1.762,.357,2.816,0xe2ece2,.035,-.131)
  e.bar(1.787,3.426,.006,H,wall,.173,-.159)
  e.bar(5.062,5.229,.006,H,wall,.173,-.159)
  e.bar(1.794,3.401,.011,1.014,wood,.043,.014)
  e.bar(1.796,3.398,.928,.972,frame,.031,.065)
  for(const a of [1.792,5.046])e.bar(a-.015,a+.013,.054,2.486,0xc7b99e,.021,.023)
  post(1.951,z+.078,.458,.13,2.362,2.521,0x183a32)
  e.sign(4.047,4.463,2.376,2.494,'安全出口','',{bg:'#175343',fg:'#d4ffe0'},.162)
  splitAC(s,.044,z+.214,2.963)
  analogClock(e,3.005,2.096,.151)
  const leaves=glassPair('Minerva health terrace',92,{frame:0x272d2b,bars:0x393f41,handle:[.745,1.332],radius:1.866})
  leaves(e.l,4.256,1.628,2.296)
}

function garden(s){
  const {post,patch,q,k}=s
  // Preserve the uninterrupted street parapet. The covered garden is
  // tucked behind it, with a lower planted strip in front of the glass.
  k.region?.(s,rectCorners(.361,-8.326,5.504,6.874),[],0)
  post(.361,-8.326,5.504,6.874,-.338,-.016,0x808983)
  patch(.361,-8.326,5.504,6.874,'polished',0,0xa9cea1)
  post(-2.339,-8.364,.119,6.843,-.048,.892,0x8e907e)
  post(3.079,-8.364,.134,6.843,-.045,.902,0x8e907e)
  post(.362,-11.683,5.526,.171,-.125,.663,wall)
  for(let i=0;i<6;i++){
    const u=-1.831+i*.872
    post(u,-11.643,.041,.093,.609,1.212,green)
    groundcover(s,u,-11.326,.821,.593,.319,8,.682)
  }
  post(.362,-11.648,5.528,.101,1.155,1.217,green)
  for(let i=0;i<37;i++)post(-2.276+i*.147,-11.64,.023,.041,.624,1.168,green)
  for(const [x,z,w,d,h] of [[-.689,-6.112,3.219,1.343,.559],[2.686,-7.956,.771,4.056,.472],[.352,-11.195,5.424,.621,.661]]){
    post(x,z,w,d,.01,h,0xd8d9c3)
    post(x,z,w+.077,d+.059,h-.069,h,0xb8bba4)
    patch(x,z,w-.114,d-.111,0x56492e,h+.01)
    groundcover(s,x,z,w-.079,d-.027,.428,Math.ceil(w*d*6),h+.022)
  }
  // The outdoor green strip and planting are visible through the
  // glass. Stop the model where the photograph stops resolving detail.
  post(.388,-13.383,5.976,3.513,-4.331,.253,0x819157)
  for(let n=0;n<6;n++){
    const u=-2.116+n*.974
    post(u,-14.652,.975,.933,.103,.763+n*.21,0x88925d)
    groundcover(s,u,-14.204,.991,1.156,1.434-.058*n,14,.672+n*.192)
    groundcover(s,u,-12.691,.943,1.214,1.391,21,.23)
    groundcover(s,u,-12.364,.966,.81,.866,13,.274)
  }
  post(.407,-14.967,6.219,.178,.004,3.128,0xa0b18e)
  post(-2.623,-10.711,.13,8.694,-.03,3.137,0xc8c8b3)
  post(3.341,-10.711,.133,8.693,-.02,3.137,0xb8c3aa)
  for(const z of [-7.641,-11.051,-13.849])s.diffuser(.33,z,2.911,3.702,2.29,5.641,2.833,1.335)
  for(const i of signs)post(.357+i*2.701,-6.102,.059,2.045,.856,1.19,frame)
  for(const i of signs)post(.357+i*2.703,-9.129,.059,4.956,.879,1.169,frame)
  post(-.727,-5.148,3.268,.321,.003,1.246,0xe2e5da)
  k.passage('Minerva · clinic exit and light court',q(1.228,-.026),q(1.228,-2.451),q(1.321,-3.587),q(1.831,-5.55),q(1.754,-7.725),q(.247,-9.226))
}

function ceiling(s){
  const {post,k,q,diffuser}=s
  post(.278,-.824,5.404,8.376,H+.014,H+.099,wall,white,0,true)
  // Luminous panel recessed above the trim, narrow indirect light on
  // all four sides and a perforated zone between the two.
  for(const i of signs){
    post(.129+2.017*i,-.859,.98,8.115,3.286,H+.034,wall,wall,0,true)
    post(.127,-.897+3.637*i,3.117,.852,3.292,H+.041,wall,wall,0,true)
    post(.132+1.48*i,-.856,.073,6.471,3.345,H+.033,0xfff8d7,white,0,true)
    post(.127,-.897+3.193*i,3.028,.074,3.345,H+.029,0xfff9da,white,0,true)
    post(.138+1.066*i,-3.874,.814,.102,3.403,H+.022,0x605e52,ink,0,true)
  }
  const perforated=k.art.illustration('Upper clinic · perforated acoustic ceiling',384,768,(c,w,h)=>{
    c.fillStyle='#e2e7db';c.fillRect(0,0,w,h)
    c.fillStyle='#9ca594'
    for(let x=0;x<w;x+=4)for(let z=0;z<h;z+=4)c.fillRect(x+1,z+1,1.41,1.41)
    c.fillStyle='#c2c8bd'
    for(let x=0;x<=w;x+=76)c.fillRect(x,0,1,h)
    for(let z=0;z<=h;z+=76)c.fillRect(0,z,w,1)
  })
  const p=(x,z)=>q(.127+1.469*x,-.889+3.155*z,H-.006)
  perforated([p(-1,-1),p(1,-1),p(1,1),p(-1,1)])
  for(const i of signs){
    for(const v of [-2.347,.615])diffuser(.127+i*1.411,v,3.341,.081,2.987,3.07,3.247,1.215)
    diffuser(.127,-.89+i*3.061,3.339,2.795,.121,2.54,3.129,1.192)
  }
  post(.126,-.884,1.552,4.711,H-.042,H+.004,0xfffef9,white,0,true)
  for(const v of [-2.439,-.881,.677])diffuser(.127,v,H-.049,1.55,1.565,4.581,3.169,1.641)
}

export function upperHealth(b,lift,opening){
  const {k,q}=b,glass=[]
  k.art.area('Minerva · health',.153)
  landing(b,opening)
  const s=room(b,...centre,pi/2)
  registration(s,glass)
  clinicSides(s,glass)
  ceiling(s)
  clinicFittings(s)
  garden(s)
  threshold(s,glass)
  entranceGlass(k,glass,'Minerva · waiting room windows and screens')
  k.passage('Minerva · from desk through waiting room',
    q(-2.505,40.518),q(-2.248,41.623))
  k.passage('Minerva · lift out into B2',lift.point(1),q(-13.71,39.451))
  k.art.area('North court')
}
