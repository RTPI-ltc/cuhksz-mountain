// The second covered lane is reconstructed from campus VR 156. Its
// plan is constrained by the well (135r) and the stair court (138l).
// Station 156 is the origin. +x points towards the FamilyMart end.
import {site,rectCorners,signs,pi,arc} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {glassPair} from './passage-doors.js'
import {spray} from './horticulture.js'
import {beam,column} from './spatial.js'
import {printStudio,opticians} from './print-shops.js'

const blue=0x252c52,black=0x191d26,light=0xfffbf1,plaster=0xe3e3e2
const rail=0x5d5b61,red=0xa73d39,steel=0x626776
const front=-3.926,H=2.48,T=3.77,L=-14.023,R=.712,end=16.28

// The eyewear shop turns out from the flat print frontage. Both the
// sill and grid lines turn at the dividing pier on face 156f.
const kick=.194
function glass(g,panes,a,b,h,t,z=0){
  const {q}=g.l
  panes.push([q(a,z,h),q(b,z,h),q(b,z,t),q(a,z,t)])
}

function signedFront(f,panes){
  const {k,post,q}=f
  const g=edge(f,[0,front],[5.003,front])
  const at=u=>[R+(u-R)*Math.cos(kick),front+(u-R)*Math.sin(kick)]
  const shopEnd=R+(5.005-R)/Math.cos(kick)
  const wing=edge(f,at(0),at(shopEnd))
  // Glazed entrance, office equipment window and a second opening in
  // the side bay. Three independent pairs, not one automatic shop door.
  const doors=[['GBC returns',-5.079,1.808],['GBC front',-2.163,1.948],['Zero Focus',1.7,1.976]]
  const modules=[L,-12.942,-11.811,-10.787,-9.716,-8.643,-7.719,-6.836,-5.983,-5.079,-4.175,-3.137,-2.155,-1.189,-.199,.712,1.7,2.688,3.914,5.087]
  for(let j=0;j<modules.length;j++){
    const a=modules[j],b=modules[j+1],bay=a>=R?wing:g
    const door=doors.some(([,m,w])=>Math.abs(a-m)<w*.42)
    bay.l.post(a,0,.077,.117,door?H:-.016,T+.064,black)
    if(!b)break
    glass(bay,panes,a,b,H,T)
    if(doors.some(([,m,w])=>Math.abs((a+b)*.5-m)<w*.498))continue
    glass(bay,panes,a,b,.022,H)
    bay.l.post((a+b)*.5,0,b-a,.12,.004,.076,black)
    if(a<-6.001)g.panel(a+.036,b-.036,.067,H-.009,0xc8c9c7,-.014)
  }
  for(const y of [H,T-.048]){
    g.bar(L,R,y-.033,y+.062,black,.133,-.066)
    wing.bar(R,shopEnd,y-.033,y+.062,black,.133,-.066)
  }
  for(const [name,m,w] of doors){
    const optical=name==='Zero Focus',bay=optical?wing.l:g.l
    const door=edge(bay,[m+1.22,0],[m-1.22,0]).l
    // At the panorama's position the far leaf of the second GBC
    // entrance projects into the passage. Its neighbour is still shut.
    const radius=name==='GBC returns'?[2.613,7.39]:name==='GBC front'?5.437:4.888
    glassPair(name,optical?[90,-90]:90,{frame:black,handle:[.366,2.045],radius,bars:black})(door,1.22,w,H-.037)
    k.threshold(bay.q(m,0,.036),bay.angle,w-.166)
    bay.post(m,0,w-.045,.217,-.001,.026,metal)
    bay.post(m,-.233,w-.055,.374,.007,.024,black)
  }
  g.panel(-4.187,R-.061,H+.041,T-.07,0x303238,-.037)
  for(const [i,t] of [...'通条文印'].entries()){
    const x=-3.032+1.022*i
    g.sign(x,x+.776,2.938,3.544,t,'',{fg:'#ffffff',font:'900'},.105)
  }
  g.sign(-1.989,-.191,2.596,2.899,'GBC   PRINT','',{fg:'#fff',font:'900'},.103)
  g.sign(-4.13,-3.17,2.623,3.467,'GBC','香港中文大学（深圳）店',{fg:'#fffefa',font:'800'},.116)
  g.sign(-.062,.54,1.838,2.193,'GBC','通条文印',{fg:'#151922',font:'800'},.085)
  g.panel(-.037,.549,1.576,1.783,milk,.072)
  g.sign(-.017,.516,1.608,1.747,'营业时间','',{fg:'#1c2231',font:'600'},.077)
  for(let j=0;j<4;j++)g.panel(-.032,.259+.078*(j%3),1.154+j*.098,1.172+j*.098,black,.075)
  const strip=k.art.illustration('GBC · skyline on glass',504,125,(c,w,h)=>{
    c.fillStyle='#ac3d30'
    for(let i=0;i<9;i++){
      c.beginPath();c.arc(w-i*19,124,.35*i*i+27,0,2*pi);c.fill()
    }
    c.fillStyle='#9aab97'
    for(let i=0;i<4;i++){
      c.fillRect(9+i*58,44+i%2*16,49,69)
      c.fillStyle='#344256'
      for(let y=66;y<110;y+=11)for(let j=0;j<4;j++)c.fillRect(14+58*i+j*11,y,8,6)
      c.fillStyle='#9aab97'
    }
    c.fillStyle='#e2cd8a';c.lineWidth=4
    c.font='bold 36px serif';c.fillText('博文约礼',316,108)
  })
  strip([q(-1.169,front+.076,.021),q(.644,front+.076,.021),q(.644,front+.076,.463),q(-1.169,front+.076,.463)])
  // White glasses are individual rounded rims. The bridge and temple
  // ends sit in front of the transom, with the letters below.
  for(const x of [1.914,2.91]){
    const p=a=>wing.l.q(x+.41*Math.cos(a),.119,3.287+.324*Math.sin(a))
    for(let j=0;j<24;j++)beam(k,p(j*pi/12),p((j+1)*pi/12),.077,.119,light)
    wing.l.diffuser(x,.151,3.297,0,0,2.668,1.6,.623)
  }
  wing.bar(2.288,2.555,3.353,3.455,light,.084,.085)
  wing.bar(1.293,1.58,3.443,3.537,light,.079,.091)
  wing.bar(3.221,3.509,3.443,3.537,light,.079,.091)
  wing.sign(1.364,3.568,2.581,2.911,'ZERO   FOCUS','',{fg:'#fffefc',font:'800'},.117)
  wing.sign(3.636,4.824,2.61,2.885,'中兴眼镜','',{fg:'#fffefc',font:'800'},.121)
  for(const x of [-6.917,-2.651,-.616,2.872,3.773]){
    post(x,front-.086,.609,.048,3.143,3.255,black)
    f.diffuser(x,front+.073,3.085,0,0,2.431,1.971,.716)
  }
  // Blue notice board just to the left of the opening leaf.
  {
    const x=.242,z=-3.028,t=1.301
    const stand=edge(f,[x-.449,z],[x+.449,z])
    post(x,z,.226,.349,.012,.059,black)
    post(x,z,.064,.069,.036,t-.131,black)
    stand.bar(.033,.851,t-.883,t,milk,.041)
    stand.panel(.062,.823,t-.847,t-.029,0x3665a0,.05)
    stand.sign(.13,.755,t-.314,t-.126,'约惠今天','',{fg:'#fff9e8',serif:true},.061)
    for(let j=0;j<5;j++)stand.panel(.168,.53+j%3*.103,t-.698+j*.075,t-.683+j*.075,light,.057)
  }
}

function meshCeiling(f,l,r,a,b){
  const {post,q,k}=f,w=r-l,d=b-a,x=(l+r)*.5,z=(a+b)*.5
  post(x,z,w,d,T+.028,T+.319,0x202331,black,0,true)
  const pts=rectCorners(x,z,w,d)
  k.art.floor('inkMesh',pts.map(p=>q(...p,T)),pts,0xffffff,true)
  for(let u=l+.707;u<r;u+=1.612)post(u,z,.016,d,T-.019,T+.016,rail,rail,0,true)
  for(let v=a+.018;v<b;v+=1.612)post(x,v,w,.02,T-.023,T+.021,rail,rail,0,true)
  for(let u=l+1.357;u<r-.274;u+=3.221)for(let v=a+1.114;v<b-.296;v+=3.221){
    column(f,u,v,.069,T-.041,T+.03,black,8)
    column(f,u,v,.051,T-.049,T-.034,light,8,.052,true)
    f.diffuser(u,v,T-.061,.083,.083,4.378,3.681,1.237)
  }
}

function returns(f,panes){
  const {k,post}=f
  // A dark louvred end, an offset blue door, then a shallow inset with
  // a restroom blade. The doors in this wall are closed in the reference.
  const cabinet=(e,x)=>{
    e.bar(x,x+.774,.107,1.876,0xb4b0a6,.063,.024)
    e.panel(x+.029,x+.751,.159,1.844,plaster,.095)
    for(const [h,c] of [[1.098,'消火栓'],[.304,'灭火器']]){
      e.sign(x+.138,x+.649,h,h+.463,c,'FIRE',{fg:'#fff3e8',bg:'#953a42',font:'700'},.105)
    }
  }
  const closed=(e,x,w,h,c)=>{
    e.bar(x,x+w,.009,h,metal,.092)
    e.panel(x+.028,x+w-.028,.044,h-.029,c,.096)
    e.bar(x+.111,x+.355,h-.06,h+.022,black,.106,.129)
    e.bar(x+w-.264,x+w-.069,1.036,1.069,metal,.073,.124)
    for(const y of [.359,1.435,2.044])e.bar(x+.021,x+.048,y,y+.093,rail,.079,.085)
  }
  const back=edge(f,[-.241,3.038],[-6.49,3.038])
  back.bar(0,back.w,.001,4.443,plaster,.19,-.19)
  back.bar(0,back.w,.004,.103,rail,.071,-.036)
  back.bar(0,back.w,.104,.164,metal,.053,-.028)
  closed(back,.283,1.112,2.59,blue)
  back.bar(.339,.559,2.473,2.534,black,.052,.116)
  back.bar(.51,.778,2.497,2.521,steel,.031,.121)
  back.bar(1.147,1.29,1.118,1.151,metal,.056,.128)
  back.sign(.692,.928,2.146,2.228,'请勿吸烟','',{fg:'#614356',bg:'#f4f5f5'},.111)
  back.panel(2.009,2.537,1.618,2.023,0xe1e2dc,.028)
  back.panel(2.023,2.529,1.623,1.701,0xc59243,.037)
  cabinet(back,3.202)
  post(-.336,4.564,.189,3.099,-.03,4.384,plaster)
  post(.141,3.417,.696,.351,.074,2.405,plaster)
  for(const x of [-.137,.435])post(x,3.309,.053,.087,.013,.099,steel)
  post(.137,3.417,.733,.362,2.382,2.462,blue)
  const far=edge(f,[5.062,6.138],[-.268,6.138])
  far.bar(.024,far.w,.021,4.342,plaster,.207,-.159)
  closed(far,.967,1.609,2.559,0xa7abb0)
  far.bar(1.689,1.743,.074,2.533,steel,.043,.1)
  cabinet(far,2.79)
  far.panel(3.856,far.w,.824,3.779,'airScreen',.063,0x474b57)
  const hall=edge(f,[-6.491,5.992],[L,5.992])
  hall.bar(0,hall.w,.028,4.211,plaster,.179,-.169)
  hall.bar(.141,hall.w,.063,.167,rail,.133)
  post(-6.59,4.494,.204,3.093,.011,T,plaster)
  post(-13.289,4.486,.222,3.104,.007,T,plaster)
  post(-9.961,4.488,7.063,3.012,2.81,3.813,plaster,milk,0,true)
  post(-9.943,4.369,.142,.141,2.768,2.832,light,milk,0,true)
  f.diffuser(-9.943,4.369,2.743,.14,.14,3.411,2.747,1.137)
  const wc=edge(f,[-13.176,2.998],[-13.176,5.971])
  closed(wc,.508,1.118,2.419,0x9a9391)
  closed(wc,1.767,1.128,2.419,0xaca699)
  const blade=edge(f,[-6.374,2.962],[-6.374,2.349])
  blade.bar(.033,.594,2.165,2.664,blue,.098,-.041)
  blade.sign(.061,.569,2.189,2.61,'男女','WC',{fg:'#f9f9f4'},.068)
  post(-13.729,3.113,.463,.216,-.019,3.852,plaster)
  const right=edge(f,[5.071,3.086],[5.071,6.238])
  right.bar(.001,right.w,.004,T,plaster,.137,-.134)
  right.bar(1.425,right.w,.008,T,plaster,.687,-.066)
  right.bar(0,1.482,.018,.127,metal,.049)
  right.bar(1.463,right.w,.02,.131,metal,.046,.597)
  right.bar(.386,.756,2.263,2.49,milk,.059,.015)
  for(const u of [.469,.649])right.bar(u-.051,u+.051,2.521,2.627,steel,.148)
  column(f,4.935,3.166,.069,2.554,2.683,steel,8,.141)
  // Frosted glass opposite the angled warm panels seen looking right.
  for(const [j,g] of [edge(f,[4.989,-2.822],[10.825,-.086]),edge(f,[end,2.896],[5.052,3.09])].entries()){
    const n=Math.round(g.w/1.186)
    g.bar(0,g.w,.008,T,0x333235,.114,-.191)
    for(let i=0;i<n;i++){
      const a=i*g.w/n,b=a+g.w/n
      g.bar(a,a+.046,.002,T,black,.095,-.05)
      const c=j?(i%2?0x636f69:0x515554):i>5?0x877f6c:0xe3b36a
      for(const [y,t] of [[.071,H-.036],[H+.031,T-.019]]){
        g.panel(a+.046,b-.003,y,t,c,-.039)
        glass(g,panes,a+.049,b-.009,y,t,.009)
      }
      g.bar(a,b,H-.037,H+.054,black,.098,-.051)
      if(i%3===0)g.bar(a+.076,a+.115,.594,1.858,metal,.062,.061)
      if(i===1||i===3||i===5){
        const y=H+.04,U=g.l.q
        beam(k,U(a+.079,.232,y),U(a+.079,.006,T),.043,.048,black)
        beam(k,U(b-.037,.232,y),U(b-.037,.006,T),.043,.048,black)
        g.bar(a+.069,b-.019,y,y+.051,black,.042,.211)
      }
    }
  }
  // The dark side returns to a glazed service bay and the square
  // pier beside the bicycles. Its left edge cuts the stair in VR 156r.
  const gate=edge(f,[10.825,-.086],[15.436,-.083])
  gate.bar(.012,gate.w,.023,T,0x514c41,.116,-.116)
  gate.curtain(.283,H,1,1.199,{trim:black,light:0})
  gate.curtain(H,T,1,1.199,{trim:black,light:0})
  const pier=edge(f,[15.922,.733],[15.922,-.183])
  pier.bar(.118,.867,.013,T,0xafa28c,.552,-.394)
  pier.bar(.111,.883,.019,.158,rail,.682,-.442)
  pier.bar(.361,.673,2.649,2.921,milk,.201,.158)
  pier.panel(.268,.701,1.381,1.971,'quartz',.174,0x235c41)
  pier.sign(.291,.697,1.584,1.805,'出口','EXIT',{fg:'#fffbee',bg:'#305d41'},.238)
  // A second vertical mullion and a shallow shelf behind the column.
  for(const v of [.162,.864])post(14.971,v,.052,.052,.02,2.577,black)
  for(const y of [.118,1.206,2.555])post(14.971,.513,.122,.762,y,y+.063,black)
  post(15.133,.483,.314,.565,.154,.633,0xc6ac78)
  post(14.936,.483,.096,.633,1.225,1.286,0x9c2734)
  const wall=edge(f,[15.436,-.083],[end,-.088])
  wall.bar(.004,wall.w,.012,T,0x898780,.127,-.116)
  wall.curtain(.13,3.468,1,1.221,{d:.007,trim:frame,band:.099})
  const sd=edge(f,[5.005,front+(5.005-R)*Math.tan(kick)],[5.005,-2.784])
  sd.bar(0,sd.w,.007,T,plaster,.169,-.146)
  const tread=edge(f,[4.014,-2.797],[4.88,-2.797])
  tread.bar(.002,.826,.017,.707,0x274875,.591,-.419)
  tread.bar(.004,.825,.691,.756,red,.613,-.437)
  column(f,4.911,-2.298,.173,.017,.503,blue,12,.228)
  column(f,4.911,-2.298,.218,.487,.561,red,12,.24)
  post(4.941,-2.284,.398,.315,.567,.586,0x896646)
  k.flush('Lower arcade · open transoms, blue door and restroom recess')
}

// The low wall, two thin uprights and the grille appear beyond the
// hanging plants in 156l. This wall also closes the back of the cafe.
// Height of the ledge and the service recess are estimates.
function lightwell(s){
  const {post,k}=s
  const g=edge(s,[377.616,19.09],[385.219,19.09])
  const white=0xfffdf5
  g.bar(0,g.w,.034,.898,white,.136,-.098)
  g.bar(.003,g.w,.872,.916,metal,.286,-.106)
  g.bar(.032,6.189,.841,4.641,white,.124,-.098)
  g.bar(6.182,g.w,2.919,4.669,white,.129,-.107)
  g.bar(6.242,7.514,.919,2.921,0xc4c0b0,.104,-.11)
  g.bar(6.068,6.377,.91,3.618,white,.669,.004)
  g.bar(7.197,g.w,.906,3.644,white,.657,.002)
  g.bar(6.101,g.w,2.809,3.176,white,.664,.011)
  g.bar(6.402,6.788,.953,1.912,metal,.092,.046)
  g.sign(6.441,6.746,1.133,1.812,'灭火器','',{bg:'#a1422c',fg:'#fff',vertical:true},.151)
  g.bar(6.387,7.238,2.347,2.439,metal,.184)
  g.bar(6.391,7.225,2.62,2.683,metal,.102)
  g.panel(2.554,4.043,2.593,3.288,'airScreen',.063,0x57544d)
  for(const x of [2.543,2.927,3.842,4.023])g.bar(x,x+.034,2.562,3.329,metal,.084,.04)
  for(const u of [379.157,380.324]){
    post(u,19.661,.087,.082,.007,4.654,metal)
    post(u,19.661,.112,.114,.015,.41,rail)
  }
  for(let i=0;i<6;i++)post(378.358+i*.11,19.3,.042,.193,.84,1.743-i*.076,metal)
  post(381.514,19.522,7.341,.935,3.678,3.866,white,milk,0,true)
  s.diffuser(382.773,20.037,3.557,0,0,5.197,3.672,2.11)
  k.flush('GBC · grille and recessed service bay opposite the print shop')
}

export function printWalk(s,panes){
  const f=site(s.k,[...s.p(376.967,36.867),s.angle+pi/2+15.271*pi/180],s.y()+.032)
  const {k,q,post}=f
  k.art.area('Lower arcade · print and optics',.533)
  lightwell(s)
  k.art.sheen('honedTile',T-.061,0xc3d3ff,.339)
  const floor=(x,X,z,Z,tint)=>{
    const p=rectCorners((x+X)/2,(z+Z)/2,X-x,Z-z)
    k.region?.(f,p,[],0)
    post((x+X)/2,(z+Z)/2,X-x,Z-z,-.157,-.021,metal)
    k.art.floor('honedTile',p.map(v=>q(...v)),p.map(([u,v])=>[(u-.093)*1.063,(v-.017)*1.063]),tint,true)
  }
  floor(L,-8.638,front,6.214,[0xe1d4bf,0xe1d4bf,0x939db9,0x939db9])
  floor(-8.638,-2.045,front,6.214,[0x939db9,0x939db9,0x8a92af,0x8a92af])
  floor(-2.045,-1.174,front,6.214,[0x8a92af,0x8a92af,0xbec6ec,0xbec6ec])
  floor(-1.174,.063,front,6.214,[0xbec6ec,0xbec6ec,0xc6cdf2,0xc6cdf2])
  floor(.063,5.215,front,6.214,[0xc6cdf2,0xc6cdf2,0xa3a8ad,0xa3a8ad])
  floor(5.215,13.81,front,6.214,[0xa3a8ad,0xa3a8ad,0xad9971,0xad9971])
  floor(13.81,end,front,6.214,[0xad9971,0xad9971,0xfff6d2,0xfff6d2])
  floor(L,5.034,-12.24,front,0xf2f0eb)
  // Retain the concrete roof over the service shops. The skylight
  // beyond the short edge must still light the first bay of the aisle.
  post(-4.522,-8.095,19.084,8.412,4.027,4.438,plaster,milk,0,true)
  post(1.424,.677,29.303,8.034,4.117,4.393,plaster,milk,0,true)
  meshCeiling(f,-12.993,5.065,front,6.183)
  meshCeiling(f,5.065,16.291,-2.904,3.215)
  returns(f,panes)
  // A narrow line of trailing plants softens the threshold of the well.
  post(-13.043,-.399,.293,7.324,3.497,T+.084,frame,frame,0,true)
  for(let j=0;j<61;j++){
    const v=-3.897+j*.116
    spray(f,-12.833,v,3.421+.042*Math.sin(j*.497),.37,.344+.091*Math.cos(j*4.74),
      j%2?0x577233:0x435731,pi/2,.137)
  }
  signedFront(f,panes)
  printStudio(f)
  opticians(f,panes)
  k.passage('Print walk · skylight to the blue door',s.q(360.236,13.574),s.q(371.112,13.574),s.q(372.666,20.842),
    q(-14.981,1.524,-.032),q(-8.151,.369),q(-4.209,.356),q(-.185,.296),q(1.478,.292))
  k.passage('Print walk · to printing',q(0,0),q(-2.163,.364))
  k.passage('Print walk · to spectacles',q(0,0),q(1.769,.311))
  k.passage('Print walk · to stair lane',q(0,0),q(1.478,.292))
  k.passage('Print walk · narrow passage toward FamilyMart',q(1.478,.292),q(4.677,.319),q(7.641,1.095),
    q(10.127,1.436),q(12.829,1.981),q(15.094,1.814),q(17.234,1.543,-.014),
    s.q(371.566,55.447,.018),s.q(369.131,56.999,.018),s.q(366.999,58.123,.018),
    s.q(366.707,59.021,.032),s.q(366.89928,61.53826,.032))
  k.flush('Lower arcade · three entrances and glazed display cases')
}
