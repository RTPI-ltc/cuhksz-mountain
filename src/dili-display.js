// Exhibit cases at B105 and B102. The plaques and pictures are original
// motifs. The mixed shelf lengths, medal rails and cups follow VR 244/246.
import {edge} from './envelope.js'
import {room,white,picture} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {signs,pi} from './site.js'
import {beam,column} from './spatial.js'

const brass=0xe5b451,copper=0xb9763d,walnut=0x875333,black=0x332523,
  honey=0xdaa465,blond=0xedd3a1,ash=0xc58f54,oak=0x865239

function trophy(s,x,z,h,scale,i){
  const f=room(s,x,z,0,h),{k,q,post}=f,c=i%5?brass:copper
  const w=.194*scale
  post(0,0,w,w,0,.067*scale,black)
  post(0,0,w*.796,w*.796,.065*scale,.118*scale,c)
  post(0,0,w*.736,w*.736,.117*scale,.154*scale,black)
  column(f,0,0,w*.279,.153*scale,.249*scale,c,7,w*.129)
  column(f,0,0,w*.128,.241*scale,.438*scale,c,9,w*.602)
  column(f,0,0,w*.646,.431*scale,.452*scale,0xffcd74,9)
  for(const j of signs){
    const p=(x,y)=>q(x*w*j,0,y*scale)
    beam(k,p(.542,.416),p(.917,.431),w*.098,w*.118,c)
    beam(k,p(.917,.431),p(.799,.362),w*.098,w*.118,c)
    beam(k,p(.799,.362),p(.302,.299),w*.098,w*.118,c)
    if(i%3===1){
      const a=p(.839,.43)
      beam(k,a,q(w*j,.015,.186*scale),.03,.016,j<0?0xb02d2c:0x315282)
    }
  }
}

function snapshots(c,w,h){
  c.fillStyle='#efecda';c.fillRect(0,0,w,h)
  c.fillStyle='#bacbd2';c.fillRect(18,18,w-36,h-36)
  c.fillStyle='#d2ab80';c.fillRect(56,67,w-112,176)
  for(let i=0;i<9;i++){
    c.fillStyle='#f2e8ce';c.fillRect(65+73*i,101,45,122)
    c.fillStyle='#385361';c.fillRect(72+73*i,115,32,67)
  }
  for(let j=0;j<2;j++)for(let i=0;i<13;i++){
    const x=60+i*53+(j?19:0),y=165+j*88+14*Math.cos(8*i)
    c.fillStyle='#382c2d';c.fillRect(x-15,y-13,31,25)
    c.fillStyle='#cfa588';c.fillRect(x-11,y-1,22,21)
    c.fillStyle=['#3d684d','#65455c','#38496f','#f6f3ed','#bd482c'][(i*3+j)%5]
    c.fillRect(x-19,y+20,38,76)
  }
}
function bookcase(e,start,end,count){
  const {l:s}=e,step=(end-start)/count
  e.bar(start,end,.044,2.346,honey,.094,.068)
  for(let i=0;i<=count;i++)e.bar(start+i*step-.022,start+i*step+.022,.051,2.312,blond,.397,.129)
  for(let i=0;i<count;i++){
    const m=start+i*step,M=m+step,c=m+step/2
    for(let j=0;j<5;j++){
      const h=.088+j*.543
      e.bar(m,M,h,h+.037,blond,.424,.132)
      if(j===4)break
      if((i+2*j)%4===0){
        e.bar(m+.151,M-.171,h+.051,h+.483,black,.051,.262)
        picture(e,c-.01,h+.278,step-.381,.337,'Diligentia · student albums',snapshots,.342)
      }else if((i+j)%4===0)trophy(s,c,.318,h+.037,.86,i+j)
      else if((i*3+j)%3===1){
        for(let k=0;k<3;k++){
          const u=m+.109+k*.163
          e.bar(u,u+.141,h+.037,h+.182+k*.054,[0x648396,black,0xb94e3f][(k+i+j)%3],.197,.186)
          e.panel(u+.03,u+.11,h+.076,h+.141,white,.395)
        }
      }else{
        e.bar(m+.084,M-.074,h+.036,h+.071,0xe6bd7d,.311,.182)
        if(i%2)e.bar(m+.168,c,h+.072,h+.201,0x915739,.142,.199)
      }
    }
  }
}

export function displayRoom({s,k,w,d,left,right,rear,doors}){
  const {post,q}=s
  bookcase(left,.199,d-.606,4)
  bookcase(right,.563,d-.507,4)
  const front=edge(s,[w,-.016],[0,-.016])
  bookcase(front,2.021,w-.553,3)
  // A long awards counter at the window. Leave a path at its right end.
  const z=-d+.534
  post(w/2,z,w-1.168,.861,.981,1.052,ash,honey,0,true)
  for(const x of [.619,2.763,w-.622])post(x,z,.087,.814,.02,1.012,honey)
  for(let j=0;j<8;j++){
    const x=.954+j*.543
    trophy(s,x,z-.103,1.051,1.152+.245*Math.sin(j*.628),j)
    for(const i of signs)beam(k,q(x+.055*i,z+.227,1.079),q(x+.119*i,z+.067,1.076),.036,.019,j%3?0xdb4230:0x25478c)
    s.patch(x,z+.251,.144,.093,brass,1.082)
  }
  for(const x of [1.245,2.115,3.747,4.71]){
    const v=z+.667
    post(x,v,.366,.316,.639,.702,blond)
    for(const j of signs)for(const t of signs)post(x+j*.131,v+t*.123,.039,.038,.025,.661,oak)
  }
  // The blue and white college emblem is suggested by a separate drawn
  // motif on the transom. Keep the actual windows open either side.
  const mid=w/2
  rear.bar(mid-.563,mid+.563,1.974,2.843,white,.129,.082)
  const p=(a,r)=>s.q(mid+r*Math.cos(a),-d+.229,2.414+r*Math.sin(a))
  for(let j=0;j<28;j++){
    const a=2*pi*j/28,b=2*pi*(j+1)/28
    k.triangle(p(0,0),p(a,.408),p(b,.408),0x265895)
  }
  for(let j=0;j<4;j++){
    const a=j*pi/2
    const P=t=>s.q(mid+(.041+.316*t)*Math.cos(a+1.61*t),-d+.239,2.414+(.041+.316*t)*Math.sin(a+1.61*t))
    for(let i=0;i<9;i++)beam(k,P(i/9),P((i+1)/9),.036,.019,white)
  }
  post(2.611,-2.188,2.995,1.004,.934,.993,honey,blond,0,true)
  for(const u of [1.172,4.024])post(u,-2.188,.095,.967,.021,.969,ash)
  for(let i=0;i<6;i++){
    const x=1.391+.487*i
    post(x,-2.29,.414,.552,.991,1.004,i%3?0xfefbee:0xc29184)
    for(let j=0;j<3;j++)post(x-.046+j*.058,-2.29,.012,.42,1.006,1.01,0x544341)
  }
  for(const x of [1.531,2.236,2.942,3.661])chair(s,x,-1.503,0,0xbda481,true)
  k.passage('Diligentia B105 · trophies',q(doors[0],-1.277),q(4.718,-3.233),q(2.882,-3.236),q(2.915,-4.264))
}

function monitor(e,x,y,w){
  const r=w/2
  e.bar(x-r,x+r,y-w*.287,y+w*.287,0x18191d,.106,.096)
  e.panel(x-r+.027,x+r-.027,y-.267*w,y+.267*w,0x2a2b31,.214)
  e.panel(x-.025,x+.025,y-.275*w,y-.267*w,0xf2efdf,.221)
}
export function boardroom({s,k,w,d,left,rear,right,doors}){
  const {post,q}=s
  const inside=edge(s,[w,-.044],[0,-.044])
  inside.panel(.019,w-2.039,.054,2.94,'maple',.056)
  left.panel(.082,d-.07,.04,2.964,0x885339,.107)
  monitor(inside,3.228,1.616,1.433)
  rear.bar(w*.512-.277,w*.512+.277,.731,2.54,walnut,.192,-.117)
  monitor(rear,w*.512,1.647,1.344)
  // Glazed display case immediately on the left of the brown doors.
  const c=edge(s,[w,-.064],[0,-.064])
  c.bar(w-4.67,w-2.086,.117,2.686,black,.066,.123)
  for(const h of [.131,.911,1.677,2.516]){
    c.bar(w-4.68,w-2.086,h,h+.073,walnut,.44,.129)
    for(let j=0;j<4;j++){
      if(h>2.5)continue
      const x=w-4.329+j*.619
      if(j===1&&h<1)c.bar(x-.214,x+.21,h+.071,h+.341,blond,.173,.221)
      else trophy(c.l,x,.389,h+.073,.816+h*.26,j+Math.round(3*h))
    }
  }
  for(const x of [w-4.633,w-2.129])c.bar(x-.047,x+.053,.092,2.64,walnut,.416,.163)
  c.bar(w-4.63,w-2.131,2.581,2.873,blond,.099,.492)
  c.sign(w-4.573,w-2.222,2.621,2.808,'学勤书院','',{fg:'#82502b'},.622)
  const z=-d*.489
  post(w*.5+.32,z,8.68,1.643,.729,.816,walnut,0x694831,0,true)
  for(let i=0;i<3;i++)post(3.414+3.036*i,z,.175,1.379,.017,.749,black)
  for(const i of signs){
    for(let j=0;j<10;j++){
      const x=2.592+j*.829
      chair(s,x,z+i*1.137,i<0?pi:0,0x252932)
      post(x,z+i*.525,.187,.313,.817,.824,0x9d8063)
    }
    for(let j=0;j<4;j++)post(2.897+j*2.206,z+.167*i,.31,.118,.816,.834,0x292322)
    post(w*.5+.116,z+i*.435,8.96,.711,2.648,2.877,white,white,0,true)
    s.diffuser(w*.5+.116,z+i*.431,2.631,8.911,.596,3.61,2.583,.61)
  }
  post(w/2,-d+.33,w-.29,.505,.052,.48,walnut)
  post(w/2,-d+.158,w-.29,.161,.461,.883,0xa7643d)
  right.bar(.729,d-.732,.741,2.542,black,.205,.019)
  right.panel(.812,d-.816,.814,2.465,0xe2ddce,.236)
  for(let j=0;j<8;j++){
    const x=.784+j*1.496
    const h=rear.l
    h.post(x,.094,.126,.131,2.211,2.402,0xb93326)
    h.post(x,.091,.028,.031,2.034,2.225,0xba3025)
  }
  k.passage('Diligentia B102 · board table',q(doors[0],-1.195),q(1.256,z),q(1.256,z-1.394))
}
