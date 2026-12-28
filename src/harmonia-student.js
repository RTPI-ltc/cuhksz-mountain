// In the upper C wing, restore the graduate room (205) and the laundry
// (199). Both look through real holes in the courtyard elevation.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,frame,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {curtain} from './minerva-fit.js'
import {threshold,windowWall,paint,soft} from './harmonia-rooms.js'
import {laundryFittings} from './harmonia-wash.js'

const pine=0xe4b573,light=0xf2cd91,raw=0xc39359,dark=0x784729
const height=3.314,ink=0x393837,milk=0xeeebe1
function landing(s,n){
  const {post,k}=s
  k.art.area('Harmonia C · '+n+'F gallery',.668)
  post(-29.368,32.02,11.154,11.926,.001,3.376,0xe6e4df)
  post(-32.87,44.514,4.293,13.169,.003,3.375,paint)
  const returnEnd=n===8?43.291:44.186
  post(-23.462,(37.974+returnEnd)/2,3.091,returnEnd-37.974,.002,3.38,paint)
  post(-28.371,59.28,13.106,16.484,.002,3.376,paint)
  post(-27.396,44.544,11.056,13.578,3.302,3.371,paint,paint,0,true)
  for(const z of [39.244,42.234,45.318,48.565,50.213]){
    post(-29.545,z,.339,1.122,3.244,3.31,metal)
    s.diffuser(-29.545,z,3.215,.303,1.089,4.86,3.209,.977)
  }
  s.diffuser(-25.937,42.197,3.26,1.289,.259,4.449,3.205,.943)
  const west=edge(s,[-30.718,51.057],[-30.718,38.02])
  west.panel(.003,west.w-.003,.008,.113,0x62666c,.029)
  west.panel(.003,west.w-.003,.762,.83,0x934039,.021)
  for(const z of [39.943,42.151,45.876,48.93]){
    post(-30.664,z,.113,1.199,.016,2.31,frame)
    post(-30.597,z,.039,1.069,.022,2.218,0x30303a)
    post(-30.568,z,.029,.358,1.688,1.814,0x263b5b)
    post(-30.532,z+.376,.103,.147,.92,1.027,metal)
    if(n===7&&z===45.876){
      post(-30.557,z,.044,.224,1.352,1.579,0x982d27,0xb73f37)
      edge(s,[-30.525,z+.115],[-30.525,z-.115]).sign(.018,.208,1.387,1.559,'福','',{fg:'#ffcc69'},.014)
    }
  }
  for(const u of [-30.334,-22.262]){
    const f=edge(s,[u-.279,38.011],[u+.279,38.011])
    f.sign(.04,.517,1.341,1.884,n+'F','',{bg:'#922f2f',fg:'#fff7ed'},.023)
  }
  k.flush('Harmonia C · '+n+'F common corridor')
}

function knot(g,x,z,w,d,y){
  // The dark knots and uneven boards are prominent in the sample photo.
  g.patch(x,z,w,d,'acousticOak',y,0xffefd9)
  for(let j=0;j<6;j++){
    const a=x+w*(.373*Math.sin(.75+j*4.516)),b=z+d*(.442*Math.sin(j*7.841))
    g.patch(a,b,.024+j%2*.015,.012,0x986439,y+.0016,j===1?.3:0)
  }
}
function desk(g){
  // A chair with four spindles and a cutout back. +z points to the aisle.
  const {post,k,q}=g
  for(const i of signs){
    post(i*.548,0,.038,.564,.022,.735,pine)
    post(i*.535,-.099,.043,.329,.734,1.808,pine)
    post(i*.542,-.097,.051,.284,1.751,1.809,light)
    post(i*.496,-.29,.061,.044,.016,.142,raw)
    post(i*.543,.13,.021,.024,.581,.687,dark)
  }
  post(0,-.256,1.082,.036,.552,1.758,raw)
  post(0,-.159,1.077,.19,.014,.081,raw)
  post(0,.015,1.138,.583,.691,.742,pine,light,0,true)
  knot(g,0,.017,1.126,.579,.745)
  for(const y of [1.152,1.454,1.752])post(0,-.107,1.042,.309,y-.028,y,light,pine,0,true)
  for(const i of signs)post(.266*i,-.109,.028,.308,1.147,1.429,pine)
  post(.04,-.112,.026,.306,1.451,1.746,light)
  post(0,.208,1.068,.117,.574,.695,raw,pine)
  post(-.308,-.122,.257,.094,.751,.789,milk)
  for(let i=0;i<3;i++)post(-.373+.066*i,-.102,.028,.033,.785,.796,0xc6c4c3)
  const points=[[-.431,-.122],[-.474,.025],[-.431,.127],[-.264,.114],[-.182,.012],[-.114,-.105]]
  for(let i=1;i<points.length;i++)beam(k,q(...points[i-1],.757),q(...points[i],.762),.012,.011,paint)
  const c=room(g,.017,.406,.071)
  for(const i of signs)for(const j of signs){
    const a=.192*i,b=.168*j
    c.post(a,b,.042,.043,.028,j<0?.456:.89,pine)
    c.post(a,.014,.036,.334,.179,.219,raw)
  }
  c.post(0,.008,.452,.412,.421,.454,pine)
  c.post(0,.157,.404,.035,.265,.298,raw)
  c.post(0,.175,.419,.053,.83,.921,light)
  for(const t of [-.127,-.036,.046,.126])c.post(t,.168,.048,.025,.447,.852,pine)
}
function beds(s,i){
  const {post}=s
  const u=i*1.091,z=1.86
  for(const a of signs)for(const b of signs){
    const x=u+a*.461,v=z+b*1.022
    post(x,v,.089,.091,.022,2.398,pine)
    post(x,v,.094,.094,2.358,2.403,light)
    for(const y of [.348,1.847,2.31])post(x-i*.047,v,.009,.027,y,y+.023,0x98653f)
  }
  for(const y of [.345,1.874]){
    for(const a of signs){
      const x=u+a*.439
      post(x,z,.073,2.089,y-.115,y+.072,pine)
      post(u,z+a*1.025,.974,.071,y-.119,y+.061,raw,pine)
      post(u,z+a*1.019,.913,.047,y+.338,y+.397,pine)
      for(let j=-2;j<=2;j++)post(u+j*.148,z+a*1.018,.053,.049,y+.051,y+.363,light)
    }
    for(let j=0;j<15;j++){
      const v=z-.922+j*.132
      post(u,v,.883,.113,y-.027,y,j%4===0?raw:pine,j%3===0?0xd8ad75:light,0,true)
      if(y<1&&j%3===1)s.patch(u+.183,v,.039,.022,dark,y+.001)
    }
  }
  post(i*.651,z+.218,.051,1.619,2.238,2.314,pine)
  for(let j=0;j<8;j++)post(i*.647,z-.512+j*.215,.047,.078,1.894,2.288,light)
  post(i*.642,1.49,.057,.165,2.268,2.349,pine)
  for(const v of [.879,1.386])post(i*.596,v,.061,.069,.026,2.299,pine)
  for(let j=0;j<6;j++)post(i*.601,1.133,.056,.486,.279+j*.287,.344+j*.287,light)
  for(let j=0;j<2;j++){
    const v=3.346+.848*j
    post(i*1.237,v,.571,.819,.014,2.172,raw,light)
    post(i*.948,v,.034,.804,.061,2.091,pine)
    for(const t of signs)post(i*.919,v+.199*t,.026,.381,.067,2.087,j?light:pine)
    post(i*.893,v,.019,.063,1.256,1.441,metal)
  }
}
export function dormitory(hall){
  landing(hall,7)
  const s=room(hall,-23.644,45.839,pi/2),{k,post}=s,F=-1.827,B=4.743,L=-1.621,R=1.604,H=height-.022
  k.art.area('Harmonia C721',.837)
  for(const x of [L,R])post(x,(F+B)*.5,.128,B-F+.126,-.006,H,paint)
  post(-2.433,1.457,1.481,6.634,-.012,H,paint)
  post(3.376,1.471,3.436,6.609,.009,H,paint)
  windowWall(s,'C721',L,R,F,H,[[-1.329,1.252,4,1.018,3.036,2.439]])
  for(const x of [-.698,-.047,.607]){
    post(x,F+.055,.084,.103,1.016,2.426,frame)
    if(x!==-.047){
      post(x,F+.13,.042,.071,1.663,1.801,metal)
      post(x+.071,F+.159,.158,.041,1.737,1.763,ink)
    }
  }
  threshold(s,'C721','研究生样板房',L,R,B,.069,H,70,1.174,6.628,false,L,R,0x373436)
  k.threshold(s.q(.069,B,.021),s.angle,1.067)
  for(const i of signs){
    curtain(s,i*1.299,F+.176,.437,H-.029,0x565158,.131)
    post(i*1.517,1.543,.073,6.224,.013,.101,0xb9b2a7)
    post(i*1.216,2.361,.026,4.64,H-.401,H-.374,metal)
    for(const v of [.134,4.566])post(i*1.216,v,.017,.017,H-.376,H,metal)
    post(i*1.197,4.047,.734,.022,H-.301,H-.285,metal)
  }
  post(0,F+.189,3.129,.046,3.171,3.212,0x746553)
  post(0,-1.709,1.371,.33,3.071,3.263,0xe7e7e4)
  for(let j=-4;j<=4;j++)post(j*.121,-1.531,.103,.033,3.113,3.128,grey)
  for(const v of [-.516,3.066]){
    post(0,v,.078,1.152,H-.125,H-.08,metal)
    s.diffuser(0,v,H-.141,.061,1.089,3.918,H-.153,.942)
  }
  post(0,1.408,.069,.069,H-.18,H,metal)
  column(s,0,1.408,.128,H-.216,H-.134,soft,16)
  for(let j=0;j<3;j++){
    const t=j*2.094
    post(.361*Math.cos(t),1.408+.361*Math.sin(t),.591,.123,H-.224,H-.197,paint,paint,t,true)
  }
  s.patch(-.008,1.459,3.202,B-F,'dormitoryVinyl',.019,0xfffdfb)
  k.flush('Harmonia C721 · window, air conditioning and ceiling fan')
  for(const i of signs){
    for(const v of [-.998,.139])desk(room(s,i*1.265,v,i*pi/2))
    beds(s,i)
  }
  const start=hall.q(-26.54,41.969,.009)
  k.passage('Harmonia · C721 threshold',start,hall.q(-29.579,42.051,.018),
    hall.q(-29.579,45.908,.018),s.q(.069,B,.017),s.q(.069,3.263,.021))
  k.passage('Harmonia · C721 inside',s.q(.069,3.263,.021),s.q(.018,1.224,.02),s.q(.008,.019,.02))
  k.flush('Harmonia C721 · pine bunks, cabinets and study tables')
}
const grey=0x9e9c98
export function laundry(hall){
  landing(hall,8)
  const s=room(hall,-24.634,45.801,pi/2),{k,post}=s,F=-2.81,B=2.409,H=3.27
  k.art.area('Harmonia C803',.882)
  // The right wall is the entrance. A masonry return on the opposite
  // side hides the two basins until the camera looks toward the window.
  windowWall(s,'C803',-2.51,2.233,F,H,[[-1.461,1.722,[-.804,-.211,1.012],1.024,2.432,2.687]])
  post(-2.449,-1.583,.133,2.67,.018,H,paint)
  post(-1.803,-.27,1.425,.122,.02,H,paint)
  post(-1.026,1.055,.133,2.697,.014,H,paint)
  post(-2.138,1.084,2.079,2.732,.015,H,paint)
  post(.578,B,3.317,.139,.014,H,paint)
  post(-2.686,-1.508,.488,2.799,.013,H,paint)
  post(-.325,B+.561,5.062,1.017,.012,H,paint)
  post(4.842,1.936,1.546,8.29,.009,H,paint)
  post(4.045,1.001,.052,6.248,.008,2.956,0x954447)
  post(3.976,1.972,.095,1.131,.012,2.315,0x4d282b)
  post(3.928,1.954,.054,1.01,.012,2.208,0x793a38)
  post(3.886,1.544,.041,.161,.869,.944,metal)
  post(3.989,1.037,.091,6.204,.011,.106,frame)
  const g=room(s,2.216,0,-pi/2)
  threshold(g,'C803','洗衣房',-B,2.853,0,-1.853,H,74,1.124,4.766,false,-B,2.832,0x332526)
  k.threshold(g.q(-1.853,0,.021),g.angle,1.023)
  s.patch(-.114,-.179,4.685,5.363,'laundryStone',.014,0xb3b2ae)
  post(-.11,-.177,4.671,5.364,H,H+.051,paint,paint,0,true)
  k.flush('Harmonia C803 · side door and enclosure')
  laundryFittings(s)
  k.passage('Harmonia · C803 threshold',hall.q(-26.54,41.969,.009),
    hall.q(-29.327,42.067,.017),hall.q(-29.327,48.721,.018),s.q(3.041,1.853,.017),
    s.q(2.214,1.853,.018),s.q(.997,1.811,.016))
  k.passage('Harmonia · C803 inside',s.q(.997,1.811,.016),s.q(.557,.987,.017),s.q(.006,.012,.019))
  k.flush('Harmonia C803 · laundry and plumbing')
}
