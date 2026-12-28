// Irregular cubbies at the C105 door, viewed from inside. In the tour
// the lower two shelves are empty. The upper shelves are not a bookcase.
import {room} from './community-rooms.js'
import {pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {squish} from './dili-common.js'

function figure(s,x,y){
  const {post,k,q}=s
  const green=0x59786e,red=0xb2422c
  for(const j of signs){
    const u=x+j*.046
    post(u,.071,.052,.071,y,y+.033,green)
    post(u,.061,.037,.052,y+.026,y+.112,0xcab991)
    beam(k,q(u,.059,y+.201),q(x+.103*j,.101,y+.133+j*.045),.043,.038,green)
    squish(s,x+.099*j,.104,y+.141+j*.045,.049,.063,.047,red)
  }
  column(s,x,.062,.073,y+.088,y+.19,0xdcd8b7,8,.057)
  post(x,.127,.071,.017,y+.118,y+.19,green)
  squish(s,x,.073,y+.245,.129,.135,.126,0xd9be88)
  for(const j of signs)post(x+j*.027,.136,.011,.013,y+.239,y+.257,0x442619)
  column(s,x,.061,.086,y+.272,y+.303,green,10,.069)
  post(x-.077,.061,.041,.047,y+.268,y+.322,0xa33821)
}
function framed(s,x,y,w,h){
  const {post}=s
  post(x,.074,w,.045,y,y+h,0x43261c)
  post(x,.1,w-.027,.01,y+.015,y+h-.016,0xdbc695)
  post(x,.109,w-.049,.01,y+.024,y+h-.025,0x52372c)
  if(w>.2){
    for(let i=0;i<4;i++){
      const u=x+(i-1.5)*.049
      post(u,.116,.026,.009,y+.05,y+.129,i%2?0xc29a68:0xe4cf94)
      column(s,u,.116,.014,y+.129,y+.152,0xd2ae6c,6)
    }
  }else{
    post(x,.117,.092,.006,y+.035,y+.117,0xfad7ad)
    squish(s,x,.121,y+.079,.071,.012,.054,0x983c27)
  }
}
function barrel(s,x,y){
  for(const [a,b,r,R] of [[0,.036,.075,.089],[.036,.189,.089,.095],[.189,.232,.095,.078],[.232,.243,.079,.077]]){
    column(s,x,.064,r,y+a,y+b,0xe0b767,14,R)
  }
  for(const j of [.031,.193,.232])column(s,x,.064,j>.21?.083:.097,y+j-.006,y+j+.008,0x8b4f2c,14)
  s.post(x,.159,.088,.016,y+.044,y+.184,0x9e2f1b)
  for(let i=0;i<3;i++)s.post(x,.17,.054,.011,y+.055+i*.042,y+.079+i*.042,0xf5c25d)
}
function bouquet(s,x,y){
  column(s,x,.023,.068,y,y+.099,0xb13823,10,.092)
  for(let j=0;j<9;j++){
    const a=j*2.4,u=x+.123*Math.sin(a),z=.029+.089*Math.cos(a),top=y+.149+.091*Math.cos(j*.63)
    beam(s.k,s.q(x,.026,y+.06),s.q(u,z,top),.009,.008,0x527035)
    squish(s,u,z,top,.064,.071,.052,[0xb73f24,0xaf1513,0xd26d40,0x66723b][j%4])
  }
}
export function craftShelves(f){
  const s=room(f,4.304,-.362,pi),{post}=s
  const wood=0xe1b878,Y=i=>.182+i*.3988
  post(0,-.193,2.91,.043,.126,2.17,0xd3aa6e)
  for(const j of signs)post(j*1.439,0,.033,.428,.126,2.176,wood)
  for(let m=0;m<=5;m++)post(0,0,2.899,.426,Y(m)-.029,Y(m),wood)
  post(0,0,2.91,.393,.126,.159,wood)
  for(const [i,pts] of [[0,[0,.724,-.724]],[1,[0]],[2,[-.731,0,.718]],
    [3,[-1.02,-.389,.018,.711,1.084]],[4,[-.696,0,.378,.709]]]){
    for(const x of pts)post(x,0,.026,.416,Y(i),Y(i+1),wood)
  }
  figure(s,1.132,Y(4))
  barrel(s,1.098,Y(2))
  framed(s,1.26,Y(3),.137,.152)
  framed(s,.393,Y(2),.281,.169)
  bouquet(s,.283,Y(3))
  column(s,.62,.023,.054,Y(4),Y(4)+.118,0xa81919,10,.064)
  column(s,.62,.023,.062,Y(4)+.118,Y(4)+.17,0xc02923,10,.032)
  column(s,.62,.023,.032,Y(4)+.17,Y(4)+.204,0xa52820,10)
  bouquet(s,-.856,Y(2))
  framed(s,-.157,Y(3),.161,.151)
  for(let j=0;j<3;j++)squish(s,.578+j*.048,.121,Y(3)+.031,.044,.051,.058,0xc79040)
}

export function fabric(s,x,z){
  const {q}=s
  const nap=s.k.art.illustration('Minerva · teal damask',624,240,(c,w,h)=>{
    c.fillStyle='#094841';c.fillRect(0,0,w,h)
    // The sheen is irregular and changes direction across the two tables.
    let state=677
    const rand=()=>((state=state*16807%2147483647)/2147483647)
    for(let j=0;j<9200;j++){
      const u=rand()*w,v=rand()*h,r=rand()
      c.fillStyle=j%2?'#25635e79':'#07202142'
      c.beginPath();c.ellipse(u,v,1+r*4,.94,r*3,0,2*pi);c.fill()
    }
    for(let j=0;j<w;j+=5){
      c.fillStyle=j%3?'#40856f15':'#61a48a1e'
      c.fillRect(j,0,2,h)
    }
    c.fillStyle='#051e2559';c.fillRect(0,h/2,624,1)
  })
  nap([q(x-1.556,z+.6,.774),q(x+1.556,z+.6,.774),q(x+1.556,z-.6,.774),q(x-1.556,z-.6,.774)])
  for(const j of signs){
    const p=(i,y)=>q(x+j*1.556*i,z+j*.608,y)
    nap([p(-1,.218),p(1,.218),p(1,.768),p(-1,.768)],0xd2dbdf)
    const a=(i,y)=>q(x+j*1.569,z-j*.592*i,y)
    nap([a(-1,.216),a(1,.216),a(1,.767),a(-1,.767)],0xbed1cf)
  }
}
