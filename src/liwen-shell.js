// Li Wen Hall is one floor up from Lakeview Terrace. The front stairs
// climb from the lower road. The three timber side openings are level
// with the upper promenade. Dimensions between photographs are estimated.
import {pi,rectCorners,signs} from './site.js'
import {edge,metal,frame} from './envelope.js'
import {room} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {beam,column} from './spatial.js'
import {auditoriumRoof,soffit} from './liwen-roof.js'
import {grandCircle} from './liwen-circle.js'
import {examRoom} from './liwen-desks.js'

const stone=0xe4deda,white=0xf3efe6,brass=0xa48457,
  maple=0xc09569,oak=0x955f43,rust=0x953a2c
const left=755.803,right=798.262,back=-58.833
const steel=0x9a978e

function glassFront(f,panes){
  const {post,k,q}=f
  const e=edge(f,[765.912,-46.38],[793.574,-46.38])
  let from=0
  for(const x of [7.156,11.473,15.568,19.847,e.w+2.021]){
    const end=x-2.021
    if(end>from+.211)lights(e.l,panes,[from,0],[end,0],Math.ceil((end-from)/1.499),.06,3.272,.099,metal)
    if(x<e.w)pivot(room(e.l,x,0,pi),panes,true)
    from=x+2.021
  }
  lights(e.l,panes,[0,0],[e.w,0],17,3.254,10.299,.137,steel,false)
  for(const h of [3.244,5.39,7.981])e.bar(.034,e.w-.037,h,h+.115,steel,.172,-.033,stone,true)
  for(let j=0;j<18;j++)e.bar(j*1.627,j*1.627+.061,3.317,10.261,stone,.293)
  e.sign(7.42,20.34,5.14,6.97,'礼文堂','LI WEN HALL',{fg:'#f5f3e5'},.421)
  post(779.72,-52.44,27.675,12.312,-.186,-.014,stone)
  f.patch(779.727,-52.471,27.705,12.39,'terrazzoPale',.006)
  post(779.72,-58.775,27.654,.746,-.372,-.015,stone)
  f.patch(779.727,-58.681,27.706,.69,'terrazzoPale',.012)
  for(const x of [766.007,793.393]){
    post(x,-52.422,.291,12.108,-.038,10.366,oak)
    const n=x<780?1:-1
    f.panel([x+n*.16,-46.447],[x+n*.16,-58.807],.154,10.277,'timber',0xe6d0b8)
    post(x+n*.213,-52.45,.153,12.028,.036,.281,0x836650)
  }
  for(let j=0;j<4;j++){
    const u=767.932+j*7.128
    f.patch(u,-52.411,.263,12.135,'granite',.023)
    for(const z of [-47.19,-50.48,-54.094,-57.57]){
      post(u,z,4.081,.213,10.031,10.32,0x827c71,steel,0,true)
      f.diffuser(u,z,10.026,3.881,.114,9.184,10.139,1.263)
    }
  }
  const welcome=edge(f,[772.871,-57.117],[768.326,-57.117])
  welcome.bar(.052,4.441,.026,1.048,oak,.947,-.81,white)
  for(let i=0;i<21;i++)post(768.572+i*.193,-56.256,.05,.072,.061,.975,0xb88966)
  post(770.594,-56.77,4.568,1.169,1.023,1.131,white)
  const plaque=edge(f,[766.196,-47.111],[766.196,-58.364])
  plaque.bar(.816,5.311,1.241,2.947,0x784633,.053,.012)
  plaque.sign(.948,5.161,1.334,2.862,'礼 文 堂','L I   W E N   H A L L',{fg:'#f7eed8',serif:true},.105)
  const east=edge(f,[793.207,-58.239],[793.207,-47.117])
  east.bar(4.277,9.472,1.216,2.643,0x77503b,.068,.011)
  east.sign(4.374,9.322,1.268,2.587,'礼堂　↑　　　看台　→','HALL                      SEATING',{fg:'#f4e1bf'},.121)
  for(const [j,x] of [773.068,777.385,781.48,785.759].entries()){
    k.passage('Li Wen · upper entrance '+(j+1),q(x,-42.684,-.08),q(x,-46.38),q(x,-53.794))
  }
}

function mainDrapes(f,panes){
  const {post,q,k}=f,z=-65.263
  const e=edge(f,[left,z],[right,z])
  const openings=[762.417,769.809,781.48,789.068]
  let prev=left
  for(const [i,x] of [...openings,right+2.021].entries()){
    const b=x-2.021
    post((prev+b)/2,z,b-prev,.266,0,3.686,oak)
    if(i>0&&i<4){
      for(let j=0;j<42;j++){
        const d=(b-prev)/42
        post(prev+(j+.5)*d,z-.183+.05*Math.cos(j*2.143),d+.015,.114,.068,3.317,
          [0xa94231,0xa5402e,0x8b372b,0xbc513a][j%4])
      }
      post((prev+b)/2,z-.198,b-prev+.083,.293,3.226,3.402,oak,white,0,true)
      f.diffuser((prev+b)*.5,z-.345,3.156,b-prev-.442,.147,4.361,2.977,.932)
    }
    if(i===4)break
    pivot(room(f,x,z,pi),panes,true)
    post(x,z,4.061,.267,3.302,3.716,0x744939,0x9e6f53,0,true)
    for(const m of signs){
      post(x+2.099*m,z-.116,.272,.237,.027,3.267,rust)
      post(x+2.192*m,z-.104,.101,.257,1.031,1.147,brass)
    }
    prev=x+2.021
  }
  e.bar(.004,e.w-.004,3.482,4.51,stone,.41,-.117,stone,true)
  e.sign(23.223,28.666,3.564,4.376,'礼    堂 　·　 H A L L','',{fg:'#65432f'},.317)
  k.passage('Li Wen · main axis from steps to hall',q(781.48,-53.794),q(781.48,-65.263),q(781.48,-69.526))
  for(const x of openings){
    k.passage('Li Wen · hall threshold',q(x,-61.49),q(x,z),q(x,-69.526))
  }
  k.passage('Li Wen · inner foyer',q(762.417,-61.49),q(789.068,-61.49))
  k.passage('Li Wen · under the balcony',q(758.531,-69.526),q(793.371,-69.526))
  for(const x of [762.421,790.659]){
    column(f,x,-73.93,.663,-.036,4.643,white,22)
    column(f,x,-73.93,.72,-.04,.117,0x9d9280,22)
  }
}

function lakeWall(f,panes){
  // Clear podium windows, gallery above, then five rows of inclined glass.
  const {k,post,q}=f
  const a=left-.18,b=right+.26,z=-114.961
  lights(f,panes,[a,z],[788.458,z],12,.098,4.236,.094,frame,false)
  post((a+788.458)/2,z,788.458-a,.218,-.021,.186,steel)
  post(793.431,z,9.961,.357,-.017,4.414,0xcfb79e)
  for(const y of [1.15,3.399])post(772.156,z,32.902,.172,y,y+.079,0x6c6964)
  // The promenade wraps around the lower level. A shallow bridge inside
  // the hall connects the two ends at the front of the upper seating.
  post(777.007,-116.074,43.017,5.839,4.121,5.493,0xd3c9bf,stone,0,true)
  f.patch(777.01,-116.149,42.938,5.653,'terrazzoPale',5.504)
  for(const x of [755.96,766.743,777.611,788.462,798.19]){
    post(x,z,.494,1.217,-.15,4.164,0xaba395)
    beam(k,q(x,z-.634,.002),q(x,z-1.581,4.132),.451,.594,stone)
  }
  for(const x of [756.522,766.846,777.12,787.471,797.504]){
    beam(k,q(x,-117.911,.059),q(x,-118.793,4.149),.426,.559,0xc0b5a4)
  }
  const n=14,cols=6
  const point=(i,j,offset=0)=>{
    const x=a+(b-a)*i/n
    const y=5.487+j*(soffit(-122.21)-5.682)/cols
    return q(x,-118.891-(y-5.487)*.303+offset,y)
  }
  for(let i=0;i<=n;i++){
    const wide=i%3===1
    beam(k,point(i,0,.023),point(i,cols,.023),wide?.226:.121,wide?.51:.226,wide?stone:metal)
    // Thin exterior fins are visible below the cant of the eave.
    beam(k,point(i,0,-.153),point(i,cols,-.186),.104,.338,0xb8b2a5)
    if(i===n)break
    for(let j=0;j<cols;j++){
      const a=point(i,j),b=point(i+1,j)
      panes.push([a,b,point(i+1,j+1),point(i,j+1)])
      beam(k,a,b,.183,.119,steel)
    }
  }
  // The stone ends of the canted wall wrap under the return beam. Both
  // the fascia above the glass and the soffit follow the same rake.
  const hi=soffit(-122.21)-.195,topZ=-118.891-(hi-5.487)*.303
  const low=5.267
  for(const [x,X,inside] of [[750.177,a,1],[b,803.654,-1]]){
    k.art.skin('quartz',[q(x,-118.891,5.487),q(X,-118.891,5.487),
      q(X,topZ,hi),q(x,topZ,hi)],X-x,hi-5.487)
    post((X+x)/2,-116.718,X-x,4.693,4.431,5.488,stone,0xc8c5bd,0,true)
    const u=inside>0?a:b
    // The recess narrows towards the sloped end. Close the inside edge
    // all the way up to the maple panel at the back of the inclined glass.
    const p=[q(u,-118.756,5.451),q(u,topZ+.077,hi),q(u,-117.338,hi+.514),q(u,-117.338,5.451)]
    k.art.skin('maple',p,3.822,hi-5.451)
  }
  k.quad(q(750.167,topZ,hi-.156),q(803.663,topZ,hi-.156),
    q(803.663,-122.638,soffit(-122.638)+.161),q(750.167,-122.638,soffit(-122.638)+.161),0x635d50)
  post(776.911,-122.407,53.406,.492,soffit(-122.2)-.427,soffit(-122.2)+.328,stone,white,0,true)
  post(776.914,-118.96,53.361,.612,4.682,5.497,0xe4dfd4,0x928978,0,true)
  post(776.914,-118.172,53.326,1.59,4.533,low,0x858077,stone,0,true)
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n
    post(x,-116.976,.184,3.379,3.871,4.146,metal,stone,0,true)
  }
  k.passage('Li Wen · bridge at the lake windows',q(764.453,-115.578,5.504),q(796.842,-115.578,5.504))
}

function sides(f){
  const {post,q,k}=f
  const e=edge(f,[803.641,-58.351],[803.641,-120.427])
  e.bar(.011,e.w-.079,-.266,5.366,stone,.294,-.283)
  e.panel(0,e.w,.06,5.51,'quartz',.021)
  e.pane(31.71,55.893,3.087,4.294,0xadc1c6,.087,14)
  for(let i=0;i<11;i++)e.pane(4.173+i*1.368,4.787+i*1.368,3.617,4.461,0xbfcada,.155)
  for(const side of [left,right]){
    const west=side===left
    const x=west?left-.061:right+.138
    const end=west?-119.457:-119.482
    const start=-58.776
    const inside=west?1:-1
    for(let j=0;j<7;j++){
      const a=start+j*(end-start)/7,b=start+(j+1)*(end-start)/7
      const y=west?8.912:8.342
      const top=z=>soffit(z)-.407
      const u=x-.101*inside
      const panel=(z,h)=>q(u,z,h)
      k.art.skin('maple',[panel(a,y),panel(b,y),panel(b,top(b)),panel(a,top(a))],a-b,top((a+b)/2)-y,0xfff1cf)
      if(!west||j<1||j>=5){
        const v=(a+b)/2
        post(x,v,.332,a-b+.038,3.442,west?6.418:5.485,maple)
        if(j<1||j>=5)post(x,v,.333,a-b+.028,west?6.406:5.478,y+.236,maple)
      }
      if(west&&(j===0||j>4)){
        const v=(a+b)/2
        post(x,v,.332,a-b+.026,0,3.449,maple)
      }
      const p=(z,d,h)=>q(x+d*inside,z,top(z)+h)
      k.quad(p(a,0,-1.012),p(b,0,-1.012),p(b,1.367,.032),p(a,1.367,.032),0xe9dac4)
      // Concealed lamps wash the sloped cove between the paired ribs.
      k.fixture(q(x+.892*inside,(a+b)/2,top((a+b)/2)-.617),
        [p(a,.17,-.939),p(b,.17,-.939),p(b,1.184,-.144),p(a,1.184,-.144)],8.461,11.001,.749)
    }
    for(const z of [-60.114,-69.541,-78.106,-86.645,-95.122,-103.643,-112.278]){
      const top=soffit(z)
      const lo=west?5.531:-.021
      post(x+.176*inside,z,.531,.521,lo,top-.986,stone)
      beam(k,q(x+.176*inside,z,top-1.147),q(x+1.692*inside,z,top+.081),.586,.563,stone)
    }
  }
}

export function openHall(s){
  const f=room(s,0,0,0,.203),{k,post}=f,panes=[]
  k.flush('Li Wen · wing and upper street entrance')
  auditoriumRoof(s)
  k.art.area('Li Wen · assembly hall',.596)
  // Seal between the tower, side circulation and seating. The student
  // restaurant below retains its own slab at the lake end.
  const shape=rectCorners(779.607,-86.996,47.749,56.931)
  post(779.607,-86.996,47.749,56.931,-.231,-.018,0xb6ae9f)
  f.patch(779.607,-86.996,47.741,56.921,'terrazzo',.006)
  k.region?.(f,shape,[],0)
  post(776.936,back,53.198,.339,10.202,18.726,oak)
  for(const [x,w] of [[757.972,16.031],[798.493,10.162]])
    post(x,back,w,.215,-.019,10.326,0xae7451)
  glassFront(f,panes)
  mainDrapes(f,panes)
  lakeWall(f,panes)
  sides(f)
  k.flush('Li Wen · foyer, glass lobby and raked lake facade')
  grandCircle(f,panes)
  examRoom(f)
  entranceGlass(k,panes,'Li Wen · entrance glazing, balcony rails and inclined lake wall')
}
