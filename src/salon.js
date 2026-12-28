// Both sides of the pedestrian arcade in VR 135. The shop's area was
// published by the university. Bay widths, positions of the mirrors,
// lengths of the return walls and the lounge layout are interpretations.
import {site,signs,pi,rectCorners,arc} from './site.js'
import {edge,metal,frame,milk,concrete} from './envelope.js'
import {raised} from './cast-type.js'
import {beam,column} from './spatial.js'
import {spray} from './horticulture.js'
import {glassPair} from './passage-doors.js'
import {pot} from './quadrangle-shops.js'
import {register} from './retail-counter.js'
import {chair} from './hall-furniture.js'

const brass=0x938664,lead=0x535667,cream=0xe7e2d6,pearl=0xfffdf5,black=0x202127
const butter=0xf6cf39,ochre=0xd79e21,wood=0x94663f,chestnut=0x553928,red=0xb83244
const interior=3.412,signLight=0xf8fcff,door=5.894

function shell(f,w,d,floor,hue,wall){
  const {k,post,patch}=f
  k.region?.(f,rectCorners(w/2,-d/2,w,d),[],0)
  post(w/2,-d/2,w,d,-.118,-.016,metal)
  patch(w/2,-d/2,w,d,floor,0,hue)
  post(w/2,-d/2,w,d,interior,4.517,wall,concrete,0,true)
  for(const x of [.064,w-.064])post(x,-d/2,.128,d,-.071,interior,wall)
  post(w/2,-d+.052,w,.104,-.055,interior,wall)
  for(const x of [.151,w-.151])post(x,-d/2,.076,d,.015,.123,lead)
}

// Hydraulic foot pump, steel foot bar and a padded back. +x points
// from the station towards the backrest. Adjacent stations share a mirror.
function swivel(f,x,z,m){
  const {post,k,q}=f
  f.base(arc(x,z,.336,.336,0,2*pi,14),0,.046,black)
  column(f,x,z,.094,.042,.486,lead,8,.061)
  column(f,x,z,.122,.406,.512,black,8,.191)
  post(x,z,.54,.569,.466,.613,black,0x3e3f46)
  beam(k,q(x+.226*m,z,.543),q(x+.344*m,z,1.083),.601,.142,black)
  for(const t of signs){
    const u=z+t*.295
    post(x+.108*m,u,.196,.053,.532,.761,black)
    post(x,u,.453,.092,.731,.822,black,0x32353c)
    beam(k,q(x-.192*m,z+.205*t,.512),q(x-.44*m,z+.205*t,.228),.027,.028,metal)
  }
  post(x-.437*m,z,.134,.482,.207,.241,metal,black)
  post(x+.31*m,z,.047,.195,.103,.133,metal)
}

function station(f,x,z,side=false){
  const {post}=f,d=side?.348:.771,h=side?2.321:1.948
  post(x,z,d,1.361,.002,.811,lead,metal)
  post(x,z,d+.084,1.417,.787,.865,metal,0xb0b5b3)
  post(x,z,.146,1.266,.855,h,black)
  for(const m of side?[1]:signs){
    const u=x+m*.077
    post(u,z,.024,1.188,.913,h-.043,0xb4cad0)
    for(const n of signs){
      post(u+m*.018,z+n*.584,.037,.047,.905,h-.046,pearl)
      const a=x+m*(d*.5+.007)
      for(let i=0;i<3;i++)post(a,z+n*.304,.042,.551,.135+.208*i,.157+.208*i,black)
    }
    post(u+m*.021,z,.031,1.206,h-.087,h-.049,pearl)
    swivel(f,x+m*(side?.945:1.042),z,m)
    for(let j=0;j<3;j++){
      const a=x+m*(side?.167:.299),b=z+.416+.091*j,H=1.023+(j%2)*.081
      post(a,b,.066,.061,.861,H,[pearl,0x81a4ab,0x74362f][j])
      post(a,b,.035,.047,H,H+.041,black)
    }
  }
}

// VR 135 shows two different shopfront sections. The salon stops at
// the fascia. The lounge has clerestories over pairs of top-hung lights.
function shopWindows(f,panes,m,w,h,glass,shade,place=false){
  const {post,k,q}=f,H=place?2.852:h
  const pane=(l,r,b,t)=>panes.push([q(l,0,b),q(r,0,b),q(r,0,t),q(l,0,t)])
  for(const [a,b,n] of glass){
    const d=(b-a)/n
    for(let j=0;j<=n;j++){
      const x=a+j*d
      post(x,0,.076,.124,-.015,j===n||j===0?H+.022:h,shade)
      if(!place||j===n)continue
      for(const y of [.984,h-.109])post(x+d/2,.034,d-.072,.078,y,y+.066,shade)
      for(const u of [x+.066,x+d-.066])post(u,.033,.055,.078,1.03,h-.085,shade)
      post(x+d/2,.081,.127,.044,1.063,1.096,0x635445)
    }
    for(const y of [.011,place?.891:.966])post((a+b)/2,0,b-a,.136,y,y+.093,shade)
    pane(a,b,.052,H-.022)
  }
  const [x,X]=[glass[0][0],glass[glass.length-1][1]]
  for(const y of place?[h,H]:[h])post((x+X)/2,0,X-x,.152,y-.038,y+.047,shade)
  if(place)pane(m-w/2,m+w/2,h,H)
  const turn=edge(f,[m+1,0],[m-1,0]).l
  glassPair(place?'The Place':'Three Chairs',90,{radius:place?6.832:4.385,
    handle:place?[.826,1.321]:[.668,2.242],bars:place?metal:brass,frame:shade})(turn,1,w,h)
  k.threshold(q(m,0,.032),f.angle,w-.152)
  post(m,.034,w-.057,.26,-.006,.013,place?ochre:lead)
}

function placards(f){
  // Keep the service headings. No prices, dates or machine-readable codes.
  const {post,q,k}=f
  for(const [x,z,w,h,tone] of [[3.588,.326,.918,1.961,red],[7.128,.287,.412,1.909,cream],[9.475,.134,.812,2.198,black]]){
    const side=tone===black,small=tone===cream
    if(!side)post(x,z,w+.064,.394,.009,.047,milk)
    for(const m of signs)post(x+m*(w/2+.012),z,.022,.032,.007,h,side?wood:metal)
    const a=x-w/2,b=x+w/2,l=side?.947:.149
    post(x,z,w,.032,l-.015,h+.018,tone)
    const print=k.art.illustration('Three Chairs · '+(side?'easel':small?'hair colours':'services'),small?110:244,504,(c,w,h)=>{
      c.fillStyle=side?'#1f1d1b':small?'#f5efde':'#a51e30';c.fillRect(0,0,w,h)
      c.fillStyle=side?'#f7ca25':small?'#50332d':'#f8e7b6'
      c.font='bold 33px sans-serif';c.textAlign='center'
      c.fillText(small?'服务项目':'三把椅子',w/2,46,w*.89)
      if(small){
        for(let i=0;i<11;i++)for(let j=0;j<4;j++){
          c.fillStyle=['#392420','#a8664c','#d8b29a','#73543c','#a04c47','#352b28'][(i+j*3)%6]
          c.fillRect(12+j*22,84+i*35,14,21)
        }
        return
      }
      c.fillStyle='#edc33f';c.fillRect(16,65,212,65)
      c.fillStyle=side?'#d13a22':'#f2f0e4'
      c.font='900 37px sans-serif';c.fillText('焕新发型',121,112,196)
      for(let j=0;j<4;j++){
        const y=j*79+152
        c.fillStyle=side?'#f1cb5e':j%2?'#ecd59b':'#f5dfd0';c.fillRect(13,y,218,71)
        c.fillStyle='#30211c';c.font='700 18px sans-serif';c.fillText(['洗剪吹','染 发','烫 发','美 甲'][j],59,y+22,83)
        for(let a=0;a<3;a++)for(let i=0;i<11-(a%2)*4;i++)c.fillRect(26+17*i,y+32+a*13,13,5)
      }
    })
    print([q(a,z+.018,l),q(b,z+.018,l),q(b,z+.018,h),q(a,z+.018,h)])
    if(side){
      post(x,z,.862,.041,.11,.913,chestnut)
      const g=edge(f,[a,z],[b,z])
      g.sign(-.086,w+.086,.924,1.102,'香港中文大学（深圳）','',{bg:'#f1d48f',fg:'#422317',font:'800'},.039)
      g.sign(.147,w-.14,.754,.915,'三把椅子','',{bg:'#c57263',fg:'#201821'},.033)
      for(const m of signs)beam(k,q(x+m*.38,z,.939),q(x+m*.37,z+.312,.012),.027,.027,wood)
    }
  }
  const g=edge(f,[7.477,.076],[7.746,.076])
  g.sign(0,.269,1.726,2.011,'禁止吸烟','NO SMOKING',{fg:'#983338',bg:'#fbf7f1',font:'800'},.009)
}

function salon(s,panes){
  const f=site(s.k,[...s.p(366.058,3.723),s.angle+pi/2],s.y()+.044)
  const {k,q,post}=f
  // The 123 m² envelope is deeper than it is wide. Its right return is
  // the grey service pier to the left of the roof light in 135r.
  shell(f,10.25,12,'salonStone',0xf7fcff,0xdbe0e4)
  const g=edge(f,[0,0],[10.25,0])
  shopWindows(f,panes,door,1.716,2.466,[[.249,door-.858,4],[door+.858,10.06,3]],0x756e58)
  for(const [a,b] of [[0,.248],[10.06,10.25]])g.bar(a,b,.001,3.682,frame,.132,-.06)
  g.bar(0,10.25,2.507,4.484,cream,.443,-.224)
  g.bar(0,10.25,2.463,2.515,0xb5ac9e,.446,-.222)
  // Interlocking strokes over four lit characters, as seen from the lounge.
  for(const [a,b,h,t] of [[-.207,.074,3.257,3.344],[-.207,.267,3.102,3.186],
    [-.207,.003,2.947,3.027],[-.064,.012,2.956,3.298],[.121,.196,2.96,3.139],[.083,.279,2.939,3.013]]){
    g.bar(door+a,door+b,h,t,signLight,.078,.234)
  }
  raised(g,'三  把  椅  子',door-.769,door+.769,2.703,2.904,.252,.065,signLight,pearl)
  // Lit raft and two narrow rows of recessed tracks.
  post(door,-5.327,1.941,9.278,3.013,interior+.031,lead,metal,0,true)
  post(door,-5.327,1.787,9.136,2.987,3.054,signLight,pearl,0,true)
  f.diffuser(door,-5.327,2.96,1.798,9.135,6.231,2.911,2.196)
  post(5.122,-5.812,10.041,11.49,3.368,interior+.011,0x484856,metal,0,true)
  for(const x of [2.113,3.613,8.853])post(x,-5.958,.411,11.531,3.228,3.391,0x828693,metal,0,true)
  for(let i=0;i<7;i++)for(const u of [2.505,8.038]){
    post(u,-1.571*i-.68,4.384,.046,3.263,3.31,0x282732)
  }
  for(const x of [1.431,4.233,7.565,9.37]){
    post(x,-5.121,.052,9.051,3.233,interior,black)
    for(let i=0;i<5;i++){
      const z=-1.191-1.893*i
      column(f,x,z,.083,3.02,3.26,black,8)
      post(x,z,.101,.101,3.013,3.042,pearl,pearl,0,true)
      f.diffuser(x,z,2.988,.104,.104,3.123,2.911,.926)
    }
  }
  for(const z of [-2.906,-4.961,-7.194]){
    station(f,door,z)
    station(f,.337,z,true)
  }
  const left=edge(f,[.133,-.294],[.133,-9.911])
  left.bar(.201,9.392,2.448,2.707,milk,.26)
  left.panel(.331,9.316,2.504,2.629,pearl,.272)
  // Broad lit mirror over the back wall, a row of side lockers and
  // an inset opening beside the last styling station.
  const back=edge(f,[.138,-9.463],[6.581,-9.463])
  back.bar(0,back.w,.002,3.392,0xb8bcca,.183)
  back.panel(.196,back.w-.158,.65,2.456,pearl,.193)
  back.panel(.254,back.w-.209,.715,2.398,0xb1bfca,.199)
  for(const x of [1.245,3.345,4.636]){
    post(x,-11.614,1.252,.491,.002,.784,frame)
    post(x,-11.233,.782,.634,.745,.972,milk)
    f.base(arc(x,-11.144,.271,.211,0,pi*2,11),.944,.983,metal,0x717983)
    post(x,-11.391,.05,.046,.943,1.171,metal)
    post(x,-11.32,.044,.164,1.12,1.169,metal)
    post(x,-10.565,.701,.771,.009,.577,black)
  }
  post(9.372,-6.239,1.688,.524,.009,interior,0xc8c7c8)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const x=8.829+j*.49,y=.05+i*.533
    post(x,-5.932,.478,.113,y,y+.522,0x454d62)
    post(x+.183,-5.866,.035,.045,y+.208,y+.303,black)
  }
  post(9.146,-2.127,1.914,.703,.003,1.056,0xb7af9f,milk)
  register(f,9.04,-2.134,1.061)
  post(8.364,-11.82,3.387,.168,.002,interior,0x9b6544)
  for(let j=0;j<3;j++){
    const z=-7.74-j*1.336
    post(9.782,z,.542,1.31,.032,.486,wood,chestnut)
    post(9.464,z,.604,1.192,.437,.539,0xd4ccc5)
    post(9.931,z,.139,1.25,.371,1.087,0xc2b6a9)
  }
  // Vein of service lights and a small dome at the corner.
  column(f,9.744,.226,.111,2.555,2.723,brass,12,.129)
  column(f,9.744,.226,.065,2.456,2.562,brass,12,.158)
  column(f,9.744,.226,.033,2.388,2.458,black,12,.091,true)
  placards(f)
  pot(f,1.147,-1.131)
  pot(f,7.265,-10.615)
  k.passage('Three Chairs · through the folding doors',q(door,6.73,-.044),q(door,1.217,-.044),
    q(door,-1.741),q(3.232,-1.741),q(3.232,-7.826))
  k.flush('Three Chairs · hydraulic seats, lit mirrors and salon frontage')
}


function lounge(s,panes){
  const xDoor=6.17,d=6.34
  const f=site(s.k,[...s.p(357.67,15.732),s.angle-pi/2],s.y()+.044)
  const {k,post,q}=f
  shell(f,12,d,'oakDeck',0xf2e4c8,0xe4d5b9)
  const g=edge(f,[0,0],[12,0])
  shopWindows(f,panes,xDoor,1.68,2.327,[[2.563,xDoor-.84,3],[xDoor+.84,9.536,3],[10.309,11.92,2]],butter,true)
  g.bar(0,g.w,2.893,4.478,butter,.233,-.062)
  for(const [a,b] of [[0,2.564],[9.536,10.31],[11.92,12.028]])g.bar(a,b,.003,2.911,butter,.222,-.061)
  for(const [i,c] of ['樂','園'].entries())raised(g,c,9.651,10.208,2.152-i*.726,2.699-i*.726,.166,.065,0x282017,chestnut)
  g.bar(.013,12,2.839,2.899,ochre,.171,.032)
  g.panel(1.062,2.385,.017,2.141,0xf5dc59,.179)
  g.sign(1.625,2.039,1.031,1.589,'消火栓','FIRE HYDRANT',{bg:'#a92f37',fg:'#ffede1',font:'700'},.189)
  g.bar(1.647,2.236,.334,.43,red,.029,.181)
  for(const x of [7.736,8.826,10.871]){
    post(x,-.741,1.08,1.136,.013,.516,chestnut)
    post(x,-.796,1.066,.857,.481,.594,0xe4cfa6)
  }
  // White scatter print on the windows at the edges of the entrance.
  const frit=k.art.illustration('The Place · frosted film',256,256,(c,w,h)=>{
    c.fillStyle='#f2efdf'
    for(let i=0;i<434;i++){
      const u=(i*131.249)%w,v=(i*i*.211+Math.cos(i)*43+53)%h
      const r=.73+1.21*Math.sin(i*.712)**2
      c.beginPath();c.arc(u,v,r,0,2*pi);c.fill()
    }
  })
  for(const [a,b] of [[2.631,3.421],[7.089,7.787],[8.76,9.501],[10.37,11.862]])for(const [h,t] of [[.096,.881],[1.092,2.176]]){
    frit([q(a,.014,h),q(b,.014,h),q(b,.014,t),q(a,.014,t)])
  }
  for(const x of [2.833,4.772,7.918,9.84,11.623])pot(f,x,.428)
  column(f,.979,.593,.287,.002,.629,milk,12,.396,true)
  column(f,.979,.593,.054,.613,1.735,chestnut,8,.026)
  for(let j=0;j<24;j++){
    const a=2.4*j,r=.46-.014*j,x=.964+r*Math.sin(a),z=.674+r*Math.cos(a),y=1.21+.041*j
    if(j%3===1)beam(k,q(.979,.593,1.097+.026*j),q(x,z,y),.027,.024,wood,.016,.017)
    spray(f,x,z,y,.663,.743,j%2?0x495e36:0x26432f,a,.54)
  }
  const sign=edge(f,[4.697,-d+.103],[7.626,-d+.103])
  sign.bar(.039,2.871,1.625,2.744,chestnut,.147)
  sign.bar(.068,2.846,1.663,2.701,0xffe8ae,.096,.119)
  sign.sign(.341,2.613,1.876,2.478,'· 樂 園 ·','',{fg:'#30190b',serif:true,font:'800'},.23)
  for(const x of [5.573,6.683])f.diffuser(x,-5.816,2.913,.168,.116,2.345,1.476,1.174)
  for(let i=0;i<5;i++){
    const x=5.137+.847*i
    post(x,-5.381,.844,.819,.019,.244,wood)
    post(x,-5.275,.832,.722,.223,.467,cream)
    post(x,-5.799,.824,.232,.237,.967,0xe8dcc3)
  }
  for(const x of [4.601,8.976])post(x,-5.396,.212,.859,.084,.667,0xbfa785)
  // Waiting area faces a low table with books. Keep the path between the
  // table and the timber screen continuous back to the glass doors.
  post(6.29,-4.329,1.867,.794,.413,.501,chestnut,wood)
  for(const x of [5.58,6.978])post(x,-4.335,.077,.702,.005,.416,chestnut)
  for(let j=0;j<3;j++){
    const x=5.837+j*.438
    post(x,-4.404,.321,.377,.506,.529,[red,milk,ochre][j])
    post(x,-4.404,.272,.267,.527,.538,cream)
  }
  pot(f,6.219,-4.207,ochre,.516)
  const wall=edge(f,[.156,-.41],[.156,-4.92])
  wall.bar(0,wall.w,.024,2.66,chestnut,.167)
  for(let i=0;i<6;i++){
    const u=.024+i*.743
    wall.bar(u,u+.061,.024,2.661,wood,.361)
    for(let j=0;j<5;j++){
      const y=.035+j*.52
      wall.bar(u,u+.754,y,y+.068,wood,.389)
      for(let a=0;a<5;a++)wall.bar(u+.091+a*.111,u+.197+a*.111,y+.068,y+.281+.086*Math.sin(j*i-a),
        [red,ochre,black,cream,0x487267][(i+j+a)%5],.215,.154)
    }
  }
  for(const x of [2.343,10.497]){
    post(x,-2.522,1.118,2.887,.713,.789,wood,0xd1a163)
    for(const m of signs){
      post(x,-2.522+1.103*m,.941,.076,.009,.715,chestnut)
      for(const z of [-1.759,-2.584,-3.389])chair(f,x+.941*m,z,-m*pi/2,chestnut,true)
    }
  }
  post(6,-3.171,11.817,6.209,3.057,interior,0x4c4640,lead,0,true)
  for(let j=0;j<24;j++)post(.241+j*.5,-3.168,.031,6.21,2.88,3.087,0x938570,metal,0,true)
  for(let i=0;i<13;i++)post(6,-.148-i*.477,11.914,.037,2.879,3.085,0xa69984,metal,0,true)
  for(let j=0;j<5;j++)for(const z of [-.961,-2.977,-4.923]){
    const u=1.471+j*2.238
    post(u,z,.131,.133,2.871,3.053,pearl,cream,0,true)
    f.diffuser(u,z,2.863,.123,.123,3.426,3.011,1.01)
  }
  k.passage('The Place · lounge to Three Chairs',q(xDoor,-2.148),q(xDoor,1.332,-.044),
    s.q(359.328,9.613),s.q(364.841,9.613),s.q(367.799,9.613,.044))
  k.passage('The Place · lounge to bookshelves',q(xDoor,-2.148),q(4.212,-2.148),q(4.212,-4.107))
  k.flush('The Place · yellow windows and lounge')
}

// 134r and 155l show opposite sides of one wall. The glazing and
// interior belong to card-office.js. Only the exterior band and the
// adjacent ATM recess are drawn here.
function bank(grid){
  const s=site(grid.k,[...grid.p(366.111,29.915),grid.angle+pi/2],grid.y())
  const {k,post}=s,width=10.808
  const g=edge(s,[0,0],[width,0])
  const bay=edge(s,[-4.587,0],[1.366,0])
  bay.bar(.091,bay.w,.019,4.426,0x999698,1.091,-1.178)
  bay.bar(.041,bay.w,.011,.135,metal,.131,-.094)
  bay.bar(.031,bay.w,2.683,2.962,milk,.336,-.204)
  for(const x of [1.375,3.067,4.921]){
    bay.bar(x-.498,x+.482,.032,2.174,0x334975,.176,-.083)
    bay.panel(x-.331,x+.324,.998,1.534,black,.103)
    bay.panel(x-.27,x+.254,1.063,1.47,0xb1d0e5,.109)
    bay.bar(x-.286,x+.31,.794,.967,metal,.171,.034)
    bay.panel(x-.154,x+.193,.669,.705,black,.101)
    bay.sign(x-.257,x+.251,1.716,1.991,'ATM','',{fg:'#fff6ce',font:'800'},.108)
  }
  // Solid plinth meets the raised floor of the bank.
  g.bar(1.331,width-.017,-.048,.216,lead,.121,-.085)
  g.bar(.008,width-.006,3.178,4.562,0x8f9399,.277,-.189)
  g.bar(.115,width-.124,2.873,3.892,red,.122,.084)
  g.bar(.272,width-.278,2.923,3.84,milk,.079,.188)
  g.sign(.717,4.567,3.012,3.783,'中信银行','CHINA CITIC BANK',{fg:'#272022',serif:true},.283)
  g.sign(5.12,7.617,2.941,3.713,'CITIC','',{fg:'#24212a',serif:true,font:'800'},.288)
  g.bar(4.739,5.066,2.933,3.835,red,.021,.281)
  g.panel(1.407,7.413,1.093,1.16,red,.013)
  post(9.18,.002,3.188,.113,.094,3.233,0xd0c8b3)
  g.bar(7.598,10.751,.128,.229,metal,.141)
  // Close the wall behind the appliances below the garden edge.
  grid.post(372.291,25.186,12.026,.129,-.038,4.654,cream)
  grid.post(372.33,31.211,11.944,.161,-.066,4.603,cream)
  k.passage('Lower arcade · windows facing the bookshop',grid.q(359.328,21.206),grid.q(362.124,21.206),
    grid.q(362.124,27.41),grid.q(362.124,36.218),grid.q(364.437,36.218))
  k.flush('Shopping walk · CITIC windows opposite the bookstore')
}
function returns(s){
  // The yellow storefront continues at the other side of the passage.
  const {post,k}=s
  for(const u of [366.082])post(u,2.754,.233,1.926,-.016,4.638,0xcdc8ba)
  const west=edge(s,[353.524,-1.716],[357.04,-1.716])
  const yellow=edge(s,[365.841,-3.663],[365.841,3.736])
  yellow.bar(0,yellow.w,.011,4.515,butter,.169)
  yellow.curtain(.23,3.206,1,1.229,{d:.199,trim:ochre,fins:.096,right:6.676,band:.087})
  for(const y of [.212,1.117,2.596,3.119])yellow.bar(.021,6.693,y,y+.091,butter,.114,.227)
  for(let j=0;j<=5;j++)yellow.bar(.008+1.311*j,.112+1.311*j,.197,3.256,butter,.115,.229)
  yellow.sign(6.787,7.318,1.12,3.356,'THE PLACE','',{vertical:true,fg:'#251b16',font:'900'},.21)
  for(const z of [3.087,.071,-2.482])pot(s,365.085,z,milk,.109)
  // Across the bay, a single service door and a yellow window turn
  // the corner. Seen from the salon this leaves the stair fully visible.
  west.bar(.008,west.w,-.026,4.427,cream,.147,-.112)
  west.bar(.028,west.w,.006,.112,lead,.081,-.026)
  west.bar(.817,2.414,.022,2.223,0xaea18d,.103,.024)
  west.panel(.864,2.369,.113,2.164,0xe0d7b9,.136)
  west.bar(2.142,2.327,1.09,1.143,metal,.088,.143)
  west.sign(1.124,2.022,2.369,2.598,'出口　EXIT','',{bg:'#407655',fg:'#eef7e3'},.113)
  west.sign(2.813,2.997,.886,1.527,'灭火器','',{bg:'#862d2b',fg:'#fff7e2',vertical:true},.088)
  const left=edge(s,[357.722,3.653],[357.722,1.806])
  left.bar(0,left.w,-.035,4.461,cream,.156,-.151)
  left.bar(.089,left.w-.026,.025,3.407,butter,.184)
  left.curtain(.21,3.273,1,1.238,{trim:ochre,d:.209,band:.103,fins:.089})
  for(const y of [.072,1.176,2.973])left.bar(.038,left.w-.018,y,y+.092,butter,.207,.137)
  for(let j=0;j<3;j++)left.bar(j*.883+.052,j*.883+.154,.066,3.328,butter,.198,.137)
  post(354.236,1.781,6.962,.158,-.064,4.487,0xe3decf)
  post(353.622,.026,.181,3.512,-.048,4.487,cream)
  post(355.367,-.873,3.761,5.903,3.529,4.491,cream,milk,0,true)
  pot(s,355.419,-1.162,milk,.097)
  pot(s,358.421,1.766,milk,.097)
  const end=edge(s,[351.275,15.733],[357.665,15.733])
  end.bar(0,end.w,.018,4.56,butter,.14)
  end.bar(.026,end.w-.031,.017,.153,ochre,.166)
  const pier=edge(s,[366.038,13.966],[366.038,15.747])
  pier.bar(0,pier.w,.001,4.564,0x989693,1.517,-1.541)
  pier.panel(.024,1.237,.118,2.219,0xa8a59d,.008)
  pier.bar(.028,1.23,.046,.103,lead,.036,-.018)
  pier.sign(.412,.801,1.064,1.629,'消火栓','FIRE HYDRANT',{fg:'#f9f4ea',bg:'#b83244',font:'800'},.013)
  pier.panel(.497,.909,.253,.389,red,.019)
  const front=edge(s,[366.041,15.756],[378.164,15.756])
  front.bar(0,front.w,.013,4.557,frame,.171)
  front.curtain(.118,3.682,1,1.319,{left:.091,right:4.824,fins:.122,d:.24,trim:lead})
  front.bar(.11,4.773,.988,1.088,lead,.069,.294)
  front.panel(4.87,front.w-.062,.069,4.478,'quartz',.179,0xe6e6e3)
  // Upright painted panel and the projecting 24 h flag between the
  // skylight and the row of glass. All brushwork is generated here.
  const image=k.art.illustration('Lower arcade · blue sky and furrows',512,692,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#eef2f9');sky.addColorStop(.47,'#b7daf8');sky.addColorStop(1,'#162140')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    let state=137
    const r=()=>((state=state*16807%2147483647)/2147483647)
    c.lineCap='round'
    for(let i=0;i<5800;i++){
      const x=r()*w,y=r()*479,a=Math.atan2(y-175,x-123)+1.457+.53*Math.cos(x*.016-y*.017)
      c.strokeStyle=['#1d4878','#e9f7ff','#f3f5e3','#8ec2de','#446e96','#d5ecfd','#ffffff'][Math.floor(r()*7)]
      c.beginPath();c.lineWidth=r()*5+.37;c.moveTo(x,y)
      c.lineTo(x+Math.cos(a)*(r()*38+4),y+Math.sin(a)*(r()*27+8));c.stroke()
    }
    for(let j=0;j<3;j++){
      const hill=x=>386-63*Math.sin(x/203-1.103)+j*52+7*Math.sin(x/29)
      c.fillStyle=['#1f3855','#abc8dc','#2e4871'][j];c.beginPath();c.moveTo(0,h)
      for(let i=0;i<100;i++)c.lineTo(i*5.22,hill(i*5.22))
      c.lineTo(w,h);c.fill()
      for(let i=0;i<460;i++){
        const x=r()*w,y=hill(x)+49*r()
        c.strokeStyle=['#7c9cc9','#ebe6c6','#202943','#182138'][Math.floor(r()*4)]
        c.beginPath();c.lineWidth=r()*3+.24;c.moveTo(x,y);c.lineTo(x+13,y-6);c.stroke()
      }
    }
    for(let j=0;j<10;j++){
      c.lineWidth=19;c.strokeStyle='#12243a'
      const y=466+j*28
      c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(231,y-86,527,y+107);c.stroke()
      for(let i=0;i<130;i++){
        const x=i*4.04,z=y-173*x/512+279*x*x/262144
        c.strokeStyle=['#c5dbde','#6c9abd','#d7d3ba','#38537b'][Math.floor(r()*4)]
        c.beginPath();c.lineWidth=r()*5+1;c.moveTo(x,z+7)
        c.quadraticCurveTo(x+3,z-7,x+13,z-8);c.stroke()
      }
    }
    for(const [x,y,W,H] of [[382,326,52,88],[440,309,51,123],[71,571,124,134],[192,590,81,111],[0,91,83,171]]){
      c.fillStyle='#202843';c.fillRect(x,y,W,H)
      c.fillStyle='#a6c0d6'
      for(let i=0;i<W-8;i+=13)c.fillRect(x+i+1,y+8,6,H*.743)
    }
  })
  const mural=edge(s,[371.571,25.126],[366.137,25.126])
  mural.bar(0,mural.w,-.036,4.588,frame,.312,-.219)
  image([[.036,.017],[5.4,.017],[5.4,4.575],[.036,4.575]].map(([x,y])=>mural.l.q(x,.123,y)))
  const sign=edge(s,[366.176,26.642],[365.314,26.642])
  sign.bar(.036,.827,1.846,3.041,milk,.143)
  sign.sign(.157,.819,1.91,2.134,'自助银行','',{bg:'#a31c31',fg:'#ffede3',font:'700'},.173)
  const face=k.art.illustration('Shopping walk · 24',128,128,c=>{
    c.fillStyle='#ad2637';c.beginPath();c.arc(64,64,62,0,pi*2);c.fill()
    c.fillStyle='#313244';c.beginPath();c.moveTo(64,64);c.arc(64,64,62,-1.45,.094);c.fill()
    c.textAlign='center';c.fillStyle='#fff';c.font='800 83px Arial';c.fillText('24',64,93)
  })
  for(const t of [-1,1]){
    const a=t>0?.071:.8,b=t>0?.8:.071
    face([[a,2.18],[b,2.18],[b,2.911],[a,2.911]].map(([x,y])=>sign.l.q(x,.072+t*.077,y)))
  }
  post(366.038,24.381,.452,.41,.018,.837,0x68676a,metal)
  post(366.039,24.365,.489,.433,.764,.928,frame,metal)
  post(366.039,24.365,.521,.467,.917,1.012,metal)
  k.flush('Shopping walk · yellow return and mural')
}

export function opposingShops(s,panes){
  s.k.art.area('Arcade · Three Chairs',.045)
  s.k.art.sheen('salonStone',3.06,0xddedff,.283)
  salon(s,panes)
  s.k.art.area('Arcade · The Place',.78)
  lounge(s,panes)
  s.k.art.area('Arcade · opposite the bookstore')
  bank(s)
  returns(s)
  s.k.art.area('Uchiyama Books',.73)
}
