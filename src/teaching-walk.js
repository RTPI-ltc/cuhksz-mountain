// Along the timber arcade, the stairs are visible through the screen.
// Positions tied to the bays in the published Phase I first/second plans
// and VR 46/48/54/56. Each intermediate landing is a real horizontal slab.
import {site,lowerGrid,pi,signs} from './site.js'
import {columnWrap} from './gallery-art.js'
import {pierced} from './slab.js'
import {edge,milk,metal} from './envelope.js'
import {beam,column} from './spatial.js'

const deep=0x36343a,porcelain=0xd2cec2,copper=0xbf7243

// Both the railing and stringer follow the two ramps, with a flat guard
// around the half landing. The edge strips stay clear of the stair nosings.
export function ironStair(s,x,z,y,h,length,w,yaw=0,wood=false){
  const {k}=s
  const f=site(k,[...s.p(x,z),s.angle+yaw],s.y(x,z)+y)
  const {q,post}=f
  const n=Math.ceil(h/.355),half=h*.5,run=(length-1.62)*.5
  const tread=run/n,rise=half/n,R=w*.5
  const stops=[]
  for(let j=0;j<2;j++){
    const b=j*half,u=j*(run+1.62)
    if(j)post(u-.81,0,1.629,w,b-.332,b,0xbbb9b0,wood?0xb19171:0xc9c6bf,0,true)
    for(let i=0;i<n;i++){
      const v=u+tread*(i+.5),a=b+(i+1)*rise
      post(v,0,tread+.008,w,a-rise-.067,a,wood?0x957251:0xb5b2a8,wood?0xc3a584:0xcecdc5)
      post(v-tread*.43,0,.034,w-.039,a-.016,a+.011,0x676257)
    }
    stops.push(q(u+.02,0,b+rise),q(u+run-.023,0,b+half))
    beam(k,q(u,0,b-.128),q(u+run,0,b+half-.128),w-.019,.318,0xc4c4c1)
  }
  for(const [a,b,t,T] of [[0,run,0,half],[run,run+1.62,half,half],[run+1.62,length,half,h]]){
    for(const m of signs){
      const v=m*(R-.031)
      beam(k,q(a,v,t-.026),q(b,v,T-.026),.131,.456,porcelain)
      beam(k,q(a,v,t+1.139),q(b,v,T+1.139),.061,.066,deep)
      const n=Math.round((b-a)/.138)
      for(let j=0;j<=n;j++){
        const h=t+(T-t)*j/n
        post(a+(b-a)*j/n,v,j%9?.024:.039,.039,h+.124,h+1.151,deep)
      }
    }
  }
  k.passage('Stair',...stops)
}

function transverse(s,x,u,v,lo,hi){
  if(hi-lo<.03)return
  const z=v+(hi+lo)/2
  s.post(x,z,.308,hi-lo,4.114,4.621,0xb9b7ae,porcelain,0,true)
  // Conduits, brackets and light cans under the arcade.
  if(hi-lo>2.42){
    s.post(x+u*.41,z,.097,.146,4.394,4.627,0xc2c0b0)
    s.diffuser(x+u*.41,z,4.376,.087,.102,6.172,4.265,.248)
    s.post(x+u*.41,z,.093,.112,4.376,4.416,0xfbf4d7,0xfff7ed,0,true)
  }
}

function steppedBay(s,left,right,v,X){
  const {post}=s,depth=9.35,h=15.34
  const x=(left+right)*.5,w=right-left
  const tea=left===381,cut=[400.787,409.061,v-.1,v+3.966]
  const w1=2.289,a=1.567,b=4.474,run=10.54
  // The opening continues to the edge of the flight. A deep beam through
  // the well looks fine from above but blocks headroom when walking up.
  for(const top of [5.08,10.08,h]){
    const z=top===5.08?a:b
    const holes=top===h?[]:[[top===5.08?X-.035:X+.008,top===5.08?X+run-.008:X+run+.035,v+z-1.197,v+z+1.197]]
    if(tea&&top!==h)holes.push(cut)
    pierced(s,x,v+depth/2,w,depth,top-.462,top,porcelain,milk,holes)
    for(const [l,r] of tea&&top!==h?[[left,cut[0]],[cut[1],right]]:[[left,right]])
      post((l+r)/2,v+.104,r-l,.272,top-.681,top-.422,0xb7b2a7,0xb2ada7,0,true)
  }
  // Open balusters above the low toe board on the main facade.
  for(const y of [5.08,10.08]){
    // The slats continue in front of a small light well across the tea
    // shop stairs. The upper railing follows the three sides of the cut.
    if(tea){
      const x=cut[0]-.065,X=cut[1]+.055,z=cut[3]+.062
      s.rail([x,v+.302],[x,z],y,1.15,deep)
      s.rail([x,z],[X,z],y,1.15,deep)
      s.rail([X,z],[X,v+.302],y,1.15,deep)
    }
    for(const [l,r] of tea?[[left,cut[0]],[cut[1],right]]:[[left,right]]){
      const m=(l+r)*.5
      post(m,v+.289,r-l,.111,y,y+.192,0x9f9c95)
      post(m,v+.302,r-l,.091,y+1.081,y+1.163,0x413a39)
      const n=Math.round((r-l)/.261)
      for(let i=0;i<n;i++)s.panel([l+(i+.5)*(r-l)/n,v+.298],[l+(i+.5)*(r-l)/n+.036,v+.298],y+.189,y+1.094,deep)
    }
  }
  for(const d of [3.016,5.954,8.61]){
    for(const [l,r] of tea&&d<4?[[left,cut[0]],[cut[1],right]]:[[left,right]])
      post((l+r)*.5,v+d,r-l,.226,4.151,4.651,porcelain,milk,0,true)
  }
  for(const d of [5.593,5.785,7.667]){
    post(x,v+d,w,.087,3.922,4.019,0xc5c1bb,porcelain,0,true)
  }
  const n=Math.round(w/7.817)
  for(let j=0;j<n;j++){
    let u=left+(j+.5)*w/n
    if(left===449&&j===5)u=495.706
    if(tea&&j===3)u=411.821
    if(tea&&j===5)u=424.373
    if(left===519&&j===3)u=548.066
    const inside=u>=X-.284&&u<X+run+.291
    transverse(s,u,w/n,v,inside?2.818:.239,depth)
    const z=v+(inside?4.014:1.163)
    post(u,z,.716,.717,-.349,inside?4.56:h-.073,milk)
    post(u,z,.746,.745,.08,.473,0xa39e95)
    // Stay on the strip of slab between the two openings, directly over
    // the longitudinal beam. Leave both stair flights clear.
    if(inside)post(u,v+3.019,.719,.406,5.048,h-.079,milk)
    columnWrap(s,u,z,j%2?1:-1,j%4===2?4:1,.538,3.946)
    if(j%2)column(s,u-.488,z-.109,.073,.198,4.413,0xb2b1ab,6)
    post(u,v+6.671,.082,2.438,3.861,3.93,0x636566)
    for(const d of [5.527,7.785])post(u,v+d,.032,.034,3.889,4.542,metal)
  }
  ironStair(s,X,v+a,.213,4.87,run,w1,0,true)
  ironStair(s,X+run,v+b,5.08,5,run,w1,pi,true)
  for(const [u,z,y,sign] of [[X,v+a,5.08,1],[X+run,v+b,10.08,-1]]){
    s.rail([u-.162*sign,z-1.235],[u-.162*sign,z+1.239],y,1.089,deep,.935)
    for(const m of signs){
      const Z=z+m*1.244
      // Cover the low side of the opening only. The top remains a landing.
      s.rail([u-.147*sign,Z],[u+sign*(run-1.754),Z],y,1.021,deep,1.32)
    }
  }
  // Panel behind glass office boxes, with its own ribbon windows.
  const back=edge(s,[right,v+9.453],[left,v+9.453])
  const lim=left===345?[.53,35.21]:left===381?[1.29,37.31]:left===449?[.89,37.84]:[.41,20.97]
  back.bar(lim[0],lim[1],5.032,15.383,0xd6c6ad,.277,-.342)
  back.curtain(5.473,14.939,2,1.453,{d:.107,left:lim[0]+.44,right:lim[1]-.399,trim:metal,band:.971})
}

function awning(s,a,b,v){
  const {k,q}=s,n=Math.round((b-a)/.281)
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n
    k.quad(q(x,v-.24,5.006),q(x+.141,v-.24,5.006),q(x+.141,v-3.07,4.312),q(x,v-3.07,4.312),i%4===0?0xd79d71:0xb67a4e)
  }
  for(let j=0;j<5;j++){
    const x=a+(b-a)*j/4
    beam(k,q(x,v,4.942),q(x,v-3.14,4.201),.137,.153,deep)
    beam(k,q(x,v,6.346),q(x,v-2.89,4.266),.057,.069,deep)
  }
}

export function bays(s,left,right,v,X,fins,plantedRoof){
  steppedBay(s,left,right,v,X)
  const {post}=s
  const break1=({345:366,381:409.86,449:477.39,519:551.342})[left]
  const strips=left===381?[[left,400.787,5.163],[400.787,break1,3.198],[break1,right,3.407]]:
    [[left,break1,5.163],[break1,right,3.407]]
  for(const [a,b,lo] of strips){
    const wall=edge(s,[b,v],[a,v])
    fins(wall,lo,15.672,.046,copper,lo===3.198?.36:.487,.443)
  }
  if(left===345){
    // The blue line of lettering runs directly across the bronze fins
    // and stops short of the glass corner. See views 17 and 20.
    const mark=edge(s,[378.094,v-.602],[345.083,v-.602])
    mark.bar(0,mark.w,11.155,12.972,0x4568a7,.047,.019)
    mark.sign(.176,mark.w-.21,11.293,12.81,
      'To Combine Tradition with Modernity    To Bring Together China and the West','',
      {bg:'#436da4',fg:'#e6ecfa',font:'600'},.098)
  }
  if(left===449){
    awning(s,464.81,477.11,v)
    const face=edge(s,[481.317,v-.601],[448.916,v-.601])
    face.bar(.008,face.w-.014,13.405,15.283,0x573461,.047)
    face.sign(.048,face.w-.046,13.469,15.052,'博 文 約 禮　　香 港 中 文 大 學 （ 深 圳 ）','',
      {serif:true,fg:'#f5f0f3',bg:'#502f59'},.084)
    for(let j=0;j<69;j++)face.panel(j*.469,j*.469+.241,15.014,15.289,0xab7085,.109)
  }
  if(left===381){
    const x=393.83
    // Three small risers join the higher transverse walkway to the balcony.
    for(let i=0;i<3;i++){
      post(x,v+.471-i*.291,6.426,.315,4.909,5.279+.201*i,porcelain)
    }
  }
  plantedRoof(s,(left+right)*.5,v+4.675,right-left,9.35,15.34)
}

export function teachingCap(s,x,z,w,d,y,idx){
  const {k}=s
  // White fascia, deep slate overhang and full-height glazing on the long
  // face. The returns have a single narrow band of opening sashes in zinc.
  const {post}=s
  const g=0x343743
  post(x,z,w,d,y,y+6.57,g,0x83867f,0,true)
  s.patch(x,z,w-.14,d-.151,'roof',y+6.594)
  for(let j=0;j<4;j++){
    const p=[[-1,1],[1,1],[1,-1],[-1,-1],[-1,1]]
    const rel=([u,v])=>[x+w*u*.5,z+d*v*.5]
    const e=edge(s,rel(p[j]),rel(p[j+1]))
    const short=j%2===1,n=Math.round(e.w/(short?.866:1.317)),u=e.w/n
    const slab=0x565761
    const tint=[0xb9dbf7,0xb7e6fa,0xaccafa][idx]
    e.bar(0,e.w,y,y+.993,slab,.164,-.069)
    e.panel(.011,e.w-.017,y+.06,y+.92,'zinc',.111,0x727682)
    e.panel(.01,e.w-.016,y+.98,y+6.58,'zinc',.039,0x989caa)
    e.bar(-.047,e.w+.047,y+6.465,y+6.719,g,.244,-.101)
    e.bar(0,e.w,y+1.051,y+1.109,g,.147,-.019)
    for(let i=0;i<n;i++){
      const X=i*u
      const b=y+1.136,Y=y+3.265,Z=y+6.463
      e.pane(X,X+u,b,Y,i%4?tint:0xc9e2ed,.097)
      if(!short)e.pane(X,X+u,Y,Z,i%3?tint:0xacdaea,.104)
      e.panel(X+.007,X+.06,short?b:y+.107,Z,g,.158)
      e.panel(X,X+u,Y-.031,Y+.031,g,.164)
      if(!short&&i%5===1){
        e.panel(X+.042,X+u-.04,b+.64,b+.714,g,.174)
        if((i+idx)%3){
          e.bar(X+.048,X+u-.041,b+.64,b+.704,g,.291,.124)
          for(const xx of [X+.073,X+u-.07])beam(k,e.l.q(xx,.132,Y),e.l.q(xx,.404,b+.674),.052,.057,g)
        }
      }
      if(short)e.panel(X,X+.043,Y,Z,metal,.136)
    }
  }
  for(let j=0;j<11;j++){
    const X=x+w*(j/11-.5)
    post(X,z,.022,d-.14,y-.027,y+.029,0x242834,g,0,true)
  }
}
