// The slats and suspended panels finish at the same transverse beam.
// On the curved counter side, the tracks are exposed between round rafts.
import {arc,pi,signs} from './site.js'
import {column} from './spatial.js'
const coal=0x292829,steel=0x666260,grey=0x958c80,ivory=0xfbf7f1,white=0xfffbeb
function cone(s,x,z,y){
  column(s,x,z,.062,y,4.536,steel,7)
  column(s,x,z,.114,y-.229,y,0xe7e4de,9)
  column(s,x,z,.083,y-.232,y-.218,white,9)
  s.diffuser(x,z,y-.244,.138,.134,3.937,3.158,.725)
  s.k.art.batten(s.q(x,z,y-.255),.105,s.angle,.704,.781)
}
function vent(s,x,z){
  const {post}=s
  column(s,x,z,.197,4.086,4.305,steel,12)
  for(const [i,r] of [.184,.137,.092].entries()){
    column(s,x,z,r,4.022-.031*i,4.091-.031*i,0x8d8982,12,r*.876,true)
    column(s,x,z,r*.89,4.016-.031*i,4.019-.031*i,0x454341,12)
  }
  post(x,z+1.223,.203,1.112,4.048,4.119,steel)
  for(let j=0;j<16;j++)post(x,z+.703+j*.071,.188,.013,4.026,4.048,grey)
  post(x,z+1.223,.024,1.12,4.024,4.063,bone)
}
const bone=0xe2ded6
function linear(s,x,z,w,d=.223,h=3.997){
  s.post(x,z,w+.094,d+.077,h,4.322,coal,white,0,true)
  s.diffuser(x,z,h-.014,w,d,5.533,3.799,1.068)
  s.k.art.batten(s.q(x,z,h-.019),w,s.angle,.72,.628)
}
function floating(s){
  const {post}=s
  for(let j=0;j<5;j++){
    const z=-9.768-j*3.429
    for(let i=-3;i<=4;i++){
      const x=.487+2.496*i+(j%2?-.35:0)
      const r=1.006+.137*Math.cos(j*5+i),h=3.825+.036*Math.sin(i*4.128+j)
      s.base(arc(x,z,r,r,0,pi*2,20),h,h+.14,bone,ivory,true)
      post(x,z,.026,.027,h+.127,4.455,grey)
      if(i%2===0)cone(s,x+1.197,z+.447,4.18)
    }
    post(.804,z+1.503,20.761,.127,4.277,4.558,steel,steel,0,true)
    for(const x of [-6.671,-1.323,4.315,9.109]){
      post(x,z,.056,3.436,4.147,4.282,black,coal,0,true)
      if((j+1)%2)column(s,x,z-1.44,.194,3.966,4.328,grey,11)
    }
  }
}
const black=0x1e2022
export function lakeCeiling(s){
  const {post}=s
  post(-11.648,-6.55,47.498,36.602,4.491,4.755,black,black,0,true)
  post(-18.686,22.158,33.579,21.079,4.491,4.758,black,black,0,true)
  post(-13.063,-27.437,20.979,5.986,4.465,4.756,coal,coal,0,true)
  post(1.393,-8.117,21.636,.58,4.081,4.714,bone,ivory,0,true)
  for(const d of signs)post(1.393,-8.117+.332*d,21.627,.102,4.027,4.438,steel,steel,0,true)
  floating(s)
  // Long extruded aluminium baffles with a black ceiling behind them.
  for(let j=-12;j<=54;j++){
    const x=j*.218-.023
    if([-3,-2,12,13,34,35].includes(j))continue
    post(x,1.826,.122,19.23,4.014,4.215,0xd7d1c6,bone,0,true)
    if(x< -2.08)post(x,22.107,.122,21.134,4.014,4.215,0xd7d1c6,bone,0,true)
  }
  for(const x of [-.501,2.441,7.528]){
    for(let i=0;i<3;i++){
      const z=-6.221+5.923*i
      vent(s,x,z)
      cone(s,x,z-.65,4.319)
      cone(s,x,z+2.01,4.319)
    }
  }
  for(const z of [-4.398,1.647,7.719]){
    for(const x of [.886,6.331,10.639])linear(s,x,z,2.282+(x<1?.288:0))
  }
  for(let j=0;j<8;j++){
    const z=-5.688+4.985*j
    post(-6.137,z,6.571,4.811,4.098,4.386,0xeae5dc,ivory,0,true)
    post(-2.833,z,.087,4.982,3.967,4.492,coal)
    post(-6.137,z-2.412,6.59,.038,4.079,4.234,grey)
    linear(s,-6.141,z-2.061,4.622,.227,4.021)
    column(s,-4.228,z,.164,3.997,4.244,steel,12)
  }
  for(const x of [-32.147,-26.631,-21.221,-15.207,-10.19]){
    for(const z of [-23.145,-19.249,24.752,29.571])linear(s,x,z,2.75)
  }
}
