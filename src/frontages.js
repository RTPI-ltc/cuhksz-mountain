// The visible street fronts use the same material families as their host
// buildings. Dimensions of the playable return to each stair are approximate.
// A building keeps the same facade when the order or floor changes.
const alabaster=0xeeeae0,limestone=0xd3ccbb,slate=0x4c5459,iron=0x27363d
const brass=0xc49a5b,white=0xf4f0e6,clay=0xa44532,honey=0xe2b43b
function profile(pier,trim,frame,blade,sign,directory,profile={}){
  return {pier,trim,frame,blade,sign,directory,...profile}
}
export const fronts={
  conference:profile(alabaster,0xb79873,0x56473d,limestone,0x854839,'望湖楼   ·   骊轩港式茶餐厅',{beam:1,grid:true}),
  shaw:profile(0x525254,0xd0b267,iron,0x8b7559,0x443d37,'逸帆风顺    2F',{high:true}),
  wind:profile(0x777d79,0xa58661,0x262c2d,0xb78551,0x273e3b,'东南西北风    B1',{beam:.62}),
  harmonia:profile(0xe6dfcb,0x993532,0x2f2727,0x40322a,0x332920,'香波餐厅   ·   HARMONIA',{beam:.84}),
  music:profile(white,clay,iron,0x9d5940,0x3b3132,'音乐学院食堂    1F',{beam:.49}),
  teaching:profile(0xf0e8d9,0xbd7d4e,0x544134,0x8e5a37,0x564331,'星想   ·   LE STELLE',{beam:.28}),
  td:profile(0xeee8d4,0x86472b,0x372e2e,0xad7454,0x845136,'一瓯茶   /   内山书店   /   全家',{beam:1.1,grid:true,wood:true}),
  txd:profile(white,0xb16d37,0x494b4b,0xd0cfc8,0xad713d,'会饮咖啡  ·  SYMPOSIUM',{high:true,grid:true}),
  research:profile(0xd6d3c8,0x8e4333,0x2d2e2d,clay,0x1c513c,'星巴克   ·   STARBUCKS COFFEE',{beam:.71,grid:true,wood:true}),
  diligentia:profile(alabaster,honey,slate,0x485256,0x43372b,'麦当劳   /   乐凯撒',{beam:.62}),
  dc:profile(0xf2ede4,0xa16540,0x3f4141,0xd2c5ad,0x713c2b,'太清凉茶糖水铺    1F',{grid:true}),
  service:profile(0xdbdbd4,0x2c66a0,iron,slate,0x205492,'罗森便利店    1F'),
  muse:profile(0xbeca73,brass,iron,0xb19e6d,0x68793b,'海月廷    1F')
}
export const hex=c=>'#'+c.toString(16).padStart(6,'0')

// +z faces the rider. All the opaque detail goes into one indexed mesh and
// shop lettering shares the entrance's existing bilingual wayfinding atlas.
export function streetFront(site,width,{box,pane,face,solids,text,label,fill,title}){
  const {pier,trim,frame,blade,sign,directory,high,grid,beam=.37}=fronts[site]
  const W=width/2,ink=hex(sign),darkGlass=0x38515c
  const sides=[-1,1]
  const grill=(x,y,z,w,h,d,pitch,color,flat=false)=>{
    const n=Math.ceil((flat?h:w)/pitch)
    for(let i=0;i<n;i++){
      const f=(i+.5)/n-.5
      if(flat)box(x,y+h*f,z,w,.057,d,color)
      else box(x+w*f,y,z,.063,h,d,color)
    }
  }
  function pierFace(x,z,w,h,depth,tone){
    box(x,h/2,z,w,h,depth,tone)
    box(x,.072,z,w+.04,.144,depth+.04,slate)
    for(let y=1.06;y<h-.12;y+=1.06)box(x,y,z,w+.007,.014,depth+.007,0xa59d91)
  }
  function bay(left,right,low,top,front,step){
    const w=right-left,n=Math.ceil(w/step),span=w/n
    const upper=top-.71,h=upper-low
    box((left+right)/2,(top+low)/2,front-.16,w,top-low,.275,frame)
    for(let i=0;i<n;i++){
      const x=left+(i+.5)*span
      box(x,low+h/2,front,span-.057,h-.055,.062,[0x45606c,0x4f6670,0x41525d,0x405963][(n+i)%4])
      box(x,top-.36,front,span-.061,.628,.062,0x647984)
      // Reflected paving band and high transom sit behind the metal fins.
      pane(x,front+.042,span-.076,h-.07,low+.035)
      box(x,upper,front+.063,span,.067,.071,frame)
      box(x,low+.65,front+.061,span,.025,.034,0xadb5ab)
      box(x-span/2,(top+low)/2,front+.071,.075,top-low,.127,frame)
    }
    box(right,(top+low)/2,front+.07,.072,top-low,.12,frame)
    box((left+right)/2,low-.061,front,w,.122,.22,slate)
  }
  // Open portico beams, the recessed lintel and an uninterrupted undercroft.
  for(const s of sides){
    const mid=s*(W+3.24)/2
    box(mid,-.53,-1.255,W-3.24,1.38,.736,0x87877f)
    box(mid,2.63,-1.488,W-3.24,5.04,.306,pier)
    const sill=site==='wind'?.93:site==='teaching'?.53:.17
    bay(s===1?3.23:-W+.13,s===1?W-.13:-3.23,sill,3.78,-1.188,site==='music'?1.69:1.24)
    if(sill>.3)box(mid,sill/2,-1.137,W-3.24,sill,.409,site==='wind'?slate:pier)
    box(s*2.92,1.667,-.066,.588,3.323,.136,pier)
    box(s*2.92,.143,-.049,.627,.286,.186,frame)
    if(site!=='diligentia'||s>0){
      const pitch=site==='conference'?5.57:4.61
      for(let x=site==='conference'?5.61:5.25;x<W-.17;x+=pitch)
        pierFace(x*s,beam-.223,site==='music'?.265:.47,4.087,.454,pier)
    }
  }
  box(0,4.221,-1.432,6.493,1.803,.42,pier)
  box(0,4.606,-1.127,width,1.081,.689,pier)
  box(0,4.037,-1.238,width,.216,.67,frame)
  box(0,4.041,(beam-1.492)/2,width,.21,beam+1.492,pier)
  if(grid){
    for(let y=-1.02;y<beam;y+=1.23)box(0,3.817,y,width,.248,.163,pier)
    for(let x=-W+.35;x<W;x+=1.934)box(x,3.799,(beam-1.35)/2,.156,.264,beam+1.35,pier)
  }else{
    box(0,3.869,(beam-1.515)/2,width,.155,beam+1.515,frame)
    grill(0,3.782,(beam-1.482)/2,width,.109,beam+1.48,.156,blade)
  }
  for(let x=-W+2;x<W;x+=3.52){
    box(x,3.667,-.557,1.3,.048,.132,frame)
    box(x,3.635,-.557,1.265,.025,.095,0xffedb9)
  }
  // Recessed head track above the sliding leaves.
  box(0,3.386,-.636,6.554,.148,1.916,frame)
  box(0,3.633,-.614,6.557,.49,1.697,pier)
  const strip=(x,y,z,w,h,color)=>box(x,y,z-.092,w,h,.184,color)
  const panel=(x,y,z,w,h,tone=sign)=>{
    strip(x,y,z,w,h,tone)
    label(x,y,z+.012,w*.918,h*.815,534,796,1496,208)
  }
  fill(525,786,1512,228,ink)
  text(directory,1282,903,148,1425,'#fff6df',600)

  function planter(x,z,w=2.11,color=0x7f4b36){
    box(x,.29,z,w,.58,.66,color)
    for(let j=1;j<5;j++)box(x,.111*j,z,w+.008,.018,.671,0x543f32)
    box(x,.594,z,w+.05,.062,.711,0x88725a)
    box(x,.62,z,w-.057,.034,.601,0x435338)
    for(let i=0;i<12;i++)for(let j=0;j<8;j++){
      const a=i*7.2+j*2.4,dx=.24*Math.sin(a),dz=.25*Math.cos(a)
      const u=x+w*(i-5.5)/13,h=.89+Math.cos(i*1.1+j*.8)*.137
      face(solids,[[u,.6,z],[u+dx*.48+dz*.31,h,z+dz*.48-dx*.31],[u+dx,h+.094,z+dz],
        [u+dx*.48-dz*.31,h,z+dz*.48+dx*.31]],[0x527040,0x789045,0x38613a,0x799b59][j%4])
    }
  }
  function cafe(x,z){
    box(x,.71,z,.84,.065,.76,0x574036)
    box(x,.35,z,.107,.7,.116,iron)
    box(x,.036,z,.58,.056,.47,iron)
    for(const s of sides){
      const p=x+s*.699
      box(p,.459,z,.482,.043,.497,iron)
      for(const t of sides)for(const a of sides)box(p+t*.2,.232,z+a*.193,.032,.459,.029,iron)
      for(const a of sides)box(p+s*.201,.622,z+a*.186,.04,.57,.034,iron)
      for(let j=-2;j<=2;j++)box(p+s*.201,.749,z+j*.085,.031,.26,.051,0x623f32)
      box(p+s*.201,.91,z,.055,.066,.477,iron)
    }
  }
  function lantern(x,y,z){
    const red=0xb33129
    box(x,y+.363,z,.021,.325,.021,iron)
    box(x,y-.369,z,.054,.315,.049,brass)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,b=a+Math.PI/6
      const p=(r,t,h)=>[x+r*Math.cos(t),y+h,z+r*Math.sin(t)]
      for(const s of sides){
        face(solids,[p(.187,a,0),p(.187,b,0),p(.132,b,s*.22),p(.132,a,s*.22)],j%2?red:0xd14933)
        face(solids,[p(.132,a,s*.22),p(.132,b,s*.22),p(.101,b,s*.254),p(.101,a,s*.254)],brass)
      }
    }
  }

  // The front face is legible from both the loading lane and the walk.
  // The smaller projecting sign always describes the whole building.
  const dark=['wind','harmonia','research','td','shaw','music','service'].includes(site)
  const tone=dark?sign:pier
  const cap=site==='wind'?3.77:site==='harmonia'?3.512:3.62
  const over=Math.max(.346,beam+.052)
  const span=Math.min(4.59,Math.max(2.74,title.length*.506))
  const backing=site==='wind'?width:6.608
  box(0,cap,(over-.01)/2,backing,.586,over+.01,tone)
  text(title,1028,145,183,1910,dark?'#282622':'#a29f96',600)
  text(title,1024,138,183,1910,dark?'#fff6dc':'#292f2e',600)
  const tw=Math.min(2012,title.length*185+86)
  label(0,cap,over+.015,span,.49,1024-tw/2,6,tw,260)
  // Each host building has distinct silhouettes and active street edges.
  switch(site){
    case 'wind':
      for(const s of sides){
        for(let i=0;i<4;i++)strip(s*(3.51+i*.189),1.71,.27,.146,3.42,0x726651)
        for(let j=0;j<5;j++)box(s*7.98,.114+j*.174,-.904,7.734,.018,.025,0x707676)
        planter(s*6.984,.01,2.81,slate)
      }
      box(0,4.162,.483,width,.207,.325,0xbfc3b8)
      for(let i=-36;i<=36;i++)box(i*.328,4.693,.484,.041,.868,.05,iron)
      for(const h of [4.349,5.1])box(0,h,.484,width,.067,.074,iron)
      panel(5.29,3.756,.723,3.57,.434)
      break
    case 'shaw':
      box(0,4.449,-.165,width,1.082,1.391,slate)
      for(let i=-8;i<=8;i++)strip(i*1.4,4.517,.578,1.389,.938,i%4?0x57575a:0xd0a648)
      for(const s of sides){
        for(let j=0;j<5;j++)box(s*(2.72+j*.1),1.773,.063,.062,3.185,.131,honey)
        planter(s*6.923,-.371,2.527,slate)
      }
      panel(5.601,4.49,.606,3.72,.546)
      break
    case 'conference':
      for(let i=-19;i<=19;i++){
        box(i*1.059,4.659,.446,1.047,.954,1.31,0xede5d6)
        box(i*1.059,4.665,1.204,.078,.989,.534,0xf6f5ee)
      }
      strip(0,4.125,1.143,width,.19,0xbc9a6d)
      for(const s of sides){
        for(let j=0;j<3;j++)box(s*(3.147+j*.195),1.798,.214,.162,3.587,.703,pier)
        planter(s*7.555,.16,2.779,0xb0a289)
      }
      panel(8.42,3.416,.321,4.981,.595)
      break
    case 'harmonia':
      for(const s of sides){
        box(s*5.25,1.936,.47,.747,3.872,.752,pier)
        for(let i=0;i<3;i++)lantern(s*(1.093+i*1.23),3.194,.771)
        planter(s*7.434,-.282,2.588,0x5a4e3c)
        for(let i=0;i<4;i++)strip(s*(1.49+3*i),4.647,.95,2.984,.961,pier)
      }
      strip(0,4.166,1.024,width,.171,0xad9c87)
      panel(7.468,3.458,.261,3.358,.499)
      break
    case 'music':
      box(0,4.591,-.163,width,1.095,1.019,0x662f25)
      grill(0,4.538,.528,width,1.193,.39,.177,clay,true)
      for(const s of sides){
        strip(s*2.872,1.909,.192,.571,3.816,pier)
        grill(s*7.447,1.894,-.55,3.32,3.752,.333,.283,trim)
        strip(s*4.103,4.594,.753,.158,1.157,white)
      }
      panel(-6.56,3.369,-.072,4.13,.609)
      break
    case 'teaching':
      for(const s of sides){
        grill(s*7.79,2.519,.211,8.17,4.924,.407,.359,trim)
        planter(s*4.287,.649,2.162,0x9e9588)
      }
      box(0,4.527,-.334,7.401,1.287,1.084,pier)
      for(let i=-5;i<=5;i++)strip(i*.632,4.544,.227,.622,1.181,pier)
      panel(-6.425,3.278,.486,3.867,.525)
      break
    case 'td':
    case 'research': {
      const tea=site==='td'
      box(0,4.624,-.327,width,1.047,1.242,darkGlass)
      grill(0,4.581,.594,width,1.132,.615,tea?.289:.397,trim)
      strip(0,4.073,1.046,width,.129,frame)
      for(const s of sides){
        if(tea)grill(s*7.42,2.93,.756,3.534,2.488,.468,.292,trim)
        else{
          strip(s*2.968,1.813,.135,.59,3.606,frame)
          grill(s*9.783,2.013,.395,2.696,3.824,.415,.276,trim)
        }
        cafe(s*4.073,-.444)
        cafe(s*7.406,-.18)
        planter(s*6.057,.332,.821,tea?0x817366:0x703e2e)
      }
      panel(6.6,3.269,tea?1.138:.897,5.065,.586)
      break
    }
    case 'txd':
      box(0,4.566,-.121,width,1.116,1.244,white)
      for(const s of sides){
        pierFace(s*3.213,-.104,.712,4.058,1.092,white)
        for(let j=0;j<3;j++)box(s*7.514,3.675,-1.021+j*.34,8.025,.108,.11,0xbfc1bd)
        for(const x of [4.16,6.251])box(s*x,.216,-.035,.959,.432,.925,0x343433)
      }
      panel(-7.391,3.141,.453,3.573,.588)
      break
    case 'diligentia':
    case 'dc':{
      const B=site==='diligentia'
      for(const s of sides){
        if(B&&s<0)continue
        for(let j=0;j<9;j++){
          strip(s*7.618,.052+j*.112,-.927,8.694,.106,j%3?0x92928c:0x827f79)
        }
        grill(s*4.072,2.374,-.367,1.35,2.798,.37,.183,B?0xdba428:0xab6c49)
        if(B)planter(s*6.831,-.114,2.322,0x62523e)
        else cafe(s*7.464,-.091)
      }
      strip(0,4.579,.31,width,1.081,pier)
      strip(0,4.028,.738,width,.147,0xbcb5a8)
      if(B)for(const y of [3.308,3.919])strip(0,y,.357,6.594,.061,trim)
      panel(7.368,3.272,.623,3.49,.576)
      break
    }
    case 'service':
      grill(0,4.651,-.532,width,.998,.334,.146,slate,true)
      for(const s of sides){
        strip(s*3.147,1.845,.127,.599,3.685,pier)
        strip(s*7.741,3.687,.051,8.441,.36,sign)
        strip(s*7.741,3.426,.054,8.441,.145,white)
        strip(s*7.741,3.306,.051,8.441,.085,0x789cd4)
      }
      panel(7.18,3.674,.143,3.091,.35)
      break
  }

  if(high){
    bay(-W,W,5.16,9.911,-1.199,1.342)
    box(0,5.122,-.344,width,.258,1.907,pier)
    box(0,10.073,-.487,width,.447,1.739,pier)
    const shaw=site==='shaw'
    for(let i=-3;i<=3;i++){
      const x=i*3.384
      if(shaw)strip(x,7.572,-.824,.852,4.626,i%2?honey:pier)
      box(x,7.572,.173,shaw?.152:.328,4.81,.742,shaw?limestone:white)
    }
    grill(0,5.798,.511,width,.991,.036,.153,iron)
    for(const y of [5.378,6.312])box(0,y,.511,width,.068,.075,iron)
  }
}
