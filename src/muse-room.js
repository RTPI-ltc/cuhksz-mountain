// Floor-to-ceiling detail of Muse College's main refectory. Measurements
// are relative to the interior panorama and not construction dimensions.
import * as T from 'three'
import {room} from './community-rooms.js'
import {edge,metal,frame,milk} from './envelope.js'
import {rowTable,greens} from './muse-furniture.js'
import {mealTable,leafyDivider,dinerSeat,roundDining} from './hall-furniture.js'
import {beam,column} from './spatial.js'
import {aircon} from './food-hall.js'
import {pi,signs,arc} from './site.js'
import {hallKitchen} from './muse-kitchen.js'
import {lunaEye} from './muse-menu.js'
const white=0xf7f6ef,cream=0xf0edda,almond=0xdec18b,grey=0xdedccc
const warm=0xfffce8,dark=0x3f413b,green=0xb4d675
const colours=[0x143d8e,0x171921,0x295c9d,0xc02c32,0x242b37,0xe1e4df,0x3260ad,0x849852]
function cupChair(s,x,z,a,red){
  const {k}=s,p=(u,v,h)=>s.q(...k.point(x,z,u,v,a),h)
  for(const i of signs)for(const j of signs){
    beam(k,p(i*.194,j*.192,.008),p(i*.115,j*.114,.459),.041,.04,0xb38953,.048,.047)
    beam(k,p(i*.169,j*.165,.107),p(-i*.123,-j*.123,.365),.012,.012,dark)
  }
  column(s,x,z,.218,.409,.457,red,10,.239)
  // Red wraparound shells have an oval opening above the seat, wooden
  // legs, and a rolled crease across the upper rim.
  const rim=(j,r,y,d=0)=>{
    const t=(j-6)*.292
    return p((r+d)*Math.sin(t),(r+d)*Math.cos(t),y-.016*Math.abs(j-6))
  }
  for(let j=0;j<12;j++){
    const L=rim(j,.241,.656),R=rim(j+1,.241,.656)
    const U=rim(j,.271,.834),V=rim(j+1,.271,.834)
    k.quad(L,R,V,U,red)
    k.quad(U,V,rim(j+1,.271,.827,-.022),rim(j,.271,.827,-.022),0xbc2724)
    if(j<4||j>=8)k.quad(rim(j,.223,.454),rim(j+1,.223,.454),R,L,red)
  }
  dinerSeat(s,x,z,a,'rice',.484,.773)
}
function round(s,x,z,i){
  if(i>6)return roundDining(s,x,z,i%3?0xda2b20:0xe54028,.13*i,'rice')
  const {k}=s
  k.span?.(s,'round',x,z,1.755,1.755,0)
  s.base(arc(x,z,.682,.682,0,2*pi,19),.72,.773,0xb8874b,almond,true)
  column(s,x,z,.083,.011,.724,0x343638,8)
  column(s,x,z,.376,.013,.049,metal,10)
  s.post(x,z,.197,.115,.774,.874,0xeac177,cream)
  for(let j=0;j<4;j++){
    const a=.194*i+j*pi*.5+.076
    cupChair(s,x-.927*Math.sin(a),z+.927*Math.cos(a),a+.071*Math.sin(j*6+x),j===0&&i%3===1?0xf4eddd:0xd32a21)
  }
}

function tables(s){
  const {post,patch,k}=s
  // A clear opening through the divider faces the window-side round tables.
  let i=0
  for(const x of [-4.362,-7.68,-11.103,-14.54,-17.843]){
    for(const z of [-1.613,1.863,5.165])if(x<-5||z<4)round(s,x,z,i++)
  }
  function trough(x,z,w,a=0){
    const f=room(s,x,z,a)
    leafyDivider(f,0,0,w,.389,'maple')
    greens(f,w)
    for(let i=0;i<w*3;i++){
      const x=-w/2+(i+.5)/3
      for(const j of signs){
        const y=1.142+.079*Math.sin(x*14)
        const p=f.q(x,j*.038,1.113)
        k.quad(p,f.q(x+.061,j*.056,1.107),f.q(x+.149,j*.248,y),f.q(x+.037,j*.179,y+.058),
          i%2?0x486e31:0x2f603a)
      }
    }
  }
  for(const [z,w] of [[-1.725,2.391],[2,2.341]])trough(-1.721,z,w,pi/2)
  trough(2.54,3.297,8.812)
  for(const x of [16.19,26.235,33.872]){
    trough(x,3.081,x<27?8.531:5.217)
  }
  for(const [i,x] of [-.057,2.471,5.584,11.964,15.004,18.311,21.372,24.351,27.379,30.461,33.467,36.406].entries()){
    for(const j of signs){
      if(i)rowTable(s,x,1.674*j,i,(i+j+3)%3===0)
      else if(j>0)rowTable(s,-.189,1.878,i,true)
      else rowTable(s,-.071,-1.697,i,false)
    }
  }
  for(const x of [11.866,15.021,18.211,21.332,24.461,27.552,30.689,33.856,36.466]){
    mealTable(s,x,6.238,colours,cream,pi/2,3)
  }
  // Warm ash screens along the second seating strip.
  for(let j=0;j<5;j++){
    const x=11.765+j*5.39
    post(x,8.202,.188,.466,.018,3.211,almond)
    post(x+2.654,8.18,5.352,.168,2.457,2.718,almond)
    patch(x+2.71,8.038,4.928,.128,0xffefb9,2.398)
  }
  k.flush('Luna Marina · two chair profiles and planted table dividers')
}


function ceiling(s){
  const {k,post}=s,bulbs=[],sticks=[]
  function globe(x,z,h){
    post(x,z,.014,.014,h+.13,3.32,0x46433f)
    column(s,x,z,.051,h+.116,h+.186,metal,7)
    column(s,x,z,.029,3.269,3.314,metal,8,.076)
    bulbs.push([x,z,h])
  }
  function diffuser(x,z){
    column(s,x,z,.073,2.887,3.221,white,8)
    for(let j=0;j<3;j++){
      const y=2.814+j*.045,r=.094+j*.057
      column(s,x,z,r,y,y+.044,0xe6e6da,10,r*.652,true)
      column(s,x,z,r*.663,y-.03,y,0x989891,8,r*.608,true)
    }
  }
  for(const z of [-6.18,-2.73,2.55,6.866]){
    post(8.76,z,57.76,.336,3.057,3.355,grey,cream,0,true)
    post(8.76,z+.437,57.71,.063,3.062,3.127,milk,grey,0,true)
    post(8.76,z+.547,57.71,.038,3.062,3.103,metal,milk,0,true)
    for(let i=0;i<18;i++){
      const x=-19.046+i*3.226
      post(x,z+.482,.051,.451,3.02,3.074,0x838379,metal,0,true)
      if(i%2===0)diffuser(x+.908,z-.361)
    }
  }
  for(let j=0;j<12;j++){
    const x=-18.394+j*4.886
    // Rigid ducts spanning the main drum. Short seams read as the
    // metal joints in the panorama, not the deeper structural beams.
    post(x,-.481,.513,16.911,2.876,3.235,grey,grey,0,true)
    post(x-.693,.211,.069,15.993,3.01,3.064,milk,milk,0,true)
    for(let i=0;i<6;i++)post(x,-7.922+i*2.729,.548,.045,2.856,3.148,0xc7c7ba,grey,0,true)
    for(let i=0;i<3;i++){
      const z=-4.569+i*4.333
      if(i!==1)aircon(s,x+1.09,z,2.939)
      const u=x+.16
      post(u,z,.101,3.757,2.741,2.824,grey,milk,0,true)
      for(const v of signs)post(u,z+v*1.578,.011,.011,2.82,2.94,metal)
      sticks.push([u,z])
      s.diffuser(u,z,2.704,.132,3.71,4.683,2.633,1.357)
      if((i===1||j%2===0)&&!(j===3&&i===1))globe(x+2.366,z+.368,i===1?2.427:2.594)
    }
  }
  // The central aisle has an exposed grid. The lower lights and return
  // vents share the same spacing on either side of the camera.
  // The camera lies between two white pendants, directly beneath
  // the third. A short neck on the duct feeds the square ceiling grille.
  globe(1.204,.145,2.177)
  globe(-1.334,.164,2.146)
  globe(-.112,.271,2.119)
  post(-.079,.029,1.592,.436,2.818,3.236,grey,milk,0,true)
  post(-.409,.024,.468,.476,2.747,2.862,0xe0ddcb,milk,0,true)
  post(-.409,.024,.385,.391,2.732,2.76,0x66635a,milk,0,true)
  for(let i=0;i<4;i++){
    const r=.196-i*.045,lo=2.684+i*.008
    for(const j of signs){
      post(-.409+j*r,.024,.028,r*2+.028,lo,2.74,white,cream,0,true)
      post(-.409,.024+j*r,r*2-.028,.028,lo,2.74,white,cream,0,true)
    }
  }
  post(-.409,.024,.065,.065,2.716,2.744,milk,cream,0,true)
  for(const x of [-1.093,.874]){
    post(x,0,.302,3.913,2.847,3.225,0xd7d4c4,white,0,true)
    for(const z of [-1.4,-.621,.235,1.22]){
      post(x,z,.325,.03,2.831,3.231,0xb1b0a1,milk,0,true)
      post(x+.304,z,.078,.079,2.901,3.325,0x9e9b88)
    }
  }
  for(const z of [-.266,.713]){
    post(-.093,z,2.928,.021,2.911,2.946,0x8d8b7c)
    post(-.081,z+.038,2.934,.017,2.919,2.984,white)
  }
  for(const z of [-.969,.498])post(.99,z,.011,.011,2.79,3.31,0x645f53)
  post(.99,-.233,.138,1.735,2.754,2.813,white)
  diffuser(-.482,-1.528)
  diffuser(-.392,1.934)
  for(const j of signs){
    for(const x of [-1.463,1.31]){
      const z=j*1.853
      aircon(s,x,z,2.638)
      post(x,z,.946,.859,2.706,3.088,0xc6c5b4,grey,0,true)
      for(const u of signs)for(const v of signs){
        post(x+u*.423,z+v*.391,.014,.014,2.684,3.316,0x666764)
      }
      column(s,x+.23,z+j*.719,.166,2.914,3.321,0xb8b9a7,8)
      if(x>0)diffuser(x+.422,j*.737)
    }
    for(let i=0;i<3;i++){
      const z=j*(.717+i*1.493),h=2.944+i*.042
      post(.339,z,13.829,.046,h,h+.048,0xb0ae99,cream,0,true)
      post(.339,z+j*.104,13.819,.028,h+.02,h+.052,0x797970,metal,0,true)
      for(let n=0;n<9;n++){
        const x=-5.373+1.393*n
        post(x,z,.032,.39,h-.022,h+.023,metal,milk,0,true)
        post(x,z-.147,.01,.01,h,3.317,0x62655d)
      }
    }
  }
  for(let i=0;i<7;i++){
    const x=-5.837+i*1.554,z=i%2?2.541:-2.613
    post(x,.014,.046,11.919,2.858,2.916,0x817f70,grey,0,true)
    post(x+.101,.014,.031,11.919,2.87,2.906,0xcac7b4,milk,0,true)
    for(const j of signs){
      post(x,j*1.136,.015,.014,2.896,3.3,0x53564b)
      post(x,j*.475,.196,.097,2.831,2.949,0xbfbda8)
      column(s,x,j*.475,.071,2.797,2.844,0xedeede,8,.058,true)
    }
    post(x,z,.221,6.031,3.101,3.33,grey,grey,0,true)
  }
  for(const x of [-2.646,1.774,6.287]){
    // The run turns above the dessert alcove, clear of the hanging sign.
    const short=x<0
    post(x,short?-1.596:0,.45,short?11.485:14.677,2.63,2.898,0xd6d9c5,white,0,true)
    for(let i=-5;i<=(short?3:5);i++){
      post(x,i*1.337,.49,.029,2.615,2.931,0xb4b4a7,milk,0,true)
    }
    for(const j of signs){
      post(x+j*.341,short?-1.334:0,.071,short?10.643:13.311,2.714,2.789,white,cream,0,true)
    }
  }
  for(let j=0;j<3;j++)post(-13.196,j*4.801-3.961,13.711,.114,2.6,2.743,milk,grey,0,true)
  k.flush('Luna Marina · ceiling grid, air handlers and lowered ductwork')
  for(const [x,z,h] of bulbs){
    const near=Math.abs(x)<1.7&&Math.abs(z)<.52,n=near?10:6
    for(let j=0;j<n;j++){
      const a=j*pi/n,b=a+pi/n
      column(s,x,z,.146*Math.sin(a),h-.15*Math.cos(a),h-.15*Math.cos(b),0xb6ac92,near?20:10,.146*Math.sin(b),false)
    }
  }
  post(.99,-.233,.117,1.658,2.727,2.762,warm,warm,0,true)
  for(const [x,z] of sticks)post(x,z,.079,3.713,2.709,2.754,warm,warm,0,true)
  post(-13.196,.645,13.703,.091,2.568,2.602,warm,warm,0,true)
  k.flush('Luna Marina · white pendants and strip lights',false,new T.MeshLambertMaterial({
    vertexColors:true,emissive:0xfff9ea,emissiveIntensity:.574,side:T.DoubleSide
  }))
}


export function diningRoom(t){
  const s=room(t,...lunaEye),{k,q}=s
  tables(s)
  hallKitchen(s)
  ceiling(s)
  // Signed routes use the two cross aisles, away from chairs and belts.
  const at=(x,z)=>q(x,z,.014)
  k.passage('Luna · mixed chairs toward the side windows',at(-2.451,.042),at(-1.527,.042),at(35.993,.042))
  k.passage('Luna · in front of the red belts',at(-13.27,-3.74),at(35.922,-3.74))
  k.passage('Luna · turn right for the Cantonese desserts',at(-2.391,4.327),at(8.874,4.327),at(35.992,4.327))
  k.passage('Luna · door to the main cross aisle',t.q(0,4.726,.023),at(8.874,7.224),at(8.874,4.327),at(8.874,-3.74))
}
