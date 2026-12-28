// Harmonia. The rooftop equipment and the back of the U are registered
// to the two aerial scenes. The front shading follows the lower plaza.
import {rectCorners} from './site.js'
import {edge,shell,parapet,metal} from './envelope.js'
import {cantilever} from './residential.js'
import {harmoniaRoof} from './college-roofs.js'
import {room} from './community-rooms.js'
const white=0xf2f0e9,wall=0xe5e4e0,wine=0x762b2b,terra=0xa54b40
const glass=[0x98a1b0,0xc5cfdf,0xa2b2c7,0x96a6b7,0xc2c8dc,0xd1ccca]
const slate=0x515860,sand=0xdbd6d1

// Window groups have vertical reveals, louvre panels below the sill,
// an intermittent wider post and a narrow line of dark metal over the shade.
function sunbreak(e,a,b,y,h,rows,n,spans){
  const pitch=(b-a)/n,level=(h-y)/rows
  const depth=.908
  for(let j=0;j<rows;j++){
    const lo=y+j*level,hi=lo+level,sill=level*.362+lo
    e.bar(a,b,lo-.068,lo+.128,white,depth+.124,-.031,white,true)
    e.bar(a,b,lo+.108,sill,0xaba8a2,.054,depth-.065)
    e.panel(a+.046,b-.054,lo+.167,sill-.053,'louver',depth+.012,0xe2dfdc)
    e.bar(a,b,sill-.069,sill+.063,wall,.152,depth-.082)
    for(let k=0;k<n;k++){
      const x=a+k*pitch,X=x+pitch
      const w=k%spans===0?.21:.09
      e.bar(x-w/2,x+w/2,sill-.06,hi-.025,white,depth+.08,-.022)
      e.panel(x-.059,x+.048,lo+.1,sill,white,depth+.053)
      e.pane(x+.076,X-.086,sill+.088,hi-.151,glass[(j*5+k+Math.floor(k/7))%6],.083,2)
      e.panel(x+pitch*.5-.031,x+pitch*.5+.031,sill+.097,hi-.162,metal,.124)
      // Pale fabric is visible behind some of the sliding panes.
      if((j*13+k*7)%11<6){
        const w=.093+pitch*((j*21+k*17)%7)/40
        const r=(k+j)%2?X-.116:x+.121+w
        e.panel(r-w,r,sill+.126,hi-.22,0xcac8bf,.113)
        e.panel(r-w*.76,r-w*.592,sill+.126,hi-.22,0x9b9b99,.128)
      }
      if((k+j*3)%7===0){
        const {q}=e.l
        const L=x+.152,R=x+pitch*.454
        e.l.k.quad(q(L,.212,sill+.14),q(R,.584,sill+.14),q(R,.584,hi-.218),q(L,.212,hi-.218),0x8093a2)
        e.panel(x+.696*pitch,x+.793*pitch,sill+.171,sill+.438,wall,.157)
      }
    }
  }
  e.bar(a-.074,a+.076,y-.102,h+.046,white,1.028,-.024)
  e.bar(b-.078,b+.06,y-.103,h+.046,white,1.031,-.017)
  e.bar(a,b,h-.114,h+.107,white,1.054,-.01,wall,true)
}

function shaft(e,x,X,y,h,rows,count){
  const width=(X-x)/count,step=(h-y)/rows
  e.panel(x,X,y,h,0x546376,.892)
  for(let i=0;i<=count;i++){
    const u=x+i*width
    e.bar(u-.036,u+.033,y,h+.114,0xaaaeb0,.149,.867)
    if(i===count)continue
    for(let j=0;j<rows;j++){
      const a=y+j*step,b=a+step,t=glass[(i*3+j)%6]
      if((i===1||i===count-2)&&j%2!==0){
        e.panel(u+.034,u+width-.032,a+.018,b-.016,'louver',.939,0x959eac)
      }else{
        e.pane(u+.036,u+width-.033,a+.039,b-.017,t,.946)
        e.panel(u+.042,u+width-.038,a+.195,a+.241,slate,.967)
      }
    }
  }
  for(let j=0;j<=rows;j++){
    const a=y+j*step
    e.bar(x,X,a-.044,a+.032,0xb6bfcb,.082,.938)
  }
}

function returns(e,y,h,floors,red=false){
  const W=e.w
  e.panel(.005,W-.008,y+.001,h-.006,'porcelain',.048)
  e.windows(y+.214,h-.517,floors,{width:.627,bay:3.33,height:.538,dep:.113,trim:white,div:2,face:.051,blinds:true})
  if(red)e.bar(.038,.692,y,h+.017,terra,.136,.087)
}

function aBlock(s){
  const y=3.754,breakAt=15.914,h=28.226,z=-34.794
  const west=-17.684,east=21.213
  const P=[[west,-61.714],[west,-41.229],[-4.902,-41.229],[-4.902,z],
    [east,z],[east,-61.732],[12.858,-61.732],[12.858,-49.463],[-9.24,-49.463],[-9.24,-61.714]]
  const E=shell(s,P,y,h,wall,'roof',0xfefefe,true)
  const outer=edge(s,[0,z],[1,z])
  s.post(-11.288,-38.073,12.814,6.457,y,breakAt,wall,white,0,true)
  s.post(-13.971,-37.88,7.338,6.336,breakAt-.091,26.532,0x8694a8,0xb1b8b0,0,true)
  s.post(1.764,-39.107,39.047,8.473,y-.101,y+.157,wall,sand,0,true)
  outer.bar(west,east,y-.128,y+.116,white,1.216,-.08,sand,true)
  sunbreak(outer,west,3.638,y+.157,breakAt,3,11,3)
  shaft(outer,3.773,10.402,y+.153,breakAt,6,5)
  // Recessed red stairwell, with the lintel continuous above.
  outer.bar(10.489,16.969,y+.104,breakAt,wine,.937,-.693)
  outer.bar(10.405,10.62,y+.139,breakAt,terra,.733,.26)
  outer.panel(10.788,16.857,y+.067,y+.969,'screen',.904,0x90969c)
  outer.bar(10.618,16.973,y+.931,y+1.004,metal,.117,.85)
  sunbreak(outer,17.103,east,y+.159,breakAt,3,2,2)
  sunbreak(outer,-4.794,east,breakAt+.091,h-.112,3,6,2)
  for(let i=0;i<6;i++){
    const a=-4.796+4.331*i
    for(let j=0;j<3;j++){
      const y=breakAt+1.618+4.033*j
      outer.panel(a+.061,a+4.239,y,y+.833,'screen',.836,0xb1b1b6)
      outer.bar(a+.048,a+4.246,y+.823,y+.886,sand,.114,.817)
      for(let k=1;k<4;k++)outer.panel(a+k*1.078-.025,a+k*1.078+.026,y,y+.854,metal,.867)
    }
  }
  shaft(outer,-17.624,-10.337,breakAt+.041,26.397,6,5)
  for(let i=0;i<8;i++)s.post(-16.954+.848*i,-34.56,.067,1.583,26.537,26.854,metal)
  for(let i=0;i<3;i++)s.post(-13.904,-35.258+i*.752,6.967,.071,26.762,26.863,metal)
  outer.bar(-10.371,-4.918,breakAt,breakAt+.081,white,.258,.771)
  outer.panel(-10.311,-4.913,breakAt+.083,breakAt+1.236,'screen',.845,0xd6d9dc)
  E[1].panel(.01,12.775,breakAt+.187,h-.096,wine,.218)
  E[1].pane(7.292,12.613,breakAt+.317,breakAt+3.025,0xb5bcc7,.254,5)
  E[2].panel(.039,6.367,breakAt+.069,h-.05,wine,.076)
  cantilever(E[0],y,h,6,{bays:9,accent:0x9b9ca1,rim:white,reach:.738,barDepth:.096})
  const link=edge(s,[west,-34.603],[west,-41.276])
  shaft(link,.068,6.531,y+.011,26.383,10,4)
  for(const i of [4,5,6,7,8,9])returns(E[i],y,h,6,i===6||i===8)
  parapet(s,P,h,0xe2e3e6,.244,.396)
  harmoniaRoof(s,'A',h)
  s.k.flush('Harmonia A · broken roofline, louvres and glazed stairs')
}

function bBlock(s){
  const x=8.627,back=34.027,z=-4.871,Z=38.22,y=4.063,h=31.519
  // B is taller at the lower end of the slope. The high part of the
  // arcade faces the stairs up from the outdoor sports court.
  const P=rectCorners((x+back)/2,(z+Z)/2,back-x,Z-z)
  // Two loggias in the sports-court photograph have a shadowed ceiling
  // and a balustrade in front of a deep red return. The second is open
  // to the sky except for a beam between the wings.
  const alcoves=[[5.631,11.41,y+3.887,y+15.632],[27.219,33.839,19.703,h]]
  const depth=4.066,perimeter=[P[0]]
  for(const [a,b] of alcoves)perimeter.push([x,z+a],[x+depth,z+a],[x+depth,z+b],[x,z+b])
  // A narrow gallery is visible through the five-light window of B204.
  // Pull the first slab back around it. The upper floors bridge the gap.
  const outer=[...perimeter,...P.slice(1)]
  shell(s,outer,11.498,h,wall,'roof',0xffffff,true)
  const lower=[P[0],[x,25.087],[19.36,25.087],[19.36,30.87],[x,30.87],...P.slice(1)]
  shell(s,lower,7.625,11.498,wall,sand,0xffffff,true)
  s.post(11.388,27.986,5.522,5.808,7.625,11.498,wall,sand,0,true)
  const bridge=edge(s,[19.387,30.858],[14.077,30.858])
  bridge.pane(.34,4.973,8.401,10.539,0x90a0a7,.062,5,2)
  bridge.bar(.04,5.193,8.267,8.43,white,.287,.002)
  bridge.bar(.018,5.271,7.167,7.658,white,.557,-.355,white,true)
  const E=P.map((p,i)=>edge(s,p,P[(i+1)%P.length]))
  const e=E[0]
  for(const [a,b,L,H] of alcoves){
    const t=a===alcoves[0][0]
    e.bar(a-.026,b+.017,7.621,L+.032,wall,depth+.034,-depth,sand,true)
    if(t){
      e.bar(a-.012,b+.014,H,h,wall,depth+.061,-depth,0x9d9d9a,true)
      e.panel(a-.025,b+.041,L+.052,H,wine,-depth+.056)
    }else{
      e.bar(a+.005,b-.005,H-.39,H-.173,white,.466,-.189)
      e.panel(a+.034,b-.024,L+.032,H-2.386,wine,-depth+.046)
      e.pane(a+.223,b-.273,H-2.332,H-.418,0x93a6bc,-depth+.088,6)
    }
    for(const u of [a,b])e.bar(u-.041,u+.041,L+.036,H,terra,depth+1.021,-depth)
    e.bar(a,b,L-.075,L+.093,a>20?0x8c3838:white,depth+.981,-depth,0xaba69d,true)
    e.panel(a+.062,b-.058,L+.059,L+1.029,'screen',.754,0x949399)
    e.bar(a+.008,b-.012,L+1.039,L+1.104,metal,.082,.7)
    for(let j=0;j<=7;j++){
      const u=a+.021+(b-a-.046)*j/7
      e.panel(u-.029,u+.029,L,L+1.066,metal,.773)
    }
  }
  s.post((x+back)/2,.792,back-x,11.352,y,7.653,wall,sand,0,true)
  s.post(23.22,7.28,17.957,1.688,3.108,7.662,wall,sand,0,true)
  sunbreak(e,.154,5.483,y,h,7,3,3)
  sunbreak(e,5.609,11.425,y,y+3.898,1,3,3)
  sunbreak(e,5.64,11.457,y+15.671,h,3,3,3)
  sunbreak(e,11.601,27.128,7.725,h,6,8,4)
  sunbreak(e,27.209,33.824,7.721,19.677,3,3,3)
  sunbreak(e,33.947,42.946,7.759,h,6,5,3)
  e.bar(.021,e.w-.02,7.589,7.736,white,.982,-.054,sand,true)
  const end=E[3]
  end.panel(0,end.w,y,h,'porcelain',.052)
  // Looking east, the glazed wing to the left of the red joint reads
  // as a succession of broad white shades. Only the return is blank.
  const joint=13.931
  cantilever(end,y,h,7,{left:.133,right:joint,accent:0xaeb6b9,rim:white,bays:4,stock:true,reach:.721,barDepth:.127})
  end.bar(joint,joint+1.265,y,h,terra,.498,.148)
  end.bar(joint+1.293,end.w-.046,y,h,wall,.104,-.011)
  for(let j=0;j<7;j++){
    const a=y+.949+j*3.908
    end.pane(joint+2.561,joint+3.167,a,a+1.918,0x737e8b,.175)
    end.bar(joint+2.525,joint+3.224,a-.072,a+.023,white,.166,.131)
  }
  for(const i of [1,2]){
    const q=E[i]
    cantilever(q,7.775,h,6,{left:2.544,right:q.w-.518,bays:Math.round((q.w-3.03)/3.114),accent:0xa7abab,rim:white,barDepth:.178,reach:.834})
    q.panel(.02,2.499,7.646,h,terra,.092)
    for(let j=0;j<6;j++)q.pane(.631,1.917,9.166+3.892*j,10.556+3.892*j,0xb0c1c4,.138,2)
  }
  parapet(s,P,h,white,.234,.465)
  harmoniaRoof(s,'B',h)
  s.k.flush('Harmonia B · raised wing above the activity court')
}

function dBlock(S){
  const s=room(S,-2.379,17.691)
  const plan=[[.608,87.331],[35.517,87.331],[35.517,52.055],
    [11.131,52.055],[11.131,61.628],[24.914,61.628],[24.914,74.911],[.608,74.911]]
  const h=29.132,y=3.884
  // The low band behind the studio glazing is cut out as a walkable
  // floor, including the stairwell. Keep the original upper-storey rhythm.
  const first=y+(h-y)/7
  const E=shell(s,plan,first-.264,h,wall,'roof',0xffffff,true)
  s.post(23.324,56.84,24.386,9.57,3.623,first-.253,wall,sand,0,true)
  s.post(30.212,63.258,10.606,3.268,3.626,first-.25,wall,sand,0,true)
  for(const i of [1,2,5,6]){
    const e=E[i],a=i===2?0:i===6?8.616:2.463,b=i===2?e.w-.194:e.w
    cantilever(e,y,h,7,{left:a,right:b,bays:Math.round((b-a)/3.546),accent:0xb2aba7,rim:white,barDepth:.169,stock:true,reach:.746})
    if(i===2){
      e.bar(b,e.w,y-.242,h,white,.171,.042)
      continue
    }
    e.bar(0,a,y-.126,h,terra,.14,.052)
    for(let j=0;j<7;j++){
      const x=i===6?a-1.417:1.042
      e.pane(x-.319,x+.486,y+1.383+3.541*j,y+2.591+3.541*j,0x98acbe,.231)
    }
  }
  returns(E[0],first,h,6)
  for(const i of [4,7])returns(E[i],y,h,7,i===7)
  E[3].panel(.004,E[3].w-.007,y-.195,h-.018,'porcelain',.046)
  parapet(s,plan,h,white,.243,.392)
  harmoniaRoof(s,'D',h)
  s.k.flush('Harmonia D · deep reveals beside the upper terrace')
}

export function harmoniaWings(s,t){
  aBlock(s)
  bBlock(s)
  dBlock(t)
}
