// The band across the top light on the right reads “La César Bar”.
// The kitchen is visible through it. It has no public route behind the pass.
import {room} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {supplies} from './coffee-bar.js'
import {terminal} from './dining-fittings.js'
import {signs} from './site.js'

const dark=0x303238,steel=0x979a91,rim=0xced0c3,glassGreen=0x3b644c

function ovens(s){
  const {post}=s
  for(const x of [-3.274,-1.107]){
    post(x,-3.422,1.991,1.757,.037,2.211,steel,rim)
    for(let h=0;h<3;h++){
      const y=.303+.614*h
      post(x,-2.536,1.831,.138,y,y+.486,dark)
      post(x,-2.451,1.383,.064,y+.172,y+.426,0x53473a)
      post(x,-2.388,1.334,.132,y+.09,y+.126,0xc5c6bc)
      for(const d of [-.808,.808]){
        post(x+d,-2.459,.099,.041,y+.091,y+.421,0x747979)
        post(x+d,-2.426,.064,.029,y+.244,y+.316,h===1?0xeca451:0x8f3e26)
      }
    }
    post(x,-3.008,2.013,1.991,2.192,2.372,0xc9c6c1)
    for(let i=0;i<22;i++)post(x-.922+.088*i,-2.013,.055,.04,2.223,2.344,frame)
  }
  post(-2.128,-1.311,3.999,.914,.043,.991,metal,0xf3f0dd)
  for(let j=0;j<4;j++){
    const u=-3.508+.88*j
    for(let i=0;i<[5,2,4,2][j];i++){
      const y=.992+.056*i
      post(u,-1.263,.644,.612,y,y+.047,0xb39168,0xf3ddb9,-.061+j*.026)
      post(u,-1.24,.663,.614,y+.047,y+.056,i%3?0xeadfca:0xb6b39c)
    }
  }
  for(const x of [-3.668,-2.306,-.842])post(x,-1.62,.034,.037,.982,1.942,metal)
  post(-2.267,-1.586,3.011,.287,1.918,1.966,metal)
  for(let j=0;j<12;j++){
    const u=-3.558+j*.224,h=1.942-.222*(j%4!==0)-.104*Math.sin(j*.812)
    post(u,-1.532,.14,.014,h,1.935,0xfefff3)
    post(u,-1.513,.084,.014,1.908,1.971,0x635348)
    if(j%4!==0)for(let n=0;n<4;n++){
      const y=1.886-n*.021
      post(u,-1.518,.11-(n%2)*.017,.013,y-.006,y,0x989682)
    }
  }
}

function drinks(s){
  const {q,post,k}=s
  const wall=edge(s,[.018,-3.793],[4.417,-3.793])
  wall.bar(0,wall.w,.018,2.921,0x425144,.101,-.115)
  wall.panel(.001,4.401,.104,2.823,'vitreous',.014,glassGreen)
  for(const x of [.173,1.582,2.936]){
    wall.bar(x,x+1.317,.033,1.015,steel,.891,.061)
    wall.bar(x-.004,x+1.346,.956,1.039,milk,1.012,.059)
    wall.bar(x,x+1.332,1.983,2.031,metal,.398,.074)
    for(let i=0;i<6;i++){
      const c=[0xeca447,0xf6f0d4,0xa44231,0x7c4837][i%4],u=x+.139+.201*i,h=2.201+.018*(i%4)
      column(wall.l,u,.346,.065,2.032,h,c,7,.068)
      column(wall.l,u,.346,.023,h,h+.061,0xdec9a1,6)
      column(wall.l,u,.346,.067,2.084,2.154,0xfff9e7,7)
    }
  }
  post(1.31,-1.231,2.391,1.192,.007,.982,steel,rim)
  post(1.05,-1.247,1.106,.621,.979,.994,0x635e54)
  post(1.05,-1.247,.991,.516,.99,.998,0x969a92)
  const a=q(.763,-1.524,1.218),b=q(.763,-1.422,1.389),c=q(.763,-1.194,1.337)
  column(s,.763,-1.524,.027,.982,1.246,rim,8)
  beam(k,a,b,.04,.04,metal)
  beam(k,b,c,.046,.047,metal)
  column(s,.763,-1.194,.023,1.292,1.339,metal,8)
  for(const [i,color] of [0xb52f22,0x323836,0x393d43,0x789aa6].entries()){
    const x=1.88+i*.131,y=1.249+i*.026
    column(s,x,-.954,.051,.981,y,color,11,.064)
    for(let l=0;l<9;l++)column(s,x,-.954,.068,y-.0137*l,y+.004-.0137*l,0xc3b49e,10)
    column(s,x,-.954,.053,y+.001,y+.006,0x433930,10)
  }
  post(2.061,-2.562,.792,.594,1.049,1.912,0xcd3927)
  post(2.059,-2.257,.749,.116,1.052,1.544,0x382a27)
  for(let i=0;i<4;i++)column(s,1.803+i*.17,-2.146,.042,1.423,1.532,steel,7)
  supplies(room(s,2.91,-1.732,0,-.207))
  post(3.436,-1.94,1.968,.988,.038,.993,steel,rim)
}

export function preparation(s,panes){
  const e=edge(s,[-4.479,0],[4.479,0]),{post,q}=s
  // Two unequal stainless top lights above a long sliding serving sash.
  for(const x of [-2.084,-1.396,3.548,4.401])post(x,.012,.106,.212,.981,2.104,rim)
  post(1.168,.026,6.582,.149,1.486,1.557,steel)
  post(1.172,.043,6.555,.061,1.837,1.916,0xf7efc9)
  const band=edge(s,[-1.375,.114],[3.489,.114])
  band.bar(.034,4.869,1.791,1.942,0xd5d3ae,.029)
  band.sign(.096,4.832,1.805,1.925,'La César Bar　　　　　　　　　　　　　　　La César Bar','',
    {bg:'#fff5d7',fg:'#54432f',serif:true},.058)
  for(const [x,X] of [[-2.068,-1.396],[-1.396,3.55]]){
    panes.push([q(x,.026,1.553),q(X,.026,1.553),q(X,.026,2.111),q(x,.026,2.111)])
    const mid=(x+X)*.5
    post(mid,.023,.022,.023,1.552,2.113,metal)
  }
  const panel=edge(s,[3.611,.019],[4.363,.019])
  panel.bar(.002,.727,.996,2.12,0xb67958,.063,.001)
  for(let [i,title] of ['Drink','Coffee','Take away','外带取餐'].entries()){
    const y=1.851-.227*i-(i>1?.124:0)
    panel.bar(.033,.726,y-.018,y+.166,0xe6cebd,.127,-.004)
    panel.sign(.048,.703,y,y+.149,title,'',{fg:'#6c4f3e',bg:'#fff8df'},.141)
  }
  for(const x of [-1.714,-.269,1.052,2.581,3.739]){
    column(s,x,-.184,.051,2.019,2.079,0xe3d3a4,10)
  }
  for(const j of [-1.664,3.106])terminal(s,j,.006,1.012,1.054)
  ovens(s)
  drinks(s)
  for(const x of [-3.292,-1.203,.734,2.926]){
    for(const z of [-1.248,-3.428]){
      post(x,z,1.432,.538,2.737,2.831,rim,rim,0,true)
      s.diffuser(x,z,2.721,1.348,.429,3.908,2.038,1.632)
    }
    s.diffuser(x,-.141,2.036,1.485,.059,4.583,1.679,.759)
  }
  e.bar(2.39,8.92,.074,.107,0xffdd97,.033,.239)
}
