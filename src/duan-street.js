import {upperPlaza} from './north-levels.js'
// West arrival. VR 193 looks from the speed table across a lawn at the
// three room wings and back towards the curved staff shuttle shelter.
// All distances along the street are relative to the road centreline.
import {site,signs,pi,arc,smooth} from './site.js'
import {crossing,curvedStop} from './streetscape.js'
import {flowers,flowerTrough,spray} from './horticulture.js'
import {timberPot} from './palms.js'
import {milk,metal,frame} from './envelope.js'
import {word} from './lettering.js'
import {groundcover,flax} from './border.js'
import {randomStream} from './random.js'
import {beam,column} from './spatial.js'
import {busInformation,grassNotice,lawnCanopy} from './duan-stop.js'

const grey=0x858789
const pink=[0xe69a9c,0xfcdddd,0xe9828e,0xba6196,0xeeadb8]
function lamp(s,x,z,dir){
  const {k,post,q}=s
  column(s,x,z,.088,-.13,6.214,grey,9,.046)
  column(s,x,z,.096,.216,.671,0x7a7d7e,9,.089)
  beam(k,q(x,z,6.032),q(x,z+dir*.481,6.486),.136,.143,grey)
  beam(k,q(x,z+dir*.473,6.484),q(x,z+dir*1.472,6.611),.159,.12,grey)
  post(x,z+dir*1.657,.354,.862,6.485,6.687,grey)
  post(x,z+dir*1.68,.319,.754,6.463,6.493,milk)
}
function staffSide(s){
  const {k,q,post,patch}=s
  // S-curve between the dark passage and the pale boarding area.
  const kerb=smooth([[42.461,-7.348],[41.777,-8.016],[40.705,-9.117],[39.559,-10.674],
    [39.013,-11.779],[38.643,-12.996],[37.737,-14.759],[36.467,-15.955],
    [34.977,-17.145],[30.709,-20.053],[18.73,-22.059],[7.07,-25.71]],4,false)
  s.fill([[6.447,-7.49],...kerb],'paleBrick',.228)
  s.patch(24.278,-7.809,35.59,.59,'granite',.249)
  s.fill([...kerb,[9.324,-30.981],[22.801,-35.473],[40.141,-39.756],[49.77,-36.575],[44.031,-22.44],[43.754,-9.284],[44.766,-7.575]],'greyBrick',.227)
  // Light paving strip with a narrow white outer edge along the curve.
  s.path(kerb.slice(2),.463,'granite',.241)
  s.path(kerb,.102,0xfffdf4,.261)
  s.stripe([42.46,-7.35],[42.736,-7.113],.116,0xfffbee,.296)
  for(let i=0;i<2;i++){
    const x=i?43.951:65.336,z=i?-18.434:-9.611
    if(i){
      const corner=-9.931
      post(x,z,.352,17.376,-.119,1.076,0xf5f3ee)
      post(46.297,corner,4.81,.286,-.107,1.08,0xf6f4ef)
      s.rail([x,corner],[48.596,corner],1.106,1.199,frame,1.391)
      for(let j=0;j<22;j++)post(x+j*.214,corner+.016,.031,.034,1.066,2.296,frame)
      s.patch(46.516,-8.715,4.19,2.254,'lawn',.231,0xabbb76)
      s.rail([x,corner],[x,-26.966],1.106,1.199,frame,1.693)
      for(let j=0;j<80;j++)post(x,corner-j*.217,.034,.039,1.066,2.296,frame)
    }else{
      const rng=randomStream(193456)
      s.path([[45.171,z],[92.06,z]],2.145,'hedge',2.745)
      s.path([[44.619,z],[92.43,z]],2.848,'lawn',.233, false,0xbacc81)
      s.kerb([45.067,-8.206],[92.37,-8.206],.179,.062,.269,0x969790)
      // A screen of bamboo with several visible yellow-green culms at
      // the end by the bus lane. Ruffle both the top and the street face.
      const colors=[0x497527,0x547a33,0x386123,0x4e8230,0x708c37]
      for(let n=0;n<318;n++){
        const u=45.071+n*.136
        const v=-8.54+rng()*.163,H=2.68+rng()*.632
        const off=(rng()-.5)*.426
        if(n%5===1||n<=15){
          const col=n%2?0xa4a652:0x7f8740
          beam(k,q(u,v,.183),q(u+off,v-.11,H),.029,.028,col,.014,.015)
        }
        if(n<4)continue
        for(let j=0;j<4;j++){
          const h=.68+j*.599+.28*rng()
          spray(s,u+.22*rng(),v+.06,h,.954,1.067,colors[Math.floor(rng()*5)],rng()*2.372-1.161,.533*rng())
        }
      }
      for(let j=0;j<46;j++){
        const u=44.927+rng()*.67,v=-8.381-rng()*1.971,h=.82+rng()*2.418
        spray(s,u,v,h,.938,.97,colors[Math.floor(rng()*5)],-pi/2+rng()*.83,h*.167)
      }
      s.kerb([45.228,z],[92.36,z],1.962,.056,2.694,0x355831)
      for(let j=0;j<20;j++){
        const x=46.270+j*2.144
        s.panel([x-1.094,-8.611],[x+1.093,-8.611],.177,2.712,'hedge')
        groundcover(s,x,-9.386,1.819,1.565,.897,7,2.634)
        if(j%3===0)s.tree(x,-13.441,2.314,.271+.013*j,3)
      }
    }
  }
  s.path([[41.413,-17.611],[41.664,-25.973],[42.621,-32.735],[44.116,-40.11],[50.103,-45.4]],4.018,'greyBrick',.263)
  s.path([[40.631,-30.75],[29.631,-38.486],[21.475,-45.982],[5.565,-48.032]],2.19,'granite',.25)
  s.path([[20.14,-24.647],[5.39,-24.038],[-1.617,-24.126],[-7.995,-31.507],[-11.36,-43.172]],2.21,'granite',.249)
  for(const u of [9.076,15.024,20.984,26.896,32.741]){
    post(u,-19.527,3.668,3.127,.129,.562,0x7a704e)
    patch(u,-19.527,3.61,3.068,'lawn',.576)
    s.tree(u,-19.426,2.161,.263+.006*u,5,.537)
  }
  const pocket=smooth([[24.551,-22.518],[32.649,-22.429],[36.474,-21.664],
    [39.976,-19.663],[39.876,-18.652],[37.11,-17.549],[32.394,-17.623],[29.721,-18.85]])
  s.fill(pocket,'lawn',.246,0xbbd47b)
  for(let j=0;j<10;j++)groundcover(s,31.961+j*.786,-18.509-j*.111,.997,.75,.438,7,.233)
  s.tree(35.402,-20.465,3.058,.357,5)
  s.tree(31.54,-22.671,2.417,.679,4)
  s.light(36.958,-21.041,4.181)
  for(let i=0;i<3;i++){
    const x=35.41+1.329*Math.cos(i*2*pi/3),z=-20.453+1.329*Math.sin(i*2*pi/3)
    beam(k,q(x,z,.238),q(35.4,-20.47,2.934),.063,.078,0x276344)
  }
  const wall=smooth([[24.385,-27.21],[31.739,-25.882],[38.096,-25.163],[40.381,-25.87]],3,false)
  s.path(wall,1.092,'hedge',2.773)
  for(let i=1;i<wall.length;i++){
    s.kerb(wall[i-1],wall[i],1.019,-.451,2.75,0x2f4e25)
    const u=wall[i][0],v=wall[i][1]
    for(const y of [.39,1.272,2.146])groundcover(s,u,v+.614,1.298,.681,1.226,6,y)
    groundcover(s,...wall[i],1.336,1.123,.78,6,2.488)
  }
  curvedStop(s,23.422,-16.152,0,18.619,'教职员宿舍站')
  for(const u of [17.718,21.116,24.557,27.983,31.482,35.169])s.bench(u,-15.721)
  for(const x of [28.095,31.287,36.673])timberPot(s,x,-15.863,0,.232,.752)
  busInformation(s)
  const boxes=[[9.156,-8.491],[12.614,-8.491],[26.611,-8.491],[29.231,-8.491],[31.483,-8.491],
    [33.729,-8.533],[36.184,-8.619],[39.157,-8.798],[42.309,-8.702]]
  for(const [u,v] of boxes){
    flowerTrough(s,u,v,1.09,.85,.228,{colors:pink,density:28,dark:true})
    flowers(s,u,v,1.137,.914,.966,34,pink)
  }
  for(const u of [6.466,76.368])lamp(s,u,-8.395,1)
  grassNotice(s)
  k.passage('Staff residences · curved stop and path to the apartments',
    q(35.861,-10.551,.231),q(38.671,-12.473,.238),q(41.396,-16.757,.238),
    q(41.547,-21.812,.277),q(42.159,-30.218,.263),q(43.997,-39.332,.272))
  k.flush('Staff flats · winding path, railings, hedge and bus queue')
}

function lawn(k,g){
  const s=site(k,[...g.p(0,0),g.angle],upperPlaza)
  const P=smooth([[32.417,2.175],[36.239,1.976],[48.019,1.987],[51.524,2.133],
    [55.953,10.823],[57.934,18.813],[48.37,22.366],[35.281,22.401],[28.601,17.399],[29.128,10.166]],5)
  s.base(P,-.254,.24,0x97977c,0x7a9544)
  s.fill(P,'lawn',.269,0xe3e59c)
  s.path(P,.104,0xd9d6c6,.275,true)
  // Ochre tactile paving, dropped kerb and two brass control joints.
  g.patch(41.937,1.502,18.902,1.257,'sand',.259,0xf8d98e)
  // The lowered kerb has a granite apron, with the yellow edge beyond it.
  g.patch(41.943,.468,19.16,.803,'banded',.264,0xd3d0c8)
  for(let j=0;j<20;j++)g.patch(32.794+.961*j,.439,.013,.73,0x888682,.269)
  g.patch(41.943,.119,19.16,.118,0xf9f3e4,.271)
  g.patch(41.943,-.155,19.16,.106,0xffefc4,.272)
  for(let j=0;j<4;j++)g.patch(41.925,1.098+.254*j,18.777,.051,0xe8bc62,.277)
  for(let j=0;j<16;j++)g.patch(32.716+1.227*j,1.512,.028,1.226,0xc5964d,.274)
  const plate=site(k,[...s.p(44.961,12.016),g.angle+pi],upperPlaza)
  plate.post(0,0,17.55,.74,.119,.613,0xdcdedd)
  word(plate,'DUAN FAMILY COLLEGE',0,0,.568,16.179,1.465,.392,0xffffff,0xadd3e9,1.257)
  const ribbons=[
    [[31.341,7.958],[32.418,3.481],[35.371,5.787],[39.936,8.281],[42.177,11.352]],
    [[42.914,10.538],[46.593,6.473],[49.477,4.011],[52.655,7.323],[55.578,16.481]],
    [[31.184,15.481],[37.163,17.424],[42.131,16.749],[49.41,15.816],[53.331,14.627]]]
  for(const [i,b] of ribbons.entries()){
    const path=smooth(b,4,false)
    s.path(path,1.058,'hedge',.349)
    for(const [j,[x,z]] of path.entries()){
      groundcover(s,x,z,1.247,.856,.436,7,.287)
      flowers(s,x,z,1.237,.815,.528,9,i===1&&j>10?[0xbd411c,0xe34326,0xe08e54]:pink)
    }
  }
  lawnCanopy(s)
  for(const [x,z,r,t] of [[32.685,15.637,3.186,.48],[39.641,16.968,3.738,.638],[47.079,16.655,3.57,.745],[53.612,16.446,3.317,.567]]){
    s.tree(x,z,r,t,5,.204)
    for(let j=0;j<5;j++)flax(s,x+.716*Math.cos(2.07*j),z+.635*Math.sin(2.07*j),.287,.675)
  }
  for(const u of [12.119,15.087,18.106,21.12,24.287,28.192,31.226,51.941,54.683,57.699,60.714,63.642,66.526]){
    timberPot(s,u,1.384,.13*u,.128,.856)
  }
  for(const u of [11.322,36.732,65.614,86.314])lamp(g,u,1.139,-1)
  k.passage('Duan · west entrance lawn and northern walk',s.q(30.127,3.099,.193),
    s.q(26.644,10.719,.144),s.q(26.879,17.061,.144),s.q(30.823,23.129,.133),s.q(44.921,25.255,.135))
  k.flush('Duan · white letters, flowering lawn and tactile ramp')
}

export function duanStreet(k,g){
  staffSide(g)
  lawn(k,g)
  const mid=u=>-3.48+.00361*(u+2.146)
  crossing(g,10.294,mid(10.294),8.46,3.112)
  for(let j=0;j<3;j++)g.patch(16.441+j*.607,mid(16.441)+2.147,.234,3.745,0xefe5c6,.283)
  const hump=44.087,end=-6.814,pitch=.345
  for(let i=0;i<19;i++){
    const v=end+(i+.5)*pitch
    g.post(hump,v,.374,pitch-.003,.196,.279,i%2?0x302e30:0xe4ab56)
    for(const m of signs)g.post(hump+m*.124,v,.038,.035,.274,.282,0x565352)
  }
  for(const [x,z] of [[19.164,-6.557],[34.485,-6.414],[47.652,-.704],[58.092,-6.478],[70.273,-2.946]]){
    g.fill(arc(x,z,.393,.393,0,2*pi,18),'charcoal',.274)
    g.path(arc(x,z,.351,.351,0,2*pi,16),.028,metal,.281,true)
  }
  for(const dir of signs){
    const u=56.617,v=mid(u)+dir*1.953
    g.patch(u,v,3.313,.164,milk,.276)
    for(const j of signs)g.stripe([u+dir*1.694,v],[u+dir*.633,v+j*.383],.147,milk,.289)
  }
  k.flush('Duan · crosswalk and speed table')
}
