// The Coli Lofty. Panorama 151 and the university gallery show the
// jade tiles, crescent banquettes and the lit cinema-style counter sign.
// The depth, connection to the dining hall and suite are approximate.
import {teaCounter,guestDesk,teaStation} from './lofty-counter.js'
import {dinerSeat} from './hall-furniture.js'
import {pi,arc,signs} from './site.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {edge,metal,milk,frame} from './envelope.js'
import {glassPair} from './passage-doors.js'
import {pebble} from './residences.js'

const dark=0x3d342e,ebony=0x291e17,walnut=0x66412a,brass=0xc1934e,honey=0xe6ba7a
const green=0x134935,turquoise=0x45766d,velvet=0x38635e,sand=0xdbbe86
const glow=0xfffbc8,bone=0xfff5d7,stone=0xf1eadb,linen=0xfff3e5,ivory=0xeee0ce
// In the VR 151 frame the door next to the register faces the camera
// from the right wall. The closed flush door is on the perpendicular wall.
const L=-4.099,R=4.036,F=-6.108,B=5.333,C=4.778
const H=3.611,door=-3.473,entrance=-.818

// Thin black photographic frames with two original harbour night scenes.
function harbour(ctx,w,h,blue){
  const colours=blue?['#14132f','#3149a2','#f09688','#275196']:['#491736','#ba3c49','#f59863','#6c2042']
  const a=ctx.createLinearGradient(0,0,0,h)
  colours.forEach((c,j)=>a.addColorStop([0,.41,.69,1][j],c))
  ctx.fillStyle=a;ctx.fillRect(0,0,w,h)
  ctx.fillStyle=blue?'#f2cedd':'#faac42'
  ctx.beginPath();ctx.arc(w*.705,h*.241,19,0,2*pi);ctx.fill()
  for(let i=0;i<29;i++){
    const x=i*w/29,y=h*(.19+.21*(1+Math.cos(i*5.272)))
    ctx.fillStyle=i%2?'#201f45':'#3c2850'
    ctx.fillRect(x,y,w/29+1,h*.73-y)
    for(let j=0;j<12;j++)for(let b=0;b<3;b++){
      const v=y+4+j*8
      if(v>h*.72||Math.cos(i*231+j*36+b*28)<-.07)continue
      ctx.fillStyle=['#fcde68','#ff9d49','#d6e8ff','#ff4e6f','#a189bc'][(i+j)%5]
      ctx.fillRect(x+2+b*4,v,3,4)
      ctx.fillRect(x+2+Math.cos(x*j)*9,h*.745+j*4,2+4*b,1)
    }
  }
  ctx.strokeStyle='#ffebc3';ctx.lineWidth=2
  ctx.beginPath();ctx.arc(w*.33,h*.607,24,0,2*pi);ctx.stroke()
  for(let j=0;j<7;j++){
    const a=j*pi/7
    ctx.beginPath();ctx.moveTo(w*.33+24*Math.cos(a),h*.607+24*Math.sin(a))
    ctx.lineTo(w*.33-24*Math.cos(a),h*.607-24*Math.sin(a));ctx.stroke()
  }
}
function picture(f,x,h,w,d,i){
  const p=room(f,x,.044),{post,k,q}=p,half=w/2,H=d*.5
  post(0,0,w+.06,.086,h-H-.036,h+H+.036,ebony)
  post(0,.047,w,.019,h-H,h+H,i%4?linen:dark)
  const margin=i%3?.018:.088
  const u=half-margin,v=H-margin,key='Lofty · '+(i%2?'Kowloon':'Hong Kong Island')
  k.art.illustration(key,384,208,(c,w,h)=>harbour(c,w,h,i%2))(
    [q(-u,.062,h-v),q(u,.062,h-v),q(u,.062,h+v),q(-u,.062,h+v)])
  post(u+.02,.063,.055,.012,h-H-.093,h-H-.062,brass)
}
function fluting(f,a,b,light=ivory){
  const e=edge(f,a,b)
  e.bar(.001,e.w,.018,3.717,light,.116,-.108)
  e.bar(0,e.w,.017,.102,walnut,.049)
  const n=Math.ceil(e.w/.194)
  for(let j=1;j<n;j++)e.panel(e.w*j/n-.004,e.w*j/n+.003,.091,3.56,0xd5c5ae,.014)
  return e.l
}

// The glass pair faces the same public gallery as Lakeview. The second
// opening is offset from it, leaving room to stand beside the reception.
function paperNotices(f,x,end,side){
  const m=(x+end)/2,base=side>0?.956:.414
  for(const y of [base,1.628]){
    f.post(m,0,.431,.031,y,y+.547,0xf8e6b2)
    for(const d of signs){
      f.post(m,d*.018,.388,.008,y+.381,y+.433,0x895319)
      for(let i=0;i<5;i++)
        f.post(m,d*.019,i%2?.288:.337,.009,y+.123+.041*i,y+.142+.041*i,i%2?0x98835c:0x6d5137)
    }
  }
}

function street(f){
  const {post,k,q}=f
  const m=17.82-entrance
  const outer=edge(f,[17.82,-.132],[-2.764,-.132])
  for(const [a,b] of [[0,m-.974],[m+.974,outer.w]]){
    outer.bar(a,b,-.007,4.371,walnut,.16,-.143)
    outer.panel(a+.014,b-.021,.081,4.264,'timber',.022)
  }
  outer.bar(m-.985,m+.985,2.402,2.513,ebony,.169,-.123)
  outer.pane(m-.927,m+.927,2.483,3.138,0x64554c,.013)
  outer.bar(m-.991,m+.991,3.096,4.371,walnut,.209,-.183)
  outer.bar(m-2.692,m+1.826,3.109,3.862,green,.154)
  outer.sign(m-2.661,m+1.797,3.171,3.811,'骊轩港式茶餐厅','THE COLI LOFTY',{serif:true,fg:'#fff5c7'},.17)
  for(const j of signs)post(entrance+j*.994,-.136,.092,.167,-.017,3.181,brass)
  glassPair('Lofty entrance',89,{frame:0x453628,decorate:paperNotices})(room(f,0,-.094),entrance,1.944,2.443)
  k.threshold(q(entrance,-.094),f.angle,1.818)
  post(entrance,.018,1.997,.273,.011,.026,metal)
  const sign=edge(f,[-2.732,.065],[1.069,.065])
  sign.bar(1.645,2.09,2.513,2.701,0x28593e,.025)
  sign.sign(1.672,2.062,2.532,2.678,'出口','EXIT',{fg:'#fffde9'},.03)
  for(let j=0;j<2;j++){
    const x=17.82-(j?6.39:4.272)
    outer.bar(x-.673,x+.673,.773,2.854,brass,.099)
    outer.panel(x-.638,x+.638,.802,2.812,green,.105)
    outer.sign(x-.587,x+.587,2.234,2.71,j?'菠萝油':'虾饺皇',j?'PINEAPPLE BUN':'HAR GOW',{fg:'#fff3d6',serif:true},.122)
    for(let a=0;a<2;a++){
      const u=x+(a-.5)*.591
      outer.bar(u-.248,u+.25,1.281,2.135,0xeccd87,.044,.111)
      for(let n=0;n<5;n++)outer.panel(u-.162,u+.156,1.441+n*.102,1.461+n*.102,0xa37242,.162)
    }
    outer.sign(x-.458,x+.46,.924,1.158,'骊 轩','',{fg:'#f3bf65',serif:true},.13)
  }
  // The connection behind the second opening is an estimate. Enclose
  // the corridor on both sides, keeping the public floor uninterrupted.
  post(-2.724,6.743,.087,13.507,-.016,4.51,ivory)
  post(2.488,13.386,15.021,.126,.016,4.5,honey)
  post(4.146,6.751,13.754,13.56,4.171,4.475,ivory,milk,0,true)
  post(4.524,1.016,.124,2.043,.009,4.206,honey)
  post(2.454,.107,3.887,.117,1.134,2.933,ivory)
  post(2.454,.207,3.871,.023,1.147,2.912,0xca9d5c)
  for(let i=0;i<3;i++){
    const x=2.032+3.694*i
    f.diffuser(x,1.034,3.554,.932,.082,3.211,3.47,.693)
  }
  k.flush('The Coli Lofty · storefront and ceiling of entrance passage')
}

// All distances below are relative to the panorama tripod. The main
// counter is in the left face, and the larger curved seats in the front.
function gallery(s){
  const {post,k,q}=s
  fluting(s,[L,F],[R,F],0xf0d7b7)
  const left=fluting(s,[L,B],[L,F],0xeedfcf)
  const doorFrame=edge(s,[R,0],[R,1])
  for(const [a,b] of [[F,-4.268],[-2.678,3.074],[4.681,7.45]])fluting(s,[R,a],[R,b])
  for(const [a,b] of [[-4.268,-2.678],[3.074,4.681]]){
    const m=(a+b)*.5
    doorFrame.bar(a-.063,b+.063,2.559,3.855,ivory,.121,-.105)
    doorFrame.bar(a-.066,b+.067,2.514,2.603,ebony,.182,-.153)
    for(const z of [a,b])doorFrame.bar(z-.031,z+.03,.011,2.592,ebony,.178,-.15)
    doorFrame.bar(m-.211,m+.222,2.808,2.973,0xb4a798,.062,.018)
    doorFrame.sign(m-.194,m+.207,2.812,2.966,'安全出口','EXIT',{fg:'#428156',bg:'#fffde5'},.088)
  }
  // The door on the end wall has no glazed transom or opening.
  const service=edge(s,[0,F],[1,F])
  service.bar(1.217,2.104,.016,2.406,walnut,.046,.014)
  service.panel(1.231,2.089,.058,2.39,0xedd8bc,.067)
  service.bar(1.261,1.327,.98,1.042,ebony,.053,.078)
  service.bar(-1.57,-1.025,1.332,2.061,linen,.021,.022)
  for(let j=0;j<5;j++)service.panel(-1.525,-1.099,1.532+j*.075,1.556+j*.075,0xb19c7a,.051)
  service.panel(-1.502,-1.101,1.373,1.44,0x753428,.051)
  service.bar(-.965,-.789,1.663,1.768,0x862f1d,.035,.024)
  // A projecting section of plaster above and behind the tea station.
  post(L+.242,3.799,.495,3.075,.025,3.723,0xf4e8d8)
  for(const [i,[z,h,w,d]] of [[1.24,2.614,.556,.892],[.409,2.475,.571,.733],[.808,1.758,1.414,.381],
    [-.555,2.468,.424,.22],[-1.736,2.687,.99,.651],[-1.639,1.818,.669,.328],
    [-3.039,2.394,.881,.647],[-4.103,2.546,.637,.874],[-3.552,1.754,1.508,.419]].entries())
    picture(left,B-z,h,w,d,i)
  const photos=room(s,R,0,pi/2)
  for(const [i,[z,h,w,d]] of [[-2.157,1.816,.363,.498],[-.945,2.309,.278,.251],
    [-.654,1.892,.591,.331],[-.417,2.275,.38,.257],[-1.015,1.427,.237,.285],[-.378,1.48,.282,.26],
    [.517,1.884,.511,1.213],[2.327,1.767,.359,.197],[2.497,2.377,.387,.161]].entries())
    picture(photos,z,h,w,d,i)
  doorFrame.panel(2.661,2.918,1.422,1.579,0x7e261b,.04)
  // Menu board at the end of the reception desk.
  const m=service
  m.bar(2.312,3.842,1.196,2.364,walnut,.059,.025)
  m.panel(2.34,3.811,1.241,2.316,0xfff9ea,.091)
  for(let j=0;j<3;j++){
    const x=2.462+j*.467
    m.panel(x,x+.272,1.958,2.176,[honey,0xbf8c52,0x8c6437][j],.105)
    for(let i=0;i<7;i++)m.panel(x,x+.254,1.376+.076*i,1.397+.076*i,0xb5936e,.111)
  }
  post(.021,-.499,8.346,11.499,H+.269,4.163,stone,milk,0,true)
  post(R+.859,.499,1.918,14.16,3.605,3.702,stone,milk,0,true)
  post(R+.69,F+.105,1.547,.191,.007,3.746,honey)
  // Pale column lit by the recessed strip in the second doorway.
  post(5.893,3.473,.29,.751,.027,3.443,0xd1b998)
  post(5.737,3.799,.033,.099,.033,3.444,0xffdfa7)
  s.diffuser(5.183,3.024,3.31,.331,.621,2.649,3.211,.919)
  post(.111,7.397,8.323,.177,.011,4.176,green)
  post(L,6.383,.147,2.263,.016,4.237,ivory)
  k.threshold(q(R,door),s.angle+pi/2,1.446)
  k.threshold(q(R,3.873),s.angle+pi/2,1.454)
  k.flush('The Coli Lofty · service door, photo gallery and two inner openings')
}

function teaSet(f,x,z){
  f.post(x,z,.203,.13,.779,.871,stone,milk)
  f.post(x,z,.084,.019,.862,.927,linen)
  for(let j=0;j<3;j++){
    column(f,x-.198,z+(j-1)*.079,.036,.78,.882,j%2?ebony:milk,6)
    column(f,x-.198,z+(j-1)*.079,.038,.88,.906,brass,7,.018)
  }
  f.post(x+.197,z,.111,.142,.774,.807,dark)
  f.post(x+.197,z,.122,.028,.799,.949,0xd8bd86)
}
function stand(f,x,z,w,d,round=false){
  f.k.art.contact(f,x,z,w+.32,d+.34,0,.438)
  const t=room(f,x,z)
  for(const i of (round?[0]:signs)){
    const x=w*.29*i
    column(t,x,0,.225,.023,.06,brass,12,.17)
    column(t,x,0,.052,.047,.732,brass,9)
  }
  if(round){
    t.base(arc(0,0,w/2,d/2,0,2*pi,24),.694,.732,brass,brass,true)
    t.base(arc(0,0,w/2,d/2,0,2*pi,24),.729,.778,linen)
  }else{
    t.post(0,0,w,d,.708,.74,brass,honey,0,true)
    t.post(0,0,w,d,.735,.778,linen)
  }
  for(const j of signs)t.base(arc(j*(w*.5-.209),.22,.055,.055,0,pi*2,9),.78,.782,0x9d3023)
  teaSet(t,.081,.048)
}
function armchair(s,x,z,a){
  s.k.art.contact(s,x,z,.654,.677,a,.478)
  const f=room(s,x,z,a),{k,q}=f
  for(const j of signs)for(const i of signs)
    beam(k,q(.234*j,.23*i,.024),q(.183*j,.161*i,.473),.037,.04,sand)
  f.base(arc(0,0,.298,.269,0,pi*2,12),.398,.486,sand,turquoise,true)
  let last
  for(let j=0;j<13;j++){
    const a=(j-1)*pi*.1,u=Math.cos(a),v=Math.sin(a),h=.714+.214*v
    const p=[q(u*.28,v*.25,.448),q(u*.296,v*.265,h-.016),q(u*.321,v*.307,h),q(u*.296,v*.296,.422)]
    if(j>0)for(let d=0;d<3;d++)k.quad(last[d],p[d],p[d+1],last[d+1],d?d===1?bone:sand:turquoise)
    if(j===0||j===12)k.quad(...p,sand)
    last=p
  }
}

function booths(s){
  // The planter sits between two high-backed booths. Turn the table
  // facing the tea counter to keep the door beyond it usable.
  for(const [i,z] of [-1.511,1.617].entries()){
    stand(s,3.206,z,1.483,.811)
    teaSet(s,3.658,z-.203)
    for(const side of signs){
      const f=room(s,3.198,z+.896*side,side>0?0:pi)
      const {post}=f
      for(const x of signs)for(const v of signs)post(.697*x,.195*v,.061,.054,.023,.267,walnut)
      post(0,-.021,1.541,.566,.248,.387,honey)
      post(0,-.044,1.53,.529,.352,.474,turquoise)
      post(0,.141,1.477,.177,.447,.937,velvet)
      post(0,.181,1.585,.139,.388,1.283,0xd0a467)
      post(0,.107,1.565,.037,1.254,1.306,brass)
      for(const x of signs){
        post(.762*x,.013,.041,.514,.363,1.251,honey)
        post(.377*x,-.012,.526,.149,.477,.73,0x1a4941)
        post(.377*x,-.104,.437,.05,.491,.723,0x356357)
      }
      const g=edge(f,[-.749,.267],[.749,.267])
      g.panel(.005,1.491,.938,1.241,'loftyGlass',.007)
      const h=edge(f,[.749,.082],[-.749,.082])
      h.panel(.005,1.491,.938,1.241,'loftyGlass',.007)
    }
  }
  s.post(3.211,.039,1.59,.738,.023,1.271,0xf4dda4)
  const wall=edge(s,[2.411,.408],[2.411,-.331])
  wall.panel(.026,.711,.092,1.212,'loftyRibs',-.011)
  for(const v of [-.322,.396])s.post(2.416,v,.056,.042,.018,1.312,brass)
  for(let i=0;i<13;i++){
    const x=2.483+.107*i
    for(let j=0;j<3;j++)
      pebble(s,x,.043+(j-1)*.181,1.301+.044*Math.cos(i+j),.125,.149,.084+(i%4)*.025,
        [0x416527,0x758b37,0x365727][(i+j)%3],.163,1.934*i,6)
  }
  // The nearest two tables in 151r and 151l are turned squares.
  // Their corners and the chair feet in the down face fix the angles.
  for(const [x,z,w,d,yaw] of [[.01145,-1.59761,.84914,.86842,-.78016],
    [-.0452,1.57589,.8924,.89318,.90157],
    [.254,-4.882,.977,.89,-.38],[-2.524,-4.508,.903,.851,-.244]]){
    const f=room(s,x,z,yaw)
    f.post(0,0,w,d,.706,.753,brass,honey,0,true)
    f.post(0,0,w,d,.748,.778,linen)
    for(const side of signs){
      for(const r of signs)f.post(side*(w/2-.067),r*(d/2-.067),.041,.041,.018,.716,0xb88441)
      const i=side*(w/2-.09),v=d/2-.107
      f.base(arc(i,-v,.047,.047,0,pi*2,12),.779,.782,0x982f1b)
      for(let j=0;j<2;j++)f.post(i,-v+.016*j,.038,.008,.782,.784,linen)
    }
    teaSet(f,z<0?-.187:.188,-.209)
    for(const p of [[0,d*.5+.244,.028],[0,-d*.5-.244,pi-.017],[w*.5+.249,0,-pi/2],[-w*.5-.249,0,pi/2]]){
      armchair(f,...p)
      dinerSeat(f,...p,'tea',.472,.778,.486)
    }
  }
}
function crescent(f){
  const {q,k}=f
  f.post(1.373,0,.107,1.843,.146,1.354,honey)
  for(let j=0;j<13;j++){
    const x=1.311+.048*Math.sin(j*7.231),z=(j-6)*.124
    pebble(f,x,z,1.337,.14,.151,.099+.029*Math.cos(j*5),j%2?0x406426:0x4d7a44,.312,0,5)
  }
  let old
  for(let i=0;i<=18;i++){
    const a=(-.464+i/18*.928)*pi
    const p=(u,v,h)=>q(u*Math.cos(a),v*Math.sin(a),h)
    const row=[p(1.37,1.287,.029),p(1.37,1.287,1.229),p(1.234,1.123,1.228),p(.997,1.126,.46),
      p(.622,.931,.46),p(.622,.931,.363),p(.638,.966,.347),p(.638,.966,.029)]
    if(old)for(let j=0;j<7;j++)k.quad(old[j],row[j],row[j+1],old[j+1],[honey,honey,turquoise,turquoise,velvet,brass,honey][j])
    if(i===0||i===18)for(let j=0;j<3;j++)k.quad(row[j],row[j+1],row[6-j],row[7-j],honey)
    old=row
  }
  stand(f,-.043,.025,1.073,1.316,true)
  for(const i of signs)armchair(f,-.793,i*.444,pi*.5-i*.215)
}
function pendant(f,x,z,H=3.824,b=2.709){
  const {q,k,post}=f
  column(f,x,z,.088,H-.071,H+.07,frame,8)
  post(x,z,.012,.014,b+.13,H-.032,dark)
  pebble(f,x,z,b,.089,.089,.117,glow,0,0,8)
  for(let j=0;j<11;j++){
    const a=j*2*pi/11
    let prev
    for(const [u,v] of [[.088,-.139],[.172,-.069],[.174,.034],[.103,.124],[.042,.151]]){
      const p=q(x+u*Math.cos(a),z+u*Math.sin(a),b+v)
      if(prev)beam(k,prev,p,.012,.01,brass)
      prev=p
    }
  }
  k.art.batten(q(x,z,b-.037),.079,f.angle,.689,1.272)
  f.diffuser(x,z,b-.093,.181,.198,2.594,2.411,.827)
}

// Direction and spacing of the dark tracks and transfer slots are
// particularly clear in the up face. The cove turns around all four walls.
function lights(s){
  const {post,k}=s,Y=3.804
  for(let j=-4;j<=3;j++){
    const z=.135+j*1.414
    post(.026,z,8.294,1.399,Y,4.018,0xfff5da,stone,0,true)
    post(.026,z+.709,8.288,.019,Y-.011,Y+.052,0x816341)
    if(j%2===0){
      post(.021,z+.68,8.275,.027,Y-.042,Y+.014,ebony)
      for(const x of [-3.301,-1.758,.231,2.609]){
        column(s,x,z+.681,.058,Y-.129,Y-.018,frame,8,.047,true)
        s.diffuser(x,z+.681,Y-.135,.093,.083,2.522,3.392,.486)
      }
      for(const x of [-1.818,1.673]){
        post(x,z-.046,1.529,.192,Y-.037,Y,metal)
        for(let b=0;b<8;b++)post(x,z-.133+.025*b,1.494,.011,Y-.048,Y-.036,0x423c35)
        for(const d of signs)s.diffuser(x+.467*d,z-.571,Y-.033,.049,.053,2.535,3.751,.442)
      }
    }
  }
  for(const d of signs){
    const x=d>0?R-.041:L+.042
    post(x,-.529,.196,11.186,H-.076,H+.039,walnut,honey,0,true)
    post(x-d*.039,-.529,.216,11.201,H+.066,H+.108,glow,linen,0,true)
    for(let j=0;j<3;j++){
      const z=-4.1+j*3.739
      s.diffuser(x-d*.143,z,H+.092,.143,3.711,4.131,3.71,1.179)
      k.art.batten(s.q(x-d*.167,z,H+.121),3.729,s.angle,.847,.638)
    }
  }
  for(const z of [F+.041,C-.005]){
    post(.011,z,8.175,.189,H-.075,H+.024,walnut,brass,0,true)
    s.diffuser(.017,z,H+.093,7.993,.137,4.59,3.708,.966)
    k.art.batten(s.q(.016,z-.13*Math.sign(z),H+.099),7.874,s.angle+pi/2,.887,.795)
  }
  for(const [x,rows] of [[-2.554,[-4.643,-1.781,.842]],[.083,[-4.712,-1.842,1.016]],[3.111,[-4.699,-1.423,1.63]]]){
    for(const z of rows)pendant(s,x,z,Y,x<0?2.637:x>2?2.814:2.656)
  }
  k.flush('The Coli Lofty · recessed cove and brass cages')
}
function privateRoom(s){
  const {post,k,patch,q}=s,x=11.561
  for(const [a,b] of [[.022,.218],[1.911,13.507]])post(8.129,(a+b)/2,.143,b-a,.001,3.914,honey)
  post(8.13,1.054,.145,1.719,2.507,4.194,honey)
  post(x,13.416,6.842,.167,.001,4.271,honey)
  post(14.823,6.818,.213,13.616,.009,4.265,walnut)
  post(x,6.823,6.894,13.533,3.398,4.332,stone,stone,0,true)
  patch(x,6.812,6.631,13.473,'carpet',.021,0xbfb3a5)
  const e=edge(s,[14.672,.022],[14.672,13.42])
  for(let i=0;i<4;i++){
    const c=1.734+i*3.281
    picture(e.l,c,1.891,1.527,.797,i)
    pendant(s,x,c,3.404)
    s.diffuser(x,c,3.332,3.571,.13,4.273,3.187,.786)
  }
  post(x,6.848,6.146,12.699,3.267,3.407,stone,stone,0,true)
  for(const i of signs){
    post(x+i*3.07,6.83,.082,12.689,3.239,3.282,glow,bone,0,true)
    post(x,6.838+i*6.272,6.19,.069,3.235,3.294,glow,bone,0,true)
  }
  for(const z of [4.661,11.277]){
    const r=z<8?1.542:1.156,n=z<8?12:9
    const f=room(s,x,z)
    f.base(arc(0,0,r*.577,r*.577,0,2*pi,16),.025,.714,honey)
    f.base(arc(0,0,r,r,0,2*pi,24),.711,.778,walnut,linen,true)
    f.base(arc(0,0,.603,.603,0,2*pi,19),.778,.834,brass,ivory)
    for(let i=0;i<n;i++){
      const a=i*2*pi/n
      armchair(f,-(r+.28)*Math.sin(a),(r+.28)*Math.cos(a),a)
      f.base(arc(-(r-.243)*Math.sin(a),(r-.243)*Math.cos(a),.108,.108,0,2*pi,10),.781,.804,honey,milk)
    }
  }
  post(11.692,.574,5.738,.623,.029,.894,velvet,honey)
  k.passage('The Coli Lofty · private dining',q(8.128,1.054),q(9.022,1.071),q(8.896,4.708),
    q(8.996,8.092),q(10.674,9.06))
}
export function lofty(a){
  const f=room(a,789.61,-66.13,-pi/2)
  const s=room(f,3.473,6.117,-pi/2),{k,q,post}=s
  const suite=room(f,2.92,0)
  k.art.area('The Coli Lofty',.719)
  k.art.sheen('loftySlate',3.597,0xffe3a3,.086,1.317)
  street(f)
  s.patch(.97,.658,10.251,13.574,'loftySlate',.023,0xfff9ef)
  gallery(s)
  guestDesk(s)
  teaCounter(s,C)
  teaStation(s)
  booths(s)
  for(const z of [-1.779,.841])crescent(room(s,-2.588,z,pi))
  lights(s)
  // Enclose the service area between the kitchen and the private room.
  post(-2.883,6.095,2.376,1.893,.024,3.66,honey)
  privateRoom(suite)
  const end=C-.523
  k.passage('The Coli Lofty · arcade',f.q(.143,-5.968),f.q(.19,-3.317),f.q(0,-2.181))
  k.passage('The Coli Lofty · tea counter',f.q(0,-2.181),f.q(entrance,-1.286),f.q(entrance,-.094),
    q(5.186,-3.889),q(R,door),q(1.625,-3.473),q(1.625,-.04),q(1.625,3.476),q(1.679,end))
  k.passage('The Coli Lofty · cross aisle',q(1.625,-.04),q(0,0),q(-1.154,.043))
  k.passage('The Coli Lofty · drinks',q(-1.154,.043),q(-1.179,3.201),q(-2.279,3.507))
  k.passage('The Coli Lofty · suite',q(1.625,3.476),q(2.311,3.684),q(R,3.874),q(5.063,3.874),suite.q(8.128,1.054))
  k.flush('The Coli Lofty · sea green booths, gallery and tea service')
}
