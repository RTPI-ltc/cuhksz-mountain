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
    post(x,-.798,1.991,.846,.037,2.211,steel,rim)
    for(let h=0;h<3;h++){
      const y=.303+.614*h
      post(x,-.354,1.831,.138,y,y+.486,dark)
      post(x,-.259,1.383,.064,y+.172,y+.426,0x53473a)
      post(x,-.195,1.334,.132,y+.09,y+.126,0xc5c6bc)
      for(const d of [-.808,.808]){
        post(x+d,-.249,.099,.041,y+.091,y+.421,0x747979)
        post(x+d,-.206,.064,.029,y+.244,y+.316,h===1?0xeca451:0x8f3e26)
      }
    }
    post(x,-.766,2.013,.974,2.192,2.372,0xc9c6c1)
    for(let i=0;i<22;i++)post(x-.922+.088*i,-.265,.055,.04,2.223,2.344,frame)
  }
}

function boxes(s){
  const {post}=s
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
  const {post,q}=s
  // In 277f the light band is continuous across the upper sliding panes.
  // The dark, wide opening below it clears the pickup bags.
  for(const x of [.462,.991,3.631,4.401])post(x,.012,.091,.213,.996,2.604,rim)
  post(2.128,.026,3.041,.149,1.696,1.762,steel)
  post(2.128,.043,3.074,.067,2.314,2.372,0xf9f7de)
  const band=edge(s,[.519,.114],[3.681,.114])
  band.bar(.008,3.128,1.786,1.941,0xd5d3ae,.029)
  band.sign(.057,3.119,1.82,1.942,'La César Bar　　　　　　　　　La César Bar','',
    {bg:'#fff5d7',fg:'#54432f',serif:true},.058)
  for(const [x,X] of [[.491,.99],[.99,3.611]]){
    panes.push([q(x,.026,1.75),q(X,.026,1.75),q(X,.026,2.561),q(x,.026,2.561)])
    const mid=(x+X)*.5
    post(mid,.023,.027,.027,1.754,2.575,metal)
  }
  const panel=edge(s,[3.684,.019],[4.381,.019])
  panel.bar(.002,.684,1.002,2.588,0xb67958,.063,.001)
  for(let [i,title] of ['Drink','Coffee','Take away','外带取餐'].entries()){
    const y=2.238-.304*i-(i>1?.176:0)
    panel.bar(.023,.681,y-.018,y+.184,0xe6cebd,.127,-.004)
    panel.sign(.043,.656,y,y+.169,title,'',{fg:'#6c4f3e',bg:'#fff9e7'},.141)
  }
  const jamb=edge(s,[.142,.021],[.472,.021])
  jamb.bar(.002,.316,1.012,2.577,0xf0ecd7,.133,-.061)
  for(const x of [.243,1.847,3.736])column(s,x,-.184,.054,2.523,2.583,0xe3d3a4,10)
  terminal(s,3.229,.006,1.012,.767)
  drinks(s)
  for(const x of [1.173,2.934]){
    for(const z of [-1.248,-3.428]){
      post(x,z,1.432,.538,2.737,2.831,rim,rim,0,true)
      s.diffuser(x,z,2.721,1.348,.429,3.908,2.038,1.632)
    }
    s.diffuser(x,-.141,2.538,1.472,.058,4.583,1.679,1.034)
  }
  post(2.306,.253,4.335,.042,.086,.109,0xffdf99)
}

// The second pass is recessed. Its steel rack and bin can be seen
// between the freestanding island of greenery and the projecting hatch.
export function recessedKitchen(s,panes){
  const {post,q}=s
  const wall=edge(s,[-9.563,-8.374],[-.636,-8.374])
  const end=edge(s,[-.651,-8.379],[-.651,-3.607])
  end.bar(.003,end.w,.009,.991,glassGreen,.106,-.105)
  end.panel(.022,end.w-.009,.075,.953,'vitreous',.027,0x537444)
  end.bar(.004,end.w,.951,1.014,metal,.257,-.128,rim)
  end.bar(.004,end.w,2.545,3.823,0x865938,.146,-.114,metal,true)
  end.panel(.014,end.w-.014,2.561,3.696,'timber',.048,0xe6cca4)
  for(let j=0;j<5;j++){
    const u=j*.943
    end.bar(u,u+.031,.968,3.703,0x3a332d,.095,-.016)
    const p=end.l.q
    panes.push([p(u,0,1.014),p(u+.943,0,1.014),p(u+.943,0,2.553),p(u,0,2.553)])
  }
  end.bar(.002,end.w,1.682,1.735,rim,.081,-.043)
  wall.bar(.019,wall.w,.012,.984,glassGreen,.216,-.18)
  wall.panel(.037,wall.w,.074,.929,'vitreous',.048,0x4b6f47)
  wall.bar(.004,wall.w,.933,1.027,metal,.434,-.237,rim)
  wall.bar(0,wall.w,2.534,3.852,0x4c3428,.242,-.187,metal,true)
  wall.bar(.02,wall.w,2.528,2.557,0xffe8ae,.186,-.079)
  const pitch=wall.w/9
  for(let j=0;j<9;j++){
    const a=j*pitch,b=a+pitch
    wall.panel(a+.029,b-.024,2.573,3.687,'timber',.063,0xe2c6a0)
    if(j%2===0){
      const x=a+pitch*.5
      column(wall.l,x,.122,.138,3.032,3.088,0x573c2e,10)
      column(wall.l,x,.122,.122,2.986,3.038,0xffe5aa,10,.143)
      wall.l.diffuser(x,.192,2.978,.258,.143,3.954,2.563,1.181)
    }
    if(j%2===0)wall.bar(a,a+.052,.967,2.555,rim,.131,-.074)
  }
  for(let j=0;j<4;j++){
    const x=-9.526+j*2.202
    panes.push([q(x,-8.355,1.041),q(x+2.206,-8.355,1.041),q(x+2.206,-8.355,2.539),q(x,-8.355,2.539)])
    wall.l.diffuser(1.073+2.21*j,-.329,2.731,1.317,.398,3.189,2.802,1.353)
  }
  ovens(room(s,-3.911,-8.379))
  boxes(room(s,1.157,-7.394))
  post(-5.141,-6.684,8.882,3.586,3.704,3.819,milk,milk,0,true)
  for(const x of [-8.52,-5.519,-2.441]){
    s.diffuser(x,-6.832,3.669,.644,.641,4.183,3.409,1.099)
  }

  // Empty four-tier trays. Keep the lift approach clear of their feet.
  for(const x of [-8.721,-6.543,-4.384,-2.22]){
    for(const z of [-8.056,-7.711])post(x,z,.037,.036,.011,1.856,rim)
  }
  for(const h of [.256,.673,1.102,1.813]){
    post(-5.471,-7.888,6.528,.398,h,h+.041,metal,rim,0,true)
    post(-5.471,-7.688,6.533,.029,h-.012,h+.036,rim)
  }
  post(-1.915,-8.038,.396,.418,0,.537,0x232222)
  post(-1.915,-8.038,.434,.456,.498,.577,0x131519,0x272624)
  post(-1.915,-8.038,.38,.142,.571,.614,0x252524)
  post(-1.915,-7.819,.158,.028,.018,.092,0x454746)
}
