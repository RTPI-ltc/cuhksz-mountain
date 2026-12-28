// VR 136. The waiting room is a wedge: the secondary glazed wall
// does not run parallel to the reception window or to the main entrance.
import {signs,pi,arc} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {chair} from './hall-furniture.js'
import {plant} from './duan-furniture.js'
import {splitAC} from './shared-kitchen.js'
import {vent} from './muse-common.js'
import {glassPair} from './passage-doors.js'
const ivory=0xf7f2e6,plum=0x8d1761,skirt=0x4c2729,teal=0x0d807b,ceiling=3.862
const front=8.443,glass=0x353438,base=.064

function sofa(s,x,z){
  // Three individually upholstered seats, with a rolled head and buttons.
  const f=room(s,x,z,pi/2,base),{k,q,post}=f
  const honey=0xe5c599,leather=0xf1d6a7
  for(const j of signs){
    for(const i of signs)post(j*.939,i*.325,.118,.127,0,.131,0x773c32)
    post(j*1.006,0,.124,.909,.108,.593,honey,leather)
    post(j*1.006,-.013,.131,.903,.559,.622,leather)
  }
  post(0,.037,1.951,.824,.083,.309,0xcfa773,honey)
  post(0,.369,1.974,.143,.183,.897,honey)
  for(const j of [-1,0,1]){
    post(j*.621,-.073,.616,.734,.273,.395,leather)
    post(j*.621,-.073,.594,.711,.384,.413,0xf2d8a8)
    for(let i=0;i<3;i++){
      const v=.214+i*.031,y=.474+i*.169
      post(j*.621,v,.616,.172,y-.08,y+.089,leather)
      for(const m of signs){
        const a=j*.621+.152*m
        beam(k,q(a,v-.076,y-.058),q(a,v-.099,y-.058),.026,.027,0xad8452)
      }
    }
  }
}

function windowWall(s,panes){
  // Projected mullions at the west end of the room. The right-hand
  // pair opens to the covered cycle apron, well short of the first step.
  const a=[17.917,2.136],b=[14.207,front],e=edge(s,a,b),l=e.l
  const {q}=l
  const left=1.101,right=3.239
  for(const [x,X] of [[0,left],[right,e.w]]){
    const n=Math.round((X-x)/1.019)
    for(let j=0;j<=n;j++)e.bar(x-.032+(X-x)*j/n,x+.035+(X-x)*j/n,.03,ceiling,glass,.091,-.042)
    panes.push([q(x,0,.121),q(X,0,.121),q(X,0,ceiling),q(x,0,ceiling)])
    e.bar(x,X,.059,.143,glass,.136,-.065)
  }
  for(const x of [left+(right-left)*.5])e.bar(x-.023,x+.026,2.488,ceiling,glass,.076,-.045)
  e.bar(.003,e.w,2.422,2.493,glass,.133,-.075)
  e.bar(0,e.w,3.781,ceiling,glass,.101,-.061)
  panes.push([q(left,0,2.481),q(right,0,2.481),q(right,0,3.851),q(left,0,3.851)])
  glassPair('Lower clinic side doors',89,{frame:glass,handle:[.886,1.309],radius:2.597})(l,2.17,right-left,2.419)
  s.k.threshold(q(2.17,0,base),l.angle,1.904)
  const corner=l.q(2.17,-.865,base)
  const other=l.q(2.17,1.136,.037)
  s.k.passage('Community health station · waiting area to bicycles',
    s.q(23.124,4.451,base),s.q(19.007,3.487,base),corner,q(2.17,0,.054),other,s.q(13.196,4.518,.029))
  plant(s,16.819,5.731,base,1.471)
  for(const x of [17.651,19.795,21.688])sofa(s,x,6.151)
  for(const x of [17.471,20.294]){
    column(s,x,7.846,.179,base,.117,frame)
    column(s,x,7.846,.029,.115,.761,frame,8)
    column(s,x,7.846,.372,.764,.813,0xe9cfaa,20)
    for(const j of signs)chair(room(s,x+j*.639,7.831,-j*pi/2,base),0,0,0,0x30353a)
  }
  plant(s,19.892,7.351,base,.611)
}

function guide(s,x,n){
  const c=n?0x156481:0x812354
  s.patch(x,3.117,1.691,.113,0xd8b545,.075)
  for(let i=0;i<8;i++)s.patch(x-.653+.177*i,3.117,.046,.036,i%3?0x6c5b33:0x554128,.081)
  for(const j of signs){
    const u=x+.016,v=3.365+.078*j
    s.base(arc(u,v,.081,.036,-pi,pi,10),.073,.079,c)
    s.base(arc(u+.121,v,.032,.032,-pi,pi,8),.073,.079,c)
  }
}
function desk(s,panes){
  const {k,post,q}=s,e=edge(s,[17.917,2.136],[22.807,2.136]),left=e.l
  const w=e.w
  post(20.394,-.662,5.029,.197,-.121,ceiling,ivory)
  for(const u of [17.971,22.741])post(u,.743,.132,2.801,.046,ceiling,ivory)
  e.bar(0,w,.031,1.176,ivory,.227,-.21)
  e.bar(.003,w,.038,.184,skirt,.038,-.01)
  e.bar(0,w,2.712,ceiling,ivory,.217,-.191)
  e.bar(0,w,1.158,1.222,0xede8d7,.459,-.345)
  for(const u of [0,2.273,4.635])e.bar(u,u+.251,1.183,2.724,ivory,.211,-.19)
  for(const [a,b,i] of [[.24,2.28,0],[2.526,4.636,1]]){
    for(const u of [a,a+.691,b-.684,b])e.bar(u-.019,u+.019,1.186,2.726,0x75695b,.061,-.054)
    for(const y of [1.247,2.655])e.bar(a,b,y,y+.041,0x65594a,.076,-.058)
    panes.push([left.q(a,-.016,1.211),left.q(b,-.016,1.211),left.q(b,-.016,2.673),left.q(a,-.016,2.673)])
    e.bar(a,b,1.796,1.919,plum,.015,.011)
    e.sign(a+.016,b-.016,1.801,1.917,i?'登记 / 收费   Reception':'药 房    Pharmacy','',{fg:'#fffbf5'},.034)
    e.bar(a,b,.834,1.173,0xc6b9a8,.722,-.89)
    e.bar(a+.181,a+.771,1.181,1.516,0x303234,.073,-.587)
    e.bar(a+.382,a+.47,1.119,1.256,metal,.083,-.596)
    for(let j=0;j<3;j++){
      const u=a+.831+j*.361
      e.bar(u,u+.333,1.221,1.572,0xe0e6e6,.027,.034)
      e.panel(u+.02,u+.31,1.475,1.55,0xb2bed2,.069)
      for(let l=0;l<5;l++)e.panel(u+.029,u+.278-.041*(l%3),1.293+l*.038,1.303+l*.038,0x768d9f,.071)
    }
  }
  e.sign(.548,1.983,.399,.846,'CHS','社区健康服务',{fg:'#1d6389'},.059)
  e.bar(2.432,3.789,.274,1.031,teal,.029,.036)
  e.sign(2.468,3.749,.881,1.005,'社区健康服务公示栏','',{fg:'#f2f6f5'},.076)
  for(let j=0;j<8;j++)e.panel(2.537,3.69-.046*(j%4),.329+j*.069,.339+j*.069,0x93cfbf,.073)
  splitAC(s,18.837,2.241,3.248)
  e.bar(1.502,3.121,2.87,3.649,0x69442b,.091,.037)
  const p=(u,y)=>left.q(u,.134,y)
  k.art.illustration('Lower clinic · hills and water',400,144,(c,w,h)=>{
    const a=c.createLinearGradient(0,0,0,h)
    a.addColorStop(0,'#ffc675');a.addColorStop(.67,'#fbe3aa');a.addColorStop(1,'#4c8c7c')
    c.fillStyle=a;c.fillRect(0,0,w,h)
    for(let j=0;j<4;j++){
      c.fillStyle=['#b08c56','#7a8d62','#4c694a','#303f29'][j]
      c.beginPath();c.moveTo(0,h)
      for(let i=0;i<=40;i++)c.lineTo(i*10,37+j*21+Math.sin(i*.9-j)*14+Math.sin(i*.372+j*1.3)*22)
      c.lineTo(w,h);c.fill()
    }
  })([p(1.56,2.914),p(3.058,2.914),p(3.058,3.603),p(1.56,3.603)])
  post(18.208,2.503,.364,.396,base,1.147,0xddd9cc)
  post(18.208,2.678,.312,.073,.627,.983,metal)
  column(s,18.208,2.477,.146,1.093,1.473,0xa1b5bf)
  for(let i=0;i<5;i++){
    post(20.389,-.464,4.786,.219,.917+.377*i,.966+.377*i,metal)
    for(let j=0;j<25;j++){
      const x=18.152+.189*j
      post(x,-.449,.164,.129,.968+.377*i,1.158+.377*i+(j*3+i)%4*.043,j%4?0xede9e3:0xb4c7bd)
      post(x,-.381,.159,.018,1.032+.377*i,1.082+.377*i,[teal,0x947277,0x7390ab][(i+j)%3])
    }
  }
  guide(s,21.704,0)
  guide(s,20.82,1)
  k.flush('Lower clinic · waiting room, pharmacy and check-in')
}

// Public screening equipment on the short wall immediately to the right
// of the registration window. The screen art contains no patient data.
function instruments(s){
  const e=edge(s,[25.814,4.006],[25.814,front]),t=e.l
  const {post,k,q}=t
  const white=0xf1eee8,blue=0x233477,black=0x212127
  e.bar(0,e.w,base,ceiling,ivory,.166,-.166)
  e.bar(.004,e.w,.063,.187,skirt,.042,-.016)
  e.bar(1.105,2.311,1.944,2.693,black,.072,.046)
  e.panel(1.144,2.278,1.976,2.661,0x100f17,.128)
  e.bar(1.221,2.279,1.423,1.808,0x9c6684,.033,.029)
  e.sign(1.224,2.274,1.71,1.809,'健康服务信息','',{fg:'#f9f3f6'},.08)
  for(let j=0;j<4;j++){
    const p=(u,y)=>t.q(1.244+j*.251+u,.088,y)
    k.quad(p(0,1.434),p(.236,1.434),p(.236,1.695),p(0,1.695),j%2?0xf0ede8:0xc3d0da)
    for(let i=0;i<4;i++)e.panel(1.27+j*.251,1.419+j*.251,1.471+i*.042,1.48+i*.042,0x797a83,.091)
  }
  // Lower cabinet, card reader, recessed screen and overhead display.
  post(.303,.466,.672,.674,.064,.984,0xdcdad3)
  for(const x of [-.042,.657]){
    post(x,.462,.032,.697,.072,1.153,black)
    beam(k,q(x,.79,1.103),q(x,.628,1.596),.047,.043,white)
  }
  post(.305,.787,.651,.044,.122,.882,white)
  post(.305,.813,.549,.014,.784,.803,0x9a8bc9)
  post(.305,.46,.648,.288,.918,1.562,white)
  e.bar(.125,.501,.908,.957,black,.093,.773)
  for(const x of [.174,.423])e.bar(x-.083,x+.069,1.035,1.086,black,.081,.749)
  const slope=(x,h)=>q(x,.795-.287*(h-1.128),h)
  k.quad(slope(.097,1.132),slope(.521,1.132),slope(.521,1.466),slope(.097,1.466),frame)
  k.quad(slope(.119,1.148),slope(.497,1.148),slope(.497,1.44),slope(.119,1.44),0x3c637a)
  e.bar(-.027,.637,1.523,1.589,black,.492,.147)
  e.bar(.095,.51,1.572,1.722,metal,.044,.34)
  e.bar(.059,.569,1.658,1.941,black,.053,.427)
  e.sign(.081,.547,1.678,1.919,'自助服务','SELF SERVICE',{fg:'#fafcfe',bg:'#24779f'},.489)
  e.sign(.039,.572,.196,.354,'中国社会保障','社会保障卡',{fg:'#454341'},.839)
  for(let i=0;i<4;i++){
    const x=.308+.102*Math.sin(pi*i/2),y=.513+.103*Math.cos(pi*i/2)
    const c=[0x111316,0xae2741,0x344648,0xd9b934][i]
    post(x,.846,i%2?.053:.137,.012,y-(i%2?.052:.022),y+(i%2?.052:.022),c)
  }
  // Height rod, weighing platform, compact pressure cuff and the stool.
  post(.898,.647,.347,.577,base,.123,metal)
  post(.899,.382,.081,.101,.092,2.443,0xede9e1)
  post(.898,.522,.092,.332,2.38,2.511,white)
  post(.898,.408,.129,.157,1.713,1.911,black)
  for(const x of [.829,.958])t.base(arc(x,.636,.034,.124,-pi,pi,9),.125,.133,0x4e7a4f)
  post(1.769,.536,.822,.581,.798,.882,white)
  for(const x of [1.441,2.091]){
    post(x,.432,.062,.062,.103,.836,metal)
    post(x,.518,.087,.544,.113,.192,white)
    for(const z of [.319,.714])column(t,x,z,.043,.058,.141,frame,8)
  }
  post(1.596,.398,.347,.137,.901,1.232,white)
  post(1.595,.472,.272,.035,.941,1.16,black)
  const p=(i,r,v)=>q(1.962+r*Math.cos(i*pi/9),v,1.048+r*Math.sin(i*pi/9))
  for(let i=0;i<18;i++){
    k.quad(p(i,.149,.387),p(i+1,.149,.387),p(i+1,.149,.727),p(i,.149,.727),white)
    k.quad(p(i,.149,.727),p(i+1,.149,.727),p(i+1,.101,.728),p(i,.101,.728),0xbdb7b0)
    k.triangle(p(i,.101,.727),p(i+1,.101,.727),p(i,0,.596),black)
  }
  const X=1.631,Z=1.117
  column(t,X,Z,.031,.103,.571,metal,8)
  column(t,X,Z,.194,.518,.593,blue,20,.185)
  for(let j=0;j<5;j++){
    const u=X+.261*Math.sin(j*pi*.4),v=Z+.261*Math.cos(j*pi*.4)
    beam(k,q(X,Z,.171),q(u,v,.106),.027,.032,metal)
    column(t,u,v,.025,.064,.114,frame,8)
  }
  // Standee and a cabinet under the wall clock, visible from the doorway.
  post(3.211,.324,.856,.502,.066,.112,0xc2bdbe)
  post(3.211,.351,.811,.049,.097,1.831,0xf0d8e1)
  e.sign(2.849,3.578,1.49,1.748,'健康教育','',{fg:'#9c3265'},.382)
  e.panel(2.891,3.544,1.346,1.403,plum,.384)
  for(let i=0;i<7;i++)e.panel(2.917,3.452-i%3*.044,.831-.066*i,.842-.066*i,0x915279,.383)
}

function fireCabinet(s){
  const e=edge(s,[23.343,7.809],[21.978,7.809]),{k,q}=e.l
  e.bar(0,.804,base,2.595,ivory,.562,-.562)
  e.bar(.801,e.w,base,ceiling,ivory,.56,-.56)
  e.bar(0,e.w,base,.179,skirt,.035,-.017)
  e.bar(.532,.59,2.589,3.912,0xc44352,.102,-.297)
  for(const [a,b,label] of [[.218,.811,'灭火器'],[.838,2.034,'消火栓']]){
    e.bar(.075,.727,a,b,0xc5bcb1,.055,-.029)
    e.bar(.101,.701,a+.027,b-.023,0xf5f2eb,.036,.009)
    e.sign(.142,.666,a+.04,b-.046,label,label==='灭火器'?'FIRE EXTINGUISHER':'FIRE HYDRANT',{fg:'#b62f33'},.064)
  }
  const p=(i,r,z)=>q(1.067+r*Math.cos(i*pi/12),z,2.361+r*Math.sin(i*pi/12))
  for(let i=0;i<24;i++){
    k.triangle(p(i,0,.042),p(i,.191,.042),p(i+1,.191,.042),frame)
    k.triangle(p(i,0,.049),p(i,.168,.049),p(i+1,.168,.049),milk)
    if(i%2===0)beam(k,p(i,.138,.058),p(i,.16,.058),.01,.008,frame)
  }
  for(const i of [2,16])beam(k,p(i,0,.06),p(i,i===2?.084:.13,.06),.012,.012,frame)
  plant(s,23.638,7.988,base,1.322)
  s.post(21.687,8.008,.537,.379,base,1.979,0xc49e71)
  for(const x of [21.561,21.815])s.post(x,7.81,.198,.026,1.134,1.883,0x66472f)
}

function passage(s){
  const {k,post,q}=s
  const east=edge(s,[22.792,.422],[25.867,.422])
  east.bar(0,3.076,base,ceiling,ivory,.182,-.171)
  east.bar(0,3.076,base,.185,skirt,.062,-.013)
  east.bar(.129,1.681,.771,2.364,0xb2cecd,.051,.023)
  east.sign(.153,1.659,2.194,2.343,'社康站服务公示','',{fg:'#eaf4f0',bg:'#197e7e'},.096)
  for(let r=0;r<2;r++)for(let j=0;j<6;j++){
    const a=.19+j*.236,h=.981+r*.636
    east.panel(a,a+.218,h-.098,h+.441,0xf6f2ed,.086)
    east.panel(a+.058,a+.16,h+.221,h+.389,j%2?0x879897:0x8f969f,.091)
    for(const y of [.034,.084,.138])east.panel(a+.028,a+.173,h+y,h+y+.021,0x97a3a7,.092)
  }
  // The doorway and the two wall openings are visible. Only the public
  // corridor is reconstructed past the turn, not the rooms behind it.
  for(const [u,v] of [[.348,1.013],[1.966,2.061],[3.996,4.055]]){
    post(25.899,(u+v)/2,.176,v-u,base,ceiling,ivory)
  }
  post(25.89,1.501,.161,1.04,2.388,ceiling,ivory)
  for(const u of [1.031,1.975])post(25.808,u,.198,.074,base,2.406,0xa46c49)
  post(25.808,1.506,.19,1.049,2.31,2.421,0x955937)
  post(26.21,1.501,.102,1.043,base,2.385,0x956144)
  post(25.878,3.044,.177,1.934,3.814,ceiling,ivory)
  for(const x of [24.795,25.709])post(x,.49,.077,.173,base,2.437,0x916038)
  post(25.251,.478,.948,.156,2.338,2.432,0xa97d58)
  post(25.43,.56,.587,.047,base,2.379,0x8b492c,0x8b492c,-.309)
  post(24.983,.478,.345,.039,base,2.38,0x71584c)
  for(let j=0;j<4;j++){
    const x=23.45+j*.374,y=j===2?.767:.574,c=[0x272832,0x1c388b,0xedc41e,0xb72243][j]
    post(x,.766,.319,.303,base,y,c)
    post(x,.766,.348,.337,y,y+.059,c)
    post(x,.916,.119,.032,.081,.119,0xbbbdba)
    post(x,.933,.172,.013,.348,.381,milk)
  }
  post(28.747,4.079,5.749,.155,base,ceiling,ivory)
  post(28.709,3.992,5.755,.067,base,.178,skirt)
  post(28.651,1.982,5.398,.131,base,ceiling,ivory)
  post(28.651,2.06,5.406,.065,base,.177,skirt)
  post(31.419,3.168,.206,10.189,-.231,4.882,ivory)
  post(28.585,6.252,5.426,4.274,.058,3.218,0xb4c1c7)
  const g=edge(s,[25.982,2.063],[31.36,2.063])
  g.bar(.521,1.728,.897,1.822,0x248662,.047,.016)
  g.sign(.529,1.722,1.651,1.811,'健康宣传栏','',{fg:'#f6f4ea'},.079)
  for(let i=0;i<4;i++)g.panel(.577+.271*i,.79+.271*i,1.024,1.579,i%2?0xd9e8ce:0x94bda6,.071)
  plant(s,27.603,2.366,base,1.226)
  for(const x of [28.713,30.364]){
    post(x,2.126,1.022,.077,base,2.386,0x835a3d)
    post(x,2.17,.917,.035,base,2.339,0xbf9365)
    post(x,2.207,.452,.024,1.371,1.736,0xb9d3d6)
    post(x-.302,2.235,.154,.041,.931,.972,metal)
  }
  for(const u of [0,.382]){
    post(25.976,2.06+u,.162,.073,2.11,2.368,teal)
  }
  k.passage('Community health station · right-hand corridor',q(23.124,4.451,base),q(24.029,3.091,base),
    q(25.934,3.091,base),q(28.726,3.238,base),q(30.372,3.162,base))
}

function lights(s){
  const {post}=s,H=ceiling
  // 600 mm panels, three modules between light centres. The metal return
  // grilles and the lamps are set into the same ceiling.
  post(23.037,3.937,16.991,9.124,H,H+.094,0xe7d6ac,0xe8d7ab,0,true)
  post(23.045,8.121,17.088,.743,H-.006,H+.077,ivory,ivory,0,true)
  for(let j=-14;j<=14;j++){
    const x=22.99+.608*(j+.5)
    post(x,3.977,.008,8.995,H-.005,H+.017,0xbfb08a,0xc8b992,0,true)
  }
  for(let j=-9;j<=5;j++)post(23.093,4.951+.605*(j+.5),16.777,.009,H-.007,H+.013,0xc8b690,0xc8ba92,0,true)
  for(let j=-4;j<=4;j++)for(let i=-2;i<=1;i++){
    if(j>2&&i!==-1||j<=-4&&i<1)continue
    const x=22.989+j*1.825,z=4.951+i*1.811
    post(x,z,.588,.588,H-.04,H+.008,0xcabfaa,0xbeb590,0,true)
    post(x,z,.563,.563,H-.046,H-.031,0xfffef4,0xfffffa,0,true)
    s.diffuser(x,z,H-.051,.557,.555,4.793,H-.082,1.355)
  }
  for(const [x,z] of [[22.366,4.31],[23.615,6.154],[24.842,6.154],[22.369,6.154],
    [18.102,4.314],[17.476,6.15],[20.544,6.15],[27.862,3.133]])vent(s,x,z,H,.229)
  for(const x of [18.137,22.365,24.213]){
    column(s,x,3.146,.077,H-.089,H-.005,0xe6e3d0,10,.08,true)
    column(s,x,3.146,.034,H-.109,H-.085,x<23?frame:metal,10,.038,true)
  }
}

export function waitingRoom(s,panes){
  const {q,k,patch}=s
  patch(23.044,3.937,16.944,9.119,'healthFloor',base)
  patch(23.13,8.464,16.842,.114,'healthFloor',base+.002)
  desk(s,panes)
  windowWall(s,panes)
  instruments(s)
  fireCabinet(s)
  passage(s)
  lights(s)
  k.passage('Community health station · lobby',q(25.191,11.148,.04),q(25.191,7.109,base),
    q(23.124,4.451,base),q(22.048,3.193,base))
  k.flush('Community health station · public lobby and examination corridor')
}
