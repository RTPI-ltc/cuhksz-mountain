// Reference: Minerva outdoor spaces and the university's Duan courtyard
// tour. Draw pavilion, moon window, mobile coffee stand and garden features.
import {site,pi,signs,arc,smooth,rectCorners} from './site.js'
import {edge,volume,frame,milk,metal,concrete} from './envelope.js'
import {beam,column} from './spatial.js'
import {glyph} from './lettering.js'
import {flowers,flowerTrough} from './horticulture.js'
import {groundcover,flax} from './border.js'
import {pebble} from './residences.js'
const clay=0x82432d,ruby=0x9a432d,charcoal=0x303337,slate=0x464a50,ivory=0xeee7dc
export function flowerBed(s,x,z,w,d,phase=0,tree=true){
  const contour=amount=>Array.from({length:32},(_,i)=>{
    const a=i*pi/16,r=amount*(1+.067*Math.sin(4*a+phase)+.106*Math.cos(3*a))
    return [x+Math.cos(a)*w*r,z+Math.sin(a)*d*r]
  })
  const outer=contour(.48),inset=contour(.398),inner=contour(.368)
  s.base(outer,.078,.536,0x995835,0xb37243)
  s.base(inset,.536,.87,0x845436,0xa36a40)
  s.base(inner,.87,.896,0x4e5437)
  s.fill(inner,'hedge',.907)
  for(let i=0;i<16;i++){
    const angle=i*pi/8
    const u=x+Math.cos(angle)*.264*w,v=z+Math.sin(angle)*.281*d
    if(i%3===0)s.patch(u,v,.65,.59,i%2?'pink':'bouquet',1.083)
    pebble(s,u,v,.95,.319,.378,.25,[0x648845,0x476334,0x739345,0x7e984f][i%4])
  }
  if(tree)s.tree(x,z,2.58+.489*Math.cos(phase),.56,2,.81)
}
function moonGate(block){
  // Keep post clearances, ridge height and the moon lattice in scale.
  function local(angle){
    const g=site(block.k,[...block.p(0,0),block.angle+angle],block.y(0,0)),scale=.864
    const h=y=>.114+(y-.114)*scale
    return {...g,
      p:(x,z)=>g.p(x*scale,z*scale),
      q:(x,z,y)=>g.q(x*scale,z*scale,h(y)),
      post:(x,z,w,d,a,b,...rest)=>g.post(x*scale,z*scale,w*scale,d*scale,h(a),h(b),...rest),
      base:(P,a,b,...rest)=>g.base(P.map(([x,z])=>[x*scale,z*scale]),h(a),h(b),...rest),
      patch:(x,z,w,d,key,y)=>g.patch(x*scale,z*scale,w*scale,d*scale,key,h(y))}
  }
  const s=local(0)
  // Four faces of a hipped tile roof, rising toward the corners as well as
  // the peak. Each eave has its own rafters, tile ends and terracotta ridges.
  const {k}=s
  const R=.738
  s.post(0,0,5.18,5.18,.094,.264,0xaba396,0xccc8c1)
  s.patch(0,0,5.13,5.13,'sand',.27)
  for(let side=0;side<4;side++){
    const g=local(side*pi/2)
    function profile(u,r){
      const d=r*3.22,x=u*d
      const rise=.944*Math.pow(Math.abs(u),3.25)*Math.pow(r,3.2)
      const h=3.205+1.324*(1-r)**2.1+rise
      return [x,d,h]
    }
    const q=(u,r,h=0)=>{const [x,v,t]=profile(u,r);return g.q(x,v,t+h)}
    for(let i=0;i<18;i++){
      const a=(i-9)/9,b=(i-8)/9
      for(let j=0;j<6;j++){
        const r=.002+j*.166,v=r+.166
        k.quad(q(a,r),q(a,v),q(b,v),q(b,r),i%2?0x42444a:0x383b43)
        k.quad(q(a,r,.024),q(a,v,.029),q(a+.019,v,.021),q(a+.019,r,.017),0x757578)
        if(j>2)k.quad(q(a,r,-.159),q(a,v,-.159),q(b,v,-.159),q(b,r,-.159),clay)
      }
      k.quad(q(a,1,-.162),q(b,1,-.162),q(b,1,.03),q(a,1,.03),charcoal)
      const [x,z,h]=profile((a+b)/2,.998)
      pebble(g,x,z,h*.864-.068,.119,.072,.088,0x757579,0,0,6)
      const [u1,v1,h1]=profile((a+b)*.5,.62)
      for(const d of [-.029,.029]){
        k.quad(g.q(u1+d,v1,h1-.14),g.q(x+d,z-.14,h-.14),g.q(x+d,z-.14,h-.32),g.q(u1+d,v1,h1-.289),ruby)
      }
    }
    for(let j=0;j<10;j++){
      const a=j/10,b=(j+1)/10
      k.quad(q(1,a,-.056),q(1,b,-.057),q(1,b,.167),q(1,a,.165),charcoal)
      k.quad(q(1,a,.15),q(1,b,.15),q(.973,b,.169),q(.973,a,.166),slate)
    }
    g.post(0,2.117,4.64,.23,2.78,3.23,ruby)
    g.post(0,2.039,4.33,.58,2.68,2.87,clay)
    for(const i of signs){
      for(let j=0;j<3;j++)g.post(i*(1.982-.121*j),2.067,.341+.428*j,.456+.121*j,2.49+j*.177,2.669+j*.177,clay)
    }
    for(const [radius,lo,hi,c] of [[.276,.232,.47,0xbab3a5],[.171,.45,3.12,ruby],[.206,2.46,2.82,clay]]){
      g.base(arc(2.027,2.027,radius,radius,0,2*pi,14),lo,hi,c)
    }
    if(side!==2&&side!==3)continue
    // A circular opening interrupts the timber lattice.
    for(let j=-10;j<=10;j++){
      const u=j*.17
      const d=Math.sqrt(Math.max(0,R**2-u**2))
      g.post(u,2.049,.052,.06,.32,1.491-d,clay)
      g.post(u,2.049,.052,.06,1.491+d,2.774,clay)
    }
    const pt=(i,r,z)=>g.q(r*Math.cos(i*pi/18),z,1.491+r*Math.sin(i*pi/18))
    for(let j=0;j<36;j++){
      for(const z of [1.99,2.114])k.quad(pt(j,R-.053,z),pt(j+1,R-.053,z),pt(j+1,R+.046,z),pt(j,R+.046,z),ruby)
      k.quad(pt(j,R-.043,1.99),pt(j+1,R-.043,1.99),pt(j+1,R-.043,2.114),pt(j,R-.043,2.114),clay)
    }
  }
  s.base(arc(0,0,.19,.19),4.34,4.78,charcoal)
  s.post(0,0,.28,.28,4.74,4.93,0x212329)
}
function badminton(s,x,z,a,c){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  g.patch(0,0,6.75,14.21,c,.18)
  for(const j of signs){
    for(const x of [3.046,2.578])g.patch(j*x,0,.069,13.476,milk,.204)
    for(const z of [1.984,5.939,6.714])g.patch(0,j*z,6.18,.061,milk,.208)
    g.patch(0,j*4.37,.057,4.67,milk,.209)
  }
}
export function duanGarden(k,s){
  // The yellow court stands along the terrace edge. The blue and green
  // courts sit end-to-end alongside the black stone arcade.
  badminton(s,-54.916,22.627,.437,0x3868bf)
  badminton(s,-48.612,9.473,.437,0x47b4a7)
  badminton(s,-43.716,18.278,.438,0xeace64)
  const gazebo=site(k,[...s.p(-37.243,25.559),s.angle+2.041],s.y(0,0))
  moonGate(gazebo)
  // Curved beds extend up to the dark parapet, leaving a paved approach
  // to each of the two open sides of the pavilion.
  const pink=[0xd694b5,0xf5a2a3,0xffe0dc,0xd18dc0,0xdfbdd5]
  const beds=[
    [[-41.194,26.582],[-40.773,28.314],[-38.897,29.713],[-35.121,30.261],
      [-34.38,29.131],[-34.641,28.431],[-37.028,28.071],[-39.417,26.79]],
    [[-37.908,20.792],[-35.313,19.728],[-34.416,19.476],[-34.297,24.373],[-35.542,23.141]],
    [[-38.363,-5.438],[-34.449,-6.424],[-34.236,17.958],[-37.756,19.972],
      [-38.981,16.74],[-37.357,11.072],[-37.387,5.737],[-39.511,1.562]]]
  for(const [i,b] of beds.entries()){
    const P=smooth(b,4)
    s.base(P,.087,.193,0xacaeac,0x726858)
    s.fill(P,'slate',.216,0x95918b)
    s.path(P,.159,0xdedbd4,.241,true)
    const m=k.mid(P)
    for(let j=0;j<P.length;j++){
      const [x,v]=P[j]
      const u=x*.753+m[0]*.247,z=v*.753+m[1]*.247
      groundcover(s,u,z,.919,.753,.534,9,.203)
      flowers(s,u,z,.779,.736,.504,9,i<1?pink:j%3?pink:[0xe7764c,0xad7e58,0xc1904e])
      if(j%4===0)flax(s,u,z,.215,.687)
    }
    groundcover(s,...m,1.667,1.867,.687,18,.211)
  }
  for(const [x,v,r] of [[-36.425,-2.417,2.011],[-36.38,5.764,1.948],[-36.811,16.721,1.531]])
    s.tree(x,v,r,.578,5,.191)
  // Circular paving joint and red clay edging below the flared eaves.
  for(const [x,z] of [[-62.169,30.531],[-64.371,30.181],[-61.737,25.593],[-47.374,-7.76]])
    flowerBed(s,x,z,1.487,1.514,.713,false)
  k.passage('Duan · yellow court and pavilion entrance',
    s.q(-49.978,17.731,.184),s.q(-43.729,21.244,.185),s.q(-42.137,23.788,.146),
    gazebo.q(.02,2.914,.148),gazebo.q(.02,.11,.275))
  k.passage('Duan · gallery to north courtyard',
    s.q(-45.173,38.489,.145),s.q(-45.166,31.372,.155),s.q(-42.198,23.596,.134),
    s.q(-40.542,7.613,.144),s.q(-40.741,-5.251,.138),s.q(-38.226,-9.904,.138),s.q(-31.321,-13.272,.138))
  s.light(-41.337,-2.504,4.33)
  k.flush('Duan · three courts, moon windows and upturned tile eaves')
}

// Minerva's blue Calabi–Yau model. This is a sculpted interpretation of
// the exterior silhouette in the two college photos. The lip turns back
// onto itself near the north end and twists through five ridges.
function sculpture(g,x,z){
  const {k}=g
  const foot=[[.673,.134],[.669,.221],[.546,.257],[.493,.273],[.388,.342],
    [.268,.439],[.185,.594],[.117,.794],[.074,1.096],[.083,1.242],[.127,1.423],[.211,1.693],[.278,1.885]]
  k.revolved(foot.length-1,28,(i,a)=>{
    const [r,h]=foot[i]
    return [g.q(x+r*Math.cos(a),z-r*Math.sin(a),h),i<2?0xeceae9:0xfefefa]
  })
  const folds=[
    [-.703,.005,.001,0],[-.806,.026,.002,0],[-.836,.043,.003,0],[-.845,.057,.003,0],
    [-.809,.078,.006,.003],[-.792,.137,.023,.016],[-.771,.232,.046,.041],
    [-.712,.314,.067,.077],[-.648,.38,.094,.097],[-.572,.417,.103,.126],
    [-.539,.451,.121,.157],[-.508,.452,.125,.151],[-.41,.438,.111,.108],
    [-.324,.432,.112,.091],[-.212,.491,.102,.063],[-.169,.551,.094,.081],
    [-.122,.623,.142,.081],[-.053,.678,.125,.081],[.041,.703,.103,.1],
    [.144,.714,.081,.107],[.282,.683,.076,.114],[.41,.628,.081,.136],
    [.523,.541,.092,.148],[.577,.409,.108,.126],[.556,.272,.079,.076],
    [.472,.188,.052,.047],[.474,.145,.042,.037],[.536,.131,.043,.034],
    [.602,.127,.037,.024],[.691,.085,.024,.013],[.731,.051,.014,.005],
    [.743,.028,.009,.002],[.725,.006,.001,0]]
  k.revolved(folds.length-1,80,(i,a)=>{
    const [u,r,amp,depth]=folds[i]
    // The north view reads as a circular disk with five sharp internal
    // folds around a small aperture. Keep most of the curl in depth.
    const phi=a*5+(i<15?pi+.13*(10-i):pi-.65-.61*(i-15))
    const ridge=Math.pow(.5+.5*Math.cos(phi),2.75)
    const radi=r+amp*(ridge-.22)*(i<15?.724:.418)
    const dx=u-depth*Math.cos(phi+.73)*(i<15?1.15:.96)
    const h=2.189+radi*Math.sin(a)+.047*Math.sin(2*a+.43)*r
    const tone=i<2||i>30?0x081976:i>11&&i<15?0x0c28a4:i>=21?0x1034c1:0x103bd0
    return [g.q(x+dx,z-radi*Math.cos(a),h),tone]
  })
}

function mobileCafe(g){
  const red=0xd64a35,honey=0xffc857
  // The cart sits within the shaded ground-floor arcade, with an
  // independent awning, counter, menu board, urns and twin axles.
  g.post(0,0,3.51,1.74,.43,1.286,red)
  g.post(0,0,3.61,1.87,.414,.515,ivory)
  g.post(0,-.826,3.41,.156,1.22,2.58,ivory)
  for(const i of signs){
    g.post(i*1.69,0,.17,1.76,1.24,2.57,ivory)
    g.post(i*1.69,.89,.159,.133,.49,2.57,ivory)
    for(const x of [-.306,.306]){
      pebble(g,x,.831*i,.321,.301,.105,.297,0x292628)
      pebble(g,x,.912*i,.321,.19,.053,.19,metal)
      pebble(g,x,.946*i,.321,.089,.061,.094,0x575452)
    }
  }
  g.post(0,0,3.65,1.859,2.52,2.71,ivory)
  g.post(0,1.42,3.37,1.25,2.34,2.46,ivory,0xe6dfca,0,true)
  g.post(0,.81,3.36,.655,1.225,1.313,0xe0cebb)
  for(let i=0;i<28;i++){
    g.post(-1.49+i*.111,.877,.107,.019,.963+i%2*.101,1.062+i%2*.101,honey)
  }
  for(let i=0;i<4;i++){
    const x=-1.13+i*.256
    g.post(x,.281,.192,.31,1.31,1.633,0x574f4d)
    g.base(arc(x,.28,.079,.081),1.61,1.874,0x978678)
  }
  for(let i=0;i<7;i++)g.base(arc(.155+i*.176,.726,.057,.057),1.33,1.48,milk)
  const e=edge(g,[-1.74,.94],[1.74,.94])
  e.bar(.08,3.431,2.611,3.143,0xfff1d4,.141,-.087)
  e.bar(1.646,3.084,1.562,2.229,0x33282a,.107,-1.111)
  for(const x of [1.71,3.02])e.bar(x,x+.027,2.132,2.541,metal,.031,-1.061)
  e.sign(.12,3.38,2.671,3.071,'Meet-up Minervan','',{fg:'#bd6c35',serif:true},.086)
  e.sign(1.68,3.04,1.614,2.179,'咖 啡　 茶 饮','COFFEE   ·   TEA',{fg:'#f9bc71',bg:'#282f31'},-.97)
  g.post(-2.27,1.094,.106,.123,.258,3.09,red)
  g.base(arc(-2.27,1.09,.373,.38),2.986,3.27,red)
  pebble(g,-2.27,1.09,3.266,.326,.321,.211,red)
  pebble(g,-2.27,1.09,2.967,.181,.181,.159,0xffda89)
  for(let j=0;j<11;j++){
    const a=2.396*j,r=.278-j*.013
    pebble(g,-2.197+.31*Math.cos(a),1.13+.266*Math.sin(a),.44+j*.203,r,r,r*1.04,[honey,0xe17824,milk][j%3])
  }
  const menu=edge(g,[-3.21,1.31],[-2.37,1.32])
  menu.bar(.008,.84,.163,1.22,clay,.186)
  menu.sign(.056,.81,.25,1.16,'COFFEE','CONNECT',{bg:'#453d33',fg:'#ebdcb4'},.274)
}

export function minervaObjects(k,s,l){
  // The northern gathering space, raised lawn and the entry beside the art.
  const art=site(k,[...s.p(41.311,-15.191),s.angle+pi/2],s.y(0,0))
  sculpture(art,7.683,-.051)
  const label='MINERVA',palette=[0xe47b41,0xfcb843,0x83a9a4,0xbaa1d7,0xeeab54,0xe37b37,0xe0a8cd]
  for(let j=0;j<label.length;j++){
    const x=.053+j*.965,h=[1.38,1.03,.942,1.21,1.34,.91,1.479][j],z=.03+j%2*.17
    const f=edge(art,[x,z],[x+.988,z])
    f.bar(.041,.96,.14,.268,0xaa6345,.429)
    glyph(art,label[j],x+.072,z+.239,.31,.85,h-.019,.19,palette[j],0x9d593f,true)
  }
  const cafe=site(k,[...s.p(49.37,-14.38),s.angle+pi/2],s.y(0,0))
  mobileCafe(cafe)
  for(const z of [-28.13,-19.38,1.955])s.light(43.87,z,4.61)
  s.light(37.566,-27.961,4.61)
  for(const z of [-23.621,-20.747])s.bench(39.82,z,-pi/2)
  // Planted strip behind the letters and the three supports on each
  // newly planted tree, visible in the night view of the north hall.
  s.post(42.984,-12.472,1.692,9.82,.061,.373,0x8e7264)
  s.post(42.984,-12.476,1.636,9.721,.317,.781,0x4b682a)
  groundcover(s,42.956,-12.466,1.519,9.588,.428,92,.694)
  for(const z of [-15.249,-10.345]){
    s.tree(43.017,z,1.534,.116,3,.589)
    for(let i=0;i<3;i++){
      const a=i*2*pi/3
      beam(k,s.q(43.017+.749*Math.cos(a),z+.862*Math.sin(a),.724),
        s.q(43.017+.083*Math.cos(a),z+.079*Math.sin(a),2.012),.049,.047,0x4d5548)
    }
  }
  s.post(81.36,5.37,24.91,20.81,.014,.167,0xc4c3b5)
  s.patch(81.39,5.39,24.74,20.57,'lawn',.194)
  // VR and the 生活空间 view looking out of the passage show a
  // strip of flower tubs, alternating wood, ribbed grey and white pots.
  const yellow=[0xeeb01b,0xffce36,0xf0dd64,0xec9b30,0xffe5b9]
  const magenta=[0xe735ac,0xac299a,0xdb3095,0xf145be,0xf8a5d3]
  for(let i=0;i<6;i++){
    const u=70.736+i*3.861
    flowerTrough(s,u,14.882,1.361,1.019,.183,{colors:i%2?yellow:magenta})
    const x=u+1.721,y=.747+(i%2)*.116
    column(s,x,14.973,.276,.163,y,ivory,14,.507)
    column(s,x,14.973,.512,y-.066,y+.018,0xd2d1c7,16,.479)
    column(s,x,14.973,.443,y+.021,y+.053,0x51341d,14)
    flax(s,x,14.972,y+.049,.862)
    flowers(s,x,14.973,.964,.859,y+.131,14,i%2?magenta:yellow)
  }
  for(const [u,v] of [[91.931,-2.598],[92.118,10.476]]){
    flowerTrough(s,u,v,1.73,.879,.194,{colors:magenta})
    flowers(s,u,v,1.21,.783,1.124,17,magenta)
    groundcover(s,u,v,1.578,.897,.63,24,.779)
  }
  s.rail([93.63,16.28],[93.63,-5.59],.187,1.09)
  k.flush('Minerva · blue sculpture, red café cart and raised lawn')
}
