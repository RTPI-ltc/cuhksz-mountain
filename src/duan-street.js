import {upperPlaza} from './north-levels.js'
// West arrival. VR 193 looks from the speed table across a lawn at the
// three room wings and back towards the curved staff shuttle shelter.
// All distances along the street are relative to the road centreline.
import {site,signs,pi,arc,smooth} from './site.js'
import {crossing,curvedStop} from './streetscape.js'
import {flowers,flowerTrough,spray} from './horticulture.js'
import {timberPot} from './palms.js'
import {edge,milk,metal,frame} from './envelope.js'
import {word} from './lettering.js'
import {groundcover,flax} from './border.js'
import {randomStream} from './random.js'
import {beam} from './spatial.js'

const grey=0x858789
const pink=[0xe69a9c,0xfcdddd,0xe9828e,0xba6196,0xeeadb8]
function lamp(s,x,z,dir){
  const {k,post,q}=s
  post(x,z,.176,.183,-.13,6.214,grey)
  post(x,z,.263,.284,.216,.841,0x7a7d7e)
  beam(k,q(x,z,6.032),q(x,z+dir*.481,6.486),.136,.143,grey)
  beam(k,q(x,z+dir*.473,6.484),q(x,z+dir*1.472,6.611),.159,.12,grey)
  post(x,z+dir*1.657,.354,.862,6.485,6.687,grey)
  post(x,z+dir*1.68,.319,.754,6.463,6.493,milk)
}
function staffSide(s){
  const {k,q,post,patch}=s
  // S-curve between the dark passage and the pale boarding area.
  const kerb=smooth([[44.812,-8.079],[42.061,-11.57],[40.526,-17.672],
    [37.403,-21.079],[30.709,-22.974],[18.73,-22.059],[7.07,-25.71]],6,false)
  s.fill([[6.447,-8.132],...kerb],'granite',.228)
  s.fill([...kerb,[9.324,-30.981],[22.801,-35.473],[40.141,-39.756],[49.77,-36.575],[49.77,-8.094]],'greyBrick',.227)
  s.path(kerb,.342,0xf7f6f1,.254)
  for(let i=0;i<2;i++){
    const x=i?48.68:65.336,z=i?-18.871:-9.611
    if(i){
      post(x,z,.427,17.622,-.119,.771,0xe5e5dd)
      s.rail([x,-10.251],[x,-27.521],.785,1.158,frame,1.693)
      for(let j=0;j<81;j++)post(x,-10.336-j*.211,.062,.047,.759,1.888,frame)
    }else{
      const rng=randomStream(193456)
      s.path([[48.974,z],[92.06,z]],2.145,'hedge',2.745)
      s.path([[48.422,z],[92.43,z]],2.848,'lawn',.233, false,0xbacc81)
      s.kerb([48.87,-8.206],[92.37,-8.206],.179,.062,.269,0x969790)
      // A screen of bamboo with several visible yellow-green culms at
      // the end by the bus lane. Ruffle both the top and the street face.
      const colors=[0x497527,0x547a33,0x386123,0x4e8230,0x708c37]
      for(let n=0;n<318;n++){
        const u=48.874+n*.136
        const v=-8.54+rng()*.163,H=2.68+rng()*.632
        const off=(rng()-.5)*.426
        if(n%5===1||n<=15){
          const col=n%2?0xa4a652:0x7f8740
          beam(k,q(u,v,.183),q(u+off,v-.11,H),.029,.028,col,.014,.015)
        }
        if(n<21)continue
        for(let j=0;j<4;j++){
          const h=.68+j*.599+.28*rng()
          spray(s,u+.22*rng(),v,h,.792,.862,colors[Math.floor(rng()*5)],rng()*2.372-1.161,.533*rng())
        }
      }
      for(let j=0;j<46;j++){
        const u=48.73+rng()*.67,v=-8.381-rng()*1.971,h=.82+rng()*2.418
        spray(s,u,v,h,.938,.97,colors[Math.floor(rng()*5)],-pi/2+rng()*.83,h*.167)
      }
      s.kerb([49.031,z],[92.36,z],1.962,.056,2.694,0x355831)
      for(let j=0;j<20;j++){
        const x=50.073+j*2.144
        s.panel([x-1.094,-8.611],[x+1.093,-8.611],.177,2.712,'hedge')
        groundcover(s,x,-9.386,1.819,1.565,.897,7,2.634)
        if(j%3===0)s.tree(x,-13.441,2.314,.271+.013*j,3)
      }
    }
  }
  s.path([[45.477,-19.93],[45.016,-32.735],[44.116,-40.11],[50.103,-45.4]],4.018,'greyBrick',.263)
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
  s.tree(35.402,-20.465,3.058,.357,5)
  s.tree(31.54,-22.671,2.417,.679,4)
  s.light(38.977,-19.847,4.744)
  for(let i=0;i<3;i++){
    const x=35.41+1.329*Math.cos(i*2*pi/3),z=-20.453+1.329*Math.sin(i*2*pi/3)
    beam(k,q(x,z,.238),q(35.4,-20.47,2.934),.063,.078,0x276344)
  }
  const wall=smooth([[24.385,-27.21],[31.739,-25.882],[38.096,-25.163],[40.381,-25.87]],3,false)
  s.path(wall,1.092,'hedge',2.773)
  for(let i=1;i<wall.length;i++){
    s.kerb(wall[i-1],wall[i],1.019,-.451,2.75,0x336026)
    groundcover(s,...wall[i],1.336,1.123,.78,6,2.488)
  }
  curvedStop(s,28.838,-15.813,0,15.223,'教职工公寓')
  for(const u of [24.549,28.086,31.857,35.303])s.bench(u,-15.331)
  s.bench(38.075,-16.668)
  for(const x of [32.08,36.131,39.818])timberPot(s,x,-15.868,0,.23,.826)
  for(let j=0;j<3;j++){
    const v=-11.086-j*1.036
    for(let i=0;i<=5;i++){
      const u=14.217+i*2.702
      post(u,v,.063,.065,.165,1.342,grey)
      s.base(arc(u,v,.197,.197,0,2*pi,10),.19,.286,0x4d4b4c)
      if(i<5)s.panel([u,v],[u+2.702,v],1.15,1.216,0xa52c3c)
    }
  }
  for(const u of [9.156,12.614,24.993,28.291,31.638,35.078,39.662,44.274]){
    flowerTrough(s,u,-8.989,1.206,.976,.217)
    flowers(s,u,-8.971,1.204,.917,.95,14,pink)
  }
  for(const u of [6.466,76.368])lamp(s,u,-8.395,1)
  const plate=edge(s,[47.841,-8.493],[48.083,-9.266])
  plate.bar(.017,.792,.04,1.14,0x7e4433,.099)
  plate.sign(.068,.721,.204,1.048,'爱护花草','',{fg:'#fff5e4',vertical:true},.127)
  k.passage('Staff residences · curved stop and path to the apartments',
    q(35.861,-10.551,.231),q(38.671,-12.473,.238),q(42.746,-16.757,.238),
    q(45.519,-21.812,.277),q(45.291,-30.218,.263),q(43.997,-39.332,.272))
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
  g.patch(41.937,1.502,18.902,1.257,'sand',.259,0xffd176)
  for(let j=0;j<4;j++)g.patch(41.925,1.098+.254*j,18.777,.051,0xe8bc62,.277)
  for(let j=0;j<16;j++)g.patch(32.716+1.227*j,1.512,.028,1.226,0xc5964d,.274)
  const plate=site(k,[...s.p(44.732,12.466),g.angle+pi],upperPlaza)
  plate.post(0,0,17.55,.74,.119,.613,0xdcdedd)
  word(plate,'DUAN FAMILY COLLEGE',0,0,.615,16.66,1.427,.323,0xffffff,0xadd3e9,1.257)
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
  for(const [x,z,r,t] of [[32.685,15.637,3.186,.48],[39.641,16.968,3.738,.638],[47.079,16.655,3.57,.745],[53.612,16.446,3.317,.567]]){
    s.tree(x,z,r,t,5,.204)
    for(let j=0;j<5;j++)flax(s,x+.716*Math.cos(2.07*j),z+.635*Math.sin(2.07*j),.287,.675)
  }
  for(const u of [12.119,15.087,18.106,21.12,24.287,27.314,30.377,53.771,56.947,60.327,63.654,66.942,70.214]){
    timberPot(s,u,1.812,.13*u,.199,.959)
  }
  for(const u of [11.322,36.48,65.614,86.314])lamp(g,u,1.139,-1)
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
  for(let i=0;i<22;i++){
    g.post(44.127,mid(44.127)-3.772+i*.36,.411,.355,.193,.305,i%2?0x303137:0xe4ab56)
    for(const m of signs)g.post(44.128+m*.124,mid(44.127)-3.772+i*.36,.038,.035,.298,.311,0x565352)
  }
  for(const [x,z] of [[19.164,-6.557],[35.419,-3.203],[47.652,-.704],[58.092,-6.478],[70.273,-2.946]]){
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
