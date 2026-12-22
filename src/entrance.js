import * as T from 'three'

// Approximate infill between each game bay and its host facade, in metres.
const galleries={
  wind:0x8ca0aa,shaw:0xcba353,harmonia:0xac5443,
  music:0x9d493a,teaching:0xb77746,td:0xc0884c,txd:0x9c5744,
  diligentia:0xd9a638,dc:0xd7a843,research:0xb78351,service:0x768681
}

// Local +Z faces the road. The top of the inset stone base is the y=0 datum.
export function entrance(meta) {
  const shop=meta.shop || '校园餐厅'
  const building=meta.building || meta.from || '学生中心'
  const floor=meta.floor || '1F',region=meta.region || '下园'
  const student=meta.site==='student'||building==='学生中心'
  const muse=meta.site==='muse'
  const root=new T.Group()
  root.name=building+' · '+floor+' · '+shop
  const walls=0xebe6d8, stone=0xbcb9ac, slate=0x525e5c, bronze=0xaf8352
  const metal=0x344746, dark=0x223032, cool=0x739392, light=0xffedb8
  const brass=0xd8b169, trim=0xddd6c2
  const accent=/学勤|逸夫/.test(building)||meta.site==='shaw'?0xd5a337:
    /祥波|音乐|礼文堂/.test(building)||meta.site==='conference'?0xa45941:
    /永平|厚含/.test(building)||meta.site==='wind'?0x597986:0x9b845f
  const palette=new Map()
  const solids={xyz:[],indices:[],rgb:[]},glass={xyz:[],indices:[],rgb:[]}
  const signs={xyz:[],indices:[],uv:[]}
  function face(batch,points,paint) {
    const start=batch.xyz.length/3
    if(batch.rgb&&!palette.has(paint))palette.set(paint,new T.Color(paint).toArray())
    for(const point of points){
      batch.xyz.push(...point)
      if(batch.rgb)batch.rgb.push(...palette.get(paint))
    }
    for(let i=2;i<points.length;i++)batch.indices.push(start,start+i-1,start+i)
  }
  // Separate faces give the aluminium and stone their sharp edges.
  function box(x,y,z,w,h,d,paint) {
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2
    const A=[l,b,f],B=[r,b,f],C=[r,t,f],D=[l,t,f]
    const E=[l,b,n],F=[r,b,n],G=[r,t,n],H=[l,t,n]
    for(const q of [[A,B,C,D],[F,E,H,G],[E,A,D,H],[B,F,G,C],[D,C,G,H],[E,F,B,A]])
      face(solids,q,paint)
  }
  function pane(x,z,w,h,base) {
    const left=x-w/2,right=x+w/2,top=base+h
    face(glass,[[left,base,z],[right,base,z],[right,top,z],[left,top,z]],0x87b6c0)
    // A faint, angled highlight reads as glass even without an environment map.
    for(const dx of [-.17,.02]) {
      const x0=x+w*dx
      face(glass,[[x0,base,z+.002],[x0+w*.1,base,z+.002],
        [x0+w*.38,top,z+.002],[x0+w*.28,top,z+.002]],0xc0dde1)
    }
  }
  // A projecting lobby with window bays on both faces of the return. The
  // glazing is recessed between stone piers and shaded by a continuous eave.
  function gallery(colour) {
    const gate=meta.site==='diligentia',w=2.7
    const base=2.4
    function windows(x,z,dx,dz,len) {
      const count=Math.max(1,Math.round(len/1.46)),step=len/count
      function trimBox(u,y,out,width,height,thickness,paint) {
        box(x+dx*u-dz*out,y,z+dz*u+dx*out,
          dx?width:thickness,height,dx?thickness:width,paint)
      }
      trimBox(0,1.96,.023,len,2.70,.084,metal)
      for(let i=0;i<count;i++){
        const u=(i+.5)*step-len/2
        trimBox(u,1.64,.072,step-.061,1.89,.037,i%3===1?0x526f78:0x455f69)
        trimBox(u,2.942,.072,step-.061,.566,.037,0x779396)
        trimBox(u,2.62,.118,step,.052,.061,trim)
        trimBox(u,1.061,.102,step,.038,.05,0x98a9a6)
        if(i%2===0)trimBox(u,1.95,.114,.043,2.61,.07,slate)
        if(i>0)trimBox(u-step/2,1.946,.145,.099,2.78,.183,walls)
      }
      for(const side of [-1,1]){
        trimBox(side*(len/2-.075),1.925,.124,.15,3.814,.251,stone)
        trimBox(side*(len/2-.167),2.021,.101,.043,2.882,.18,colour)
      }
      trimBox(0,.614,.102,len,.137,.285,trim)
      trimBox(0,3.34,.108,len,.125,.295,colour)
      trimBox(0,3.762,.138,len+.07,.204,.336,walls)
      trimBox(0,3.965,.112,len+.12,.073,.305,slate)
    }
    // The full-height masonry undercroft follows the cut slope at the rear.
    function mass(x,width,front,back) {
      const z=-(front+back)/2,d=back-front
      box(x,(.48-base)/2,z,width,base+.48,d,0x848983)
      box(x,2.145,z,width,3.39,d,stone)
      box(x,3.535,z,width+.014,.32,d+.014,trim)
      box(x,3.893,z,width+.176,.137,d+.15,walls)
      box(x,3.999,z,width+.148,.084,d+.114,0x757f79)
    }
    // Keep the centre open for the walkable hall assembled behind the portal.
    for(const s of [-1,1]){
      // Leave the west side open to the Diligentia arch and its signpost.
      if(gate&&s<0)continue
      const depth=1.63
      const end=5.48,begin=3.12,x=s*(begin+end)/2
      mass(s*(w+end)/2,end-w,.93,depth)
      windows(x,-.93,1,0,end-begin)
      windows(s*end,-(.93+depth)/2,0,-s,depth-.93)
      // A slim planting bed sits inside the shadow of the window sill.
      box(x,-.218,-.339,2.19,1.185,.68,0x90958c)
      box(x,.372,-.339,2.225,.067,.717,trim)
      box(x,.409,-.345,2.113,.031,.57,0x536347)
      for(let i=0;i<13;i++){
        const u=x-.936+i*.156,y=.576+.082*Math.sin(i*4)
        for(let k=0;k<6;k++){
          const a=k*Math.PI/3+i,dx=.144*Math.cos(a),dz=.181*Math.sin(a)
          const stem=[u,.41,-.348],tip=[u+dx,y+.124,-.348+dz]
          face(solids,[stem,[u+dx*.6+dz*.38,y,-.348+dz*.6-dx*.4],tip,
            [u+dx*.6-dz*.38,y,-.348+dz*.6+dx*.4]],
            [0x4a7142,0x63894a,0x89a258,0x39674b][(i+k)%4])
        }
      }
    }
  }
  if(galleries[meta.site])gallery(galleries[meta.site])

  // The paving ends exactly where the indoor corridor starts. Every tile has
  // its top at y=0, including the strips under the sliding doors.
  const wide=student?22:muse?5.48:3.3
  const depth=muse?4.4:1.408
  box(0,-.045-depth/2,-.225,2*wide,depth,2.85,0x898e88)
  box(0,-.043,-.225,2*wide,.078,2.85,stone)
  const columns=student?56:11,step=2*wide/columns
  if(!muse)for(let i=0;i<columns;i++)for(let j=0;j<5;j++){
    box(-wide+(i+.5)*step,-.006,-1.365+j*.57,step-.007,.012,.564,(i+j)%3?0xd1ccbf:0xcac6ba)
  }

  // Haiyueting. The campus panorama shows an asymmetric strip of grey
  // paving, projecting metal fins, outward-opening doors and pendant lamps.
  function museEntry(){
    const frame=0x303339,edge=0x525357,silver=0xced1cc,lime=0xc4cc72
    const tile=[0xcea86b,0xe3c688,0xdabb80,0xb8afa0,0xe8ca8f,0xd5b478,0xdbba7a]
    const pitch=wide/36
    for(let i=-36;i<36;i++){
      const guide=i>=-15&&i<-10
      for(let j=-1;j<5;j++){
        const a=-1.65+(j+(i&1)*.5)*.57
        const left=Math.max(-1.65,a),right=Math.min(1.2,a+.57)
        if(right-left>.01)box((i+.5)*pitch,-.006,(left+right)/2,pitch-.005,.012,right-left-.006,
          guide?0xafb1ad:tile[(i*i+3*i+j*5+360)%7])
      }
    }
    box(0,4.68,-.225,10.96,.94,2.85,0xe1ddcd)
    box(0,4.209,-.227,10.95,.042,2.84,0xf0e7d5)
    box(0,3.989,-.655,9.15,.43,.664,0xdcd3bc)
    box(1.25,4.102,-.225,.328,.185,2.84,0xe6dbc3)
    for(const s of [-1,1]){
      box(s*4.995,2.104,-1.05,.97,4.208,1.2,lime)
      box(s*4.995,.061,-1.044,.976,.122,1.211,0x888770)
      box(s*4.897,3.32,-.392,.219,.221,.124,0xfff8dc)
      box(s*3.01,.09,-.545,3.018,.18,.31,0x8b8679)
      const grid=[1.51,2.19,3.53,4.12,4.51]
      for(const [i,x] of grid.entries()){
        box(s*x,2.09,-.47,.082,4.18,.327,frame)
        box(s*x,2.09,-.304,.051,4.177,.013,edge)
        if(!i)continue
        const lo=grid[i-1],w=x-lo,u=s*(x+lo)/2
        for(const [b,h] of [[.155,.866],[1.036,1.945],[3.014,.748]])pane(u,-.575,w-.049,h,b)
        box(u,1.028,-.522,w,.066,.123,frame)
        box(u,.174,-.521,w,.079,.153,frame)
      }
      pane(s*.755,-.575,1.495,.757,3.017)
      // Two open, frameless glass leaves. The silver pulls sit on both
      // sides of each leaf and the innermost hardware stays outside ±1.4 m.
      const x=s*1.547
      face(glass,[[x,.06,-.424],[x,.06,1.084],[x,2.914,1.084],[x,2.914,-.424]],0x90b5ba)
      for(const z of [-.412,1.077])box(x,1.494,z,.045,2.918,.041,frame)
      for(const y of [.072,2.917])box(x,y,.33,.064,.079,1.522,frame)
      for(const side of [-1,1]){
        box(x+side*.092,1.371,.901,.034,1.29,.04,silver)
        box(x+side*.092,1.371,.924,.014,1.29,.007,0xf7f6ea)
      }
      for(const y of [.858,1.884])box(x,y,.901,.208,.041,.04,silver)
    }
    for(const y of [2.999,3.772])box(0,y,-.535,9.069,.082,.162,frame)
    box(0,3.104,-.433,.613,.107,.135,edge)
    box(0,3.08,-.361,.107,.019,.015,0x97b59f)
    // Ribbed yellow lanterns below the transverse beam.
    for(const [x,z] of [[-4.92,.678],[1.25,.873],[1.25,-1.187]]){
      const y=x<0?3.79:3.617
      box(x,y+.318,z,.012,.234,.012,frame)
      for(const t of [-1,1])box(x,y+t*.224,z,.178,.061,.175,0x895823)
      box(x,y-.368,z,.019,.23,.019,0xb23d1d)
      const p=(i,h,r)=>[x+r*Math.cos(i*Math.PI/6),y+h,z+r*Math.sin(i*Math.PI/6)]
      const rings=[[-.21,.084],[-.145,.144],[.145,.144],[.21,.084]]
      for(let i=0;i<12;i++)for(let j=1;j<4;j++){
        const a=rings[j-1],b=rings[j]
        face(solids,[p(i,...a),p(i,...b),p(i+.93,...b),p(i+.93,...a)],j===2?0xffdf78:0xe9ab41)
        face(solids,[p(i+.93,...a),p(i+.93,...b),p(i+1,...b),p(i+1,...a)],0xb38229)
      }
    }
  }

  function glassEntry(){
    // Both glass leaves are parked over the fixed lights, not in the walkway.
    for(const s of [-1,1]){
      box(s*2.918,1.662,-.876,.644,3.324,1.548,walls)
      box(s*2.918,.128,-.807,.672,.256,1.648,slate)
      box(s*2.585,1.678,-.192,.082,3.356,.212,metal)
      box(s*1.525,1.511,-.238,.054,3.022,.124,metal)
      pane(s*2.056,-.212,.976,2.861,.076)
      box(s*2.061,.074,-.207,1.04,.148,.079,slate)
      pane(s*2.017,-.046,1.053,2.849,.066)
      for(const u of [-1,1])box(s*2.017+u*.526,1.492,-.046,.048,2.967,.064,metal)
      for(const y of [.075,2.934])box(s*2.017,y,-.046,1.084,.097,.074,metal)
      box(s*2.017,1.081,-.007,1.017,.092,.016,cool)
      box(s*2.017,1.147,.001,1.012,.017,.011,light)
      box(s*1.607,1.073,.049,.032,.739,.043,brass)
      for(const y of [.738,1.407])box(s*1.607,y,.012,.041,.045,.088,bronze)
      // The rear jambs frame the view into the connected corridor.
      box(s*2.12,1.585,-1.588,.997,3.17,.12,trim)
      box(s*1.619,1.585,-1.562,.078,3.17,.146,slate)
      box(s*2.125,.087,-1.492,.97,.174,.069,metal)
      for(let k=0;k<6;k++)box(s*(1.78+k*.143),1.666,-1.482,.04,2.97,.079,bronze)
    }
    box(0,3.026,-.142,5.216,.119,.268,metal)
    box(0,2.941,-.032,.341,.059,.147,dark)
    box(0,2.937,.044,.082,.015,.013,0x92daa3)
    box(0,3.198,-1.577,3.37,.17,.141,slate)
    for(let i=-2;i<=2;i++)pane(i*1.03,-.188,1,.217,3.084)
    for(let i=-2.5;i<=2.5;i++)box(i*1.03,3.19,-.189,.043,.214,.073,metal)
    // Timber soffit, concealed lighting strips and pale structural fascia.
    box(0,3.49,-.266,6.62,.34,2.764,0xd7d4ca)
    box(0,3.307,-.251,5.25,.05,2.709,0x8d6547)
    for(let i=-15;i<=15;i++)box(i*.17,3.269,-.248,.12,.055,2.704,0xb48c60)
    for(const x of [-1.7,0,1.7]){
      box(x,3.231,-.28,.084,.036,2.351,metal)
      box(x,3.209,-.28,.062,.014,2.31,light)
    }

    box(0,3.614,-.234,6.663,.564,2.787,0xd5d3c7)
    box(0,3.936,-.226,6.757,.081,2.822,accent)
    box(0,4.011,-.24,6.78,.091,2.817,stone)
    for(const s of [-1,1]){
      box(s*2.92,1.788,-.067,.584,3.082,.083,trim)
      for(let i=0;i<5;i++)box(s*(2.69+.117*i),1.79,.019,.041,3.054,.113,accent)
      for(let j=0;j<5;j++)box(s*3.248,.555+j*.616,-.836,.043,.604,1.47,j%2?trim:walls)
    }
  }

  const finish={xyz:[],indices:[],uv:[]}
  // Student Centre. Slate-grey brick piers, tall recessed windows, wine-red
  // courtyard screens and timber-coloured fins follow the architects' photos.
  // The plaza-level atrium connects to both floors of the walkable interior.
  function studentFacade(){
    const brick=0x8c9091,mortar=0xa9a8a4,concrete=0xd3d0c6,black=0x293334
    // The same small procedural texture supplies brick courses and the metal
    // mesh. Each surface has metric UVs so the brick size stays consistent.
    function surface(x,z,dx,dz,y,width,h,screen=false){
      const a=[x-width*dx/2,y,z-width*dz/2],b=[x+width*dx/2,y,z+width*dz/2]
      face(finish,[a,b,[b[0],y+h,b[2]],[a[0],y+h,a[2]]])
      const u=screen?1304:8,k=screen?80:86
      for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]])
        finish.uv.push((u+i*width*k)/1536,(8+j*h*k)/1024)
    }
    function pier(x,w,z,y,h,d){
      box(x,y+h/2,z-d/2,w,h,d,brick)
      surface(x,z+.008,1,0,y,w,h)
      for(const s of [-1,1])surface(x+s*(w/2+.008),z-d/2,0,-s,y,d,h)
    }
    // The plaza entrance is shared by the two dining levels. A 9.6 m wide
    // opening takes the player directly into the atrium, without outer doors.
    for(const s of [-1,1]){
      // Narrow recessed windows and continuous masonry bands at slab edges.
      const span=11.25,pitch=span/8
      for(let i=0;i<=8;i++)pier(s*(10.465+i*pitch),.568,-.32,0,10.3,1.32)
      for(let i=0;i<8;i++){
        const x=s*(10.465+(i+.5)*pitch)
        for(const y of [0,5.15]){
          box(x,y+2.53,-.877,.88,4.48,.19,black)
          box(x,y+2.37,-.759,.757,3.993,.08,0x324753)
          box(x,y+3.908,-.713,.718,1.172,.038,0x61757d)
          box(x,y+3.29,-.643,.816,.046,.12,slate)
          box(x,y+1.852,-.672,.03,2.91,.069,slate)
          box(x,y+.359,-.519,.88,.086,.557,mortar)
          pane(x,-.695,.729,3.994,y+.414)
        }
      }
      for(const [y,h] of [[0,.33],[4.714,.766],[9.87,.43]])
        pier(s*16.092,11.806,-.297,y,h,1.318)
      // The inner edge is a light concrete pier with a recessed stone base.
      box(s*5.036,5.15,-.683,.464,10.3,1.931,concrete)
      box(s*5.039,.146,-.679,.478,.292,1.932,0x756f61)
      box(s*5.201,5.15,.291,.038,10.3,.045,0xb4aa99)
      box(s*6.015,5.15,-1.051,1.505,10.3,1.196,0xd09b3c)
      box(s*6.749,5.15,-.922,.164,10.3,1.405,concrete)
      box(s*8.49,5.15,-1.122,3.38,10.3,1.052,s<0?0x483034:0x6e5945)
      box(s*8.495,5.165,-.341,3.414,.173,.543,slate)
      for(const y of [.089,5.268]){
        const h=y<1?4.98:4.963
        if(s<0){
          for(let i=0;i<18;i++){
            const x=-10.099+i*.186
            surface(x,-.13+(i%2)*.042,1,0,y,.185,h,true)
            box(x-.09,y+h/2,-.119,.021,h,.124,0x672931)
          }
        }else{
          for(let k=0;k<19;k++)box(6.934+.173*k,y+h/2,-.018,.070,h,.349,0xb78d60)
        }
      }
      // Mount the directory on the yellow reveal, with a separate nameplate
      // on the return of each pier for people approaching from the side.
      for(const y of [2.73,3.286])box(s*5.997,y,-.211,1.13,.054,.489,slate)
      box(s*5.997,2.992,.09,1.245,1.048,.14,0x39423e)
      box(s*5.997,2.478,.095,1.25,.03,.156,brass)
      box(s*5.997,1.419,-.142,1.196,1.715,.649,metal)
      box(s*5.997,.487,-.148,1.21,.186,.67,0x777466)
      // Side planters and slender planting stay clear of the floor opening.
      box(s*8.5,.279,.086,2.911,.558,.696,0x898980)
      box(s*8.5,.56,.086,2.953,.066,.732,0xc1c0b7)
      box(s*8.5,.593,.086,2.811,.017,.615,0x4b5739)
      for(let i=0;i<19;i++){
        const x=s*(7.221+i*.142)
        for(let k=0;k<7;k++){
          const a=k*.898+i,dx=.207*Math.cos(a),dz=.193*Math.sin(a)
          const h=.81+.292*Math.sin(i*1.7+k*.284)**2
          face(solids,[[x,.6,.083],[x+dx*.6+dz*.3,h,.083+dz*.6-dx*.3],
            [x+dx,h+.133,.083+dz],[x+dx*.6-dz*.3,h,.083+dz*.6+dx*.3]],
            [0x49633d,0x76994f,0x628149,0x366349][(i+k)%4])
        }
      }
    }
    // Recessed upper glazing, a slim metal balustrade and the concrete beam
    // carrying the black English name visible in the architects' photographs.
    box(0,9.042,-1.461,9.62,2.511,.356,0x32444a)
    for(let i=-5;i<=5;i++){
      const x=.874*i
      box(x,9.023,-1.217,.832,2.484,.084,i%2?0xc79742:0x3f5960)
      if(i%2===0)pane(x,-1.161,.81,2.34,7.9)
    }
    for(let i=-37;i<=37;i++)box(i*.127,8.346,.103,.023,1.093,.029,metal)
    box(0,8.906,.103,9.65,.057,.08,black)
    box(0,7.945,.103,9.65,.042,.04,slate)
    box(0,7.424,-.64,13.676,.75,2.01,concrete)
    box(0,7.8,.047,13.694,.045,.667,0x999993)
    box(0,7.056,.374,13.684,.036,.039,0x928c81)
    for(let i=-27;i<=27;i++)box(i*.172,7.027,-.674,.138,.052,1.899,0xb18659)
    for(const x of [-3.19,0,3.19])box(x,7.012,-.662,.077,.024,1.822,0xfff1ca)
    box(0,10.158,-.65,20.899,.284,1.974,brick)
    surface(0,.348,1,0,10.016,10.399,.284)
    for(const s of [-1,1])surface(s*7.824,.348,1,0,10.016,5.25,.284)
  }
  if(student)studentFacade()
  else if(muse)museEntry()
  else glassEntry()

  // A single atlas keeps the architectural lettering separate from the small
  // directory. Every student-centre order uses the same exterior.
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=1024
  const ctx=canvas.getContext('2d'),paper='#fbf5e5',pine='#233b39',gold='#edc370'
  const fill=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function text(str,x,y,size,span,color,weight=700) {
    ctx.font=weight+' '+size+'px "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif'
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
    ctx.fillText(str,x,y,span)
  }

  function print(points,x,y,w,h) {
    face(signs,points)
    for(const [u,v] of [[0,1],[1,1],[1,0],[0,0]])
      signs.uv.push((x+u*w)/2048,1-(y+v*h)/1024)
  }
  function label(x,y,z,w,h,...rect) {
    print([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],...rect)
  }

  // Black raised letters on a light beam, no background signboard.
  const title=student?'Student Centre':building
  text(title,1028,145,187,1910,'#97958a',600)
  text(title,1024,138,187,1910,'#252b29',600)
  if(student){
    label(0,7.42,.379,4.786,.632,8,4,2032,268)
    fill(0,302,673,704,pine)
    text('学生中心',338,471,125,556,paper,600)
    text('Student Centre',337,615,66,577,paper,500)
    fill(63,734,550,5,gold)
    text('下园   /   LOWER CAMPUS',338,831,44,580,gold,500)
    fill(697,302,502,704,paper)
    fill(697,302,502,117,pine)
    text('餐厅导览',947,366,59,424,paper,600)
    for(const [y,level,venue,direction] of [[537,'2F','学二 · 尚荷轩','左侧楼梯 / 电梯'],[826,'1F','学一 · 悠然居','前方直行']]){
      text(level,949,y,106,210,pine)
      text(venue,949,y+86,51,423,pine)
      text(direction,949,y+148,32,426,'#536761',500)
    }
    fill(731,725,433,3,'#abaab0')
    fill(1220,300,815,286,pine)
    text('学生中心',1627,438,153,718,paper)
    for(const s of [-1,1]){
      label(s*5.997,2.999,.166,1.204,.975,13,315,647,675)
      label(s*5.997,1.419,.191,1.155,1.665,708,312,480,681)
      const x=s*4.801,a=-.683-s*.786,b=-.683+s*.786
      print([[x,3.122,a],[x,3.122,b],[x,3.661,b],[x,3.661,a]],1227,306,798,273)
    }
  }else if(muse){
    fill(0,302,492,704,'#343333')
    text('思廷书院',246,426,69,413,paper)
    fill(44,521,404,4,gold)
    text('海月廷',246,661,102,423,paper)
    text('C 栋   /   1 F',246,867,49,423,gold,500)
    box(-4.998,1.72,-.42,.772,1.127,.082,0x323333)
    label(-4.998,1.72,-.373,.743,1.092,7,311,478,685)
  }else{
    const width=Math.min(4.32,Math.max(2.64,building.length*.514))
    label(0,3.605,1.166,width,.449,10,6,2028,260)
    fill(0,302,492,704,paper)
    fill(0,302,492,145,pine)
    text(region+'   /   '+building,246,376,48,448,paper,600)
    text(floor,246,582,143,421,pine,800)
    fill(45,682,399,6,gold)
    text(shop,246,782,61,429,pine)
    text('室内取餐',246,906,47,312,pine,500)
    const px=2.686
    box(px,.133,.489,1.022,.266,.427,slate)
    box(px,1.002,.502,.968,1.712,.225,metal)
    box(px,1.869,.502,.987,.033,.242,brass)
    label(px,1.113,.62,.904,1.382,7,311,478,685)
    fill(527,307,388,464,'#274963')
    text('P',719,473,257,284,paper,800)
    text('骑行停放',719,673,69,324,paper)
    box(-2.867,.84,.308,.086,1.68,.082,metal)
    box(-2.867,1.923,.305,.661,.782,.079,metal)
    label(-2.867,1.923,.352,.628,.746,532,316,377,450)
    fill(940,303,1094,449,paper)
    fill(957,320,1060,415,'#416b60')
    text('P',1157,523,316,243,paper)
    text('临时停放',1666,521,146,671,paper)
    print([[-3.147,.003,1.156],[-1.486,.003,1.156],[-1.486,.003,.363],[-3.147,.003,.363]],943,308,1087,439)
  }
  const atlas=new T.CanvasTexture(canvas)
  atlas.colorSpace=T.SRGBColorSpace
  atlas.anisotropy=4
  const resources=[atlas],canvases=[canvas]
  function add(batch,material,title) {
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(batch.xyz,3))
    if(batch.rgb)g.setAttribute('color',new T.Float32BufferAttribute(batch.rgb,3))
    if(batch.uv)g.setAttribute('uv',new T.Float32BufferAttribute(batch.uv,2))
    g.setIndex(batch.indices);g.computeVertexNormals()
    const mesh=new T.Mesh(g,material)
    mesh.name=title
    mesh.castShadow=mesh.receiveShadow=batch===solids
    root.add(mesh)
    resources.push(g,material)
  }
  add(solids,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'Entrance hall')
  add(glass,new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.44,
    specular:0x9bbbc1,shininess:64,side:T.DoubleSide,depthWrite:false}),muse?'Swing glass doors':'Sliding glass doors')
  add(signs,new T.MeshBasicMaterial({map:atlas,toneMapped:false,alphaTest:.44}),'Wayfinding · '+shop)

  if(student){
    const tile=document.createElement('canvas')
    tile.width=1536;tile.height=1024
    const paint=tile.getContext('2d')
    let seed=135
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    paint.fillStyle='#b1b0a9';paint.fillRect(0,0,1290,1024)
    for(let j=0;j<147;j++){
      for(let x=j%2?-11:0;x<1288;x+=22){
        const v=Math.round(126+rand()*35)
        paint.fillStyle='rgb('+v+','+(v+2)+','+(v+5)+')'
        paint.fillRect(x,j*7,21,6)
        paint.fillStyle='rgba(46,45,50,.14)'
        paint.fillRect(x,j*7+5,21,1)
        for(let k=0;k<5;k++)paint.fillRect(x+rand()*20,j*7+rand()*5,1,1)
      }
    }
    paint.fillStyle='#8f3542';paint.fillRect(1296,0,240,1024)
    for(let y=0;y<1024;y+=5)for(let x=1298;x<1536;x+=5)
      paint.clearRect(x+(y%10?2:0),y,2,2)
    const finishMap=new T.CanvasTexture(tile)
    finishMap.colorSpace=T.SRGBColorSpace;finishMap.anisotropy=4
    resources.push(finishMap);canvases.push(tile)
    add(finish,new T.MeshLambertMaterial({map:finishMap,alphaTest:.42,side:T.DoubleSide}),'Grey brick and perforated aluminium')
  }
  root.userData.dispose=()=>{
    for(const resource of resources)resource.dispose()
    resources.length=0
    for(const cv of canvases)cv.width=cv.height=1
  }
  return root
}
