// The Coli Lofty. Panorama 151 and the university gallery show the
// jade tiles, crescent banquettes and the lit cinema-style counter sign.
// The depth, connection to the dining hall and suite are approximate.
import {handoff} from './handoff.js'
import {dinerSeat} from './hall-furniture.js'
import {pi,arc,signs} from './site.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {edge,metal,milk,frame} from './envelope.js'
import {pivot} from './teaching-halls.js'
import {pebble} from './residences.js'
import {register} from './retail-counter.js'
import {supplies} from './coffee-bar.js'

const dark=0x3d342e,ebony=0x291e17,walnut=0x66412a,brass=0xc1934e,honey=0xe6ba7a
const green=0x134935,turquoise=0x45766d,velvet=0x38635e,sand=0xdbbe86
const glow=0xfffbc8,bone=0xfff5d7,stone=0xf1eadb,linen=0xfff3e5,ivory=0xeee0ce
const low=2.728,L=-2.771,R=8.121,far=13.538,C=3.354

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
function entry(f,panes){
  const {post,patch,q,k}=f
  const right=fluting(f,[.969,.087],[R,.087])
  fluting(f,[L,.087],[-.974,.087])
  const left=fluting(f,[L,far],[L,.081])
  const suite=fluting(f,[R,.087],[R,8.172])
  fluting(f,[R,9.845],[R,far])
  post(R,9.009,.212,1.808,2.572,3.691,ivory)
  for(const z of [8.204,9.785])post(R,z,.295,.118,.011,2.599,ebony)
  post(R,9.028,.295,1.708,2.511,2.597,walnut)
  post(R+.731,9.731,1.451,.061,.027,2.526,walnut)
  post(R+1.328,9.674,.054,.082,.891,1.217,brass)
  post(2.718,6.825,10.944,13.65,3.68,4.315,stone,milk,0,true)
  patch(2.689,6.816,10.898,13.521,'terrazza',.023,0x978b79)
  // Two swung leaves in a timber reveal, with the legend over the same opening.
  pivot(f,panes)
  const outer=edge(f,[14.932,-.132],[L-.172,-.132])
  const m=14.932
  outer.bar(0,m-.971,-.007,4.283,walnut,.16,-.143)
  outer.bar(m+.976,outer.w,-.007,4.291,walnut,.161,-.143)
  outer.bar(m-.988,m+.991,3.244,4.292,walnut,.209,-.183)
  outer.panel(.013,m-1.01,.081,4.264,'timber',.022)
  outer.panel(m+1.016,outer.w-.021,.074,4.262,'timber',.021)
  outer.bar(m-2.488,m+2.488,3.091,3.872,green,.154)
  outer.sign(m-2.423,m+2.423,3.161,3.812,'骊轩港式茶餐厅','THE COLI LOFTY',{serif:true,fg:'#fff5c7'},.171)
  for(const x of [-1.068,1.063])post(x,-.166,.121,.238,.01,3.259,brass)
  for(let j=0;j<2;j++){
    const x=m-(j?6.39:4.272)
    outer.bar(x-.673,x+.673,.773,2.854,brass,.099)
    outer.panel(x-.638,x+.638,.802,2.812,green,.105)
    outer.sign(x-.587,x+.587,2.234,2.71,j?'菠萝油':'虾饺皇',j?'PINEAPPLE BUN':'HAR GOW',{fg:'#fff3d6',serif:true},.122)
    for(let a=0;a<2;a++){
      const z=x+(a-.5)*.591
      outer.bar(z-.248,z+.25,1.281,2.135,0xeccd87,.044,.111)
      for(let n=0;n<5;n++)outer.panel(z-.162,z+.156,1.441+n*.102,1.461+n*.102,0xa37242,.162)
    }
    outer.sign(x-.458,x+.46,.924,1.158,'骊 轩','',{fg:'#f3bf65',serif:true},.13)
  }
  for(const [i,[x,h,w,d]] of [[1.132,2.36,.386,.463],[1.822,1.901,.652,.413],[2.056,2.543,.487,.336],
    [3.644,2.167,.783,.537],[5.488,1.724,.743,.397],[5.062,2.417,.933,.601]].entries())picture(right,x,h,w,d,i)
  for(const [i,[x,h,w,d]] of [[3.48,2.27,.807,.445],[4.81,2.302,.531,.743],[5.921,2.098,1.21,.512],
    [7.803,2.411,1.537,.807],[8.043,1.568,.767,.422],[9.339,2.738,.603,.372],[10.773,1.9,.838,.516],
    [11.994,2.317,.511,.698],[12.66,2.407,.386,.505]].entries())picture(left,x,h,w,d,i)
  for(let i=0;i<9;i++){
    picture(suite,1.468+.571*i+.026*Math.sin(i*7),1.677+.687*(i%3===1)+.08*Math.cos(i),.381,.257+i%3*.074,i)
  }
  k.passage('The Coli Lofty · tea counter',q(0,-2.181),q(0,0),q(0,2.282),
    q(1.082,3.059),q(1.082,9.265),q(C,9.265),q(C,10.297))
  k.passage('The Coli Lofty · suite',q(C,9.265),q(6.173,9.06),q(R,9.06),q(10.674,9.06))
}

function counter(a){
  const f=room(a,C,10.921,pi),{post,patch,q}=f
  post(0,-2.573,10.947,.127,-.018,3.691,green)
  f.panel([-3.931,-2.481],[3.349,-2.481],.014,3.182,'vitreous',0x305347)
  post(.061,-.439,6.331,.848,.021,.994,green)
  post(.061,-.041,6.292,.041,.026,.136,walnut)
  for(let j=0;j<8;j++){
    const x=-2.663+.768*j
    post(x,-.011,.752,.04,.144,.896,0x155037)
    post(x,.021,.762,.047,.682,.704,brass)
  }
  post(-2.491,.006,1.241,.057,.076,.951,stone)
  f.panel([-3.093,.046],[-1.89,.046],.109,.943,'quartz',0xfffbe4)
  post(.061,-.421,6.396,.989,.927,1.025,bone,linen)
  post(.062,.012,6.408,.091,.887,.929,brass)
  post(0,-2.118,6.823,.718,.021,.949,metal,milk)
  supplies(room(f,-1.638,-1.787,0,-.247))
  handoff(f,10,0,-.082,1.025)
  register(f,-1.29,-.367,1.025)
  for(let i=0;i<5;i++){
    const x=-.731+.247*i
    column(f,x,-.359,.084,1.025,1.19,linen,10,.096)
    column(f,x,-.355,.101,1.189,1.216,brass,10)
    column(f,x,-.354,.041,1.214,1.279,frame,6)
    post(x+.041,-.354,.117,.026,1.277,1.303,frame)
    const p=-2.989+i*.241
    post(p,-.386,.209,.262,1.022,1.158,0x9a6939)
    column(f,p,-.342,.079,1.158,1.346,i%2?bone:0xe3bf87,9)
  }
  // Silver double oven, hot tea urns and a circle of bamboo steamers.
  post(2.312,-1.998,1.955,.913,.261,2.152,metal)
  for(const i of signs){
    const x=2.303+.471*i
    for(const h of [.349,1.203]){
      post(x,-1.529,.807,.041,h,h+.719,frame)
      post(x,-1.501,.705,.018,h+.062,h+.638,0x523c2c)
      for(let j=0;j<3;j++)post(x,-1.483,.68,.015,h+.147+j*.141,h+.171+j*.141,brass)
      post(x,-1.453,.722,.055,h+.671,h+.713,metal)
    }
    post(x,-1.516,.232,.058,1.958,2.057,i>0?0xa91e14:dark)
    post(x,-1.804,.075,.102,.021,.276,frame)
    column(f,.697+i*.241,-1.995,.199,.947,1.512,metal,12)
    column(f,.697+i*.241,-1.995,.217,1.484,1.549,frame,10,.079)
    post(.697+i*.241,-1.719,.044,.227,1.109,1.167,frame)
  }
  for(let i=0;i<4;i++){
    const x=.962+i*.451
    for(let j=0;j<1+i%2;j++){
      const h=1.021+.117*j
      column(f,x,-.439,.203,h,h+.094,0xd1a364,12)
      column(f,x,-.439,.205,h+.092,h+.12,0xb6854d,12)
      f.base(arc(x,-.439,.198,.198,0,2*pi,12),h+.106,h+.118,0xe6bb75)
      if(j===i%2)for(const d of signs)for(const a of signs)
        column(f,x+d*.074,-.439+a*.073,.054,h+.118,h+.185,bone,7,.041)
    }
  }
  const t=edge(f,[-3.712,-.211],[3.712,-.211])
  post(0,-1.329,7.455,2.521,2.511,3.446,ivory,ivory,0,true)
  post(0,-.087,7.387,.116,2.506,3.376,0xb7a58f)
  post(0,-.018,7.209,.039,2.591,3.299,0x89745b)
  t.sign(.283,7.14,2.695,3.202,'骊 轩  Hong Kong Style Restaurant','',{fg:'#ffffef',serif:true},.229)
  for(const i of signs){
    for(let j=0;j<42;j++){
      const x=(j-20.5)*.172
      column(f,x,.029,.045,2.951+.331*i-.043,2.951+.331*i+.042,glow,7)
    }
    for(let j=0;j<3;j++)column(f,i*3.527,.02,.046,2.74+.166*j,2.814+.166*j,glow,7)
    post(3.721*i,-1.319,.136,2.663,.021,3.552,i>0?honey:green)
    for(let j=0;j<4;j++){
      const x=i*(.49+.936*j)
      post(x,-1.054,.21,.15,2.489,2.523,glow,milk,0,true)
      f.diffuser(x,-1.04,2.465,.211,.164,1.982,2.11,.926)
    }
  }
  f.diffuser(0,.071,3.323,7.334,.08,5.046,2.754,1.566)
  // A vertical lighted panel and the little self-service cupboard.
  const side=room(f,4.873,-.612)
  side.post(0,0,2.098,.371,.021,3.577,honey)
  side.post(.197,.191,.892,.115,.767,3.07,brass)
  side.post(.197,.26,.794,.061,.785,3.026,0x795435)
  const g=edge(side,[-.086,.299],[.492,.299])
  for(let j=0;j<5;j++)g.sign(0,.571,2.495-j*.391,2.846-j*.391,'港式茶餐厅'[j],'',{fg:'#fff7b1',serif:true},.012)
  for(const i of signs){
    for(let j=0;j<15;j++)side.post(.201+i*.362,.293,.055,.039,.921+j*.139,.987+j*.139,glow)
    side.post(i*.894,.537,.062,.587,.026,.862,honey)
  }
  for(let i=0;i<4;i++)side.post(0,.529,1.877,.719,.04+i*.251,.091+i*.251,honey,stone)
  for(let i=0;i<3;i++)column(side,-.727+i*.161,.567,.073,.834,1.057,linen,8)
  post(4.683,-1.623,1.923,1.869,-.01,3.581,ivory)
  post(-4.299,-1.788,1.128,1.669,.019,3.582,ivory)
  patch(-2.493,-.389,.388,.288,stone,1.028)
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
  for(let i=0;i<3;i++){
    const z=1.722+i*2.589
    stand(s,7.081,z,1.497,.859)
    teaSet(s,7.663,z-.201)
    for(const j of signs){
      const f=room(s,7.051,z+.923*j,j>0?0:pi)
      const {post,patch}=f
      for(const a of signs)for(const b of signs)post(.698*a,.232*b,.059,.061,.022,.241,honey)
      post(0,-.031,1.563,.591,.21,.36,honey)
      post(0,-.04,1.526,.573,.349,.481,turquoise)
      post(0,.162,1.522,.172,.454,.971,velvet)
      post(0,.222,1.591,.139,.396,1.169,honey)
      post(0,.095,1.561,.026,1.082,1.164,bone)
      for(const d of signs)post(.778*d,.014,.053,.54,.359,1.151,honey)
      for(const d of signs){
        post(.385*d,-.002,.426,.147,.483,.746,0x275147)
        post(.385*d,-.083,.416,.041,.492,.731,velvet)
      }
      if(i===2&&j>0||i===1&&j<0){
        post(0,.335,1.576,.218,1.046,1.184,honey)
        post(0,.337,1.481,.222,1.18,1.273,0x27552c)
        patch(0,.339,1.486,.236,'hedge',1.277)
      }
    }
    const x=3.518
    stand(s,x,z,1.767,.902)
    for(const j of signs)for(const d of signs){
      const p=[x+.511*d,z+.711*j,j>0?-.053:.061+pi]
      armchair(s,...p)
      dinerSeat(s,...p,'tea',.459,.778,.486)
    }
  }
}
function crescent(f){
  const {q,k}=f
  f.post(1.21,0,.137,1.744,.147,1.164,honey)
  for(let j=0;j<13;j++){
    const x=1.163+.048*Math.sin(j*7.231),z=(j-6)*.124
    pebble(f,x,z,1.159,.092,.141,.109+.029*Math.cos(j*5),j%2?0x406426:0x4d7a44,.312,0,5)
  }
  let old
  for(let i=0;i<=18;i++){
    const a=(-.464+i/18*.928)*pi
    const p=(u,v,h)=>q(u*Math.cos(a),v*Math.sin(a),h)
    const row=[p(1.189,1.423,.029),p(1.189,1.423,1.091),p(1.045,1.325,1.09),p(.994,1.261,.46),
      p(.582,.942,.46),p(.582,.942,.363),p(.607,.971,.347),p(.607,.971,.029)]
    if(old)for(let j=0;j<7;j++)k.quad(old[j],row[j],row[j+1],old[j+1],[honey,honey,turquoise,turquoise,velvet,brass,honey][j])
    if(i===0||i===18)for(let j=0;j<3;j++)k.quad(row[j],row[j+1],row[6-j],row[7-j],honey)
    old=row
  }
  stand(f,-.043,.025,1.091,1.352,true)
  for(const i of signs)armchair(f,-.791,i*.457,pi*.5+i*.217)
}
function pendant(f,x,z,H=3.511){
  const {q,k,post}=f,b=low+.044*Math.cos(z)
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
  f.diffuser(x,z,b-.093,.181,.198,2.594,2.411,.827)
}
function lights(s){
  const {post}=s
  for(let i=0;i<4;i++){
    const z=1.782+i*3.305
    post(2.689,z,10.164,3.288,3.507,3.741,0xf7e8cc,stone,0,true)
    post(2.689,z+1.641,10.166,.026,3.501,3.521,walnut)
    for(const j of signs){
      const x=2.689+j*2.774
      post(x,z+.477,1.86,.223,3.495,3.515,metal)
      for(let m=0;m<6;m++)post(x,z+.389+.032*m,1.793,.014,3.475,3.508,0x665e52)
      for(let m=0;m<3;m++)post(x+.133*m,z-.588,.073,.076,3.457,3.51,glow)
    }
    s.diffuser(2.689,z,3.477,8.327,.41,7.125,3.234,.84)
  }
  for(const j of signs){
    post(2.672+j*5.277,6.811,.371,13.483,3.264,3.591,0xe7cca2,bone,0,true)
    post(2.673+j*5.112,6.811,.074,13.363,3.328,3.395,glow)
    post(2.669+j*5.263,6.811,.426,13.487,3.228,3.266,brass,bone,0,true)
    post(2.689,6.812+j*6.562,10.439,.398,3.272,3.596,0xe4c29c,bone,0,true)
  }
  for(let i=0;i<3;i++)for(const x of [-1.291,3.516,7.078])
    pendant(s,x,x<0?3.112+i*3.047:1.724+i*2.589)
  for(const x of [-1.968,5.892])pendant(s,x,9.731)
}
function privateRoom(s){
  const {post,k,patch,q}=s,x=11.561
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
  k.passage('The Coli Lofty · private dining',q(10.674,9.06),q(9.154,8.021),q(8.896,4.708))
}
export function lofty(a,panes){
  const s=room(a,789.61,-66.13,-pi/2)
  s.k.art.area('The Coli Lofty',0.86)
  entry(s,panes)
  counter(s)
  booths(s)
  lights(s)
  for(let i=0;i<3;i++)crescent(room(s,-1.462,3.112+3.047*i,pi))
  privateRoom(s)
  s.k.flush('The Coli Lofty · sea green booths, gallery and tea service')
}
