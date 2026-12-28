// University panorama 70007953. The outward view to the library and
// the return view across the decorated rail locate this camera on turf.
import {pi,signs} from './site.js'
import {beam} from './spatial.js'

// Each tree sits on a shallow mound folded around an L-shaped stone
// seat. At its free ends the cap tapers down into the grass.
function seat(s,x,z,turn,brace){
  const {q,k}=s
  const at=(u,v)=>k.point(x,z,u,v,turn)
  const p=(u,v,y)=>q(...at(u,v),y)
  const h=.539,y=.185
  for(const along of [0,1]){
    const pt=(u,v,h)=>along?p(v,u,h):p(u,v,h)
    const steps=[along?.487:0,1.192,2.313,3.376,4.415,5.607]
    const rise=d=>h-Math.max(0,d-2.313)*.108
    for(let j=1;j<steps.length;j++){
      const a=steps[j-1],b=steps[j]
      const u=rise(a),v=rise(b)
      for(const side of [0,.487]){
        k.quad(pt(a,side,y-.03),pt(b,side,y-.03),pt(b,side,v-.083),pt(a,side,u-.083),0x928e85)
        k.quad(pt(a,side,u-.083),pt(b,side,v-.083),pt(b,side,v),pt(a,side,u),0xa3a098)
      }
      const cap=[pt(a,0,u),pt(a,.487,u),pt(b,.487,v),pt(b,0,v)]
      k.quad(...(along?cap.reverse():cap),j%2?0xcdc9b7:0xddd9c7)
      if(j>1)beam(k,pt(a,0,u+.002),pt(a,.487,u+.002),.012,.007,0x827c6e)
    }
  }
  // Joint grass surface, including the fall away from each stone arm.
  const ring=[[.457,.457,h-.035],[.457,2.311,h-.043],[.457,5.58,y],[3.827,4.835,y],
    [5.013,3.316,y],[5.58,.457,y],[2.311,.457,h-.043]]
  const centre=[1.964,1.936,h-.061]
  for(let i=0;i<ring.length;i++){
    const pts=[centre,ring[i],ring[(i+1)%ring.length]]
    k.art.put('lawn',pts.map(v=>p(...v)),pts.map(([a,b])=>[a/12,-b/12]),0xe3e4a5,[[0,1,2]],false)
  }
  const a=brace?2.644:1.892,b=brace?.758:1.486
  s.tree(...at(a,b),brace?2.462:3.417,.462,3,h-.104)
  if(!brace)return
  for(let i=0;i<3;i++){
    const u=Math.cos(i*2*pi/3+.113),v=Math.sin(i*2*pi/3+.113)
    beam(k,p(a+u*2.137,b+v*2.137,.173),p(a+u*.134,b+v*.134,3.624),.054,.065,0x266258)
  }
}
function cover(s,x,z){
  const {post}=s
  post(x,z,.461,.443,.153,.192,0xc0bda6)
  for(const m of signs){
    post(x,z+m*.173,.442,.035,.193,.199,0x777962)
    post(x+.202*m,z,.024,.367,.193,.201,0x7c7e69)
  }
  for(let j=0;j<6;j++)post(x+(j-2.5)*.06,z,.043,.267,.191,.202,0x626963)
}

export function libraryLawn(s){
  const {k,post,patch}=s
  // Two changes of direction at the end of the lawn. Leave a paved
  // strip between turf and ribbon rail, and continue it under the fins.
  // Keep the grass edge and the seats from 17. Cut the pavement
  // at the glazing seen from the opposite level in 135r.
  patch(362.269,1.601,57.328,19.898,'granite',.149,0xf6f3e8)
  patch(338.612,12.931,10.019,2.864,'granite',.149,0xf6f3e8)
  patch(382.618,12.931,16.474,2.864,'granite',.149,0xf6f3e8)
  s.fill([[333.684,-4.966],[367.19,-4.966],[367.19,-8.206],[384.042,-8.206],
    [384.042,-6.491],[387.218,-6.491],[387.218,12.041],[374.39,12.041],
    [374.39,7.25],[368.109,7.25],[368.109,10.413],[333.684,10.413]],'lawn',.167,0xd2e19e)
  patch(350.526,-6.48,33.372,3.385,'granite',.162,0xfaf4e8)
  patch(389.31,2.75,4.17,24.94,'granite',.165,0xf7f4ea)
  for(let i=0;i<14;i++){
    const x=i%2?338.327:334.948
    const z=-4.551+Math.floor(i/2)*.622
    patch(x,z,.451,.416,'sand',.174)
  }
  patch(336.638,-2.512,2.774,4.116,'granite',.181)
  seat(s,374.115,-.707,pi,true)
  seat(s,383.889,2.762,pi/2,false)
  seat(s,364.231,4.322,pi/2,true)
  for(const x of [343.239,353.455])s.tree(x,-1.138,3.021,.532,3,.166)
  for(const x of [345.67,353.831])s.tree(x,5.88,3.02,.47,3,.167)
  for(const x of [348.03,356.13])s.bench(x,9.16)
  for(const pair of [[386.271,-6.057],[378.04,-6.633],[366.078,-4.449]])cover(s,...pair)
  // Small edge posts by the sunken garden.
  for(const x of [374.295,384.033]){
    for(const m of signs)post(x+m*.073,-8.217,.029,.036,.143,.872,0xc2c4c4)
    post(x,-8.218,.178,.044,.847,.902,0xc2c4c4)
    post(x,-8.217,.263,.158,.146,.205,0xd7d8d3)
  }
  k.passage('Library lawn · cross to the couplet',
    s.q(329.74,-6.331,0.142),
    s.q(337,-6.304,0.163),
    s.q(348.3,-6.201,0.159),
    s.q(360.337,-6.135,0.161),
    s.q(366.716,-6.134,0.165),
    s.q(375.123,-5.375,0.173),
    s.q(380.955,-5.014,0.172),
    s.q(387.246,-5.014,0.151),
    s.q(391.295,-6.713,0.156))
  k.passage('Library lawn · through to lotus pond',
    s.q(391.295,-6.713,0.156),
    s.q(396.276,-7.198,0.149),
    s.q(396.692,-13.84,0.151),
    s.q(397.391,-23.457,0.152),
    s.q(398.194,-35.156,0.152),
    s.q(398.903,-45.682,0.149),
    s.q(398.322,-49.863,0.15),
    s.q(392.353,-49.995,0.147),
    s.q(381.263,-50.041,0.147),
    s.q(371.436,-50.16,0.147))
  k.passage('Library lawn · from flag gallery to ribbon rail',
    s.q(395.051,-5.212,.148),s.q(387.246,-5.014,.151),s.q(380.955,-5.014,.172),
    s.q(380.973,-8.848,.147),s.q(380.96,-9.321,.147))
}
