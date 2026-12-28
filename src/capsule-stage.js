// 82486956. Coordinates in metres relative to the open performance
// floor at the time of the university's photograph. The narrow stair
// and the room behind the retracted seating are out of bounds.
import {signs,rectCorners,pi} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {beam,column} from './spatial.js'

const L=-7.595,R=7.669,F=-3.831,B=4.706,H=5.67
const iron=0x29292a,ink=0x141518,slate=0x625e58,linen=0xd1c4ae
const plaster=0xb5a78e,steel=0x909092,graphite=0x383737
const letters={fg:'#fffbf1',font:'900',halo:'#c19068'}

function panel(g,l,r,top=2.297){
  g.bar(l,r,-.032,top,0x3d3028,.131,-.154)
  g.panel(l,r,.037,top,'theatrePanels',.005)
  g.bar(l,r,.008,.048,slate,.032,-.009)
  const n=Math.round((r-l)/.774)
  for(let j=1;j<n;j++){
    const x=l+(r-l)*j/n
    g.bar(x-.009,x+.009,.042,top,0x40352e,.024,-.006)
  }
  for(const x of [l+.028,r-.028])g.bar(x-.021,x+.02,.012,top,metal,.026,.007)
  for(const x of [l+.311,r-.572])if(x>l+.103&&x<r-.123){
    g.bar(x-.084,x+.08,.334,.427,ink,.029,.021)
    for(const d of signs)g.panel(x+d*.042-.012,x+d*.042+.012,.361,.396,0x716659,.057)
  }
}

function grille(g,m,h,w,d){
  g.bar(m-w/2,m+w/2,h,h+d,0x998b76,.081,-.012)
  g.panel(m-w/2+.017,m+w/2-.017,h+.021,h+d-.021,'airScreen',.076,0xa09883)
  for(const y of [h,h+d-.024])g.bar(m-w/2-.034,m+w/2+.027,y,y+.024,linen,.051,.049)
}

function lettering(g,x,id,y=1.517,w=1.34){
  if(id==='TSC'||id==='square'){
    const compact=id==='square',{k,q}=g.l
    // The letters on the perforated doors are cut through the centre.
    // Draw the expanding light beams between the letters on all four lines.
    const paint=k.art.illustration('Time Space Capsule · '+(compact?'stacked letters':'stencil letters'),
      compact?352:612,278,(c,width,height)=>{
        c.fillStyle='#fff9ec'
        function word(text,x,y,w,h){
          c.save()
          c.font='900 170px Arial, sans-serif'
          const m=c.measureText(text)
          c.translate(x,y+h)
          c.scale(w/m.width,h/m.actualBoundingBoxAscent)
          c.fillText(text,0,0)
          c.restore()
        }
        if(!compact){
          for(let j=0;j<3;j++)word('TSC'[j],4+213*j,5,175,265)
          c.clearRect(0,147,width,12)
          return
        }
        word('T',5,7,43,52);word('ME',255,7,92,52)
        word('SPAC',4,75,165,53);word('E',308,75,37,53)
        word('CA',5,145,87,54);word('PSULE',136,145,210,54)
        word('时空胶囊',67,214,281,56)
        for(const [a,b,y] of [[31,246,7],[166,321,75],[59,146,144],[0,72,214]]){
          c.beginPath()
          c.moveTo(a,y+(y===75?19:0));c.lineTo(b,y)
          c.lineTo(b,y+(y===144?13:52));c.lineTo(a,y+(y===7?7:y===75?32:52));c.fill()
        }
      })
    const dx=compact?.343:w*.461,h=compact?.278:.27,p=(a,d)=>q(x+dx*a,.049,y+h*d)
    paint([p(-1,-1),p(1,-1),p(1,1),p(-1,1)])
  }else{
    g.sign(x-w/2,x+w/2,y-.027,y+.267,'时 空 胶 囊','',{...letters,serif:true},.079)
    g.sign(x-w/2,x+w/2,y-.232,y-.106,'TIME SPACE CAPSULE','',letters,.082)
  }
}

function enclosure(f){
  const {k,post}=f
  // The two long facades have different recessed panels and doorways.
  const front=edge(f,[0,F],[R,F]),back=edge(f,[0,B],[L,B])
  for(const [g,a,b] of [[front,L,R],[back,-R,-L]]){
    g.bar(a,b,2.293,H,plaster,.189,-.187)
    // The ducts and the overhead bridge shade the upper corners.
    // A single plaster texture covers the full span on both long walls.
    const diffuse=k.art.illustration('Time Space Capsule · upper walls',640,160,(c,w,h)=>{
      c.fillStyle='#b8aa8e';c.fillRect(0,0,w,h)
      const shade=c.createLinearGradient(0,0,0,h)
      shade.addColorStop(0,'rgba(19,16,10,.72)')
      shade.addColorStop(.43,'rgba(60,48,22,.16)')
      shade.addColorStop(.85,'rgba(243,226,187,.043)')
      shade.addColorStop(1,'rgba(192,153,113,.206)')
      c.fillStyle=shade;c.fillRect(0,0,w,h)
      for(const x of [0,w*.306,w*.705,w]){
        const beam=c.createRadialGradient(x,11,5,x,11,152)
        beam.addColorStop(0,'rgba(19,17,13,.68)')
        beam.addColorStop(.566,'rgba(33,27,19,.33)')
        beam.addColorStop(.714,'rgba(33,27,19,.177)')
        beam.addColorStop(1,'rgba(35,27,19,0)')
        c.fillStyle=beam;c.fillRect(0,0,w,h)
      }
    })
    const face=(x,y)=>g.l.q(x,.018,y)
    diffuse([face(a,2.319),face(b,2.319),face(b,H),face(a,H)])
    g.bar(a,b,2.283,2.323,linen,.049,.014)
    g.bar(a,b,4.866,4.912,graphite,.104,-.005)
  }
  front.bar(L,R,2.003,2.308,0x33291e,.052,-.064)
  for(const [a,b] of [[L,-3.447],[-3.447,-.239],[-.239,.39],[.39,3.78],[3.78,R]])panel(front,a,b,2.012)
  front.bar(-.237,.391,.011,2.051,slate,.032,-.013)
  front.panel(-.215,.369,.027,2.038,'theatrePanels',.027,0xbebbb8)
  front.bar(L,R,1.997,2.045,iron,.154,-.138)
  for(const x of [-5.771,1.439])lettering(front,x,'long',1.536,1.585)
  for(const x of [-1.124,5.811])lettering(front,x,'TSC')
  for(const x of [-2.612,3.497])lettering(front,x,'square')
  for(const x of [-6.483,.387,6.695]){
    grille(front,x,3.026,1.065,.339);grille(front,x,4.202,1.088,.163)
  }
  for(const [a,b] of [[-R,-6.434],[-4.436,-2.781],[-2.781,1.487],[1.487,3.316],[4.879,-L]])panel(back,a,b,2.278)
  // The inset four-panel section stands slightly behind the frame.
  back.bar(-2.83,1.59,2.104,2.276,steel,.113,-.009)
  for(const x of [-2.803,1.555])back.bar(x-.1,x+.083,.011,2.272,slate,.097,.045)
  for(const x of [-1.899,-1.018,-.16,.773])back.bar(x-.009,x+.011,.019,2.097,iron,.025,.006)
  for(const x of [-3.598,-.076])lettering(back,x,'TSC',1.527,1.326)
  lettering(back,-1.825,'square')
  lettering(back,5.988,'long',1.515,1.736)
  for(const x of [-5.337,.249,5.422])grille(back,x,3.193,.921,.135)
  grille(back,6.111,.523,1.134,.456)
  for(const [x,w,active] of [[-5.435,1.997,false],[4.099,1.548,true]]){
    back.bar(x-w/2-.038,x+w/2+.038,2.147,2.332,graphite,.178,-.177)
    for(const s of signs){
      const a=x+s*w/2
      back.bar(a-.035,a+.035,.01,2.224,ink,.197,-.141)
      if(!active){
        const v=x+s*w/4
        back.bar(v-w/4+.006,v+w/4-.006,.011,2.209,ink,.11,-.087)
        back.bar(x+s*.084-.031,x+s*.084+.027,.845,1.091,metal,.066,.048)
      }
    }
    back.bar(x-.233,x+.233,2.403,2.518,0xfef6dd,.111)
    for(const s of signs)back.bar(x+s*.128-.047,x+s*.128+.047,2.517,2.595,metal,.119)
    back.sign(x-.186,x+.186,2.41,2.496,'安全出口','',{fg:'#3b674c',bg:'#dee5d3'},.137)
  }
  back.bar(2.244,2.83,1.353,1.559,linen,.024,.055)
  back.sign(2.261,2.81,1.365,1.541,'时空胶囊','TSC',{fg:'#483426'},.096)
  back.bar(2.91,3.016,1.366,1.514,0x415285,.032,.037)
  const stage=edge(f,[R,0],[R,1])
  stage.bar(F,B,2.204,H,0xb4a990,.136,-.138)
  for(const [i,z] of [F,-2.646,-.62,1.226,3.116,B].entries()){
    if(i===5)break
    const stop=[-2.646,-.62,1.226,3.116,B][i]
    stage.bar(z+.013,stop-.013,.01,2.227,i?0xb7a990:0x201f21,.138,-.147)
    stage.panel(z+.019,stop-.024,.023,2.201,i?'quartz':0x242121,.016,0xb19f88)
  }
  for(const x of [-3.72,-1.493,3.297])stage.bar(x-.068,x+.043,.28,.417,frame,.048)
  stage.bar(-3.203,-3.187,.088,2.144,slate,.071)
  stage.bar(F,B,2.229,2.276,linen,.218,-.105)
  for(const x of [-2.852,2.652])grille(stage,x,2.531,1.011,.303)
  post(.047,.436,15.56,8.869,H,H+.217,0x292827,ink,0,true)
  k.flush('Black box · stage wall and perforated sliding panels')
}

function seats(f){
  const {k,q,post}=f
  // The small stair and fixed gallery are visible behind the loose
  // grey chairs in 160l. Model the stored risers in their folded state.
  const bay=edge(f,[L,0],[L,-1])
  bay.bar(-B,-F,-.116,H,ink,.126,-.113)
  const control=edge(f,[-6.339,0],[-6.339,-1])
  control.bar(-3.424,3.092,2.201,3.547,plaster,.409,-.402)
  control.bar(-3.458,3.133,2.157,2.216,iron,1.381,-1.373,ink,true)
  control.bar(-3.445,3.087,3.542,4.252,ink,.061,-.05)
  control.bar(-.216,-.047,.017,2.198,slate,.473,-.382)
  control.bar(-.391,-.262,3.08,3.497,frame,.162,.012)
  control.bar(-.399,-.251,3.284,3.476,ink,.087,.161)
  control.bar(-.363,-.274,3.311,3.408,metal,.077,.204)
  for(let i=0;i<6;i++){
    const h=.19*(i+1),x=-6.016-.257*i
    post(x,4.262,.254,.782,.009,h,graphite)
    post(x+.113,4.262,.045,.771,h,h+.011,0xb6a27d)
  }
  beam(k,q(-5.904,3.859,.603),q(-7.523,3.859,1.626),.121,.191,slate)
  post(-6.708,3.859,1.673,.122,0,.524,graphite)
  for(let i=0;i<8;i++){
    post(-6.086-i*.192,3.859,.207,.122,.485,.717+i*.13,slate)
  }
  for(let j=0;j<7;j++){
    const z=.471+j*.397
    for(let i=0;i<5;i++){
      const x=-6.379-.223*i,h=.888+i*.022
      post(x,z,.403,.384,.436+i*.026,.496+i*.026,0x54504c)
      post(x-.177,z,.061,.386,h-.277,h,0x595550)
      post(x-.137,z,.035,.363,h-.246,h-.062,0x63625f)
      for(const d of signs){
        beam(k,q(x+.169,z+d*.175,.014),q(x-.115,z+d*.174,h-.139),.029,.027,metal)
        beam(k,q(x-.209,z+d*.178,.013),q(x+.126,z+d*.175,.535),.029,.028,iron)
      }
    }
  }
  for(let i=0;i<6;i++){
    const x=-6.424-i*.104,h=.44+i*.211
    post(x,-1.276,.183,2.16,.012,h,0x3f3b37)
    post(x+.028,-1.276,.217,2.172,h,h+.045,0x998b78)
    for(const z of [-2.314,-1.834,-1.276,-.711,-.236]){
      post(x+.098,z,.042,.048,h-.186,h+.013,iron)
    }
    for(let j=0;j<4;j++){
      const x0=x+.101,y=h-.144+j*.037
      post(x0,-1.276,.018,2.101,y,y+.031,0x6e685e)
    }
  }
  for(let i=0;i<2;i++){
    const x=-5.148-.603*i
    post(x,-1.232,.606,1.882,.008,.174+i*.167,slate)
    post(x,-1.232,.608,1.924,.174+i*.167,.205+i*.167,0xab956f)
  }
  k.flush('Time Space Capsule · stored audience chairs and folding risers')
}

function rig(f){
  const {post,q,k}=f
  for(const z of [-3.696,4.423]){
    post(.162,z,15.452,.242,4.809,5.453,graphite,ink,0,true)
    for(const d of signs)post(.102,z-d*.176,15.572,.058,4.687,4.752,metal)
  }
  for(let j=-3;j<=3;j++){
    const x=.231+j*2.178
    post(x,.448,.139,8.231,4.953,5.171,iron,iron,0,true)
    for(let i=-4;i<=5;i++){
      const z=i*.842-.151
      post(x,z,.042,.047,4.78,5.633,metal)
      post(x,z,.217,.085,4.759,4.837,iron)
      column(f,x,z,.148,4.507,4.787,frame,10,.107,true)
      column(f,x,z,.124,4.45,4.509,ink,10,.123,true)
      column(f,x,z,.073,4.435,4.449,i%3===0?0xdfd6b9:0xa9a99a,10,.073,true)
      for(const d of signs)post(x+.135*d,z,.024,.057,4.594,4.885,iron)
    }
  }
  for(let j=-3;j<=3;j++){
    const z=.458+j*1.225
    post(.027,z,15.151,.079,5.171,5.267,graphite,frame,0,true)
  }
  for(const s of signs){
    const z=s<0?-3.261:4.033
    for(const h of [4.651,4.773,4.923])post(.019,z,14.76,.042,h,h+.037,metal)
    for(let j=0;j<16;j++)post(-6.989+j*.945,z,.031,.071,4.607,5.611,iron)
    const x=2.287*s
    for(const v of [-2.542,2.882]){
      post(x,v,.195,.723,4.284,4.963,ink,graphite,0,true)
      post(x-.108*s,v,.044,.636,4.346,4.901,slate)
      for(let j=0;j<8;j++)post(x-.141*s,v,.026,.561,4.368+j*.063,4.39+j*.063,iron)
    }
  }
  // Six rails of white battens above the black stage floor.
  for(let n=-2;n<=3;n++){
    const x=.126+(n-.5)*2.233
    post(x,.39,.056,7.926,4.989,5.075,metal)
    for(let j=-1;j<=1;j++){
      const z=.101+2.322*j
      post(x,z,.17,1.541,4.757,4.879,iron,metal,0,true)
      for(const d of signs)post(x,z+.688*d,.047,.042,4.811,5.519,steel)
      k.art.batten(q(x,z,4.715),1.474,f.angle)
      f.diffuser(x,z,4.739,.168,1.485,4.053,4.71,1.769)
    }
  }
  for(const x of [-6.651,6.925]){
    post(x,.485,.504,8.321,4.148,4.662,0x36332d,slate,0,true)
    for(let j=0;j<8;j++)post(x,-3.19+j,.538,.056,4.118,4.718,metal)
  }
  // Extend the light profile along the two banks to account for
  // diffuse light reflected into the room by the upper plaster.
  for(const z of [-4.782,5.374])for(const x of [-5.692,-2.31,1.019,4.478])
    k.art.reflector(q(x,z,4.739),4.739,1.217,1.37,f.angle,.174)
  k.flush('Black box · house lights, stage lamps, truss and ducts')
}

export function blackBox(f){
  const {k,post,q}=f
  k.art.area('Time Space Capsule · theatre',.747)
  k.art.sheen('stageFloor',4.739,0xffe4ac,.666,1.667)
  const tile=rectCorners((L+R)/2,(B+F)/2,R-L,B-F)
  k.region?.(f,tile,[],0)
  post((L+R)/2,(B+F)/2,R-L,B-F,-.446,-.018,slate)
  k.art.floor('stageFloor',tile.map(v=>q(...v)),tile.map(([x,z])=>[x+.552,z+1.226]),0xfff9e7,true)
  for(const z of [F+.288,B-.279])f.patch(.033,z,15.342,.55,'quartz',.009,0x929083)
  enclosure(f)
  seats(f)
  rig(f)
  k.passage('Time Space Capsule · to the centre',q(-4.099,3.628),q(-4.099,1.881),q(-1.962,.375),q(0,0))
  k.passage('Time Space Capsule · folded seats',q(0,0),q(-3.884,.687),q(-5.464,1.796))
  k.passage('Time Space Capsule · stage right',q(0,0),q(4.836,-1.623),q(6.411,-1.626))
  k.passage('Time Space Capsule · cross stage',q(0,0),q(.123,-2.568),q(3.122,-2.693),q(4.843,-1.613))
}
