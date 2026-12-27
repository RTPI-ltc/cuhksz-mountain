// The 285u slat run and the terrazzo joints on 285d share the same
// plumb line. Repeated vents on the two sides are the same four rows
// seen in reverse in the August photograph of the tables.
import {rectCorners,pi} from './site.js'
import {room} from './community-rooms.js'
import {aircon} from './food-hall.js'
import {column} from './spatial.js'

const H=3.123,cream=0xfff7da,oak=0xb88f66,dark=0x272322
export function windPaving(s){
  const corners=rectCorners(-1.866,4.012,31.739,23.532)
  s.k.art.floor('windStone',corners.map(([x,z])=>s.q(x,z)),
    corners.map(([x,z])=>[x+.372,z+.293]),0xfffdf7,true)
}

function alarm(s,x,z,camera=false){
  column(s,x,z,camera?.105:.089,H-.056,H+.009,0xf1ebd8,10)
  if(camera){
    column(s,x,z,.049,H-.126,H-.056,0x38302c,9,.081)
    column(s,x,z,.018,H-.131,H-.121,0x161c1d,7)
  }else column(s,x,z,.061,H-.078,H-.057,0xddd9c2,10,.081)
}
function exit(s,x,z,a){
  const {post,sign}=room(s,x,z,a)
  for(const t of [-.168,.168])post(t,0,.007,.007,2.803,H+.053,dark)
  post(0,0,.403,.083,2.643,2.826,0x395740)
  sign([-.19,.044],[.19,.044],2.658,2.811,'安全出口','EXIT →',{fg:'#f5ffe7',bg:'#357855'})
  sign([.19,-.044],[-.19,-.044],2.658,2.811,'安全出口','← EXIT',{fg:'#f5ffe7',bg:'#357855'})
}
export function windCeiling(s){
  const {post}=s
  post(1.769,6.051,24.388,18.962,H+.148,H+.197,0x211f1c,0x211f1c,0,true)
  for(let i=-21;i<=98;i++){
    const z=.009+i*.157
    post(1.794,z,24.318,.048,H,H+.148,i%4===1?0xb68d64:oak,0xc8a781,0,true)
  }
  // Transverse strip lights sit in the dark gaps between the louvres.
  // The third row over the sorting station is interrupted by a pendant.
  for(const z of [-3.025,-1.302,.717,2.589,4.426,5.946,8.073,10.007,11.595,13.544]){
    for(const x of [-9.037,-6.746,-4.412,-2.087,.327,2.749,5.056,7.466,9.711,12.072]){
      if(z<-.2&&x< -4.5||z<1&&x===-4.412||z===.717&&x===7.466)continue
      const u=z===-3.025&&x===-2.087?-1.647:x
      post(u,z,1.303,.091,H-.012,H+.072,0x997e61,cream,0,true)
      post(u,z,1.207,.068,H-.023,H-.011,0xfffae5,cream,0,true)
      s.diffuser(u,z,H-.026,1.206,.062,3.029,H-.142,.581)
    }
  }
  for(const z of [-2.618,2.378,6.548,10.566,14.368]){
    for(const x of [-7.66,-2.859,1.572,6.391,10.857]){
      if(x< -7&&z<0)continue
      aircon(s,x,z,H-.006)
    }
  }
  // The warm soffit terminates at the kitchen. Glossy orange edge,
  // downlights, fire alarm, video dome and suspended wayfinding signs.
  post(4.479,-5.321,18.653,4.192,H-.018,H+.17,0xd08f58,0xedbf89,0,true)
  post(4.479,-3.225,18.662,.055,H-.026,H+.035,0x9b623a)
  post(-7.54,-5.371,5.428,4.31,H,H+.173,oak,oak,0,true)
  for(const x of [-7.432,-5.836,-4.391,-2.953,-1.202,.613,2.359,3.991,5.416,7.071,8.793,10.668,12.424]){
    column(s,x,-4.013,.051,3.094,3.111,cream,9)
    s.diffuser(x,-4.013,3.091,.072,.072,2.170,2.871,.611)
  }
  for(const [x,z] of [[-1.233,-2.571],[4.281,2.057],[8.461,-.743],[13.168,-4.361]])alarm(s,x,z,true)
  for(const [x,z] of [[.212,-2.739],[-2.763,-.484],[2.321,3.451],[6.094,8.226],[3.946,-.446],[11.741,-.441]])alarm(s,x,z)
  post(-1.101,-2.143,.156,.323,3.034,3.171,0xe1d8c1,cream,0,true)
  post(-1.101,-2.143,.072,.181,3.026,3.037,0xaba285,cream,0,true)
  for(const [x,z] of [[-2.001,2.413],[5.978,.112],[2.186,-.213],[6.911,7.531]]){
    column(s,x,z,.035,3.047,H+.012,0xd3b389,7)
    column(s,x,z,.053,3.035,3.051,0xc9b697,8)
  }
  exit(s,6.421,-2.472,-pi/2)
  exit(s,6.378,5.855,0)
}
