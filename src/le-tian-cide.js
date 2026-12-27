// Two public third-floor panoramas. VR 89 looks across the work tables
// and VR 90 across the presentation room. Their shared wall is inferred.
import {pi,signs,arc} from './site.js'
import {room,partition} from './community-rooms.js'
import {edge,metal,frame,milk} from './envelope.js'
import {beam,column,downlight} from './spatial.js'

const ash=0xdadbd6,grey=0xbec4c0,cement=0x848684,iron=0x3b4145,ink=0x252629
const pear=0xe4a654,oak=0xc28a4c,walnut=0x714a2d,steel=0x83898d

function divider(s,panes){
  const {post,k}=s
  post(21.198,-4.239,.183,8.374,0,3.611,ash)
  post(26.701,-10.349,.464,.638,0,3.578,milk)
  post(40.11,-10.312,.563,.491,0,3.563,milk)
  post(47.427,-5.162,.273,10.357,0,3.645,ash)
  post(30.821,-10.338,7.916,.172,0,1.709,ash)
  post(33.242,-5.282,.178,10.328,0,1.832,ash)
  post(27.273,-15.817,52.118,.214,0,3.563,ash)
  for(let i=0;i<9;i++){
    const x=2.175+i*6.117
    post(x,-15.643,2.093,.144,0,2.476,0x6c797b)
    post(x-.64,-15.53,.035,.084,.814,1.233,metal)
    s.diffuser(x,-12.951,3.092,1.42,.278,5.86,2.941)
  }
  const e=edge(s,[21.096,-8.479],[21.096,-.116])
  e.bar(.006,8.157,.071,3.343,0xeff0ea,.08,.03)
  e.sign(3.24,5.371,1.191,1.952,'CIDE','3F',{fg:'#4d4751',font:'700'},.126)
  for(const z of [-8.291,-1.324])s.diffuser(18.563,z+1.327,3.319,.657,.298,4.152,3.218)
  partition(s,panes,[34.768,-10.295],[39.769,-10.295],3.156,[[2.328,1.884,'']],false,2.36,aluminium)
  partition(s,panes,[40.43,-10.295],[47.367,-10.295],3.156,[[1.191,1.94,'']],false,2.36,aluminium)
  for(const [x,z,X,Z] of [[26.83,-10.314,34.766,-10.314],[33.222,-.09,33.222,-10.326]]){
    panes.push([s.q(x,z,1.692),s.q(X,Z,1.692),s.q(X,Z,3.176),s.q(x,z,3.176)])
    for(const y of [1.873,3.112])s.kerb([x,z],[X,Z],.072,y,y+.052,iron)
  }
  k.passage('CIDE · entrance from lift',s.q(19,-6.656),s.q(14.017,-6.357),
    s.q(14.017,-12.383),s.q(24.094,-12.383),s.q(24.094,-6.175),s.q(25,-5),s.q(29.662,-5.33))
  k.passage('CIDE · workshop',s.q(24.094,-12.383),s.q(37.096,-12.383),
    s.q(37.096,-9.186),s.q(40.136,-9.186),s.q(40,-5),s.q(40,-2.611))
}
const aluminium=0xaaaeb0

// A low soft seat. Variable radii make shallow fabric creases around
// the piping, including for the large slouching cushions on the end seats.
function cushion(s,x,z,y,w,d,h,c,a=0,t=0){
  const fold=i=>Math.sign(i)*Math.pow(Math.abs(i),.451)
  const r=room(s,x,z,a,y)
  s.k.revolved(6,12,(j,b)=>{
    const scale=[.018,.807,.982,1,.949,.744,.014][j]
    const u=.5*scale*w*fold(Math.cos(b)),v=.5*scale*d*fold(Math.sin(b))
    const l=h*([.04,.058,.289,.414,.587,.854,.98][j]-.073*Math.cos(4*b))
    const height=l+t*(.5+v/d)
    return [r.q(u,v,height),c]
  })
}

function tiers(s){
  // Three curved risers. Their centre of curvature stays fixed so the
  // boards have constant depth on the bend as well as on both straights.
  const {post}=s
  const shades=[0xdcdc19,0xb02e2d,0x088f9c,0xef6014,0xa7c822,0x822780,0xedc82d,0x387eb6]
  const cx=28.666,cz=-5.805,r0=1.668,step=.891
  const ring=r=>[[26.711,cz-r],...arc(cx,cz,r,r,-pi/2,0,13),[cx+r,-.154]]
  const B=ring(r0+step*3)
  for(let i=0;i<3;i++){
    const distance=r0+i*step,P=ring(distance)
    const y=.419+i*.469
    const rim=ring(distance+step)
    for(let j=0;j<P.length-1;j++){
      const a=P[j],b=P[j+1]
      s.panel(a,b,i?y-.471:.011,y,'beech',0xffdb98)
      s.panel(a,b,y-.04,y+.003,oak)
      s.fill([a,b,rim[j+1],rim[j]],'maple',y+.006,0xffedb6)
      if(j!==0&&j!==P.length-2&&j%3===1)
        s.stripe(a,rim[j],.011,walnut,y+.009)
    }
    post((P[0][0]+rim[0][0])/2,cz-distance-step/2,.043,step,.01,y,oak)
    for(let j=0;j<6;j++){
      const z=-.766-j*.871
      const c=shades[(j*5+1+i*3)%8]
      cushion(s,cx+distance+.396,z,y+.02,.694,.724,.112,c,.068*Math.sin(i*2+j*.73))
      if(j===0||j===4&&i===0)cushion(s,cx+distance+.264,z+.034,y+.097,.659,.72,.231,
        shades[(i+j+2)%8],.23,.154)
    }
    for(let j=0;j<=i+2;j++){
      const a=-(j+.47)*pi/(2*(3+i)),r=distance+.467
      cushion(s,cx+r*Math.cos(a),cz+r*Math.sin(a),y+.019,.659,.678,.118,shades[(j+3*i)%8],a)
    }
    for(let j=0;j<2;j++)cushion(s,27.158+j*.812,cz-distance-.423,y+.027,.724,.658,.129,shades[(i*2+2+j)%8])
  }
  s.kerb(B[0],B[1],.128,1.351,1.461,oak)
  cushion(s,27.956,-7.614,.526,1.051,.783,.461,0xf84e12,.821,.214)
  cushion(s,30.511,-6.054,.535,.759,.833,.516,0x93930c,1.43,.272)
  cushion(s,31.493,-4.411,1.021,.689,.783,.35,0xb12112,.443,.117)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const f=room(s,25.034+i*.848,-7.347-j*.782)
    for(const m of signs)for(const n of signs)
      beam(s.k,f.q(.319*m,.307*n,.037),f.q(-.319*m,.307*n,.367),.036,.042,steel)
    cushion(f,0,0,.337,.806,.737,.111,i===0?0x343945:j%2?0xa52a17:0x433535)
  }
  cushion(s,25.788,-7.696,.429,1.081,.904,.39,0xbece10,.613,.218)
}

// Off-state 2 × 2 video wall. The reflection of the tiers, light strips
// and warm floor is painted once, shared across both opposite edges.
function display(s,x,z,a){
  const f=room(s,x,z,a),{post,k,q}=f
  const width=3.413,lo=.824,hi=2.766
  post(0,0,width,.107,lo,hi,0x14161c,ink)
  k.art.illustration('CIDE · display glass',640,360,(c,w,h)=>{
    c.fillStyle='#090b11';c.fillRect(0,0,w,h)
    const glow=(x,y,dx,dy,color)=>{
      c.save();c.translate(x,y);c.scale(dx,dy)
      const rad=c.createRadialGradient(0,0,0,0,0,1)
      rad.addColorStop(0,color);rad.addColorStop(1,'rgba(10,20,30,0)')
      c.fillStyle=rad;c.fillRect(-1,-1,2,2);c.restore()
    }
    glow(353,157,404,109,'#2e3e55')
    glow(310,332,570,86,'#302d27')
    for(let i=-2;i<3;i++){
      for(let j=0;j<5;j++){
        const d=1/(1+j*.517),x=310+i*129*d,y=158-109*d
        glow(x,y,53*d,16*d,'#b9cad8')
        c.fillStyle='#e9eff3';c.fillRect(x-13*d,y-2*d,26*d,4*d)
      }
    }
    for(let i=0;i<3;i++)for(let j=0;j<10;j++)
      glow(j*68+i*28,213+i*23,71,18,['#381f12','#15252b','#382812','#431416'][(i+j)%4])
    c.fillStyle='#03050b';c.fillRect(0,179,w,3);c.fillRect(318,0,3,h)
  })([q(-1.689,.078,lo+.019),q(1.689,.078,lo+.019),q(1.689,.078,hi-.019),q(-1.689,.078,hi-.019)])
  for(const x of [-1.603,-.041,1.575]){
    post(x,0,.064,.962,.093,.141,metal)
    post(x,0,.075,.069,.124,.861,aluminium)
    for(const m of signs){
      post(x,m*.437,.067,.078,.016,.12,ink)
      beam(k,q(x,m*.451,.132),q(x,0,.793),.036,.043,aluminium)
    }
  }
  post(0,.018,3.323,.045,.157,.201,metal)
  post(.227,.093,.587,.376,.168,.373,ink)
}

function presentation(s){
  const {post,q,k}=s
  tiers(s)
  display(s,21.892,-5.528,-pi/2)
  display(s,27.81,-2.682,pi)
  // Hinged door, folding stool, AV trolley, small lamps and bottled water.
  post(21.362,-2.398,.071,1.833,.018,2.483,0x9ca7a3)
  for(const m of signs){
    const z=-2.398+.449*m
    post(21.402,z,.058,.875,.015,2.42,0xdde4dd)
    post(21.433,z,.032,.174,1.351,1.937,0xd0d5d1)
    post(21.452,-2.398+m*.119,.027,.044,.936,1.319,metal)
  }
  post(21.385,-2.411,.072,.492,2.622,2.806,0x264c3b)
  const exit=edge(s,[21.431,-1.909],[21.431,-2.937])
  exit.sign(.285,.728,2.635,2.781,'← EXIT','',{fg:'#f4f3e9',font:'700'},.021)
  for(let i=0;i<3;i++){
    post(25.709,-.81-i*.117,.573,.266,.071+i*.043,.657+i*.094,i%2?0x6d272d:0x813233)
    post(25.709,-.973-i*.117,.575,.117,.159+i*.064,.291+i*.054,0x772729)
  }
  post(21.367,-1.088,.111,.144,2.311,2.432,0x982a18)
  column(s,22.551,-2.996,.272,.852,.921,oak,14)
  for(const i of signs)for(const j of signs)
    beam(k,q(22.551+i*.148,-2.996+j*.148,.863),q(22.551+i*.233,-2.996+j*.233,.026),.041,.043,walnut)
  post(22.555,-2.994,.849,.734,.957,1.028,0xf0eada)
  post(21.867,-8.391,.621,.527,.001,1.146,0xede9d8)
  post(22.193,-8.391,.058,.397,.599,.936,frame)
  for(const [x,z,y] of [[21.867,-8.391,1.143],[22.383,-9.003,.024],[22.723,-9.337,.017]]){
    column(s,x,z,.149,y,y+.391,0x7c99bb,10)
    column(s,x,z,.153,y+.382,y+.467,0xa2b4ca,10,.065)
    column(s,x,z,.064,y+.468,y+.49,frame,8)
  }
  post(23.147,-1.361,1.896,.741,.701,.761,milk)
  for(const i of signs)for(const j of signs)post(23.147+i*.867,-1.361+j*.33,.041,.04,.018,.722,milk)
  post(23.03,-1.391,.149,.183,.743,1.123,frame)
  post(23.03,-1.44,.688,.102,.979,1.371,ink)
  post(24.551,-1.115,.641,.773,.037,1.347,frame)
  for(let j=0;j<5;j++)post(24.551,-1.507,.595,.019,.551+j*.153,.629+j*.153,0x24272c)
  const c=room(s,26.253,-2.873)
  c.post(0,0,.396,.54,.076,.183,ink)
  column(c,0,0,.081,.178,.54,ink,9)
  beam(k,c.q(0,-.214,.552),c.q(0,.21,.552),.328,.302,ink,.237,.225)
  for(let j=0;j<14;j++)post(25.937,-10.028,.777,.588,.024+j*.087,.099+j*.087,j%2?walnut:oak)
}

// The two rooms share an exposed black ceiling. The pendant shades in
// the workshop and the pairs of fluorescent tubes above the audience
// use different shadow geometry and distinct light distributions.
function industrial(s,bays3){
  const {post,k,q}=s
  post(34.296,-5.206,26.607,10.443,3.535,3.656,0x2f3237,ink,0,true)
  for(let i=0;i<10;i++){
    const u=21.261+i*2.872
    post(u,-5.228,.288,10.519,3.145,3.613,iron,ink,0,true)
    post(u,-5.228,.332,10.521,3.126,3.19,0x45484c,ink,0,true)
  }
  for(const z of [-.686,-4.893,-9.849]){
    post(34.309,z,26.473,.137,3.041,3.444,iron,ink,0,true)
    post(34.309,z+.091,26.473,.043,3.083,3.142,steel,iron,0,true)
    post(34.309,z-.098,26.473,.057,3.015,3.086,ink,ink,0,true)
  }
  for(const x of [21.692,26.362,30.325,34.185,36.334,42.753,46.405]){
    post(x,-5.127,.515,10.117,3.187,3.463,0x575960,ink,0,true)
    for(const z of [-2.418,-7.321]){
      post(x,z,.526,.549,3.036,3.216,0x777b7d,metal,0,true)
      for(let i=0;i<4;i++){
        const w=.511-i*.101,y=3.043-.018*i
        post(x,z,w,w,y-.019,y,i%2?steel:cement,metal,0,true)
      }
    }
  }
  for(let i=0;i<8;i++)for(const z of [-2.373,-7.507]){
    const x=33.628+1.712*i,h=2.879+(i%2)*.047
    column(s,x,z,.011,h+.104,3.575,ink,5)
    column(s,x,z,.069,h+.137,h+.24,metal,9,.041)
    column(s,x,z,.204,h+.017,h+.151,0xaeafb1,14,.072,false)
    downlight(s,x,z,h+.013,.197,3.327,2.807,.581)
  }
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const u=22.881+i*2.497,z=-1.201-j*2.029
    post(u,z,1.469,.249,2.947,3.065,0x979b9d,metal,0,true)
    for(const m of signs){
      post(u+m*.56,z,.014,.026,3.045,3.571,ink)
      s.diffuser(u,z+m*.052,2.931,1.413,.082,3.921,2.817,.411)
    }
  }
  post(40.29,-10.277,14.216,.436,2.516,3.566,0xd9dedb,ash,0,true)
  post(40.193,-10.007,3.287,.16,2.608,2.709,aluminium)
  s.diffuser(40.165,-9.922,2.59,3.189,.121,4.582,2.467,.661)
  // Directional spot track along the workshop's storage wall.
  for(let j=0;j<8;j++){
    const z=-.937-j*1.166
    beam(k,q(34.649,z,3.073),q(34.54,z,2.897),.083,.079,ink)
    downlight(s,34.523,z,2.896,.067,2.52,2.827,.138)
  }
  for(const x of [22.324,25.831,28.74,34.176,37.127,40.484,43.131,45.553])
    s.diffuser(x,-.517,3.007,1.46,.077,4.108,2.9,.356)
  // Partial roller blinds over the real window openings.
  for(const [i,y] of [[7,1.418],[8,1.985],[9,1.633],[11,2.991],[12,2.059],[13,2.178],[14,2.849]]){
    const u=bays3[i]
    post(u,-.126,1.341,.168,2.977,3.098,metal)
    if(y>2.883)continue
    post(u,-.193,1.294,.022,y,2.984,0x89908c)
    post(u,-.193,1.327,.031,y-.009,y+.029,0xc0c2bc)
    post(u+.598,-.227,.007,.009,.966,2.987,steel)
  }
  // Ceiling projector above the central aisle.
  post(25.124,-4.693,.059,.056,2.742,3.484,metal)
  post(25.124,-4.693,.413,.46,2.652,2.806,ash,ash,0,true)
  post(24.903,-4.618,.061,.112,2.68,2.787,ink)
  k.flush('CIDE · hanging lamps, tracks and blinds')
}

function tallStool(s,u,v,a,back){
  const f=room(s,u,v,a),{k,post,q}=f
  const wood=0xcc955a
  for(const j of signs){
    for(const i of signs){
      const u=.187*i,v=.191*j
      beam(k,q(u,v,.023),q(.136*i,.126*j,.554),.033,.035,back?wood:milk,back?.041:.06,.043)
      post(u,v,.041,.038,.012,.028,iron)
      if(back)beam(k,q(u,v,.132),q(-.129*i,.128*j,.476),.011,.012,ink)
    }
    if(!back)post(j*.176,0,.022,.34,.197,.22,milk)
    post(0,j*.178,.343,.021,.206,.226,back?iron:milk)
  }
  if(back){
    const P=[[.198,.591],[.16,.56],[.089,.549],[-.076,.552],[-.185,.584],[-.214,.621],[-.229,.762],[-.259,.936],[-.277,.994]]
    const at=(j,i)=>q(i*(j===8?.141:j===7?.194:.202),...P[j])
    for(let j=0;j<P.length-1;j++)k.quad(at(j,-1),at(j,1),at(j+1,1),at(j+1,-1),0xf9faf8)
    post(0,-.023,.393,.316,.528,.551,ash)
  }else{
    post(0,0,.357,.335,.51,.556,ash,milk)
    post(0,0,.376,.359,.556,.581,milk)
    post(.019,0,.117,.025,.578,.584,iron)
  }
}
function workIsland(s,x,v,w,d,desk=false){
  const {post,k}=s
  k.span?.(s,'table',x,v,w,d)
  const n=desk?4:3
  for(let i=0;i<=n;i++){
    const z=v+d*(i/n-.5)
    for(const sign of signs)post(x+sign*(w*.5-.067),z,.061,.062,.004,.998-.144,ash,milk)
    post(x,z,w,.051,.776,.856,milk)
    if(!desk)post(x,z,w,.04,.172,.203,grey)
  }
  for(const sign of signs){
    post(x+sign*(w*.5-.03),v,.06,d,.76,.873,milk)
    post(x+sign*w*.244,v,.052,d,.777,.865,ash)
  }
  for(let i=0;i<2;i++){
    const z=v+d*(i*.5-.25)
    post(x,z,w+.038,d*.5-.008,.861,.917,desk?milk:0xccd1cd,desk?milk:0x333138)
    if(!desk)post(x,z,w+.033,d*.5-.015,.917,.92,iron,0x312d32)
  }
  if(!desk){
    post(x,v,.012,d,.915,.924,grey)
    for(const j of signs)for(let i=0;i<8;i++){
      const u=x+j*(w*.5-.047)+Math.sin(i*10+x)*.096
      const z=v-d*.5+.46+i*.771
      const back=x>40?j<0&&i>3:j<0
      tallStool(s,u+j*(back?.174:0),z,j*pi/2+.11*Math.cos(x+i),back)
    }
  }
}

function taskLight(s,u,z,a,c){
  const f=room(s,u,z,a,.922),{q,k,post}=f
  column(f,0,0,.119,.003,.032,ink,14)
  for(const i of signs){
    const v=i*.017
    beam(k,q(0,v,.027),q(-.144,v,.406),.016,.013,iron)
    beam(k,q(-.144,v,.406),q(.196,v,.743),.014,.016,c)
  }
  post(-.144,0,.048,.049,.381,.43,ink)
  beam(k,q(.185,0,.746),q(.299,0,.621),.073,.078,c,.237,.233)
  beam(k,q(.299,0,.621),q(.314,0,.606),.232,.227,0xfff1db)
  s.diffuser(u,z,1.506,.071,.073,1.437,.514,.123)
}

function rack(s,u,z,a,w,rows,seed=1){
  const f=room(s,u,z,a),{post}=f
  f.k.span?.(f,'case',0,0,w,.48)
  const palette=[0xc69465,0xa32d30,0x444856,0x304470,0xe9dec0,0xad9e70,0x477c87,0xf0ece5,0x71432e]
  for(const i of signs)for(const j of signs)
    post(i*(w*.5-.021),.218*j,.031,.031,.022,.116+.34*rows,0x343843)
  for(let r=0;r<=rows;r++){
    const y=.101+r*.34
    post(0,0,w,.476,y-.034,y,0x484a50,0x715343)
    if(r===rows)break
    const n=seed%2===r%2?3:6
    for(let j=0;j<n;j++){
      const x=w*.893*((j+.5)/n-.5),id=(seed*5+j*11+r*4)%9
      const h=.111+.018*((id*3+j+r)%10),width=w*.826/n
      if(id===3&&j===2)continue
      post(x,.013,width,.31,y,y+h,palette[id])
      if(n===3){
        post(x,.014,width+.021,.336,y+h-.012,y+h+.011,palette[(id+3)%9])
        post(x,.172,.103,.014,y+.039,y+.091,milk)
      }else post(x,.172,width*.74,.013,y+h*.632,y+h*.692,0xdacbbc)
    }
  }
}

function tools(s){
  const {post,q,k}=s
  for(let i=0;i<3;i++){
    const x=45.508+(i%2)*.433,z=-4.248-i*1.559
    taskLight(s,x,z,i?2.65:.62,i===0?0xeac20e:0x211e22)
  }
  for(let i=0;i<16;i++){
    const x=46.245-.551*((i*7)%5)/4,z=-1.35-i*.444
    if(i%3===0){
      column(s,x,z,.067,.926,1.113,i%2?iron:0xc77434,8)
      for(let j=0;j<3;j++)beam(k,q(x,z,1.049),q(x+.074*(j-1),z+.043,1.231+j*.043),.011,.019,0x863837)
    }else{
      post(x,z,.327,.241,.925,1.043,i%2?grey:0x47566a)
      post(x,z,.339,.252,1.038,1.059,i%5===1?0xefaa4c:0xe3ded6)
    }
  }
  for(const m of signs){
    beam(k,q(46.858,-7.623+m*.269,.021),q(47.187,-7.623+m*.269,2.027),.037,.052,iron)
    for(let i=0;i<5&&m<0;i++)post(46.91+i*.057,-7.622,.039,.528,.266+i*.352,.315+i*.352,metal)
  }
  post(47.259,-5.361,.031,9.959,.122,2.764,0x9eaeb0)
  for(let j=0;j<8;j++)post(47.231,-.788-j*1.26,.034,.02,.113,2.798,grey)
  for(const [x,z] of [[39.306,-.527],[40.848,-.598]]){
    for(let j=0;j<3;j++)post(x+j*.103,z+j*.049,.112,.347,.024,1.173+j*.078,ink,iron,(j-1)*.057)
  }
  for(let j=0;j<3;j++){
    const t=room(s,38.812-j*.109,-.869)
    for(const m of signs)for(const n of signs)
      beam(k,t.q(m*.157,n*.167,.026),t.q(-m*.139,n*.178,.501),.017,.022,milk)
    t.post(0,0,.203,.391,.471,.508,0x9a1c26)
    t.post(-.11,0,.027,.394,.467,.76,milk)
  }
  rack(s,41.289,-.491,pi,1.083,5,3)
  for(let i=0;i<6;i++){
    const z=-1.173-i*1.483-(i>=3?.935:0)
    rack(s,33.593,z,-pi/2,1.464,4,i+3)
  }
  const b=room(s,34.212,-5.271,-pi/2)
  b.post(0,0,1.811,.071,.701,1.943,metal)
  b.post(0,.037,1.751,.02,.737,1.903,0xebefed)
  b.post(0,.089,1.209,.14,.732,.763,grey)
  for(const i of signs){
    b.post(.845*i,0,.039,.041,.07,.714,metal)
    b.post(.845*i,0,.043,.69,.048,.082,steel)
    for(const j of signs)b.post(.845*i,j*.319,.044,.082,.013,.061,ink)
  }
}

function workshop(s){
  const {post}=s
  // Square central pier visible at opposite ends of the centre aisle.
  post(40.286,-.24,.558,.418,0,3.412,ash)
  post(40.095,-10.01,.176,.115,1.29,1.468,0xbf2924)
  post(40.098,-9.949,.061,.028,1.323,1.441,milk)
  post(40.101,-9.997,.141,.111,2.333,2.469,0x962b1f)
  for(const [x,c] of [[43.636,'▣'],[37.214,'✣']]){
    post(x,-.106,.508,.061,1.939,2.486,ash)
    s.sign([x+.23,-.151],[x-.23,-.151],1.988,2.431,c,'',{fg:'#23272e',font:'600'})
  }
  workIsland(s,36.896,-5.113,4.018,6.509)
  workIsland(s,43.104,-5.113,4.008,6.509)
  workIsland(s,45.937,-5.039,1.183,8.617,true)
  tools(s)
  s.k.flush('CIDE · workshop tables and tools')
}

export function creatorRooms(s,panes,bays3){
  divider(s,panes)
  industrial(s,bays3)
  workshop(s)
  presentation(s)
  rack(s,21.689,-9.465,-pi/2,1.135,5,2)
  s.k.flush('Le Tian · CIDE galleries')
}
