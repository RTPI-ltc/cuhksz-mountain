import * as T from 'three'

// Two opaque batches per stop. All shops of one style share a single solid mesh.
// Lettering and menus share one atlas per order.
const bodies = new Map()
const shell = new T.MeshLambertMaterial({vertexColors:true})
// Keep local colour visible below the awning and in shaded campus courtyards.
shell.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight = mix(outgoingLight, diffuseColor.rgb, 0.28);\n#include <opaque_fragment>')
}
const fir=0x125342, pine=0x073c36, cream=0xfff2d2, gold=0xffbd40
const orange=0xff8029, rust=0xbe4d1f, cedar=0xad5b2e, peach=0xe99e58
const black=0x1d3332, teal=0x0c907e, sky=0x91dcd0, paper=0xfff9e6
const tau=2*Math.PI

// Bake hard edges and flat colours at build time. Local +Z is the service side.
function build(pickup,shop) {
  const vertices=[], colors=[], indices=[], palette=new Map()
  function face(pts,c) {
    let rgb=palette.get(c)
    if(!rgb){rgb=new T.Color(c).toArray();palette.set(c,rgb)}
    const k=vertices.length/3
    for(const p of pts){vertices.push(...p);colors.push(...rgb)}
    for(let i=2;i<pts.length;i++)indices.push(k,k+i-1,k+i)
  }
  function prism(front,depth,c) {
    const back=front.map(([x,y,z])=>[x,y,z-depth])
    face(front,c); face([...back].reverse(),c)
    for(let i=0,j=front.length-1;i<front.length;j=i++)
      face([front[i],front[j],back[j],back[i]],c)
  }
  function box(x,y,z,w,h,d,c,r=0) {
    const u=w/2,v=h/2,t=z+d/2
    const shape=r ? [[-u+r,-v],[u-r,-v],[u,-v+r],[u,v-r],[u-r,v],[-u+r,v],[-u,v-r],[-u,-v+r]]
      : [[-u,-v],[u,-v],[u,v],[-u,v]]
    prism(shape.map(([a,b])=>[x+a,y+b,t]),d,c)
  }
  function disc(x,y,z,r,d,c,n=14){
    prism(Array.from({length:n},(_,i)=>[x+Math.cos(tau*i/n)*r,y+Math.sin(tau*i/n)*r,z+d/2]),d,c)
  }
  function pot(x,y,z,rb,rt,h,c,n=10) {
    const circle=(r,v)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(tau*i/n),v,z-r*Math.sin(tau*i/n)])
    const a=circle(rb,y),b=circle(rt,y+h)
    face(b,c);face([...a].reverse(),c)
    for(let i=0,j=n-1;i<n;j=i++)face([a[j],a[i],b[i],b[j]],c)
  }
  function bar(a,b,w,c) {
    const start=new T.Vector3(...a),end=new T.Vector3(...b)
    const axis=end.clone().sub(start).normalize()
    const x=axis.clone().cross(Math.abs(axis.z)<.9?new T.Vector3(0,0,1):new T.Vector3(1,0,0)).normalize()
    const y=axis.clone().cross(x)
    const endcap=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
      p.clone().addScaledVector(x,u*w/2).addScaledVector(y,v*w/2).toArray())
    const l=endcap(start),r=endcap(end)
    face(r,c);face([...l].reverse(),c)
    for(let i=0,j=3;i<4;j=i++)face([l[j],l[i],r[i],r[j]],c)
  }
  function herbs(x,y,z,r) {
    pot(x,y,z,r*.72,r,r*1.36,0xc36539)
    pot(x,y+r*1.17,z,r*1.08,r*1.08,r*.27,peach)
    pot(x,y+r*1.45,z,r*.93,r*.93,.018,0x624434)
    for(let i=0;i<12;i++){
      const a=i*2.4,b=r*(1.39-i*.081)
      const pt=(s,h)=>[x+Math.cos(a)*s,y+r*(1.44+h),z+Math.sin(a)*s]
      bar(pt(.1*r,0),pt(b,.66+i*.115),r*.36,i%3===1?0x84bd55:i%3?0x448344:0x2c6442)
    }
  }
  if(pickup){
    const {kind,tint,dish}=shop
    const tea=kind==='tea', coffee=kind==='cafe', drinks=tea||coffee
    const west=kind==='western',fast=kind==='fast',dim=kind==='dim',store=kind==='store'
    const trim=shop.trim, light=shop.light, wood=coffee?0x684631:dim?0x874124:0xad7140
    const wall=coffee?0xe7d8be:dim?0xf3cfad:tea?0xe3efdc:0xefe7d7
    const frame=west?0x594536:coffee?0x3b352d:dim?0x77341d:trim
    const tile=fast?0xffefcc:store?0xdcf1ed:drinks?0xe1e6da:0xf3e5cd
    const stone=0x817e76,brass=0xd6a453,glass=0x56767d,steel=0x899997
    // Full-depth floor, walls, ceiling, window frames and an inset service bay.
    box(0,.056,-.813,5.37,.112,2.535,stone)
    box(0,.137,-.807,5.35,.058,2.529,wall)
    box(0,1.732,-1.982,5.31,3.2,.19,wall)
    box(0,3.044,-.822,5.32,.765,2.48,tint)
    box(0,3.545,-.806,5.38,.24,2.52,wall)
    box(0,3.495,.472,5.385,.067,.06,frame)
    box(0,3.575,.46,5.385,.028,.05,brass)
    box(0,2.648,-.691,5.44,.132,2.729,trim)
    box(0,2.711,-.674,5.48,.048,2.807,light)
    box(0,3.094,.437,5.182,.717,.074,frame,.031)
    box(0,3.094,.484,5.074,.657,.037,brass,.019)
    for(const x of [-2.24,0,2.24]) {
      box(x,3.48,.541,.097,.112,.186,trim)
      box(x,3.449,.661,.31,.078,.127,frame)
      box(x,3.402,.661,.26,.018,.092,0xffde91)
    }
    // Side windows and duplicate fascia signs remain readable in the aisle.
    for(const s of [-1,1]){
      const x=2.559*s
      box(x,1.378,-.803,.178,2.52,2.453,wall)
      box(2.65*s,.411,-.79,.044,.511,2.405,frame)
      for(const z of [-1.88,.342])box(2.58*s,1.369,z,.218,2.588,.152,trim)
      box(2.654*s,1.606,-.798,.032,1.532,1.89,frame)
      box(2.679*s,1.606,-.798,.027,1.412,1.769,glass)
      for(let i=0;i<3;i++){
        const z=-1.381+i*.584
        box(2.699*s,1.667,z,.02,1.277,.52,i===1?0x6e888c:0x64858b)
        box(2.712*s,2.077,z,.025,.414,.532,0x90a8a6)
        box(2.73*s,2.008,z,.023,.031,.532,cream)
      }
      for(let j=-1;j<=1;j++)box(2.719*s,1.1+j*.078,-.792,.013,.029,1.757,light)
      box(2.693*s,.827,-.8,.148,.084,1.995,wood)
      box(2.666*s,3.088,-.808,.055,.686,2.144,frame)
      for(let j=0;j<6;j++)box(2.68*s,.297+j*.05,-.799,.035,.018,2.14,light)
      box(s*2.55,1.366,.347,.213,2.519,.23,frame)
      box(s*2.55,1.36,.471,.13,2.361,.031,light)
      box(s*2.55,.301,.486,.185,.312,.055,trim)
    }
    box(0,.212,-2.078,5.29,.209,.016,stone)

    // Recessed shop door, transom, push bar and notice on the glass.
    box(-1.746,1.365,.174,1.489,2.476,.23,frame)
    box(-1.772,1.275,.31,1.209,2.26,.054,wood)
    box(-1.772,1.512,.348,1.044,1.597,.032,0x35494d)
    box(-1.772,1.711,.375,.967,1.116,.029,glass)
    box(-1.772,2.101,.392,.963,.323,.016,0x839ca0)
    box(-1.772,1.933,.41,.993,.038,.052,frame)
    box(-1.772,1.099,.395,1.032,.053,.034,wall)
    box(-1.772,.441,.366,1.057,.386,.045,tint)
    box(-1.772,.238,.402,1.147,.093,.042,brass)
    for(const y of [.879,1.273])box(-1.329,y,.436,.044,.049,.167,brass)
    box(-1.329,1.075,.534,.041,.476,.046,brass)
    box(-1.773,2.479,.368,1.194,.077,.04,0xffdf92)
    box(-1.784,1.554,.412,.625,.544,.03,trim,.024)
    for(const x of [-1.069,2.341]){
      box(x,1.37,.286,.152,2.51,.358,frame)
      box(x,1.39,.49,.062,2.291,.076,brass)
    }
    // Interior tiles, fitted cupboards, inset chalkboard and ingredient shelves.
    box(.66,1.771,-1.852,3.518,1.657,.086,tile)
    for(let i=0;i<11;i++)box(-.928+i*.32,1.773,-1.804,.009,1.572,.009,0xabaaa1)
    for(let j=0;j<8;j++)box(.662,1.016+j*.193,-1.803,3.446,.009,.01,0xafafa8)
    box(.641,.548,-1.519,3.524,.766,.556,wood)
    box(.641,.945,-1.496,3.575,.075,.648,cream)
    box(-.366,1.675,-1.738,1.194,1.32,.127,frame,.021)
    box(-.366,1.675,-1.661,1.139,1.267,.037,brass)
    for(const y of [1.347,1.855]){
      box(1.278,y,-1.57,1.968,.062,.434,wood)
      box(1.278,y+.004,-1.346,2.004,.042,.036,brass)
      for(let i=0;i<6;i++){
        const x=.471+i*.321,h=.207+((i+(y>1.6?2:0))%3)*.048
        const c=[cream,0xb77539,0x9bb072,0xd69956,0xb6d1be,tint][i]
        if(store){
          box(x,y+.033+h/2,-1.529,.224,h,.174,c,.012)
          box(x,y+.033+h*.61,-1.434,.153,.083,.021,paper)
          box(x,y+.033+h*.49,-1.417,.09,.023,.016,trim)
        }else{
          pot(x,y+.031,-1.555,.1,.1,h,c)
          pot(x,y+.031+h,-1.555,.105,.105,.039,drinks?frame:cedar)
          box(x,y+.045+h*.54,-1.451,.101,.076,.016,paper)
          disc(x,y+.046+h*.54,-1.44,.028,.011,tint,8)
        }
      }
    }
    // Short return wall and an illuminated soffit at the back of the bay.
    box(-1.064,1.395,-.834,.14,2.457,2.109,wall)
    box(.625,2.556,-.86,3.281,.05,1.898,paper)
    box(.625,2.521,-1.041,2.96,.03,.182,0xffde91)
    // Worktop appliances, crockery and condiment bottles.
    for(let j=0;j<4;j++){
      const x=.454+j*.154
      pot(x,.983,-1.444,.059,.059,.193,[rust,teal,gold,cream][j])
      pot(x,1.176,-1.444,.054,.022,.061,frame)
    }
    for(let j=0;j<5;j++)pot(2.031,.983+j*.046,-1.47,.117,.157,.047,paper)
    if(drinks){
      box(1.405,1.159,-1.462,.697,.356,.39,trim,.042)
      box(1.405,1.411,-1.451,.761,.173,.483,steel,.037)
      for(const x of [1.26,1.55]){
        disc(x,1.412,-1.201,.056,.023,black)
        disc(x,1.412,-1.185,.037,.014,cream)
        pot(x,1.227,-1.222,.021,.037,.102,steel)
        pot(x,.983,-1.224,.061,.081,.149,cream)
      }
      pot(1.405,1.487,-1.452,.127,.178,.185,coffee?0x674836:0x7a9d61)
      pot(1.405,1.671,-1.452,.18,.17,.034,frame)
    }else{
      box(1.398,1.109,-1.478,.746,.248,.412,steel,.031)
      for(const x of [1.211,1.569]){
        disc(x,1.108,-1.262,.052,.024,trim)
        pot(x,1.233,-1.469,.147,.159,.169,dim?peach:trim)
        pot(x,1.402,-1.469,.166,.134,.047,dim?wood:steel)
        pot(x,1.445,-1.469,.042,.041,.031,black)
      }
    }

    // Serving counter with fluting or tiles, a stone top and separate code display.
    box(.636,.522,.208,3.304,.841,.565,frame)
    for(let i=0;i<20;i++){
      const x=-.965+(i+.5)*.16
      if(tea||fast||store){
        for(let j=0;j<3;j++)box(x,.289+.214*j,.507,.154,.209,.043,(i+j)%5===1?light:tile)
      }else box(x,.534,.51,.137,.691,.056,i%3===0?wood:dim?0x884621:coffee?0x915b36:0xc2854e)
    }
    box(.636,.169,.524,3.314,.115,.093,trim)
    box(.636,.922,.207,3.482,.087,.824,frame,.026)
    box(.636,.994,.219,3.517,.067,.869,west?0xe0bd85:cream,.021)
    box(.636,.878,.628,3.438,.025,.024,brass)
    box(.16,.54,.59,1.729,.588,.089,frame,.042)
    box(.16,.54,.639,1.67,.544,.029,brass,.027)
    for(const x of [-.647,.967])disc(x,.537,.661,.016,.015,paper,8)
    // Keep the code centred in the narrow portrait-mode view at the counter.
    for(const x of [-.451,.551])box(x,2.505,.332,.026,.177,.024,trim)
    box(.05,2.18,.33,1.366,.523,.101,black,.032)
    box(.05,2.18,.389,1.302,.469,.027,tint,.023)
    for(const x of [-.812,1.745]){
      const y=x>0?2.157:2.252
      pot(x,y+.16,.071,.011,.011,2.617-y-.16,black,6)
      if(dim){
        pot(x,y-.114,.071,.091,.147,.122,0xb73820)
        pot(x,y+.008,.071,.147,.136,.156,0xdf4422)
        pot(x,y+.164,.071,.136,.077,.087,0xd34027)
        for(let j=0;j<4;j++)pot(x,y-.017+j*.043,.071,.15,.15,.008,gold)
        pot(x,y-.173,.071,.024,.019,.059,gold)
      }else{
        pot(x,y+.124,.071,.061,.061,.077,brass)
        pot(x,y,.071,.171,.07,.143,coffee?0x342f28:tint,14)
        pot(x,y-.021,.071,.176,.176,.037,cream,14)
        pot(x,y-.077,.071,.047,.084,.061,0xffd776)
      }
    }
    for(const [x,z,h] of [[1.164,.348,.385],[1.632,.237,.443]]){
      box(x,1.028+h/2,z,.354,h,.245,0xe8ba80,.019)
      box(x,1.012+h,z,.365,.048,.255,0xca8f53)
      for(const t of [-1,1]){
        for(const s of [-1,1])box(x+s*.076,1.071+h,z+t*.053,.015,.122,.016,wood)
        box(x,1.128+h,z+t*.053,.163,.016,.017,wood)
      }
      disc(x,1.021+h*.53,z+.124,.073,.014,tint,18)
      box(x,1.021+h*.53,z+.136,.083,.019,.01,paper)
      box(x,1.035+h,z+.121,.095,.122,.019,paper)
      for(let j=0;j<3;j++)box(x,1.008+h+j*.015,z+.133,.056,.005,.004,black)
    }

    // A different service tray for every kitchen.
    box(.025,1.048,.314,1.687,.042,.553,wood,.015)
    for(let j=0;j<3;j++){
      const x=-.505+j*.529,z=.334-(j%2)*.042
      if(store){
        box(x,1.104,z,.397,.066,.293,black,.024)
        box(x,1.141,z,.417,.019,.306,paper,.008)
        box(x-.073,1.175,z,.216,.064,.261,0xf5edd2,.022)
        for(let i=0;i<3;i++)box(x+.103,1.179,z+(i-1)*.083,.117,.066,.073,[rust,0x75a349,0xf1ad37][i],.012)
        box(x-.072,1.214,z,.06,.015,.28,tint,.004)
        box(x-.072,1.175,z+.153,.06,.088,.014,tint)
      }else if(drinks){
        const c=[0xcb7742,0xadbf65,0xe39467][j]
        const h=coffee?.237:.323
        pot(x,1.069,z,.097,.129,h,coffee?paper:c,14)
        pot(x,1.141,z,.111,.124,.117,coffee?0xb88851:cream,14)
        pot(x,1.069+h,z,.137,.137,.036,coffee?trim:paper,14)
        disc(x,1.198,z+.123,.038,.009,tint)
        if(!coffee)bar([x,1.083+h,z],[x+.036,1.248+h,z],.019,trim)
        else pot(x,1.104+h,z,.112,.101,.023,trim,12)
      }else if(dim){
        for(let k=0;k<=j%2;k++){
          const y=1.069+.123*k
          pot(x,y,z,.194,.194,.122,0xd99b56,16)
          pot(x,y+.098,z,.201,.201,.025,0x905329,16)
          pot(x,y+.123,z,.174,.174,.005,0xae6632,16)
        }
        for(let k=0;k<3;k++){
          const a=k*tau/3,u=x+.083*Math.sin(a),v=z+.083*Math.cos(a),y=1.195+.123*(j%2)
          pot(u,y,v,.063,.068,.048,paper)
          pot(u,y+.048,v,.068,.017,.047,paper)
          pot(u,y+.094,v,.017,.014,.008,k===0?rust:teal)
        }
      }else if(dish==='pizza'){
        pot(x,1.069,z,.154,.211,.032,paper,16)
        pot(x,1.101,z,.18,.183,.034,0xcf773a,16)
        pot(x,1.135,z,.156,.154,.016,0xf8cb6f,16)
        for(let i=0;i<6;i++){
          const angle=tau*i/6
          pot(x+.096*Math.cos(angle),1.151,z+.096*Math.sin(angle),.03,.029,.012,i%3===0?0x598447:0xc65a32,8)
        }
        pot(x,1.151,z,.033,.03,.01,0xe66d28)
      }else if(dish==='dumpling'||dish==='roll'){
        pot(x,1.069,z,.129,.217,.034,paper,16)
        for(let i=-1;i<=1;i++){
          const x0=x+i*.09
          if(dish==='roll'){
            box(x0,1.143,z,.076,.084,.251,cream,.034)
            box(x0,1.184,z,.025,.008,.217,0xaa6427)
            box(x0,1.143,z+.126,.048,.032,.015,0xf1996e,.008)
          }else for(const side of [-1,1]){
            const z0=z+side*.064
            pot(x0,1.103,z0,.042,.051,.047,cream)
            pot(x0,1.15,z0,.051,.025,.034,paper)
            box(x0,1.188,z0,.024,.013,.066,cream,.005)
          }
        }
      }else if(dish==='burger'){
        pot(x,1.069,z,.126,.2,.032,paper,14)
        if(j===1){
          box(x,1.226,z,.216,.25,.153,tint,.011)
          for(let k=0;k<6;k++)bar([x-.084+.033*k,1.28,z],[x-.108+.043*k,1.426+.031*(k%3),z+(k%2?.026:-.019)],.03,gold)
        }else{
          const layers=[peach,0x683c2b,0x75902d,0xc94c25,0xffca49]
          layers.forEach((c,i)=>pot(x,1.101+i*.039,z,.148,.156,.04,c,14))
          pot(x,1.296,z,.154,.137,.042,0xe6a34a,14)
          pot(x,1.338,z,.137,.083,.04,0xf2b561,14)
          for(let i=-1;i<=1;i++)pot(x+i*.047,1.378,z+.028*i,.011,.009,.006,paper,6)
        }
      }else{
        pot(x,1.069,z,.085,.193,.147,paper,14)
        pot(x,1.216,z,.2,.2,.023,tint,14)
        const noodles=dish==='noodles'
        pot(x,1.239,z,.173,.161,.039,noodles?0xac632a:0xf2dcc1)
        if(noodles)for(let i=0;i<5;i++)
          bar([x-.116+i*.021,1.28,z-.059],[x-.049+i*.031,1.283,z+.084],.013,0xf3d279)
        pot(x-.029,1.278,z+.049,.079,.069,.024,paper)
        pot(x-.029,1.301,z+.049,.04,.034,.013,orange)
        for(let k=0;k<4;k++)box(x-.093+.061*k,1.28,z-.078,.045,.043,.04,k%2?0x6fa155:rust)
        for(let k=0;k<2;k++)bar([x-.17,1.244,z-.128+.019*k],[x+.207,1.259,z-.125+.019*k],.011,wood)
      }
    }
    herbs(2.097,1.028,.26,.145)
    herbs(-2.272,0,.644,.213)
    herbs(2.465,0,.643,.197)
    // A suspended indoor soffit, rail lights and cuisine-specific finishes.
    box(0,2.572,.696,5.476,.105,.514,frame)
    if(fast||kind==='counter'){
      for(let j=0;j<38;j++)box(-2.636+.1425*j,2.537,.692,.062,.132,.52,fast?0x373431:light)
    }else if(tea||coffee){
      box(0,2.548,.821,5.445,.067,.278,wood)
      for(let j=0;j<7;j++)box(-2.305+.766*j,2.49,.761,.371,.076,.155,frame,.027)
    }else if(dim){
      for(let j=0;j<19;j++){
        const x=-2.574+j*.286
        box(x,2.501,.707,.179,.128,.467,wood)
        box(x,2.464,.739,.141,.064,.321,brass)
      }
    }else box(0,2.526,.712,5.464,.063,.466,steel)
    box(0,2.537,.962,5.49,.146,.043,tint)
    box(0,2.473,.971,5.474,.025,.039,fast?gold:paper)
    for(let j=0;j<7;j++){
      box(-2.305+.766*j,2.478,.767,.309,.092,.126,frame)
      box(-2.305+.766*j,2.429,.767,.287,.021,.099,0xffebb0)
    }
  }else{
    // Redundant eaves and a projecting stone base read from both sides.
    box(0,.09,-.04,4.04,.18,1.52,0x8c948a,.068)
    box(0,.175,-.04,3.94,.08,1.44,cream)
    box(0,1.32,-.083,3.83,2.258,1.219,pine,.071)
    box(0,1.334,-.622,3.75,2.151,.193,teal,.046)
    for(const s of [-1,1]){
      box(s*1.853,1.422,-.057,.147,2.47,1.34,teal,.042)
      box(s*1.863,.36,-.053,.167,.141,1.361,sky)
      for(let i=0;i<5;i++)box(s*1.932,.683+i*.073,-.198,.023,.033,.49,pine)
      for(let i=0;i<6;i++)box(s*(.68+i*.169),1.297,-.732,.081,1.928,.061,0x117869)
      bar([s*1.852,2.176,.477],[s*1.852,2.54,.954],.084,sky)
    }
    // 24 individual doors, number plates, narrow pulls and status windows.
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const x=(i<3?-1.559:.571)+(i%3)*.494,y=2.113-j*.517
      const a=(i+j)%5===0
      box(x,y,.598,.472,.493,.152,a?0x97d9c9:cream,.025)
      box(x+.15,y+.021,.679,.052,.144,.021,0x377969,.011)
      box(x+.148,y+.177,.68,.084,.028,.021,a?0xff994d:teal,.009)
      box(x,y-.196,.679,.397,.014,.016,a?teal:0xdfcfb8)
    }
    box(0,1.328,.611,.617,2.168,.217,teal,.029)
    box(0,1.612,.735,.566,.751,.109,black,.053)
    disc(0,2.12,.74,.084,.037,pine)
    disc(0,2.12,.763,.041,.016,0x94d4d8)
    box(0,1.104,.754,.405,.096,.106,pine,.023)
    box(0,1.109,.814,.275,.024,.015,sky)
    for(let i=0;i<4;i++)box(0,.514+i*.066,.733,.365,.028,.035,pine)
    box(0,.907,.747,.27,.086,.072,cream,.024)
    box(0,2.516,-.031,4.214,.154,2.032,fir,.065)
    box(0,2.595,-.031,4.297,.123,2.115,cream,.05)
    box(0,2.688,-.031,4.189,.116,2.024,teal,.047)
    box(0,2.444,.869,3.32,.036,.075,0xffda79)
    box(0,3.017,.213,3.672,.679,.188,pine,.098)
    box(0,3.017,.213,3.614,.618,.201,teal,.079)
    for(let j=-3;j<=3;j++)box(j*.489,2.76,-.461,.026,.039,.887,sky)
    herbs(1.88,.006,.947,.144)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  g.computeBoundingSphere()
  return g
}

// Delivery lockers retain their double-sided sign, controls and numbered doors.
function lockerSigns(name) {
  const cv=document.createElement('canvas')
  cv.width=1024;cv.height=512
  const ctx=cv.getContext('2d'),positions=[],uv=[],indices=[]
  const paper='#fff4d8', green='#0b4237', mint='#50d7bd'
  function label(str,x,y,size,width,color=paper){
    ctx.fillStyle=color
    ctx.font='800 '+size+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.fillText(str,x,y,width)
  }
  function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function dot(x,y,r,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
  }
  function place(x,y,z,w,h,left,top,W,H,back=false){
    const k=positions.length/3
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      positions.push(x+(u-.5)*w*(back?-1:1),y+(v-.5)*h,z)
      uv.push((left+2+u*(W-4))/1024,1-(top+2+(1-v)*(H-4))/512)
    }
    indices.push(k,k+1,k+2,k,k+2,k+3)
  }
  rect(0,0,1024,512,green)
  rect(0,0,1024,182,'#097e6d')
  label(name,337,94,112,619)
  rect(673,28,326,125,paper)
  label('取餐柜',836,93,85,288,green)
  place(0,3.017,.32,3.49,.558,0,0,1024,182)
  place(0,3.017,.106,3.49,.558,0,0,1024,182,true)
  rect(0,200,232,302,'#102c36')
  dot(116,263,37,mint)
  ctx.beginPath();ctx.moveTo(96,263);ctx.lineTo(111,277);ctx.lineTo(137,247)
  ctx.strokeStyle=green;ctx.lineWidth=8;ctx.stroke()
  label('智能取餐',116,339,39,202)
  rect(19,395,92,72,mint);rect(121,395,92,72,paper)
  label('存餐',65,432,28,86,green);label('取餐',167,432,28,86,green)
  place(0,1.615,.799,.481,.633,0,200,232,302)
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const u=275+i*120,v=205+j*74
    rect(u,v,105,67,green)
    label(String(i+j*6+1).padStart(2,'0'),u+52,v+35,51,92)
    place((i<3?-1.559:.571)+(i%3)*.494-.117,2.253-j*.517,.682,.151,.096,u,v,105,67)
  }
  const map=new T.CanvasTexture(cv)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  return new T.Mesh(g,new T.MeshBasicMaterial({map,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
}


const shops={
  canteen:[0x196159,'食堂','CANTEEN'],
  western:[0x594f47,'西餐','WESTERN'],
  tea:[0x228474,'茶饮','TEA'],
  cafe:[0x755339,'咖啡','COFFEE'],
  fast:[0xa72d1e,'快餐','GRILL'],
  store:[0x3c6751,'零售','STORE'],
  counter:[0x415565,'简餐','KITCHEN'],
  dim:[0x8e3a2a,'点心','DIM SUM']
}
function spec(name,meta){
  const kind=Object.hasOwn(shops,meta.kind)?meta.kind:/咖啡/.test(name)?'cafe':/茶|饮|果汁/.test(name)?'tea':'canteen'
  const [color,category,en]=shops[kind]
  const tint=Number.isInteger(meta.tint)?meta.tint:color
  const c=new T.Color(tint)
  const trim=c.clone().multiplyScalar(.36).getHex(),light=c.clone().lerp(new T.Color(0xfff3d9),.58).getHex()
  const food=meta.food||'本店餐品'
  const dish=/披萨|比萨/.test(food)?'pizza':/饺/.test(food)?'dumpling':/肠粉/.test(food)?'roll':
    /面|米线|粉|麻辣烫|汤/.test(food)?'noodles':kind==='fast'?'burger':kind
  return {kind,dish,tint,trim,light,category,en,name:meta.shop||name,code:String(meta.code??'001').padStart(3,'0'),
    from:meta.from||'校园餐厅',food}
}

// All lettering is on a single atlas. Code labels are unique to this order.
// The architecture can be shared independently of the current order.
function restaurantSigns(shop){
  const {kind,dish,tint,category,en,name,code,from,food}=shop
  const cv=document.createElement('canvas')
  cv.width=1536;cv.height=768
  const c=cv.getContext('2d')
  c.scale(.75,.75)
  const pos=[],uv=[],indices=[]
  const color='#'+new T.Color(tint).getHexString()
  const ink='#192829',paper='#fff8e8',gold='#ffd26a',mint='#7effcb'
  const rgb=new T.Color(tint)
  const dark=rgb.r*.2126+rgb.g*.7152+rgb.b*.0722>.313
  const contrast=dark?ink:paper
  const trim='#'+new T.Color(shop.trim).getHexString()
  const font='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  function text(str,x,y,size,w,col=paper,weight=750,face=font){
    c.fillStyle=col
    c.textBaseline='middle';c.textAlign='center'
    c.font=weight+' '+size+'px '+face
    c.fillText(str,x,y,w)
  }
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function dot(x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  function stroke(path,col,w){
    c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(path))
  }
  function plane(x,y,z,w,h,l,t,sw,sh,side=0){
    const k=pos.length/3
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const a=(u-.5)*w
      pos.push(x+(side?0:a),y+(v-.5)*h,z-side*a)
      uv.push((l+4+u*(sw-8))/2048,1-(t+4+(1-v)*(sh-8))/1024)
    }
    indices.push(k,k+1,k+2,k,k+2,k+3)
  }
  // A small cutlery or beverage pictogram. No restaurant trademarks.
  function icon(x,y,r){
    c.save();c.translate(x,y);c.scale(r/100,r/100)
    dot(0,0,100,paper)
    const a=trim
    if(dish==='pizza'){
      c.fillStyle=gold;c.fill(new Path2D('M-58 -40 Q0 -75 58 -40 L0 70 Z'))
      stroke('M-58 -40 Q0 -75 58 -40 L0 70 Z',a,8)
      stroke('M-50 -22 Q0 -51 50 -22',a,7)
      dot(-17,-9,9,a);dot(17,-10,10,a);dot(0,18,8,a)
    }else if(kind==='cafe'||kind==='tea'){
      if(kind==='cafe'){
        stroke('M31 -10 Q79 -21 63 9 Q58 23 33 24',a,9)
        c.fillStyle=a;c.fill(new Path2D('M-56 -16 H40 Q40 45 -7 45 Q-56 45 -56 -16Z'))
        stroke('M-56 54 H54 M-24 -30 Q-33 -41 -24 -57 M0 -30 Q-9 -41 0 -57',a,7)
      }else{
        stroke('M-49 -29 H49 M-39 -28 L-30 56 H30 L39 -28 M8 -31 L17 -64 H46',a,10)
        for(let i=-1;i<2;i++)dot(i*17,35,6,a)
        stroke('M-30 3 Q-9 9 0 3 T31 1',a,7)
      }
    }else if(dish==='burger'){
      c.fillStyle=gold;c.fill(new Path2D('M-61 -10 Q-54 -60 0 -60 Q54 -60 61 -10Z'))
      stroke('M-60 -9 H60 M-63 8 H63 M-53 31 Q0 77 53 31Z',a,12)
      dot(0,-37,4,a);dot(19,-28,4,a);dot(-18,-25,4,a)
    }else if(kind==='store'){
      stroke('M-47 -18 H47 L53 53 H-53 Z M-21 -17 V-33 Q0 -70 21 -33 V-17',a,10)
      stroke('M-19 15 Q0 36 19 15',a,7)
    }else{
      c.fillStyle=a;c.beginPath();c.arc(0,0,61,0,Math.PI);c.fill()
      for(let i=-1;i<=1;i++){
        c.save();c.translate(i*27,i===0?-8:0)
        stroke('M0 -15 C-18 -28 14 -43 0 -54',a,8)
        c.restore()
      }
      rect(-30,53,60,11,a)
      if(kind==='dim')rect(-65,17,130,8,paper)
    }
    c.restore()
  }
  rect(0,0,2048,1024,ink)
  // Main illuminated header. Short names keep the same cap height as long names.
  const gradient=c.createLinearGradient(0,0,0,341)
  gradient.addColorStop(0,color);gradient.addColorStop(1,trim)
  rect(0,0,2048,341,dark?color:gradient)
  c.save();c.translate(177,169);c.scale(.75,1);icon(0,0,115);c.restore()
  c.shadowColor='rgba(0,0,0,.2)';c.shadowBlur=4;c.shadowOffsetY=4
  text(name,945,179,Math.min(208,1460/Math.max(name.length,1)),Math.min(1198,157*name.length),contrast,850,
    kind==='dim'||kind==='cafe'?'"Songti SC","STSong",serif':font)
  c.shadowBlur=0;c.shadowOffsetY=0
  rect(1587,62,4,221,contrast)
  text(category,1818,134,104,351,contrast)
  text(en,1818,235,49,348,dark?ink:gold,700,'Arial,sans-serif')
  plane(0,3.094,.508,4.97,.619,0,0,2048,341)

  // The digits are large enough to read over the shelves at standing height.
  rect(0,352,896,324,'#122525')
  dot(68,430,18,mint)
  text('取餐码',238,435,77,285)
  text('凭码取餐',216,573,55,322,mint)
  text(code,618,531,236,422,mint,850,'Arial,sans-serif')
  plane(.05,2.18,.407,1.252,.433,0,352,896,324)
  rect(0,690,896,334,dark?ink:trim)
  text('外卖取餐口',450,801,115,806)
  rect(86,879,724,4,gold)
  text(from,448,944,63,789,gold)
  plane(.16,.54,.659,1.557,.491,0,690,896,334)

  // Current food is repeated on the menu and the parcel receipt.
  rect(912,352,549,672,'#223330')
  text('本单餐品',1187,423,65,461,gold)
  rect(960,481,454,3,paper)
  icon(1187,628,109)
  const letters=Array.from(food)
  if(letters.length>7){
    const n=Math.ceil(letters.length/2)
    text(letters.slice(0,n).join(''),1187,800,63,478)
    text(letters.slice(n).join(''),1187,880,63,478)
  }else text(food,1187,835,77,482)
  text('请核对取餐码',1187,968,39,435,gold)
  plane(-.366,1.675,-1.639,1.084,1.21,912,352,549,672)

  rect(1476,352,572,324,color)
  text(name,1762,449,88,519,contrast)
  text('外卖取餐',1762,588,61,497,contrast)
  for(const s of [-1,1])plane(s*2.7,3.088,-.808,2.077,.633,1476,352,572,324,s)
  rect(1476,688,335,336,paper)
  text('后 厨',1643,781,82,282,ink)
  rect(1516,843,255,5,trim)
  text('员工通道',1643,919,53,298,ink)
  plane(-1.784,1.554,.432,.575,.494,1476,688,335,336)
  rect(1824,688,224,336,paper)
  text(code,1936,756,81,208,ink,800,'Arial,sans-serif')
  text(food,1936,840,32,199,ink)
  for(let i=0;i<17;i++)rect(1846+11*i,893,3+(i%3)*2,86,ink)
  for(const [x,z,h] of [[1.164,.348,.385],[1.632,.237,.443]])
    plane(x,1.035+h,z+.141,.091,.119,1824,688,224,336)

  const map=new T.CanvasTexture(cv)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  return new T.Mesh(g,new T.MeshBasicMaterial({map,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
}

export function makeStall(type,name,meta={}) {
  const pickup=type==='pickup',shop=pickup?spec(name,meta):null
  const style=pickup?shop.kind+'-'+shop.dish+'-'+shop.tint:'locker'
  if(!bodies.has(style))bodies.set(style,build(pickup,shop))
  const group=new T.Group(),body=new T.Mesh(bodies.get(style),shell)
  group.name=type+' · '+name
  body.name=style
  body.castShadow=true;body.receiveShadow=true
  const labels=pickup?restaurantSigns(shop):lockerSigns(name)
  labels.name='Signs · '+name
  group.add(body,labels)
  return group
}
