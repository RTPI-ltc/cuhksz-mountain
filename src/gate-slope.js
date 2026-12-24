// Panorama 189, right of the gateway. Cross sections go from the base
// of the retaining wall, past the terrace columns, to the dark gable.
// Heights on the inside of the bend are tied to north-slope.js.
import {site,between} from './site.js'
import {turf} from './grade.js'
import {groundcover,flax} from './border.js'
import {beam} from './spatial.js'
import {gateFrame} from './stone-gate.js'

const sections=[
  [[18.091,-18.841,76.23],[23.533,-18.127,86.672],[31.731,-17.054,86.672]],
  [[12.914,-17.521,73.199],[22.737,-16.153,85.519],[32.659,-14.906,86.58]],
  [[10.156,-13.218,73.088],[21.002,-12.844,83.341],[33.271,-11.183,85.698]],
  [[9.083,-8.355,72.915],[20.745,-9.295,81.773],[33.109,-8.221,85.451]],
  [[9.157,-3.257,72.831],[20.418,-5.29,79.484],[32.107,-3.488,84.446]],
  [[10.646,1.899,72.827],[21.195,-.789,78.342],[32.661,-.687,84.241]],
  [[13.291,1.722,72.866],[23.958,1.532,78.357],[33.651,.986,84.143]],
  [[18.846,2.614,72.875],[26.638,4.867,78.611],[35.191,1.747,84.733]],
  [[21.692,7.122,72.889],[29.193,8.222,78.783],[37.634,2.168,84.768]],
  [[23.963,14.81,72.94],[32.521,11.583,78.319],[42.892,5.044,85.346]],
  [[25.919,20.352,73.019],[36.481,15.996,78.577],[45.838,7.748,85.676]],
  [[28.232,24.761,73.127],[40.619,20.446,78.946],[50.527,9.323,86.345]],
  [[33.664,32.434,73.134],[46.709,24.436,79.99],[55.551,11.128,86.713]],
  [[42.372,34.47,73.327],[53.901,27.621,80.728],[61.715,12.976,87.476]],
  [[52.532,37.147,73.447],[60.552,29.438,81.298],[68.427,15.409,87.737]],
  [[59.126,39.413,73.366],[67.412,29.32,81.914],[74.989,17.449,88.146]],
  [[67.913,41.227,73.405],[74.947,30.221,82.213],[84.638,21.114,88.627]]
]

export function upperBank(g){
  const k=g.k
  const sample=(i,t)=>{
    const j=Math.min(Math.floor(i),sections.length-2)
    const [a,b,c]=sections[j].map((p,n)=>between(p,sections[j+1][n],i-j))
    const h=t<.5?t*2:2*t-1
    const p=t<.5?between(a,b,h):between(b,c,h)
    p[2]+=(t<.5?-.206:.718)*Math.sin(h*Math.PI)*Math.min(i/2,1)
    p[2]=Math.max(p[2],g.y(p[0],p[1])+.004)
    return p
  }
  const lift=([x,z,y])=>k.lift(g.p(x,z),y)
  for(let i=0;i<sections.length-1;i++){
    for(let j=0;j<3;j++)for(let a=0;a<12;a++){
      const m=i+j/3,n=i+(j+1)/3,b=a/12,c=(a+1)/12
      const v=[sample(m,b),sample(n,b),sample(n,c),sample(m,c)]
      turf(k,v.map(lift),v.map(([x,z])=>[x,z]),0xe2e6b1)
    }
  }
  const face=(i,t)=>{
    const [x,z,y]=sample(i,t)
    return site(k,[...g.p(x,z),g.angle],y)
  }
  for(const [i,t,r] of [[1,.324,3.19],[2.13,.41,3.874],[2.84,.173,2.987],[3.459,.426,4.117],
    [4.243,.314,3.198],[4.792,.539,3.716],[5.438,.16,2.683],[5.745,.649,3.989],
    [7.259,.733,3.572],[8.717,.764,2.881],[10.133,.817,3.294],[11.869,.742,3.193],
    [12.473,.799,2.887],[13.142,.714,3.408],[15.024,.462,4.003]]){
    const t0=face(i,t)
    t0.tree(0,0,r,.315+.26*Math.sin(i),3,-.136)
    for(let j=0;j<3;j++){
      const a=j*2.094,u=.928*Math.cos(a),v=.928*Math.sin(a)
      beam(k,t0.q(u,v,-.675),t0.q(0,0,2.511),.051,.065,j===1?0x577865:0x94734d)
    }
  }
  // Green mesh and a low rail, visible between the mast and the tablet.
  let last
  for(let i=7;i<=14;i+=.3333){
    const [x,z,y]=sample(i,.203)
    const p=site(k,gateFrame,y)
    p.post(x,z,.059,.067,-.247,1.25,0x477358)
    if(last){
      const [u,v,h]=last
      for(const d of [.18,.71,1.167])beam(k,k.lift(g.p(u,v),h+d),p.q(x,z,d),.041,.037,0x437650)
      const Q=[[u,v,h],[x,z,y],[x,z,y+1.181],[u,v,h+1.181]]
      k.art.skin('chain',Q.map(lift),k.dist([u,v],[x,z]),1.157,0x74af71)
    }
    last=[x,z,y]
  }
  for(let i=1.1;i<11.5;i+=.316){
    if(i>5.445&&i<7.741)continue
    const p=face(i,.118)
    groundcover(p,0,0,2.987,1.779,.739+.32*Math.sin(i*4.72),22,-.238)
    if(i>6.3)flax(p,.26,-.27,-.118,1.468)
  }
  k.flush('Upper Gate · slope below terrace and green mesh')
}
