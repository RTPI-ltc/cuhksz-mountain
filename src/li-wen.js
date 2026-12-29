// The high end of Li Wen Hall above the east entrance. Use the proportions
// of the six window rows and the timber return in VR 4, 8 and 292. Window
// depth and the upper terrace are estimates. Heights use the hall datum.
import {edge,volume,frame,concrete,milk,metal,roofPlant} from './envelope.js'
import {plantedRoof} from './teaching.js'
import {shield} from './admin.js'

function bays(f){
  const white=0xe8e5dc,ochre=0xb19373,bronze=0x876f53,dark=0x403e40
  const {k,q}=f.l
  for(let j=0;j<6;j++){
    const h=11.69+j*4.217,H=h+3.377
    for(let i=0;i<5;i++){
      const x=22.84+4.187*i
      const hue=[0xd3d5de,0xe1ddd4,0x9aa6ba,0xc7ceda][(i+j*3)%4]
      f.panel(x-.077,x+3.733,h-.129,H+.102,dark,.049)
      f.pane(x+.081,x+3.527,h,H,hue,.091,2,1)
      f.panel(x+.109,x+3.445,h+.919,h+1.012,frame,.177)
      for(const b of [.222,2.36])f.panel(x+b,x+b+.104,h,H,dark,.185)
      f.bar(x-.14,x+.05,h-.132,H+.182,white,.64,.037)
      f.bar(x+3.017,x+3.767,h-.102,H+.117,white,.815,.03)
      f.bar(x+2.943,x+3.072,h-.12,H+.098,bronze,.917,.034)
      f.bar(x-.094,x+3.717,h-.132,h+.033,concrete,.76,.012,milk,true)
      f.bar(x-.066,x+3.707,H-.077,H+.137,white,.777,.029,white,true)
      // Narrow projecting blade, backed by an opening casement.
      k.quad(q(x+1.447,.181,h),q(x+1.108,.726,h),q(x+1.108,.726,H),q(x+1.447,.181,H),ochre)
      f.panel(x+1.087,x+1.243,h,H,white,.736)
      if((i+2*j)%4===1){
        k.quad(q(x+.252,.213,h+1.039),q(x+.93,.549,h+1.041),q(x+.924,.549,H-.169),q(x+.252,.213,H-.169),dark)
      }
    }
    for(const x of [19.049,21.048,25.231,29.418,33.605,37.792,41.979,43.854]){
      if(x>43&&j%2)continue
      f.reveal(x,x+.421,h+.059,H,.153,0x929bb1,0x756f69,1,.14)
    }
    for(const x of [17.967,43.217])f.panel(x,x+.032,h-.946,H+.043,0xc2bdba,.067)
  }
}
export function lantern(s){
  const {k,post,patch}=s
  const left=756.163,right=803.575,back=-44.839,front=-27.58
  const a=758.311,b=773.226,bottom=10.52,ledge=19.384,soffit=34.921,top=40.997
  // The tall end of the building is shallow. Preserve the return above
  // the glazed vestibule and the planted shoulder seen from the bridge.
  const rear=-58.865,cap=22.567
  const low=volume(s,(right+left)*.5,(rear+back)*.5,right-left,back-rear,bottom,cap,
    'limestone','roof',0xfffcf7,true)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const u=1.447+i*4.122,h=12.074+j*3.419
    low[0].pane(u,u+2.763,h,h+1.041,0xb7b6be,.054,4)
    low[0].bar(u-.094,u+2.866,h-.138,h+.029,milk,.208)
  }
  plantedRoof(s,(right+left)*.5,(back+rear)*.5,right-left-.16,back-rear-.15,cap+.039)
  // Split into four real volumes. The opening goes all the way through
  // and remains visible from the green roof and the opposite lawn.
  const block=(u,U,h,H)=>volume(s,(u+U)*.5,(back+front)*.5,U-u,front-back,h,H,
    'limestone',H===top?'roof':concrete,0xfffcf7,h===bottom||h===soffit)
  block(left,a,bottom,top)
  const main=block(b,right,bottom,top)
  const foot=block(a,b,bottom,ledge)
  block(a,b,soffit,top)
  const f=edge(s,[left,front],[right,front])
  bays(f)
  main[2].windows(11.423,25.81,3,{height:.653,width:.502,dep:.231,margin:2.76,div:2})
  main[3].windows(23.161,37.924,3,{bay:3.31,dep:.294})
  const side=edge(s,[left,back],[left,front])
  for(let j=0;j<4;j++)side.reveal(7.271+j*1.461,7.978+j*1.461,33.017,36.42,.286,0xa9b1c3,0x706351,1,.101)
  shield(main[2],9.374,32.687,2.126,.197,true)
  for(const e of [side,main[2],f]){
    for(const y of [10.58,35.627,40.925])e.panel(0,e.w,y,y+.048,0xbdbab6,.084)
  }
  foot[1].curtain(11.321,18.727,2,2.112,{fins:.105,left:1.409,right:b-a-.91,trim:0xcfcac6,band:.193})
  foot[1].panel(1.419,b-a-.91,14.721,15.675,'porcelain',.249)
  foot[1].bar(.066,b-a-.064,18.836,19.423,milk,.167,-.056)
  // Clad both jambs and the underside in warm vertical wood slats.
  for(const x of [a+.048,b-.048]){
    s.panel([x,back+.013],[x,front-.014],ledge,soffit,'timber',0xb68572)
    for(let i=0;i<28;i++){
      const z=front-.184-i*.622
      post(x,z,.118,.043,ledge,soffit,0x85523d)
    }
  }
  for(let j=0;j<14;j++){
    const x=a+.623+(b-a-1.247)*j/13
    post(x,(back+front)/2,1.027,front-back-.033,soffit-.078,soffit+.021,0x8a4836,concrete,0,true)
  }
  patch((a+b)*.5,(back+front)/2,b-a-.092,front-back-.109,'granite',ledge+.039)
  for(const v of [back+.628,front-.702])s.rail([a+.14,v],[b-.14,v],ledge+.05,1.223,metal,1.47)
  plantedRoof(s,(right+left)*.5,(back+front)*.5,right-left-.154,front-back-.172,top+.035)
  roofPlant(s,786.1,-36.41,5.86,7.23,top+.159,2)
  k.flush('Li Wen Hall · oak recess, window blades and roof terrace')
}
