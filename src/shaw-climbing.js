// PE lists the outdoor teaching wall beside Shaw F. The location of
// the wall within the E–F court, colours and individual holds are inferred.
import {site,lowerGrid,pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {edge,metal,frame} from './envelope.js'

function grip(s,x,z,y,r,t,c,tilt){
  const {k,q}=s
  const point=(a,scale=1,d=0)=>{
    const u=r*Math.cos(a)*scale,v=.63*r*Math.sin(a)*scale
    const h=u*Math.sin(t)+v*Math.cos(t)
    return q(x+u*Math.cos(t)-v*Math.sin(t),z+d+h*tilt,y+h)
  }
  const tip=q(x+.018,z+r*.682,y+.01)
  for(let i=0;i<5;i++){
    const a=pi*.4*i
    k.triangle(point(a,1,-.033),point(a+pi*.4,1,-.033),tip,c)
  }
}

export function practiceWall(k){
  const {y}=site(k)
  const s=site(k,lowerGrid,64.35),{q,post}=s
  const base=-199.714
  const L=135.41,R=150.13,width=R-L,count=6,d=width/count
  s.patch(144.41,-187.031,21.055,25.826,'paving',.208,0xeeeae4)
  const height=[.226,2.634,4.904,7.12,9.63,11.81]
  // Each folded panel has a top and a bottom edge shared with its
  // neighbours. The belay lines hang clear of the largest overhang.
  const shape=[
    [0,.183,.232,.521,.341,.389],[0,-.061,-.127,.187,.343,.391],
    [0,.337,.644,.491,.611,.583],[0,.063,.434,1.467,1.776,1.635],
    [0,.114,.891,1.354,1.524,1.385],[0,.17,.191,.217,.319,.444],
    [0,.03,.11,.256,.291,.387]]
  const palette=[0xd24a37,0x258064,0xeab534,0x5d4c9b,0x34444e,0xa32851,0x2569a0]
  const tones=[0xd7d5bd,0xdcdcd2,0xa5b8c4,0x7b8fa2,0x637c95,0xc9cbc4]
  const rig=0x5f6667
  for(let i=0;i<=count;i++){
    const x=L+i*d
    post(x,base-1.716,.183,.18,-1.41,11.978,frame)
    post(x,base-1.716,.428,.417,-.36,.463,0xb6b7b1)
    for(let j=1;j<height.length;j++){
      const a=height[j-1],b=height[j],v=base+shape[i][j-1],V=base+shape[i][j]
      beam(k,q(x,v,a),q(x,base-1.716,b),.071,.081,rig)
      beam(k,q(x,V,b),q(x,base-1.716,b),.097,.11,rig)
      if(!i||i===count){
        k.quad(q(x,base-1.739,a),q(x,v,a),q(x,V,b),q(x,base-1.739,b),i?tones[3]:tones[2])
        beam(k,q(x,v,a),q(x,V,b),.074,.094,metal)
      }
      if(i===count)continue
      const A=shape[i],B=shape[i+1]
      const P=(u,w)=>{
        const h=(1-w)*a+w*b
        const f=u>w?(1-u)*A[j-1]+(u-w)*B[j-1]+w*B[j]:(1-w)*A[j-1]+(w-u)*A[j]+u*B[j]
        return [x+d*u,base+f,h]
      }
      const tint=tones[(i+(j===4&&i===2?5:0))%6]
      k.triangle(q(...P(0,0)),q(...P(1,0)),q(...P(1,1)),tint)
      k.triangle(q(...P(0,0)),q(...P(1,1)),q(...P(0,1)),(i+j)%4?tint:tones[(i+1)%6])
      beam(k,q(...P(0,0)),q(...P(0,1)),.016,.015,0x5f6768)
      beam(k,q(...P(0,1)),q(...P(1,1)),.012,.018,0x687078)
      for(let r=0;r<13;r++){
        const u=.123+((r*7+3*i+5*j)%13)*.06147,w=.096+((9*r+5*i+2*j)%13)*.0661
        const C=palette[(i+(r%3===2?3:r%3===1?1:0))%7]
        grip(s,...P(u,w),.084+.037*((r+j)%3)+(r===3?.121:0),r*1.1+i+j,C,((u>w?B:A)[j]-(u>w?B:A)[j-1])/(b-a))
      }
      if(j%2===0)beam(k,q(x,base-1.738,a),q(x+d,base-1.738,b),.068,.059,rig)
    }
    if(i===count)break
    const X=x+d*.5,Z=Math.max(...shape[i],...shape[i+1])+.171
    post(X,base+Z*.5-.81,.139,Z+1.92,11.773,11.891,rig)
    for(const j of signs){
      const tone=[0xbc5635,0xf2c252,0x2a4d7c][i%3]
      beam(k,q(X+.14*j,base+Z+1.171,.291),q(X+.027*j,base+Z,11.784),.022,.022,tone)
    }
    // Small numbered starts, and separate pads at the foot of each route.
    const face=edge(s,[x+.099,base+.128],[x+.42,base+.128])
    face.sign(0,.321,.462,.779,String(i+1),'',{bg:'#314353',fg:'#fffcd7',font:'700'},.062)
    post(X,base+2.291,d-.018,4.403,.177,.358,0x374b63,i%2?0x5f7fa1:0x547997)
  }
  post(142.77,base+.008,width+.501,4.391,11.899,12.124,rig,0x919794,0,true)
  post(142.77,base+2.143,width+.546,.132,11.687,12.134,frame)
  s.sign([140.119,base+2.228],[145.421,base+2.228],11.708,12.113,'室 外 攀 岩 墙','',{fg:'#f4f6ed'})
  for(let j=0;j<3;j++)s.bench(153.682,-196.113+j*3.077,-pi/2)
  for(let j=0;j<2;j++)column(s,150.614+j*.93,-177.357,.035,.161,1.429,metal,7)
  s.sign([150.473,-177.283],[151.712,-177.283],.732,1.485,'攀岩墙','仅限教学使用',{bg:'#365472'})
  for(const [x,z,r] of [[178.125,-181.72,3.946],[181.121,-177.254,3.861],[179.297,-175.113,3.928],[159.58,-197.27,3.61],[157.65,-201.21,4.19],[135.556,-177.611,2.61],[142.446,-170.56,2.34]]){
    s.tree(x,z,r,.37,4,y(x,z)-64.35+.058)
  }
  k.passage('Shaw F · outdoor training wall',s.q(153.596,-160.74,.138),s.q(153.17,-173.6,.166),
    s.q(147.372,-175.27,.218),s.q(142.251,-181.39,.226),s.q(142.25,-193.942,.226),s.q(142.25,-196.131,.366))
  k.flush('Shaw F · outdoor climbing court')
}
