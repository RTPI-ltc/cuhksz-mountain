// D304–D308. The long sides share a passage. VR 98l and 96f look
// through it into the fitness room. Only the four rooms' local geometry
// is registered to the cube faces. Connections and room order are estimates.
import {signs,pi,arc} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {room,white,ink,black,partition,picture,ceiling} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {lights,analogClock,pot,ball} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {lounge} from './library-fixtures.js'
import {glassPair} from './passage-doors.js'
import {westRhythm} from './shaw-sky.js'
import {conditioning} from './shaw-fitness.js'
import {upperRoom} from './shaw-bunk.js'

const H=3.282,top=3.925,glass=-.927,back=-7.516
const leg=0xa4a29b,ivory=0xf2f2ed,smoke=0x34363a
const forest=0x90ad4d,grey=0x69767b,blue=0x356391
const wallX=[-13.576,-7.269,6.255,12.758]
const poolDoor=9.465,groupDoor=-2.655,tvDoor=-10.342

// A continuous sill reads as one strip outside. On the inside
// single narrow lights alternate with pairs. The wall between them
// carries the posters in 95l and 98r.
function hillWindows(s,p,l,r,h,spans,z=back,lo=1.113,hi=3.234){
  const {post}=s
  let x=l
  for(const [a,b,n=1] of [...spans,[r,r]]){
    const m=(x+a)*.5,w=a-x
    if(w>.002){
      post(m,z,w,.194,-.037,h,ivory)
      post(m,z+.118,w,.039,.014,.109,0x937b57)
      s.panel([a,z-.101],[x,z-.101],.019,h,'zinc',0xc4c6c6)
    }
    if(a===b)break
    post((a+b)/2,z,b-a,.193,-.027,lo,ivory)
    post((a+b)/2,z,b-a,.193,hi,h,ivory,ivory,0,true)
    post((a+b)/2,z+.067,b-a+.055,.266,lo-.058,lo+.014,smoke)
    post((a+b)/2,z+.108,b-a,.04,.015,.109,0x927456)
    lights(s,p,[a,z+.044],[b,z+.044],n,lo,hi,.079,frame,false)
    x=b
  }
}

// Squared ceiling tiles, louvred returns and flush fluorescent strips.
// Fields are oriented parallel to the long axis seen in each panorama.
function panels(s,x,z,w,d,fixtures,unit,vent,h=H){
  const {post}=s
  post(x,z,w,d,h,h+.125,ivory,ivory,0,true)
  const n=Math.round(w/.6),m=Math.round(d/.6),dx=w/n,dz=d/m
  const a=x-w*.5,b=z-d*.5
  for(let i=1;i<n;i++)post(a+i*dx,z,.012,d,h-.015,h+.006,0x999896)
  for(let j=1;j<m;j++)post(x,b+j*dz,w,.012,h-.015,h+.006,0x999896)
  for(const [i,j,W=2] of fixtures){
    const u=a+(i+W*.5)*dx,v=b+(j+1/W)*dz,L=dx*W-.044,D=dz*2/W-.044
    post(u,v,L+.035,D+.035,h-.059,h+.015,0x878786)
    post(u,v,L,D,h-.072,h-.054,0xfffff7,white,0,true)
    s.diffuser(u,v,h-.079,L,D,4.09,h-.118,1.019)
    for(const t of signs)post(u+(W===2?0:t*L*.172),v+(W===2?t*D*.172:0),
      W===2?L:.019,W===2?.019:D,h-.08,h-.063,0xcecfbd)
  }
  if(unit){
    const u=a+dx*unit[0],v=b+dz*unit[1]
    post(u,v,.917,.917,h-.121,h,0xc4c4bb,ivory,0,true)
    post(u,v,.579,.579,h-.127,h-.101,0xa9a9a0,0xc5c6c5,0,true)
    for(let i=-4;i<=4;i++)post(u+i*.059,v,.021,.514,h-.135,h-.117,0x666560)
    for(const r of signs)for(const c of signs)
      post(u+r*.363*(c===1),v+r*.363*(c===-1),c===1?.072:.598,c===1?.598:.072,h-.126,h-.093,smoke)
  }
  if(vent){
    const u=a+dx*(vent[0]+.5),v=b+dz*(vent[1]+.5)
    for(let i=0;i<6;i++)post(u,v,.326-i*.053,.326-i*.053,h-.045-i*.019,h-.019-i*.019,i%2?0xccc8b9:0x828075,ivory,0,true)
  }
}

function poster(e,x,key,blue=false){
  // Original small graphic. Neither the film artwork nor a campus photo
  // is packaged with the game.
  picture(e,x,1.934,.542,.736,'Shaw D · '+key,(c,w,h)=>{
    c.fillStyle=blue?'#134b78':'#372422';c.fillRect(0,0,w,h)
    for(let i=0;i<7;i++){
      c.fillStyle=['#ffbd64','#bf6449','#d98948','#f5e2b5','#624771','#76403f','#193c46'][i]
      c.beginPath();c.arc(w*(.41+.14*Math.sin(i*2.7)),h*(.27+.045*i),146-11*i,0,2*pi);c.fill()
    }
    c.font='bold 32px sans-serif';c.textAlign='center';c.fillStyle='#f6ece3'
    c.fillText(key,w/2,h*.86)
  },.023)
}

function billiard(s,p){
  // The table is aligned with the corridor. 98f shows the coloured
  // triangle toward the photographer, and the cue ball at the far end.
  const {post,q,k}=s
  const x=9.187,z=-4.224,cloth=0x139652
  const a=room(s,x,z,-pi/2)
  for(const i of signs)for(const j of signs){
    column(a,i*.588,j*1.495,.069,.017,.569,0x3a241c,9,.118)
    column(a,i*.588,j*1.495,.125,.466,.664,black,9)
    column(a,i*.588,j*1.495,.081,.016,.071,black,9)
  }
  a.post(0,0,1.767,3.387,.547,.773,0x492719)
  a.post(0,0,1.665,3.246,.754,.817,0x177444,cloth)
  for(const j of signs){
    for(const i of signs){
      const v=.815*i
      a.post(.821*j,v,.075,1.401,.797,.858,0x136a48,0x169350)
      a.post(.923*j,v,.134,1.512,.729,.873,0x34231d,0x482b25)
    }
    a.post(0,1.631*j,1.474,.073,.797,.858,0x166b46,0x159257)
    a.post(0,1.711*j,1.634,.11,.731,.876,black,0x482c24)
    for(let i=-1;i<=1;i++){
      const U=j*(i?.85:.87),V=i*1.631
      a.base(arc(U,V,.11,.101,0,2*pi,10),.792,.873,0x614428,0xaa824c)
      a.base(arc(U,V,.074,.073,0,2*pi,10),.871,.878,0x181517)
    }
    for(let i=-3;i<=3;i++)if(i%4)column(a,j*.926,.405*i,.008,.87,.876,ivory,6)
  }
  const palette=[0xe1af24,0x293d99,0xbb2f20,0x652c76,0xcb5513,0x197752,0x712316,0x191820]
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++){
    const t=i*(i+1)/2+j,u=(j-.5*i)*.063,v=.829+.055*i
    ball(a,u,v,.848,.031,palette[[0,5,6,1,7,2,3,3,6,2,5,1,0,4,4][t]])
    if(t%2)ball(a,u+.002,v,.865,.018,ivory)
  }
  ball(a,-.016,-.539,.847,.03,white)
  for(let i=0;i<5;i++)chair(s,8.128+i*.614,-7.021,pi,0x949890)
  const e=edge(s,[12.677,-7.405],[12.677,-.957])
  analogClock(e,3.473,2.269,.164)
  poster(e,.818,'CUE · 8',true)
  poster(edge(s,[6.236,-7.408],[12.715,-7.408]),3.139,'SHAW  08')
  // Frosted glass and cues beyond the baize. A thin lit upper pane
  // keeps the ceiling and wall of the adjoining room visible.
  const f=edge(s,[6.255,-7.455],[6.255,-.932])
  f.bar(0,1.588,.004,top,ivory,.155,-.078)
  poster(edge(s,[6.337,-.917],[6.337,-7.459]),5.802,'CLUB',true)
  lights(f.l,p,[1.588,0],[f.w,0],4,.042,H-.023,.073,smoke,false)
  f.bar(1.598,f.w,.027,2.427,0xc0ced0,.038,-.019)
  f.bar(1.588,f.w,2.37,2.437,smoke,.095,-.049)
  for(let i=0;i<5;i++){
    const v=-5.507+i*.103
    beam(k,q(6.719,v,.117),q(6.678,v,1.609),.027,.027,0x92744c,.012,.013)
  }
  for(const u of [.113,.661])post(6.721,-5.302,.193,.631,u,u+.046,smoke)
  post(6.688,-1.826,.228,.241,.011,.383,grey)
}

function tvArt(c,w,h){
  const bg=c.createLinearGradient(0,0,w,h)
  bg.addColorStop(0,'#d7e9e8');bg.addColorStop(.64,'#f8f6e9');bg.addColorStop(1,'#58c5cd')
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  for(let i=0;i<41;i++){
    c.fillStyle=['#83ab87','#226d75','#e86c78','#85b8c6','#f2bd64','#296988'][i%6]
    const x=i%2?w*.098+98*Math.sin(i):w-68-93*Math.sin(i)
    c.beginPath();c.ellipse(x,h*(.52+.44*Math.cos(i*2.47)),15,53+32*Math.sin(i*.91),i*1.34,0,pi*2);c.fill()
  }
  c.fillStyle='#24334d';c.textAlign='center'
  c.font='700 22px sans-serif';c.fillText('TV ROOM, SHAW COLLEGE',w*.51,h*.436)
  c.font='800 68px sans-serif';c.fillText('逸夫书院电视房',w*.51,h*.651)
}
function readingFlag(e,x,name,day){
  picture(e,x,1.411,.482,1.132,'D307 · '+name,(c,w,h)=>{
    c.fillStyle=day?'#a6c7e3':'#f6d5ea';c.fillRect(0,0,w,h)
    c.fillStyle=day?'#3545a1':'#a53f5b';c.beginPath();c.ellipse(w*.49,h*.731,331,79,.058,0,pi*2);c.fill()
    for(const j of signs){
      c.fillStyle=day?'#f8a42d':'#fedf7b'
      c.beginPath();c.moveTo(w*.5,h*.71);c.lineTo(w*(.5+j*.373),h*.583);c.lineTo(w*(.51+j*.326),h*.704)
      c.lineTo(w*.5,h*.801);c.fill()
    }
    c.fillStyle='#213653';c.textAlign='center'
    c.font='bold 72px serif';c.fillText(name,w*.5,h*.284)
    c.font='26px sans-serif';c.fillText('SHAW  ·  BOOKS',w*.5,h*.4)
  },.031)
}
function readingWall(s){
  const shelf=edge(s,[-7.725,-6.856],[-7.725,-.957]),{bar,l}=shelf
  const dx=.492,dh=.385,n=12,shift=.171
  const at=i=>!i?0:i===n?5.895:i*dx+shift
  bar(0,5.892,.025,2.041,0xe0dccd,.046,-.422)
  for(let j=0;j<=5;j++)bar(0,5.895,.061+j*dh,.088+j*dh,ivory,.393,-.38,ivory,true)
  for(let i=0;i<=n;i++)bar(at(i)-.014,at(i)+.014,.041,2.028,ivory,.394,-.381)
  const palette=[0x475ca4,0xb38536,0x568690,0xd4c1ab,0xb5543e,0x303339,0x683438,0xa59466,0xf1ebdf,0xbaa38e,0x334866]
  for(let i=0;i<n;i++)for(let j=0;j<5;j++){
    const x=at(i),w=at(i+1)-x,z=.093+j*dh,t=i*67+j*13
    if(j===0||j<3&&[2,8].includes(i)){
      const c=j===0?(i%3?0xeae6d6:0xf3f2ea):0xabc23d
      bar(x+.012,x+w-.012,z,z+dh-.027,c,.038,-.045)
      for(let m=0;m<5;m++){
        const u=x+w*(.138+.179*m),v=z+.116+.067*Math.sin(i+j*2+m*6.37+i*m)
        bar(u-.019,u+.019,v,v+.038,palette[(t+m)%10],.023,-.003)
      }
      continue
    }
    const N=8+t%6,B=(w-.044)/N
    for(let k=0;k<N;k++){
      const u=x+.024+k*B,h=.194+.127*Math.abs(Math.sin(t*1.263+k*3.675))
      const front=-.064-.018*(1+Math.sin(t+k*2.7))
      bar(u,u+B-.004,z,z+h,palette[(t+9*k)%palette.length],.173,front-.173)
      if(k%3===0)bar(u+.001,u+B-.009,z+h*.29,z+h*.409,0xf0e8de,.008,front-.003)
    }
  }
  picture(shelf,4.27,2.459,2.735,.881,'Shaw · reading wall',tvArt,.014)
  picture(shelf,1.524,2.459,2.614,.881,'Shaw · endcap',(c,w,h)=>{
    c.fillStyle='#fff9f0';c.fillRect(0,0,w,h)
    for(let i=0;i<13;i++){
      c.fillStyle=['#5b9176','#ffdb8d','#de778b','#9ecdde'][i%4]
      c.beginPath();c.ellipse(w*i/12,h*(.81+.09*Math.cos(i)),40,121,-.62+i*.212,0,2*pi);c.fill()
    }
  },.014)
  readingFlag(shelf,5.338,'阅读时光',true)
  readingFlag(shelf,3.277,'书香逸夫',false)
  for(const u of [.892,2.158])l.post(u,-.224,.073,.27,2.012,2.819,milk)
}
function television(s){
  // 95b. The small clock is directly above the television, with a
  // plant on either side. Buttoned cushions return below the windows.
  const {post}=s
  readingWall(s)
  const e=edge(s,[-13.487,-.903],[-13.487,-7.44])
  const m=2.759
  analogClock(e,m,2.342,.174)
  e.bar(m-.926,m+.924,.091,.473,0xa9824d,.491,.039,0xecc899)
  e.bar(m-.429,m+.419,.184,.412,black,.028,.515)
  for(const i of signs){
    const x=m+i*.658
    e.bar(x-.202,x+.202,.151,.419,0xddb481,.029,.522)
    e.bar(x-.048,x+.048,.265,.293,0x463528,.022,.554)
    e.bar(m+i*.553-.018,m+i*.553+.018,.419,.643,black,.105,.191)
  }
  e.bar(m-.755,m+.639,.552,1.315,black,.109,.165)
  e.panel(m-.732,m+.616,.593,1.298,0x121822,.277)
  e.bar(m-.131,m+.131,.564,.58,0xb8b8b4,.008,.276)
  for(const z of [-2.332,-5.182])pot(s,-12.912,z,1.14)
  poster(e,5.535,'MOVIE',true)
  for(let i=0;i<5;i++){
    const u=4.056+i*.233,h=1.984+.256*Math.cos(i*2.613)
    ball(e.l,u,.105,h,.116,0x8c6036)
    for(let j=-1;j<=1;j++)ball(e.l,u+j*.065,.127,h+.081+.028*Math.sin(j),.072,0x416449)
  }
  column(s,-13.106,-1.645,.167,.012,.36,0x858c94,10,.195)
  poster(edge(s,[-13.414,-7.377],[-7.269,-7.377]),2.884,'CINEMA')
  const g=room(s,0,0,0,.028)
  for(let i=0;i<3;i++)chair(room(g,0,0,0,i*.063),-7.915-.091*i,-6.707,-pi*.454,0x888986)
  for(const [x,z,L,a] of [[-9.756,-4.288,4.088,-pi/2],[-11.279,-6.867,2.663,pi]]){
    const f=room(g,x,z,a)
    lounge(f,0,0,L,0,0x20252a)
    f.post(0,.282,L-.289,.201,.736,.919,0x29292a)
    for(let i=1;i<L/.263;i++){
      const u=i*.263-L/2
      for(const h of [.552,.781])f.post(u,.179,.028,.026,h,h+.023,0x494746)
    }
  }
  const a=room(g,-11.512,-4.717)
  a.post(0,0,1.046,1.73,.371,.441,0x653f29,0x976540)
  for(const x of signs)for(const z of signs)a.post(.477*x,.802*z,.057,.058,.012,.396,0x492e18)
  a.post(.152,.141,.391,.166,.441,.671,ivory)
  a.post(.174,.149,.416,.037,.633,.72,0xf8f7ed)
  a.post(-.343,-.157,.109,.382,.438,.732,0xfff5e6)
}

function seminar(s,p){
  // In 96b the seam is directly behind the camera. At the sides,
  // short return leaves leave an aisle between the groups of booths.
  const {post}=s
  function study(a,b,band=true){
    const e=edge(s,a,b)
    lights(s,p,a,b,Math.max(1,Math.round(e.w/1.57)),.031,2.454,.046,ink,false)
    if(band){
      e.bar(.006,e.w-.006,1.267,1.301,0xc62726,.042,-.021)
      e.bar(.006,e.w-.006,1.301,1.431,ivory,.038,-.019)
      // Offset the small grey band motif from each vertical mullion.
      const cols=Math.max(1,Math.round(e.w/1.57))
      for(let i=0;i<cols;i++)for(const f of [.262,.738]){
        const u=(i+f)*e.w/cols
        for(const v of [-.084,-.042,.029,.072])
          e.bar(u+v,u+v+.026,1.347,1.385,0xb2afab,.024,.01)
      }
    }
  }
  for(const x of [-7.215,-3.496,-1.809,.591,2.026,4.315]){
    const v=x===.591?-3.239:x===-1.809?-3.494:-2.776
    if(x!==-7.215)study([x,-.98],[x,x===-3.496||x===2.026?-4.383:v])
    if(x!==-7.215)study([x,-4.383],[x,-7.381])
  }
  for(const [l,r] of [[-7.179,-3.496],[-1.809,.591],[2.026,4.315]]){
    study([l,-4.383],[r,-4.383])
  }
  const table=(x,z,w,d,c,seat=0)=>{
    post(x,z,w,d,.703,.753,0xd8d8d0,0xf3f2ee)
    post(x,z,.202,.091,.754,.761,0x252a32)
    for(const i of signs)for(const j of signs){
      post(x+i*(w*.5-.072),z+j*(d*.5-.067),.054,.052,.018,.704,ivory)
    }
    for(const i of signs)chair(s,x+i*(w*.5+.347),z,-i*pi/2,c)
    if(seat)chair(s,x,z+seat*(d*.5+.229),seat===1?0:pi,c)
  }
  for(const [x,c] of [[-5.207,forest],[-.558,grey],[3.194,blue]]){
    const w=x<-3?1.384:.774
    table(x-.016,-2.118,w,.968,c,1)
    table(x-.183,-6.345,w,.903,c,-1)
    for(const v of [-1.444,-6.969]){
      column(s,x-.889,v,.12,.011,.248,0x68aea8,9,.149)
      column(s,x-.889,v,.117,.246,.251,0x476767,9)
    }
  }
  for(const v of [-2.04,-6.179])table(5.322,v,.671,.842,blue)
  for(const x of [.34]){
    post(x,-4.087,.518,.542,.021,.416,0xafd0da)
    post(x,-4.087,.546,.579,.391,.431,ivory)
    post(x,-4.087,.166,.098,.431,.453,smoke)
  }
  post(-6.836,-5.051,.682,.427,.02,.593,ivory)
  post(-6.848,-5.051,.631,.385,.596,.604,0xb3de64)
  post(-6.955,-4.971,.271,.182,.609,1.062,ivory)
  const g=edge(s,[-7.186,-1.24],[-7.186,-4.575])
  g.bar(.118,2.746,1.177,2.145,leg,.065,-.041)
  g.panel(.161,2.719,1.219,2.109,ivory,.043)
}

function hallway(s,p){
  const {post}=s
  for(const [u,v] of [[-16.914,-13.576],[12.758,16.937]]){
    post((u+v)/2,glass,v-u,.174,.017,top,ivory)
    const x=(u+v)*.5
    post(x,glass+.101,1.143,.067,.019,2.24,0x82684a)
    post(x,glass+.137,1.026,.046,.021,2.172,0xd9c4a3)
    post(x-.381,glass+.212,.165,.067,1.001,1.053,metal)
    post(x,glass+.17,.408,.034,1.593,1.756,0x544a5f)
  }
  post(13.781,4.218,.152,6.714,-.011,top,milk)
  post(15.429,1.074,3.222,.132,.011,top,ivory)
  post(15.427,.964,.911,.101,.021,2.273,0xc4b393)
  post(15.122,.902,.177,.065,.983,1.043,metal)
  // The red glass band sits well above the chair backs in all four
  // rooms. Pin labels to the corridor side, away from the glass leaves.
  for(const [u,v,doors] of [
    [wallX[0],-7.668,[[tvDoor,1.203,'D307   电视房']]],
    [wallX[1],wallX[2],[[groupDoor,1.258,'D306   小组学习室'],[1.289,1.173,'D305   小组学习室']]],
    [wallX[2],wallX[3],[[poolDoor,1.312,'D304   台球室']]]]){
    const e=partition(s,p,[u,glass],[v,glass],H,doors.map(([x,w,n])=>[
      x-u,w,'',glassPair('Shaw '+n.slice(0,4),90,{frame,single:true,radius:1.878,
        warning:{label:'逸 夫 書 院     SHAW  COLLEGE',bg:'#f1ebe1',fg:'#994544'}})
    ]),1.316,2.427)
    for(const [x,,name] of doors){
      const m=x-u
      e.bar(m-.363,m+.363,2.495,2.661,0xe0ddd9,.053,-.02)
      e.sign(m-.337,m+.337,2.507,2.652,name,'',{fg:'#503c51'},.049)
    }
  }
  post(-7.471,glass,.398,.118,.017,H,ivory)
  post(-8.748,4.171,.149,6.79,.011,top,milk)
  partition(s,p,[-11.97,7.59],[-9.294,7.59],top,[[1.338,2.07,'逸夫书院  D  ·  3F',
    glassPair('Shaw D entrance',90,{frame,warning:true})]])
  s.k.threshold(s.q(-10.632,7.649,.012),s.angle,1.817)
  ceiling(s,-.026,.032,33.813,1.958,H,white,2.984)
  ceiling(s,-10.598,4.106,3.577,6.609,H,white,3.14)
  const e=edge(s,[-8.827,1.409],[-8.827,7.024])
  e.bar(.434,4.995,1.064,2.157,0xa69265,.059,-.028)
  e.bar(.464,4.965,1.106,2.119,ivory,.061,-.017)
  for(let i=0;i<7;i++){
    const u=.69+i*.592
    e.bar(u,u+.49,1.217,1.931,[0xd2d8df,0xd3cebe,0xbccdc9][i%3],.018,.046)
    for(let j=0;j<4;j++)e.bar(u+.043,u+.287+.069*Math.sin(j+i),1.801-.073*j,1.823-.073*j,0x786d61,.013,.064)
  }
}

export function dRooms(s,p,endWall){
  const {post,k,q}=s
  westRhythm(edge(s,[-17.09,7.605],[17.09,7.605]),0,p)
  endWall(s,p,[-17.09,-7.605],[-17.09,7.605])
  endWall(s,p,[17.09,7.605],[17.09,-7.605])
  hillWindows(s,p,-17.09,17.09,top,[
    [-16.415,-15.61],[-15.178,-14.392],
    [-13.137,-11.232,2],[-9.832,-9.166],[-8.631,-7.853],
    [-6.647,-4.371,2],[-1.987,-1.265],[-.799,-.119],[1.661,3.876,2],[4.763,5.588],
    [6.828,8.972,2],[10.151,10.896],[11.342,12.061],[13.836,14.586],[15.103,15.895]])
  for(const x of [wallX[0],wallX[1],wallX[3]])post(x,-4.17,.149,6.634,.009,top,ivory)
  post(1.063,-5.941,.18,2.979,-.019,H,ivory)
  post(1.063,-4.412,.276,.244,.004,H,ivory)
  post(-.128,-4.199,33.62,6.606,.002,.023,0xcda76e,0xe5c88f)
  post(.117,.021,33.665,1.851,.003,.018,0xc9ad81,0xe4ccac)
  s.patch(-10.617,4.187,3.719,6.638,'polished',.018,0xf3e7d7)
  const field=[[1,2],[7,2],[1,7],[7,7]]
  panels(s,-10.421,-4.209,6.294,6.593,field,[5,6],[3,3])
  panels(s,-.511,-4.209,13.519,6.593,[[2,3],[2,7],[9,3],[9,7],[15,3],[15,7],[20,3],[20,7]],[13,5],[8,5])
  panels(s,9.509,-4.209,6.497,6.593,[[1,3],[1,7],[6,3],[6,7]],[6,5],[8,5])
  hallway(s,p)
  television(s)
  seminar(s,p)
  billiard(s,p)
  conditioning(s,p,panels)
  upperRoom(s,p,hillWindows)
  k.passage('Shaw D · upper gallery',q(-10.632,8.892,.016),q(-10.632,7.59,.021),q(-10.632,5.77,.023),q(-10.632,.035,.018))
  const walk=(name,points)=>k.passage('Shaw D · '+name,...points.map(([x,z,y=.026])=>q(x,z,y)))
  walk('D304',[[poolDoor,.035],[poolDoor,glass],[poolDoor,-1.772],[11.907,-1.861],[11.907,-4.188]])
  walk('D305',[[1.289,.035],[1.289,glass],[1.289,-3.498]])
  walk('D306',[[-2.655,.035],[-2.655,glass],[-2.655,-3.905],[-1.81,-3.905],[-.537,-3.905],[-.537,-3.494]])
  walk('D307',[[tvDoor,.035],[tvDoor,glass],[tvDoor,-1.641],[-8.984,-1.641],[-8.984,-2.345],[-8.984,-4.162]])
  walk('D308',[[.122,.035],[.122,.944],[.122,2.171],[.312,4.033]])
}
