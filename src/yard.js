import * as T from 'three'
import {gatePoint} from './diligentia.js'

// Diligentia's red forecourt, residential wings and C-block water garden.
// The local u axis points to the right of the gate, v is positive outwards.
export function yard(model,kit,items){
  const {box,block,quad,ring,facade,flush,oval,random}=kit
  const ground=82.27,ivory=0xf4f1e8,gold=0xe3ae36,warm=0xe5dfcc,grey=0x92918f
  const finish=[0xefd28e,gold,0x81939d]
  const P=(u,v)=>{const [x,,z]=gatePoint(u,v,0);return [x,z]}
  const add=(u,v,w,d,b,t,c,cap=c)=>box(...P(u,v),w,d,1.13,ground+b,ground+t,c,cap,true)
  const slab=(u1,v1,u2,v2,b,t,c,cap=c)=>add((u1+u2)/2,(v1+v2)/2,u2-u1,v2-v1,b,t,c,cap)
  const corners=(l,t,r,b)=>[[l,t],[l,b],[r,b],[r,t]]
  function wing(pts,lo,hi,floors,paint=warm){
    const footprint=ring(pts.map(p=>P(...p)))
    block(footprint,ground+lo,ground+hi,paint,0xccc8bd,true)
    facade(footprint,ground+Math.max(.05,lo),ground+hi,floors,'dormitory',0xe0ca99,ivory,finish)
  }
  const pier=(u,v,top,w=.7)=>add(u,v,w,w,-.6,top,ivory)
  const strip=(u,v,w,d,h,c)=>add(u,v,w,d,h,h+.065,c)
  function lobby(u,v,w,d,height){
    add(u,v,w,d,0,height,0x507381)
    for(let i=-w/2;i<=w/2;i+=1.2)add(u+i,v+d/2,.078,.17,.02,height,ivory)
    for(let j=-d/2;j<=d/2;j+=1.2)add(u-w/2,v+j,.17,.078,.02,height,ivory)
    for(let y=2.8;y<height;y+=.78)strip(u,v,w+.23,d+.23,y,ivory)
  }
  function bridge(u1,u2,v,depth,h){
    add((u1+u2)/2,v,u2-u1,depth,h-.34,h,0xb9b4a2)
    for(const s of [-1,1]){
      add((u1+u2)/2,v+s*depth/2,u2-u1,.2,h,h+.69,0xe5e1d4)
      strip((u1+u2)/2,v+s*depth/2,u2-u1,.09,h+1.12,0x414448)
      for(let u=u1;u<u2;u+=.85)add(u,v+s*depth/2,.05,.05,h+.68,h+1.15,0x4c5051)
    }
  }
  // North student wing with a four-storey passage and three crossing galleries.
  wing(corners(-19.6,-80,-6,-46),-.5,25.25,8)
  wing(corners(-6,-80,3,-65.6),3.15,25.25,7)
  wing(corners(-2.7,-80,3,-65.6),-.5,3.15,1)
  slab(-6,-80,-2.7,-65.5,-.7,.01,0x914737)
  wing(corners(14,-80,31.8,-65.6),-.5,25.25,8)
  wing(corners(3,-80,14,-65.6),12.62,25.25,4)
  for(const u of [3,14])add(u,-72.8,.25,14.6,-.15,12.65,gold)
  for(const h of [3.15,6.3,9.45])bridge(3,14,-72,3.3,h)
  flush('學勤 B · elevated walkways')
  // East wing. The entrance lobby turns the corner under two residential floors.
  wing([[7,-.6],[7,-16.2],[26.8,-16.2],[27,-9.8],[30.5,-9.8],[34,-17],[28.8,-20],[34.3,-30],[53.4,-36.3],[35,-.9]],9.45,25.25,5)
  wing([[19,-.6],[19,-16.2],[26.8,-16.2],[27,-9.8],[30.5,-9.8],[34,-17],[28.8,-20],[34.3,-30],[53.4,-36.3],[35,-.9]],-.35,9.45,3)
  wing([[17,-39],[34.4,-30],[29,-20],[17,-26]],6.3,12.74,2,0xf4e5bd)
  wing(corners(17,-58,32,-39),6.3,12.74,2,0xf4e5bd)
  wing([[32,-47.7],[53.4,-36.3],[34.3,-30],[31.9,-31]],12.62,25.25,4)
  slab(31.2,-47.5,32,-33,0,12.63,0xe7a039)
  for(const y of [3.15,6.3,9.45])bridge(31.9,45,-35.9,3,y)
  pier(17.36,-38.4,6.4);pier(17.36,-29,6.4);pier(17.36,-48,6.4)
  slab(17,-38.7,18,-34,.3,6.4,0xd6a052)
  lobby(24.5,-46,11,17,6.25)
  lobby(24,-33,9,7.5,6.25)
  slab(17,-58,31.9,-54,0,6.3,gold)
  for(let i=0;i<3;i++)slab(14.9+i*.42,-55,30,-28-i*.35,.03,.19+i*.143,0x777977)
  flush('學勤 A · lobby and stepped plinth')
  // West wing and its ground-level through-passage.
  wing(corners(-58,-14.5,-20.3,.8),-.6,25.2,8)
  wing(corners(-58,-46.9,-43,-31.8),-.56,25.2,8)
  wing(corners(-58,-26,-43,-14.5),-.5,25.2,8)
  wing(corners(-58,-31.8,-43,-26),12.62,25.2,4)
  for(const h of [3.15,6.3,9.45]){
    add(-49,-28.9,3.3,5.8,h-.28,h,ivory)
    for(const u of [-50.65,-47.35]){
      add(u,-28.9,.2,5.8,h,h+.75,ivory)
      add(u,-28.9,.12,5.8,h+.75,h+1.1,0x4f5454)
    }
  }
  for(const v of [-26,-31.8])add(-50.5,v,15.1,.23,0,12.62,gold)
  slab(-58,-31.8,-42.9,-26,-.55,.02,0xa85b43)
  wing(corners(-20.3,-14.5,-6.8,1.2),-.5,12.65,4,0xdad6c9)
  bridge(-43,-19.5,-44.7,3.6,4.3)
  for(const u of [-42.6,-35,-27.5,-20])pier(u,-44.7,4.29,.42)
  flush('學勤 C · garden wing')
  // The portico between the two courts stays open below the garden roof.
  slab(-20.25,-43,-6.1,-14.5,12.1,12.59,ivory,grey)
  for(const u of [-19.3,-12.8,-6.93]){
    for(let j=0;j<=4;j++){
      const v=-15-j*6.75
      pier(u,v,12.28,.71)
      add(u,v,.742,.742,.65,4.8,[0x366e94,0xdd914e,0x476d6c,0xb55347,0x516d88][j])
      add(u,v,.752,.752,4.77,4.91,ivory)
    }
    add(u,-28.7,.51,28,11.78,12.25,0xe6dabe)
    for(const v of [-20,-29,-38]){
      add(u,-.1+v,2.2,6,12.58,12.88,grey)
      add(u,v,2.1,5.72,12.88,13.35,0x6a943f)
    }
  }
  for(const u of [-20.25,-6.1]){
    for(let j=0;j<55;j++)add(u,-14.65-j*.514,.035,.04,12.6,13.69,0x535557)
    add(u,-28.75,.068,28.55,13.62,13.7,0x535557)
  }
  // Coloured panels beneath the garden deck, loosely inspired by the festival canopy.
  const tiles=[0x0e6777,0xca492b,0x86ac48,0xe59c37,0xd1608c,0x528eaf,0xf0ca6d]
  for(let i=0;i<11;i++)for(let j=0;j<21;j++){
    const u=-19.82+i*1.238,v=-15.2-j*1.31
    add(u,v,1.222,1.294,12.05,12.11,tiles[(i*i+Math.floor(j/2)+i*j)%7])
  }
  flush('Diligentia · open colonnade and roof garden')
  // Colour bands run through the red square, with fine brick bond and grey apron.
  slab(-43,-65.6,30,-11,-.57,.001,0x999892)
  slab(-43,-44,-40.75,-14.4,0,.022,0x5d605f)
  slab(-22.9,-44,-20.3,-14.4,0,.022,0x5d605f)
  slab(-6.4,-65.5,2.8,-10.7,.002,.012,0xb96954)
  for(const u of [-6.15,-3,.2,2.7])add(u,-38.64,.4,53.4,.012,.026,0xb9b7b0)
  for(let j=0;j<100;j++)add(-1.91,-12.3-j*.53,8.96,.02,.026,.038,0x875446)
  for(let j=0;j<24;j++)add(7.61,-38.8+j*.53,9.16,.026,.005,.022,0x797b7e)
  for(let j=0;j<24;j++)add(3.1+j*.49,-31.6,.026,14.8,.005,.02,0x7c7f80)
  slab(12.45,-56,16.7,-23,.01,.038,0xd2ad62)
  for(let j=0;j<10;j++)add(14.42,-24.65-j*3.27,4.66,.38,.04,.054,0xbab6ad)
  slab(5.4,-25,17,-17.25,0,.082,0x7c9f54)
  for(const u of [-37.3,-25.65])add(u,-29.5,6.77,18.88,.012,.09,0x659c3d)
  for(const v of [-39.67,-19.1])add(-31.3,v,20.7,.85,.04,.13,ivory)
  function hedge(u,v,w,d){
    add(u,v,w+.34,d+.34,.02,.36,0x8a8070)
    add(u,v,w,d,.36,.91,0x4f863e)
    const n=Math.floor(Math.max(w,d)/.66)
    for(let i=0;i<n;i++){
      const shift=(i-(n-1)/2)*.66
      add(u+(w>d?shift:0),v+(w>d?0:shift),w>d?.65:w,w>d?d:.65,.9,.96+.14*random(),i%2?0x538b40:0x619746)
    }
  }
  hedge(-22,-23,1.17,10);hedge(-41.7,-20,1.1,8);hedge(-41.6,-37.5,1.1,9)
  hedge(-31,-42,16,.84);hedge(7,-48,7,5.1);hedge(-4.8,-57,1.07,12);hedge(21,-62,10,1)
  for(const [u,v] of [[-22,-33],[-40,-35],[10,-44],[6,-44],[-23,-18]]){
    for(const s of [-1,1])add(u+.98*s,v,.17,.56,0,.46,0x393734)
    for(let i=0;i<5;i++)add(u,v+i*.12-.24,2.7,.093,.46,.54,0xa76a42)
    for(let i=0;i<3;i++)add(u,v-.31,2.7,.1,.58+i*.116,.675+i*.116,0x965938)
  }
  flush('Diligentia · brick plaza, lawn and benches')
  // Tree crowns consist of irregularly sized lobes, with the main shade tree
  // off the centreline to preserve the view of the gallery from the gate.
  const geometry=new T.DodecahedronGeometry(1,0)
  const mats=[0x4a813d,0x64943d,0x749e49,0x375f3b,0x527f39,0xd38994].map(color=>new T.MeshLambertMaterial({color}))
  for(const [u,v,scale] of [[7,-48,1],[-40.5,-20,.7],[-40,-37,.65],[-24,-36,.58]]){
    const [x,z]=P(u,v)
    block(oval(x,z,.24*scale,.24*scale,0,8),ground,ground+4.72*scale,0x75573d)
    for(let i=0;i<19;i++){
      const radius=(i%6)*.63*scale,angle=i*2.4
      const m=new T.Mesh(geometry,mats[i===6||i===12?5:i%5])
      m.name='Garden canopy';m.position.set(x+Math.sin(angle)*radius,ground+6.25*scale-radius*.65,z+Math.cos(angle)*radius)
      m.scale.setScalar(scale*(1.32+random()*.66));m.scale.y*=.79
      m.rotation.y=angle;m.castShadow=m.receiveShadow=true;model.add(m)
    }
  }
  // Square shallow fountain in C court.
  add(-31.35,-29,6.3,6.3,.001,.19,0x5c6769)
  add(-31.35,-29,5.87,5.87,.19,.202,0x418493)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const [x,z]=P(-31.35+i*.93,-29+j*.93)
    const height=.48+.55*random(),c=0xd2f6fb
    const from=oval(x,z,.13,.13,0,6)
    block(from,ground+.21,ground+.31,0xb9dde1)
    kit.sides(from,ground+.31,ground+height,c,oval(x+.12,z,.038,.045,0,6))
    for(let a=0;a<4;a++){
      const r=oval(x+Math.cos(1.57*a)*.14,z+Math.sin(1.57*a)*.14,.037,.037,0,4)
      kit.sides(r,ground+.22,ground+height*(.78+random()*.44),0xafdae6,oval(x+.16,z,.018,.018,0,4))
    }
    kit.sides(oval(x,z,.28,.28,0,14),ground+.216,ground+.216,c,oval(x,z,.32,.32,0,14))
  }
  flush('Diligentia · fountain')
}
