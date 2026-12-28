// Phase II section and aerial, compared with VR 152 looking straight up.
// The outer roof and the coffered soffit are perforated together. The clear
// triangles alternate across the bays, the rows between carry lights.
import * as T from 'three'
import {beam} from './spatial.js'
import {metal} from './envelope.js'

const L=750.187,R=803.644,F=-58.794,B=-122.657,dx=3.927,dz=2.927
const rib=0xbbb399,felt=0x736552,white=0xe8e4dc
const start=757.891,grid=-59.951
const crest=F-6*dz
export const ridge=z=>20.491+Math.min(F-z,F-crest)*.031-Math.max(0,crest-z)*.103
export const soffit=z=>ridge(z)-2.093

function trusses(s){
  const {q,k}=s
  const z0=grid-.301
  const point=(i,j,down=0)=>{
    const z=z0-dz*i,x=start+dx*(j+(i%2)*.5)
    return q(x,z,soffit(z)-down)
  }
  for(let i=0;i<=20;i++){
    const z=z0-i*dz,low=soffit(z)-.072
    beam(k,q(755.39,z,low),q(798.792,z,low),.36,i%2?.567:.71,rib)
    if(i===20)break
    for(let j=0;j<10;j++){
      const a=i%2===0?i:i+1,b=i%2===0?i+1:i
      const tip=point(b,j,.057)
      for(const n of [0,1])beam(k,point(a,j+n,.057),tip,.272,.616,rib)
      if(j%2===(i>>1)%2&&i%2){
        const x=start+dx*(j+.25),v=z-.25*dz,y=soffit(v)
        s.post(x,v,.193,.206,y-.349,y-.211,0x766e63)
        s.diffuser(x,v,y-.357,.116,.132,6.434,15.187,.365)
      }
    }
  }
  for(let j=0;j<=10;j++){
    const x=start+dx*j
    beam(k,point(20,j,.082),q(x,B,soffit(B)-.072),.315,.492,rib)
  }
}

function aperture(s,P,open,glass){
  const {q,k}=s
  const top=P.map(([x,z],i)=>q(x,z,ridge(z)+(i===2?.183:1.181)))
  const lower=open.map(([x,z])=>q(x,z,soffit(z)+.236))
  const spring=P.map(([x,z])=>q(x,z,ridge(z)))
  const shade=[0xa39971,0xd0cdb1,0xeeecbb]
  for(let i=0;i<3;i++){
    const j=(i+1)%3
    k.quad(lower[i],lower[j],spring[j],spring[i],shade[i])
    k.quad(spring[i],spring[j],top[j],top[i],i===0?0xcab797:0xddd4be)
    beam(k,top[j],top[i],.083,.118,metal)
    beam(k,spring[j],spring[i],.126,.153,white)
  }
  // Diffusion panel below a grey-blue outer cap. The panel is a triangle
  // on the actual well, never a coplanar patch over the green roof.
  k.triangle(...top,0x687d89)
  // A recessed daylight lens leaves the tapered sides of the well
  // visible from the opposite side of the hall.
  const lens=lower.map((p,i)=>p.map((v,j)=>v+.246*(spring[i][j]-v)))
  glass.push(lens)
  for(let i=0;i<3;i++){
    beam(k,lens[i],lens[(i+1)%3],.075,.055,0x725c49)
    beam(k,lower[i],lower[(i+1)%3],.038,.061,0xc8c6a7)
  }
  const [x,z]=open[2]
  s.diffuser(x,z+1.622,soffit(z)-.353,0,0,8.351,17.873,1.116)
}

function perforated(s,i,glass){
  const {k,q}=s,z=grid-2*dz*i,Z=i===9?B:z-2*dz,a=i?z:F
  const outline=[[L,a],[R,a],[R,Z],[L,Z]]
  const high=[],low=[]
  for(let j=i%2?0:1;j<10;j+=2){
    const x=start+(j+.5)*dx
    const opening=[[x-1.799,z-.506],[x+1.799,z-.506],[x,z-2.869]]
    const P=[[x-2.762,z-.207],[x+2.762,z-.207],[x,z-4.776]]
    // The outer two apertures have a clipped springing at the side girder.
    if(j===0)P[0][0]=start-.211
    if(j===9)P[1][0]=start+dx*10+.107
    low.push(opening);high.push(P)
    aperture(s,P,opening,glass)
  }
  const points=P=>P.map(([x,z])=>new T.Vector2(x,z))
  const indices=holes=>T.ShapeUtils.triangulateShape(points(outline),holes.map(points))
  const upper=[...outline,...high.flat()],under=[...outline,...low.flat()]
  const map=upper.map(([x,z])=>q(x,z,ridge(z)))
  const [tileW,b]=k.art.surfaces.sedum
  k.art.put('sedum',map,upper.map(([x,z])=>[x/tileW,-z/b]),0x96bc68,
    indices(high).map(([a,b,c])=>[a,c,b]))
  const bottom=under.map(([x,z])=>q(x,z,soffit(z)+.236))
  for(const [a,b,c] of indices(low))k.triangle(bottom[a],bottom[b],bottom[c],felt)
}

export function auditoriumRoof(s){
  const {k,q}=s,glass=[]
  k.art.area('Li Wen · planted roof and top lights',.264)
  for(let i=0;i<10;i++)perforated(s,i,glass)
  trusses(s)
  // Slight crown behind the high wing, then a continuous fall to the lake.
  for(const [x,n] of [[L,1],[R,-1]]){
    for(const [a,b] of [[F,crest],[crest,B]]){
      const near=b===B?-119.041:b
      const pts=[q(x,a,5.47),q(x,near,5.47),q(x,b,ridge(b)+.351),q(x,a,ridge(a)+.351)]
      k.art.put('quartz',pts,[[a/6,0],[near/6,0],[b/6,(ridge(b)-5.119)/6],[a/6,(ridge(a)-5.119)/6]],0xfcf3e9)
      beam(k,q(x+.164*n,a,ridge(a)+.212),q(x+.164*n,b,ridge(b)+.212),.362,.543,white)
      beam(k,q(x+1.117*n,a,ridge(a)+.022),q(x+1.117*n,b,ridge(b)+.022),1.461,.071,0x696b65)
    }
  }
  for(const z of [B,F]){
    const y=ridge(z)
    s.post((R+L)/2,z,R-L,.522,soffit(z)-.169,y+.338,white,0xdcd3c5,0,true)
  }
  k.flush('Li Wen · triangular top lights, edge beams and trusses')
  for(const p of glass)k.triangle(...p,0xedeedd)
  const mat=new T.MeshLambertMaterial({name:'Diffusing skylight',vertexColors:true,emissive:0xfffbe2,side:T.DoubleSide})
  k.flush('Li Wen · daylight lenses',false,mat)
}
