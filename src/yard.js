import {diligentia} from './dili-facades.js'
import {blockC} from './dili-c.js'
import {blockB} from './dili-b.js'
import {diligentiaA} from './dili-a.js'
import {fountainCourt,square} from './dili-court.js'
import {teaRoom} from './lai-en.js'
import {sunken,cafeWell} from './dili-square.js'
import {pierced} from './slab.js'
import {bDining} from './diligentia-hall.js'
import {gatePoint} from './diligentia.js'

// Diligentia's red forecourt, residential wings and C-block water garden.
// The local u axis points to the right of the gate, v is positive outwards.
export function yard(model,kit,items){
  const {box,flush,random}=kit
  const ground=82.27,ivory=0xf4f1e8,grey=0x92918f
  const {wing,details,s}=diligentia(kit)
  const P=(u,v)=>{const [x,,z]=gatePoint(u,v,0);return [x,z]}
  const add=(u,v,w,d,b,t,c,cap=c)=>box(...P(u,v),w,d,1.13,ground+b,ground+t,c,cap,true)
  const slab=(u1,v1,u2,v2,b,t,c,cap=c)=>add((u1+u2)/2,(v1+v2)/2,u2-u1,v2-v1,b,t,c,cap)
  const corners=(l,t,r,b)=>[[l,t],[l,b],[r,b],[r,t]]
  const pier=(u,v,top,w=.7)=>add(u,v,w,w,-.6,top,ivory)
  const strip=(u,v,w,d,h,c)=>add(u,v,w,d,h,h+.065,c)
  function bridge(u1,u2,v,depth,h){
    add((u1+u2)/2,v,u2-u1,depth,h-.34,h,0xb9b4a2)
    for(const s of [-1,1]){
      add((u1+u2)/2,v+s*depth/2,u2-u1,.2,h,h+.69,0xe5e1d4)
      strip((u1+u2)/2,v+s*depth/2,u2-u1,.09,h+1.12,0x414448)
      for(let u=u1;u<u2;u+=.85)add(u,v+s*depth/2,.05,.05,h+.68,h+1.15,0x4c5051)
    }
  }
  blockB(s,wing,bridge)
  diligentiaA(s,wing)
  blockC(s,wing)
  wing(corners(-20.3,-14.5,-6.8,1.2),-.5,12.65,4,0xdad6c9)
  bridge(-43,-19.5,-44.7,3.6,4.3)
  for(const u of [-42.6,-35,-27.5,-20])pier(u,-44.7,4.29,.42)
  flush('學勤 C · garden wing')
  // The portico between the two courts stays open below the garden roof.
  slab(-20.25,-46.05,-6.1,-14.5,12.1,12.59,ivory,grey)
  for(const u of [-19.3,-12.8,-6.93]){
    for(const v of [-15.11,-21.833,-24.221,-33.784,-36.206]){
      pier(u,v,12.28,.71)
      add(u,v,.752,.752,.01,.38,0xb1ada5)
    }
    add(u,-30.327,.51,31.637,11.78,12.25,0xe6dabe)
    for(const v of [-20,-29,-38]){
      add(u,-.1+v,2.2,6,12.58,12.88,grey)
      add(u,v,2.1,5.72,12.88,13.35,0x6a943f)
    }
  }
  for(const u of [-20.25,-6.1]){
    for(let j=0;j<62;j++)add(u,-14.65-j*.514,.035,.04,12.6,13.69,0x535557)
    add(u,-30.264,.068,31.632,13.62,13.7,0x535557)
  }
  for(let i=0;i<8;i++)add(-13.17,-16.689-i*3.976,14.04,.24,11.91,12.21,0xe3d8bf)
  flush('Diligentia · open colonnade and roof garden')
  // Colour bands run through the red square, with fine brick bond and grey apron.
  pierced(s,-6.5,-38.3,73,54.6,-.57,.001,0x999892,0x999892,[[-43,-19.6,-65.6,-48.94],cafeWell])
  slab(-43,-44,-40.75,-14.4,0,.022,0x5d605f)
  slab(-22.9,-44,-20.3,-14.4,0,.022,0x5d605f)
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
  hedge(-31,-42,16,.84);hedge(4.413,-55.36,1.112,11.79);hedge(26.654,-62,6.637,1)
  for(const [u,v] of [[-22,-33],[-40,-35],[6,-44],[-23,-18]]){
    for(const s of [-1,1])add(u+.98*s,v,.17,.56,0,.46,0x393734)
    for(let i=0;i<5;i++)add(u,v+i*.12-.24,2.7,.093,.46,.54,0xa76a42)
    for(let i=0;i<3;i++)add(u,v-.31,2.7,.1,.58+i*.116,.675+i*.116,0x965938)
  }
  flush('Diligentia · brick plaza, lawn and benches')
  for(const [u,v,r] of [[5.87,-48,3.47],[-40.273,-20,2.118],[-39.946,-37,2.235],[-24,-36,2.47]]){
    kit.plant(...P(u,v),r,.51,u< -36?3:2,ground+.1)
  }
  square(s)
  fountainCourt(s)
  details()
  bDining(s)
  teaRoom(s)
  sunken(s)
}
