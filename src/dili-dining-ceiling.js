// 277u, 277d and the side faces share a single plumb line. The slats
// run parallel to the service counter, including in the McDonald's bay.
import {aircon} from './food-hall.js'
import {rectCorners} from './site.js'
import {column} from './spatial.js'

const H=3.693,trim=0x242524,metal=0xc0c0b8,honey=0xf0ba34
function grille(s,x,X,z,Z){
  const {post}=s,m=(x+X)/2,n=(z+Z)/2
  post(m,n,X-x,Z-z,H+.129,H+.179,trim,trim,0,true)
  const count=Math.round((Z-z)/.159)
  for(let j=0;j<count;j++){
    const p=z+(j+.5)*(Z-z)/count
    post(m,p,X-x,.062,H,H+.132,metal,metal,0,true)
  }
}

export function diningCeiling(s){
  const {post}=s
  grille(s,-9.503,22.269,-2.491,2.979)
  grille(s,-1.147,22.269,2.979,9.938)
  grille(s,-11.869,-5.758,2.979,9.938)
  // The yellow edge is interrupted by the forward-projecting serving
  // hatch. The preparation kitchen and the queue are at different heights.
  post(6.446,-2.499,31.922,.053,H-.043,H+.069,trim,trim,0,true)
  post(8.132,-3.553,28.274,2.094,H-.024,H+.17,honey,honey,0,true)
  post(12.942,-5.136,18.782,1.127,H-.024,H+.17,honey,honey,0,true)
  post(-1.727,6.497,1.178,7.036,H-.022,H+.177,honey,honey,0,true)
  post(10.782,9.982,23.926,.321,H-.053,H+.156,honey,honey,0,true)
  post(-7.843,-3.234,3.557,1.468,H,H+.166,0x302921,0x372e2a,0,true)
  for(let i=0;i<9;i++)post(-7.874,-2.591-i*.159,3.506,.061,H-.006,H+.118,metal,metal,0,true)

  for(const [z,first] of [[-1.775,-6.749],[2.064,-6.708],[7.202,-.536]]){
    const vents=[first,...(first< -5?[-.55]:[]),3.659,7.264,10.996,14.697,18.38]
    for(const x of vents)aircon(s,x,z,H-.028)
    for(const x of [-5.08,-2.354,1.659,5.471,9.026,12.843,16.539,20.265]){
      if(z>6&&x<0)continue
      post(x,z,1.269,.109,H-.045,H+.048,0x686860,metal,0,true)
      post(x,z,1.167,.06,H-.067,H-.043,0xfff9d7,metal,0,true)
      s.diffuser(x,z,H-.073,1.094,.053,4.857,H-.113,1.144)
    }
  }
  for(const x of [-4.663,-1.317,4.756,8.819,12.557,16.209,20.573]){
    const z=x<1?-3.882:-4.218
    column(s,x,z,.102,H-.083,H-.018,0x969583,10)
    s.diffuser(x,z,H-.088,.133,.134,4.359,H-.152,1.203)
    column(s,x+.821,z-.147,.029,H-.12,H-.009,0x6c5840,6)
  }
  for(let j=0;j<5;j++)s.diffuser(-1.559,4.112+j*1.177,H-.04,.099,.092,3.198,H-.1,.671)
  for(const [x,z] of [[-1.247,.08],[3.009,.229],[12.459,6.187],[18.528,.224]]){
    column(s,x,z,.119,H-.054,H+.027,0xecebdc,10)
    column(s,x,z,.06,H-.134,H-.052,0x464642,10,.092)
  }
}

// Tile joints, short cream bars and green exit arrows under the tripod.
export function diningFloor(s){
  const {patch,k,q}=s
  // Independent runs of seven and eight joints on 277d give .651 m
  // along the window and .650 m across the aisle for the assumed eye.
  const outline=rectCorners(1.867,.081,49.309,20.448)
  k.art.floor('honedTile',outline.map(([x,z])=>q(x,z,0)),
    outline.map(([x,z])=>[x+.095,z-.282]),0xbdb6a1,true)
  for(const [x,z,along] of [
    [-.421,-2.239,true],[-.419,.997,true],[3.51,.991,true],[2.204,2.766,true],
    [-2.642,.615],[-2.793,1.909],[-2.964,-1.164],[-2.772,-3.671],[-4.603,1.872,true],
    [1.959,-2.254],[7.062,.979,true],[11.046,.974,true],[13.903,.971,true]
  ])patch(x,z,along?.628:.164,along?.164:.622,0xe7dec5,.009)
  for(const z of [.001,3.322,6.917]){
    const x=-.751
    patch(x,z,.223,.36,0x20372d,.013)
    patch(x,z-.079,.10,.046,0x9bb5a2,.019)
    patch(x,z+.016,.033,.131,0xd2e897,.019)
    k.triangle(q(x-.065,z+.046,.019),q(x,z+.137,.019),q(x+.065,z+.046,.019),0xbfdb8c)
  }
}
