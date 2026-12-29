// Lawn on each side of the lower square, visible in VR 4. The red
// standpipes are on the teaching side. Heights and crown shapes vary.
import {site,lowerGrid,signs} from './site.js'
import {column,beam} from './spatial.js'
import {sapling,floweringTree} from './horticulture.js'

const white=0xe8e7e3,alloy=0x8a8d94,scarlet=0xb63333

function fixture(f,x,z,side){
  const {k,q,post}=f
  column(f,x,z,.077,-.222,6.061,white,12,.052)
  column(f,x,z,.108,.136,1.247,white,10,.086)
  post(x,z,.189,.237,1.908,3.031,alloy)
  post(x-.092,z,.023,.224,1.948,2.998,0xb2b1b6)
  for(const j of signs){
    const u=x+j*1.044,v=z+side*.391,h=j>0?6.011:4.78
    beam(k,q(x,z,h-.231),q(u,v,h),.056,.078,white)
    post(u,v,.324,.152,h-.076,h+.028,white,alloy,.348*j*side)
    post(u,v,.231,.121,h-.09,h-.072,0xd2d6d3)
    const c=x+.591*j
    post(c,z,.11,.059,3.876,3.962,0xa8aab3)
  }
  if(side>0){
    beam(k,q(x,z,5.336),q(x+.471,z,5.338),.063,.063,white)
    column(f,x+.471,z,.127,5.095,5.298,alloy,12,.087)
    column(f,x+.471,z,.081,4.976,5.112,0x494951,12,.119)
    column(f,x,z,.02,6.039,6.531,white,8)
  }
}

function standpipe(f,x,z){
  column(f,x,z,.104,.111,1.132,scarlet,12)
  column(f,x,z,.139,1.076,1.202,0xd4493f,12,.104)
  column(f,x,z,.045,1.199,1.243,scarlet,10)
  for(const y of [.265,.866,1.037])column(f,x,z,.128,y,y+.051,0xcd3c3a)
  for(const s of signs){
    f.post(x,z+.131*s,.137,.152,.91,1.087,scarlet)
    f.post(x,z+.241*s,.157,.068,.92,1.074,0xa6a0a1)
  }
}

function island(f,z,positions,w,d,back){
  const x=799.851-w*.5
  f.patch(x,z,w+.198,d+.19,'granite',.206)
  f.patch(x,z,w,d,'lawn',.237,0xe2e7aa)
  for(const j of signs){
    f.post(x,z+j*(d*.5+.037),w+.114,.077,.137,.266,0xaaa4a2)
    f.post(x+j*(w*.5+.037),z,.077,d,.137,.272,0xaaa4a2)
  }
  for(const [i,[u,v,h]] of positions.entries()){
    if(back&&i===0)floweringTree(f,u,v,1.103,2.011,.218,.761)
    else sapling(f,u,v,h,.229,1.899*i+back)
    for(const a of signs)for(const b of signs){
      const U=u+a*h*.882,V=v+b*h*.861
      beam(f.k,f.q(U,V,.264),f.q(u+a*.055,v+b*.049,h*1.696),.042,.044,0x586159)
      f.post(U,V,.076,.072,.183,.414,0x5c655f)
    }
  }
}

export function gatePlanting(k){
  const s=site(k,lowerGrid,54.24)
  island(s,30.758,[[794.087,30.536,1.657],[789.106,30.879,1.535],[782.292,30.414,1.487]],21.85,7.669,0)
  island(s,-.781,[[794.744,-.632,1.503],[789.786,-.992,1.47],[782.207,-.893,1.396]],21.298,6.082,1)
  fixture(s,799.675,27.426,1)
  fixture(s,799.629,2.768,-1)
  for(const x of [797.786,798.667])standpipe(s,x,27.619)
  k.flush('East Gate · lawns, red standpipes and paired lamps')
}
