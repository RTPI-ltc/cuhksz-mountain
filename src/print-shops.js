// Front-of-house equipment visible through the two shop windows in 156.
// Back counters and the depths of the aisles are estimates. No customer
// data, contact details or price lists are copied onto the displays.
import {arc,pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {pot} from './quadrangle-shops.js'
import {register} from './retail-counter.js'

const front=-3.926,L=-14.023,R=.712,B=-12.24
const white=0xf9f8f2,paper=0xf7f5e8,ink=0x282b30,taupe=0x8f846c,blue=0x355172
const wood=0xb18451,gold=0xc9974b,oak=0x8d5435,iron=0x3c3d41,black=0x252326
const tones=[0x4b7053,0xf3ece1,0x268899,0xb38c5c,0xa83a43,0x435891]

function printer(f,x,z,tall){
  const {post}=f,h=tall?1.37:1.148
  post(x,z,.764,.801,.017,h-.25,0xc6c6bb,milk)
  post(x,z,.806,.805,h-.259,h-.034,iron,metal)
  post(x,z+.152,.711,.546,h-.226,h-.211,white)
  post(x,z-.071,.821,.736,h-.046,h+.026,white)
  post(x,z-.101,.783,.649,h+.024,h+.107,0xd4d6ce)
  post(x+.136,z-.093,.486,.537,h+.105,h+.146,frame)
  post(x+.086,z-.096,.391,.431,h+.144,h+.166,white)
  for(let j=0;j<3;j++){
    const y=.068+j*(h-.315)/3
    post(x,z+.424,.747,.054,y,y+(h-.357)/3,milk)
    post(x,z+.454,.188,.032,y+.112,y+.139,iron)
  }
  post(x-.245,z+.367,.213,.148,h-.048,h+.083,ink)
  post(x-.244,z+.448,.164,.031,h-.019,h+.058,0x8fbbce)
  for(const m of signs)post(x+.286*m,z,.082,.631,.002,.074,black)
}

function stool(f,x,z,c){
  const {q,k,post}=f
  post(x,z,.368,.336,.384,.438,c)
  for(const m of signs)for(const n of signs)beam(k,q(x+m*.179,z+n*.169,.018),q(x+m*.123,z+n*.108,.392),.062,.061,c)
  for(const m of signs)post(x+.136*m,z,.035,.296,.301,.392,c)
}

function monitor(f,x,z,h,a=0){
  const {post}=f
  post(x,z,.256,.222,h,h+.043,iron)
  post(x,z,.061,.054,h,h+.27,ink)
  post(x,z,.494,.047,h+.154,h+.431,iron,ink,a)
  if(!a)post(x,z+.027,.455,.013,h+.173,h+.412,0x24364a)
  else post(x+.025,z,.012,.448,h+.178,h+.412,0x263940)
}

export function printStudio(f){
  const {post,k,q}=f
  k.art.area('Lower arcade · GBC Print',.241)
  // Envelope L..R times B..front gives 122.5 m² to rounding.
  post(L+.065,(B+front)/2,.128,front-B,-.014,4.199,milk)
  post(R-.051,(B+front)/2,.119,front-B,-.019,4.193,milk)
  post((L+R)/2,B+.059,R-L,.117,-.027,4.218,milk)
  post((L+R)/2,-8.094,R-L,8.303,3.884,4.076,0x777c81,metal,0,true)
  for(const x of [-12.041,-9.382,-6.723,-4.064,-1.405]){
    post(x,-8.104,.107,8.056,3.699,3.953,iron)
    for(let j=0;j<3;j++){
      const z=-5.534-j*2.48
      post(x,z,1.761,.231,3.502,3.658,milk,metal,0,true)
      f.diffuser(x,z,3.489,1.712,.174,4.607,3.397,1.713)
    }
  }
  const table=edge(f,[-3.215,-4.498],[-3.215,-9.231])
  const t=table.l
  post(-3.296,-6.638,.135,5.313,.009,3.948,milk)
  table.bar(.009,4.712,.722,.796,0xd6b46e,.819,.021)
  table.bar(.009,4.712,.668,.724,iron,.776,.032)
  table.bar(.079,4.633,.167,.211,wood,.426,.157)
  for(const z of [-4.574,-6.822,-9.112])for(const u of [-3.119,-2.511])post(u,z,.052,.057,.016,.733,ink)
  for(const z of [-5.832,-7.242])stool(f,-2.249,z,0x67acb2)
  for(let j=0;j<4;j++){
    table.bar(.859+j*.529,1.347+j*.529,.217,.521,j<2?0x215735:blue,.393,.202)
    table.panel(1.012+j*.529,1.199+j*.529,.336,.391,milk,.601)
  }
  for(const [x,z] of [[-2.849,-7.929],[-6.862,-5.536],[-8.416,-5.803]])monitor(f,x,z,.799,x>-4?pi/2:0)
  for(let j=0;j<3;j++){
    const h=1.346+j*.365
    table.bar(.647,2.171,h,h+.037,0xe1c18b,.322)
    for(let i=0;i<2;i++){
      const x=.866+.772*i
      t.post(x,.125,.243,.076,h+.041,h+.306,tones[(i+j)%6],metal,-.064)
      table.panel(x-.063,x+.061,h+.174,h+.213,paper,.186)
    }
  }
  for(let j=0;j<2;j++){
    const x=.717+j*.346
    table.bar(x,x+.296,.796,1.111,blue,.053,.338)
    table.panel(x+.034,x+.263,.84,1.074,paper,.395)
    for(let i=0;i<5;i++)table.panel(x+.057,x+.212,.875+i*.033,.885+i*.033,0x658ba1,.406)
  }
  // Curved customer desk in the front window and lateral workstations.
  f.base(arc(-.228,-7.353,.759,.597,0,2*pi,18),.016,1.019,0xd0d2cf,milk)
  f.base(arc(-.228,-7.353,.793,.617,0,2*pi,18),1.011,1.068,metal,white)
  register(f,-.281,-7.024,1.069)
  for(const x of [-6.812,-8.382]){
    post(x,-5.517,1.108,.824,.047,.791,white,0xe0cba7)
    stool(f,x,-6.433,metal)
  }
  for(const x of [-1.124,-2.356,-3.588,-9.551,-10.783,-12.015])printer(f,x,-10.433,x<-7)
  for(const z of [-6.683,-8.231]){
    post(-11.362,z,3.001,1.103,.019,.86,0xc4c6c2,milk)
    for(let i=0;i<7;i++){
      const u=-12.521+i*.401,h=.942+.021*(i%4)
      post(u,z,.326,.493,.862,h,tones[i%6])
      post(u,z,.31,.486,h,h+.024,paper)
    }
  }
  // Enclosed self-service photo unit on the back wall (commercial
  // facilities directory). The exact position is not published.
  const booth=edge(f,[-7.914,-11.917],[-5.304,-11.917])
  booth.bar(.009,2.603,.021,2.719,blue,1.271)
  booth.bar(.047,2.563,.061,2.638,milk,.051,1.267)
  booth.sign(.122,2.427,2.148,2.575,'自助证件照','PHOTO',{fg:'#284373',font:'700'},1.353)
  for(let i=0;i<11;i++)booth.bar(.103+i*.134,.243+i*.134,.202,2.045,i%2?0x6785a2:0x436487,.063,1.319)
  booth.panel(1.749,2.379,1.102,1.761,frame,1.362)
  booth.panel(1.795,2.333,1.157,1.709,0x8ebacc,1.371)
  booth.panel(1.867,2.28,.771,.833,black,1.363)
  pot(f,-.242,-4.363)
  pot(f,-9.309,-5.104)
  for(let i=0;i<5;i++)post(-13.644,-5.17-i*1.171,.418,1.1,.121,2.347,0xd5d5d1)
  k.passage('GBC · front door to desk',q(-2.163,.364),q(-2.163,-2.318),q(-2.163,-4.641),
    q(-1.582,-5.164),q(-.601,-5.794))
  k.passage('GBC · direct aisle',q(-1.582,-5.164),q(-1.545,-9.613))
  k.passage('GBC · desk to photo booth',q(-.601,-5.794),q(-1.562,-5.331),q(-1.545,-9.613),q(-6.671,-9.597))
  k.passage('GBC · photo booth to return door',q(-6.671,-9.597),q(-5.079,-5.318),q(-5.079,-2.433),q(-5.079,.336))
  k.flush('GBC · cutters, cyan stools and print room')
}


// A dark double bridge is legible even in a small thumbnail. Only
// the pairs close to the customer aisle have modelled side arms.
function spectacles(f,x,z,h,i,casePair){
  const {q,k}=f,c=[black,taupe,wood,0x642c25,0x203949][i%5]
  for(const m of signs){
    const X=x+.039*m
    const point=j=>q(X+.033*Math.cos(pi*j/4),z,h+.023+.02*Math.sin(pi*j/4))
    for(let a=0;a<8;a++)beam(k,point(a),point(a+1),.004,.004,c)
    if(casePair)beam(k,q(X+.033*m,z,h+.032),q(X+.034*m,z-.122,h+.014),.004,.006,c)
  }
  f.post(x,z,.021,.007,h+.023,h+.027,c)
}

export function opticians(f,panes){
  const {k,q,post}=f
  k.art.area('Lower arcade · Zero Focus',.771)
  post(4.948,-8.077,.118,8.269,-.022,4.038,white)
  post(2.872,-12.172,4.331,.137,-.036,4.052,white)
  post(2.865,-8.087,4.342,8.317,3.836,4.088,wood,oak,0,true)
  for(let j=0;j<55;j++)post(2.876,-4.019-j*.148,4.181,.088,3.636,3.892,0xa65d41,oak,0,true)
  for(const x of [1.08,2.255,4.073]){
    post(x,-8.128,.053,7.755,3.532,3.891,ink)
    for(let i=0;i<8;i++){
      const z=-4.879-.974*i
      column(f,x,z,.07,3.346,3.603,black,8)
      column(f,x,z,.055,3.331,3.361,0xfff6dd,8,.055,true)
      f.diffuser(x,z,3.296,.078,.078,3.079,3.17,1.036)
    }
  }
  // Curved illuminated reveal. The raised top corners are short returns,
  // distinct from the bases under the glass shelves.
  const e=edge(f,[4.809,-11.694],[4.809,-5.201])
  e.bar(.008,e.w,.011,3.654,milk,.089)
  e.bar(.101,6.206,.089,1.014,white,.501)
  e.bar(.103,6.179,1.008,3.112,0xd2ac71,.23)
  for(let j=0;j<7;j++){
    const u=.16+j*.854,c=j===3||j===5?0xc79660:0xfff1d3
    const high=j===0||j===6?2.826:3.002
    e.panel(u,u+.812,1.101,high,c,.242)
    e.bar(u-.047,u+.003,1.023,3.078,oak,.206,.205)
    e.bar(u,u+.841,.163,1.018,0xe5dfd1,.106,.406)
    for(let n=0;n<5;n++){
      const h=1.096+n*.349
      e.bar(u,u+.83,h,h+.023,0xc1cdc4,.292,.192)
      e.bar(u,u+.819,h-.027,h,0xfff1ce,.093,.209)
      for(let i=0;i<3;i++){
        if(n>0&&(i+n+j)%2===0)continue
        const x=u+.169+i*.237
        if(n===1&&(j===2||j===5))spectacles(e.l,x,.411,h+.026,j+i,true)
        else{
          const y=h+.043
          for(const m of signs)e.l.post(x+.041*m,.396,.068,.035,y,y+.034,tones[(i+j+n)%6])
          e.l.post(x,.396,.042,.013,y+.019,y+.031,black)
        }
      }
    }
  }
  const brand=edge(f,[.947,-12.078],[4.808,-12.078])
  brand.bar(.114,3.694,1.153,2.991,oak,.136)
  for(let j=0;j<31;j++)brand.bar(.126+.114*j,.163+.114*j,1.154,2.996,wood,.068,.125)
  brand.sign(.626,3.282,1.726,2.71,'Zero focus','中兴眼镜',{fg:'#fff8e6',font:'800'},.209)
  post(2.929,-11.507,3.11,.698,.027,1.041,white,milk)
  register(f,2.58,-11.238,1.047)
  for(let j=0;j<4;j++){
    const x=1.766+j*.681
    post(x,-10.616,.028,.029,2.867,3.757,ink)
    column(f,x,-10.616,.166,2.774,2.948,oak,12,.05)
    column(f,x,-10.616,.151,2.756,2.792,0xfff6dd,12,.152,true)
  }
  post(1.644,-7.269,1.471,3.924,.073,.927,0xf3f0e8)
  post(1.644,-7.269,1.503,3.917,.907,.973,white)
  for(let i=0;i<2;i++)for(let j=0;j<8;j++){
    const x=1.188+.449*i,z=-5.557-j*.453,h=1.024+i*.148
    post(x,z,.412,.45,.971,h,i?0xb69870:milk,white)
    for(let a=0;a<2;a++)spectacles(f,x-.095+.191*a,z+.056,h+.006,i+j+a,true)
  }
  for(const [x,t] of [[2.391,1.415],[.914,1.395]]){
    const a=q(x,-9.23,.972),b=q(x,-5.32,.972)
    panes.push([a,b,q(x,-5.32,t),q(x,-9.23,t)])
    post(x,-7.274,.024,3.942,t-.021,t+.016,gold)
  }
  const oakStand=edge(f,[1.008,-5.066],[2.294,-5.066])
  oakStand.sign(.143,1.166,.279,.917,'中兴眼镜','ZERO FOCUS',{bg:'#36709c',fg:'#fffffa',font:'700'},.027)
  // Branching brass ornament above the display recess.
  for(const z of [-6.068,-7.409]){
    column(f,4.026,z,.032,2.69,3.467,gold,8,.016)
    for(let j=0;j<6;j++){
      const a=j*pi/3,t=2.883+j*.077,x=4.026+.181*Math.cos(a),b=z+.19*Math.sin(a)
      beam(k,q(4.026,z,t),q(x,b,t+.061),.019,.018,gold)
      beam(k,q(x,b,t+.061),q(x,b,t+.188),.015,.013,gold)
    }
  }
  // Circle table and dark stools behind the fixed right pane.
  for(const x of [3.343,4.465]){
    stool(f,x+.108,-4.936,black)
    column(f,x+.108,-4.936,.208,.432,.474,ink,12)
  }
  column(f,3.89,-4.513,.35,.799,.857,wood,18)
  column(f,3.89,-4.513,.051,.023,.817,iron,8)
  column(f,3.89,-4.513,.269,.012,.054,black,12)
  column(f,3.592,-3.519,.211,.014,.417,0xc9932d,12,.212)
  column(f,3.592,-3.519,.214,.408,.465,oak,12)
  for(const z of [-6.984,-8.163,-9.342]){
    const g=edge(f,[.794,z+.533],[.794,z-.537])
    g.panel(.036,.997,1.057,2.891,wood,.028)
    g.sign(.067,.967,2.211,2.857,'ZERO','FOCUS',{fg:'#302724',bg:'#f2eadf'},.049)
    for(let i=0;i<4;i++)g.panel(.111,.804,1.241+i*.157,1.326+i*.157,tones[i],.044)
  }
  k.passage('Zero Focus · entrance to the frames',q(1.769,.311),q(1.769,-2.374),q(1.769,-4.532),
    q(2.764,-4.514),q(2.778,-5.625),q(3.145,-6.014),q(3.181,-9.743),q(2.556,-10.035))
  k.flush('Zero Focus · glasses, island, lit display and till')
}
