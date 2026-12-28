// Outdoor frontage only. From the west VR 266 sees a low entry,
// open ironwork and a slatted wall, with the white Muse return beyond it.
// Aerial 92540879 shows both the striped shade and a separate grey cover.
import {site,signs,pi} from './site.js'
import {edge,milk,concrete} from './envelope.js'
import {museFrame} from './muse-grid.js'
import {courtDatum} from './muse-steps.js'
import {pennant} from './avenue.js'
import {beam} from './spatial.js'
import {spray} from './horticulture.js'

const wood=0xae7544,cream=0xe3e2db,teal=0x249b9f
function boards(e,a,b){
  const n=Math.round((b-a)/.233)
  e.bar(a,b,.196,.503,0xe0d9c7,.141)
  for(const h of [.71,1.971])e.bar(a,b,h,h+.081,0x785e48,.057,.035)
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n
    e.bar(x+.012,x+.208,.495,2.121,i%3===1?0xbb8458:wood,.102,.086)
  }
  for(let i=0;i<=(b-a)/3.7;i++){
    const x=a+3.7*i
    e.bar(x,x+.14,.306,2.168,cream,.101,.153)
  }
}
function iron(e,a,b){
  for(const u of [a,b]){
    e.bar(u-.134,u+.134,.217,2.53,milk,.367,.024)
    e.bar(u-.184,u+.184,2.498,2.628,concrete,.418)
  }
  for(const h of [.338,.844,1.884])e.bar(a,b,h,h+.064,0xa9c7cd,.098)
  const n=Math.round((b-a)/.157)
  for(let j=1;j<n;j++){
    const x=a+(b-a)*j/n
    e.bar(x,x+.037,.336,1.934,0x7d9ea6,.064,.043)
  }
}
function roundels(e,from,N){
  for(let i=0;i<N;i++){
    const x=from+i*1.039
    const p=(a,r,d)=>e.l.q(x+r*Math.cos(a),d,1.271+r*Math.sin(a))
    for(let j=0;j<18;j++){
      const a=j*pi/9,b=(j+1)*pi/9
      e.l.k.triangle(p(a,.289,.216),p(b,.289,.216),p(a,0,.216),0xcf6984)
      e.l.k.quad(p(a,.282,.224),p(b,.282,.224),p(b,.261,.224),p(a,.261,.224),0xf2ede2)
    }
    e.bar(x-.105,x+.104,1.176,1.403,0xf3eee1,.032,.224)
  }
}
function shade(s){
  const k=s.k
  const X=-80.067,Y=-59.412,U=-60.753,V=-45.476
  const h=3.642
  for(const x of [X,(X+U)/2,U]){
    for(const z of [Y,(Y+V)/2,V])s.post(x,z,.117,.127,.218,h+.229,cream)
    s.post(x,(Y+V)/2,.144,V-Y+.088,h+.061,h+.217,cream)
  }
  for(const z of [Y,V]){
    s.post((X+U)/2,z,U-X+.153,.159,h+.027,h+.245,cream)
    for(const x of [X,U])beam(k,s.q(x,z,h-.936),s.q(x+(x===X?.977:-.977),z,h+.177),.081,.085,cream)
  }
  // The bands sag slightly between the two cross rails.
  for(let i=0;i<10;i++){
    const z=Y+.441+(V-Y-.64)*i/10
    for(let j=0;j<16;j++){
      const p=(u,w)=>s.q(X+(U-X)*u/16,z+w,h-.192*Math.sin(u*pi/8)**2)
      k.quad(p(j,0),p(j+1,0),p(j+1,.962),p(j,.962),i%2?0xb3bd71:0xd3af84)
    }
  }
  s.post(-69.674,-59.581,18.998,.098,h+.117,h+.241,0xe5e2db)
  // Orange storage along the east edge, parallel to the building.
  s.post(-58.149,-55.219,1.071,8.409,.237,1.348,0xcd792c,0xe8ac52)
  for(let i=0;i<9;i++){
    const z=-58.921+i*.922
    s.post(-58.721,z,.082,.889,.369,1.271,0xd2853d)
    s.post(-58.772,z-.326,.021,.089,.701,.791,cream)
  }
}
function outerCanopy(s){
  const X=-91.006,Z=-49.653
  s.patch(X,Z,18.604,8.946,'granite',.225)
  for(let i=0;i<5;i++){
    const x=X+(i-2)*4.314
    for(const v of signs){
      const z=Z+v*3.736
      s.post(x,z,.098,.102,.188,2.996,0x8e9291)
      s.post(x,z,.213,.216,.195,.381,0x676b67)
      s.post(x,z,.09,.077,2.115,2.803,0xb7b9b8)
      beam(s.k,s.q(x,z,2.49),s.q(x,z-.812*v,3.211),.062,.072,0x95948e)
    }
    s.post(x,Z,.094,7.617,3.014,3.122,0x878986)
    s.bench(x,Z,pi/2,false)
    // Outward facing stainless steel cycle stands below the shade.
    for(let j=0;j<5;j++){
      const z=Z+1.995+j*.274
      for(const u of [x-.544,x+.544])s.post(u,z,.033,.037,.225,.681,0x9ea3a5)
      s.post(x,z,1.124,.041,.677,.718,0xafb1b3)
    }
  }
  for(const v of signs)s.post(X,Z+v*3.731,17.376,.135,2.995,3.153,cream)
  for(let j=0;j<29;j++){
    const x=X+(j-14)*.596
    s.post(x,Z,.572,7.548,3.132,3.209,j%2===1?0xb6b4aa:0x9f9e92)
  }
}

// From the net post (267f) two small timber roofs protrude above
// the timber boards. The inner play deck is estimated from their
// silhouettes and the return at the right edge of 267l.
function playDeck(s){
  const {k,post,q}=s
  const tile=0x88603d,trim=0x744628
  s.post(-62.541,-40.758,11.116,4.899,-4.921,.196,0xa8a496)
  s.patch(-62.548,-40.812,11.083,5.116,'oakDeck',.239,0xe2cfaf)
  const e=edge(s,[-68.109,-38.323],[-57.026,-38.323])
  e.bar(0,e.w,-4.927,.132,0x927f68,.101)
  e.panel(.024,e.w-.014,-4.911,.12,'basalt',.115,0xc9c8bd)
  e.bar(.013,e.w,-.073,.214,cream,.152,.037)
  for(let i=0;i<12;i++)e.bar(.011+i*.989,.034+i*.989,-4.902,.122,0x8c8576,.039,.12)
  boards(e,0,e.w)
  const wing=edge(s,[-68.097,-43.215],[-68.097,-38.323])
  boards(wing,0,wing.w)
  for(const [x,z,r,h] of [[-62.462,-42.714,1.537,3.114],[-59.073,-39.979,.984,2.267]]){
    post(x,z,r*1.68,r*1.68,.852,1.073,wood)
    for(const i of signs)for(const j of signs)post(x+i*r*.718,z+j*r*.718,.142,.142,.244,h+.095,trim)
    for(let j=0;j<4;j++){
      const at=(t,d,y)=>q(...k.point(x,z,t*r,d*r,j*pi/2),y)
      const ridge=q(x,z,h+r*.594)
      k.triangle(at(-1,1,h),at(1,1,h),ridge,tile)
      beam(k,at(-1,1,h),ridge,.052,.059,trim)
      beam(k,at(-1,1,h),at(1,1,h),.127,.117,trim)
      for(let i=1;i<8;i++){
        const f=i*.125
        beam(k,at(f-1,1-f,h+r*.594*f),at(1-f,1-f,h+r*.594*f),.026,.032,0x865032)
      }
      beam(k,at(-.694,.723,1.817),at(.694,.723,1.817),.076,.095,wood)
      for(let i=-4;i<=4;i++)beam(k,at(i*.146,.723,1.043),at(i*.146,.723,1.837),.061,.048,trim)
    }
    post(x,z,.129,.125,h+r*.58,h+r*.69,trim)
  }
  // Loop rungs between the two platforms.
  for(let i=0;i<11;i++){
    const x=-61.192+i*.175,z=-41.731+i*.12,h=.927+.573*Math.sin(i*pi/10)
    post(x,z,.134,.781,h,h+.071,wood,wood,.499)
    if(!(i%2))for(let j=0;j<8;j++){
      const p=a=>q(x+.266*Math.cos(a),z-.495*Math.cos(a),h+.545*Math.sin(a))
      beam(k,p(j*pi/8),p((j+1)*pi/8),.027,.026,0xddddbe)
    }
  }
  // The play terrace sits above a planted cut next to Muse C.
  const cheek=edge(s,[-55.039,-42.75],[-55.039,-69.994])
  cheek.panel(0,cheek.w,-4.812,.145,'basalt',.153,0xcabead)
  for(let j=0;j<26;j++){
    const u=.431+j*1.026
    cheek.bar(u,u+.041,-4.86,.218,0x78756e,.041,.143)
    spray(s,-56.344,-43.316-j*.956,.722,.886,.93,0x47713c,j*.923,.629)
  }
  cheek.bar(0,cheek.w,.082,.253,0xc6c3b6,.336,-.16)
  s.rail([-55.235,-43.021],[-55.235,-67.716],.211,1.125,0x858472,1.668)
  const g=site(k,museFrame)
  for(let j=0;j<10;j++){
    const u=-57.963-j*.956
    for(let i=0;i<3;i++)spray(g,u,-37.629+i*.644,1.18,.978,1.426,0x466838,j+.556*i,.442)
  }
  g.tree(-57.468,-36.009,2.942,.42,4)
  s.light(-67.265,-33.739,3.659)
}

export function kindergarten(k){
  const s=site(k,museFrame,courtDatum)
  s.post(-68.384,-56.62,26.838,27.776,-4.893,.199,0xb0ada2)
  s.patch(-68.392,-56.57,26.766,27.735,'buff',.212)
  s.patch(-68.516,-55.991,23.176,23.578,teal,.245)
  s.patch(-66.684,-46.844,15.119,4.217,'paving',.254)
  const gate=edge(s,[-80.367,-69.278],[-80.367,-43.168])
  gate.bar(0,4.104,.22,2.434,0xd7bb78,.411)
  for(let j=0;j<33;j++)gate.bar(.113+j*.121,.165+j*.121,.452,2.431,0xe6c88b,.065,.405)
  gate.bar(-.083,4.177,2.376,2.534,cream,.617,-.089)
  gate.bar(.008,4.133,.209,.501,0xc0ae86,.596,-.092)
  gate.sign(.123,3.96,.731,2.311,'香港中文大学（深圳）','附 属 幼 儿 园',
    {fg:'#738644',serif:true},.484)
  iron(gate,4.106,7.214)
  boards(gate,7.268,26.11)
  roundels(gate,8.334,4)
  gate.bar(12.762,17.18,.655,1.922,0x674941,.028,.193)
  for(let j=0;j<20;j++){
    const x=12.937+j%7*.583,h=.792+Math.floor(j/7)*.342
    gate.bar(x,x+.452,h,h+.308,0xe5e3dc,.017,.227)
    gate.bar(x+.081,x+.317,h+.14,h+.265,j%2?0xbb9084:0x85878c,.019,.247)
  }
  const front=edge(s,[-80.367,-43.168],[-57.05,-43.168])
  boards(front,0,12.307)
  roundels(front,3.261,4)
  playDeck(s)
  // The yellow name wall projects beyond the play yard. Leave the
  // walkway between the children's area and the gym's glazed end.
  const end=edge(s,[-57.05,-38.323],[-57.05,-67.683])
  boards(end,0,end.w)
  const rear=edge(s,[-57.05,-67.683],[-80.367,-67.683])
  rear.bar(.002,rear.w,.194,.491,0xb3ac95,.162)
  for(const h of [.541,1.606])rear.bar(0,rear.w,h,h+.061,cream,.103)
  for(let i=0;i<146;i++){
    const x=i*rear.w/146
    rear.bar(x,x+.028,.47,1.672,0xa8b9b0,.04,.017)
  }
  s.patch(-68.543,-68.986,22.894,2.133,'ash',.228)
  s.patch(-68.522,-68.062,22.431,.158,'grill',.234)
  s.path([[-81.953,-70.687],[-79.734,-70.694],[-79.499,-68.776],[-64.855,-68.808]],1.11,'granite',.237)
  const x=-78.278,z=-54.872
  s.post(x,z,1.264,1.186,.194,.438,concrete)
  s.post(x,z,.568,.564,.418,.671,milk)
  s.post(x,z,.075,.074,.588,9.624,0xb3b2aa)
  pennant(s,x,z,9.511,.766)
  for(const u of [-78.64,-74.851,-70.156]){
    s.tree(u,-42.421,2.334,.54,4,.213)
    for(let j=0;j<4;j++)spray(s,u-.95+j*.651,-42.514,.613,.767,.714,0x6c8f46,j*1.41,.29)
  }
  shade(s)
  outerCanopy(s)
  k.flush('P · kindergarten gate, outdoor play court and striped canopy')
}
