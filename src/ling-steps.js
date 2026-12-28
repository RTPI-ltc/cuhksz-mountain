// Three stair runs weave between planters and timber risers. The broad
// upper steps occupy the gap left by the centre seating (184b and 184l).
import {beam} from './spatial.js'
import {groundcover} from './border.js'
import {entranceGlass} from './teaching-halls.js'
export const grass=-4.312,bed=-4.342,crest=.558
const start=-.887,run=.2918,rise=(crest-bed)/33,end=start+33*run
const cool=0xbcbabe,slate=0x948f90,ink=0x46444a,milk=0xe3e4e5
const lo=6.958,hi=20.362

function step(s,n,a,b){
  const {q,post,patch,panel}=s,d=b-a,v=(a+b)*.5
  const l=start+n*run,h=bed+(n+1)*rise
  post(l+run*.5,v,run+.003,d,h-rise-.075,h,slate,cool)
  panel([l-.004,a],[l-.004,b],h-rise-.016,h,'courtSteps',0xe0dde0)
  patch(l+run*.5,v,run-.009,d-.012,'granite',h+.004,0xd0ced0)
  patch(l+.038,v,.024,d-.021,ink,h+.009)
  patch(l+.084,v,.013,d-.016,0x7c7a7f,h+.009)
  if(n%3===1&&d>1){
    for(let j=0;j<Math.round(d/1.32);j++){
      const z=v+(j-(Math.round(d/1.32)-1)/2)*1.271
      post(l-.017,z,.029,.222,h-.104,h-.054,ink)
      panel([l-.034,z-.08],[l-.034,z+.08],h-.089,h-.064,0xfff8d4)
    }
  }
}
function tier(s,n,a,b,style){
  if(b-a<.018)return
  const {post,panel,patch}=s,c=3*run,x=start+c*n,d=b-a,v=(a+b)*.5
  const h=bed+(n+1)*3*rise
  post(x+c/2,v,c+.005,d,bed-.3,h-.031,slate,cool)
  panel([x-.006,a],[x-.006,b],h-3*rise-.041,h-.023,'granite',0xc5c3c9)
  if(style==='plant'){
    patch(x+.406,v,.76,d-.073,'hedge',h-.022,0x9dac86)
    groundcover(s,x+.397,v,.561,d*.879,.333,Math.ceil(d*15.7),h+.067)
    post(x+.068,v,.136,d,h-.038,h+.044,0x9b9997,cool)
  }else if(style==='wood'){
    const seat=0x8c5035
    post(x+c/2,v,c+.029,d,h-.044,h,seat,0xb76c46)
    for(let j=0;j<4;j++){
      const y=h-.404+j*.092
      panel([x-.013,a+.01],[x-.013,b-.01],y,y+.087,j%2?0x904d32:0x95543a)
    }
    for(let j=0;j<7;j++)patch(x+.064+.125*j,v,.119,d-.014,j%2?0xab6c45:0xb9784b,h+.006)
    for(let j=1;j<3;j++){
      const z=a+d*j/3
      panel([x-.017,z-.005],[x-.017,z+.005],h-.411,h,0x593528)
      patch(x+c*.5,z,c,.008,0x613c26,h+.009)
    }
  }else{
    post(x+c/2,v,c,d,h-.035,h,0xc7c4c3,cool)
    patch(x+c/2,v,c-.007,d-.009,'granite',h+.006,0xd5d2cf)
  }
}
function stairRail(s,v,n,panes){
  const {q,k,post}=s
  const x=i=>start+i*run,y=i=>bed+(i+1)*rise
  const on=(i,t)=>q(x(i),v,y(i)+t)
  for(let i=0;i<n;i+=3){
    const j=i+3
    post(x(i),v,.086,.079,y(i)-.143,y(i)+1.116,milk)
    beam(k,on(i,1.103),on(j,1.103),.118,.082,milk)
    beam(k,on(i,.072),on(j,.072),.083,.072,0x9ca6ad)
    panes.push([on(i,.061),on(j,.061),on(j,1.066),on(i,1.066)])
  }
  post(x(n),v,.083,.087,y(n)-.178,y(n)+1.121,milk)
}

export function lingSteps(s){
  const {post,q,k}=s,glass=[]
  const passage=[],upper=[]
  const paths=[[7.526,17.378],[7.721,17.138],[7.899,16.927],[8.075,16.718],
    [8.252,16.518],[8.47,16.358],[8.697,16.173],[8.927,15.969]]
  // The plinth behind the treads also closes the underside as seen
  // from the two low galleries.
  for(let n=0;n<33;n++){
    const h=bed+n*rise
    post(start+(n+.5)*run,(hi+lo)/2,run+.004,hi-lo,bed-.428,h-.023,0x999598)
  }
  for(let i=0;i<11;i++){
    let a,b
    if(i<8){
      const [u,w]=paths[i],left=u+1.281,right=w+1.362
      a=u;b=left
      const wood=[11.984,11.982,11.936,11.946,11.221,11.232,11.258,11.247][i]
      const edge=wood+(i<4?3.661:3.39)
      tier(s,i,lo,u,i<4?'stone':'plant')
      tier(s,i,left,wood-.651,i<4?'plant':'stone')
      tier(s,i,wood-.651,wood,'stone')
      tier(s,i,wood,edge,'wood')
      tier(s,i,edge,w,'stone')
      tier(s,i,right,hi,'plant')
      for(let j=0;j<3;j++)step(s,i*3+j,w,right)
    }else{
      if(i===8)upper.push(q(start+23.42*run,14.231,bed+24*rise+.016))
      a=9.166+(i-8)*.193;b=15.204-(i-8)*.094
      tier(s,i,lo,a,'plant')
      tier(s,i,b,15.879,'stone')
      tier(s,i,15.879,18.264,'wood')
      tier(s,i,18.264,hi,'plant')
    }
    for(let j=0;j<3;j++){
      const n=3*i+j,v=i<8?(a+b)*.5:9.714+(n-24)*.268
      step(s,n,a,b)
      if(j!==1)passage.push(q(start+(n+.5)*run,v,bed+(n+1)*rise+.016))
      if(n<24&&j!==1){
        upper.push(q(start+(n===23?23.12:n+.5)*run,paths[i][1]+.68,bed+(n+1)*rise+.016))
      }else if(n>=24&&j!==1)upper.push(q(start+(n+.5)*run,14.134,bed+(n+1)*rise+.016))
    }
  }
  stairRail(s,lo+.181,33,glass)
  stairRail(s,hi-.18,12,glass)
  // Short flights terminate on a full-width upper landing.
  post(end+2.148,13.521,4.317,22.631,bed-.518,crest-.018,0xa7a29e)
  s.patch(end+2.148,13.521,4.327,22.641,'paving',crest,0xdcd9d3)
  k.passage('Ling · alternating stair to the east landing',
    q(-2.932,8.019,bed+.014),...passage,q(end+.84,11.975,crest+.011))
  k.passage('Ling · green side of the tribune',q(-2.801,18.311,bed+.014),...upper,q(end+.659,14.154,crest+.012))
  entranceGlass(k,glass,'Ling · terraced planters, timber seats and offset stairs')
}
