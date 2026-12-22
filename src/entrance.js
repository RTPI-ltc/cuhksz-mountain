import * as T from 'three'

// Approximate infill between each game bay and its host facade, in metres.
// Values are the rear reach, side return depth and cladding colour. The two
// hillside halls have a capped gallery where the building is further uphill.
const galleries={
  wind:[15.1,5.4,0x8ca0aa],muse:[14.6,5.8,0x778d78],
  shaw:[7.65,3.7,0xcba353],harmonia:[10.1,4.0,0xac5443],
  music:[5.05,3.1,0x9d493a],teaching:[9.1,4.3,0xb77746],
  td:[11.2,4.8,0xc0884c],txd:[5.45,3.5,0x9c5744],
  diligentia:[11.85,3.5,0xd9a638],dc:[14.85,5.1,0xd7a843],
  research:[7.0,3.7,0xb78351],service:[5.05,3.4,0x768681]
}

// Local +Z faces the road. The top of the inset stone base is the y=0 datum.
export function entrance(meta) {
  const shop=meta.shop || '校园餐厅'
  const building=meta.building || meta.from || '学生中心'
  const floor=meta.floor || '1F',region=meta.region || '下园'
  const tint=meta.tint ?? 0xd49739
  const root=new T.Group()
  root.name=building+' · '+floor+' · '+shop
  const walls=0xebe6d8, stone=0xbcb9ac, slate=0x525e5c, bronze=0xaf8352
  const metal=0x344746, dark=0x223032, cool=0x739392, light=0xffedb8
  const wood=0xb0784b, brass=0xd8b169, trim=0xddd6c2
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
  function gallery(reach,depth,colour) {
    const gate=meta.site==='diligentia',w=2.7
    const base=meta.site==='muse'?4.4:2.4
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
    mass(0,2*w,1.65,reach)
    for(const s of [-1,1]){
      // Leave the west side open to the Diligentia arch and its signpost.
      const leaveOpen=gate&&s<0
      const start=leaveOpen?1.75:depth
      windows(s*w,-(start+reach)/2,0,-s,reach-start)
      if(leaveOpen)continue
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
    // End doors for the two detached hillside links.
    if(meta.site==='wind'||meta.site==='muse'){
      windows(0,-reach,-1,0,2*w)
      box(0,1.45,-reach-.17,2.11,2.9,.17,metal)
      for(const s of [-1,1]){
        box(s*.502,1.44,-reach-.277,.932,2.76,.069,0x57767b)
        box(s*.142,1.196,-reach-.34,.053,.635,.082,brass)
      }
    }
  }
  if(galleries[meta.site])gallery(...galleries[meta.site])
  // Stone plinth, pavement joints and an accessible threshold.
  box(0,-.746,-.25,6.58,1.408,2.88,0x898e88)
  box(0,-.042,-.25,6.60,.078,2.90,stone)
  for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)
    box(i*.596,-.005,-.285+j*.59,.587,.01,.581,(i+j)%3?0xd1ccbf:0xcac6ba)
  box(0,.008,-.015,2.22,.016,.21,0x8a9189)
  for(let i=-7;i<=7;i++)box(i*.114,.009,.79,.047,.017,.333,0xe4b952)
  // The finished rear wall, clerestory and returns also work away from a facade.
  box(0,1.69,-1.595,6.38,3.38,.20,walls)
  box(0,1.50,-1.48,4.85,3,.045,0xb29573)
  box(0,1.48,-1.42,2.42,2.96,.12,metal)
  for(const s of [-1,1]){
    box(s*.576,1.29,-1.348,1.108,2.54,.028,0x355257)
    box(s*.576,1.96,-1.327,1.066,1.10,.018,0x537173)
    box(s*.576,.21,-1.308,1.093,.28,.021,bronze)
    box(s*.56,1.23,-1.289,1.05,.046,.032,trim)
    for(let k=0;k<9;k++)
      box(s*(1.275+.127*k),1.54,-1.389,.066,3.06,.125,k%2?wood:bronze)
    box(s*2.74,1.63,-.815,.81,3.26,1.73,walls)
    box(s*2.722,.169,-.801,.873,.338,1.767,slate)
    box(s*2.393,1.783,.06,.108,2.878,.065,accent)
    for(let j=0;j<5;j++){
      box(s*2.781,.645+.563*j,.056,.606,.551,.03,j%2?walls:trim)
      box(s*3.151,.645+.563*j,-.81,.036,.551,1.657,j%2?trim:walls)
    }
    box(s*3.172,1.714,-1.454,.048,3.102,.146,accent)
    box(s*2.34,1.474,-.18,.083,2.94,.361,metal)
    box(s*1.135,1.466,-.155,.078,2.93,.196,metal)
    pane(s*1.736,-.127,1.135,2.45,.061)
    box(s*1.735,.095,-.115,1.155,.189,.069,slate)
    for(let i=0;i<2;i++)box(s*1.735,1.027+i*.135,-.11,1.138,.026,.028,trim)
    // The two sliding leaves overlap their sidelights when open.
    const center=1.054*s
    pane(center,-.024,1.064,2.405,.06)
    for(const u of [-1,1])box(center+u*.531,1.277,-.025,.043,2.474,.067,metal)
    for(const y of [.087,2.468])box(center,y,-.025,1.08,.089,.075,metal)
    box(center,1.094,.016,1.013,.104,.011,cool)
    box(center,1.139,.027,1.01,.017,.008,light)
    box(.626*s,1.09,.062,.03,.613,.041,brass)
    for(const y of [.812,1.368])box(.626*s,y,.032,.031,.045,.083,bronze)
  }
  box(0,2.568,-.112,4.707,.101,.248,metal)
  box(0,2.501,-.03,.343,.066,.136,dark)
  box(0,2.494,.041,.056,.017,.012,0xbde57e)
  for(let i=-2;i<=2;i++){
    pane(i*.931,-.14,.894,.51,2.62)
    box(i*.931,2.857,-.593,.879,.51,.047,cool)
  }
  for(let i=-2.5;i<=2.5;i++)box(i*.931,2.86,-.143,.042,.53,.103,metal)
  // Cantilevered canopy with timber soffit, recessed lighting and stone coping.
  box(0,3.211,-.235,6.51,.198,2.82,walls)
  box(0,3.117,-.237,5.011,.053,2.73,wood)
  for(let i=-13;i<=13;i++)box(i*.18,3.087,-.238,.027,.054,2.665,bronze)
  for(const x of [-1.72,0,1.72]){
    box(x,3.058,.699,.411,.032,.224,metal)
    box(x,3.035,.699,.363,.018,.184,light)
  }
  box(0,3.777,-.244,6.44,.994,2.78,0x1c3939)
  box(0,4.287,-.241,6.55,.074,2.862,brass)
  box(0,4.394,-.249,6.60,.159,2.892,walls)
  box(0,3.283,1.171,6.528,.056,.039,accent)
  for(const s of [-1,1])box(s*3.225,3.785,-1.578,.052,.941,.163,accent)

  // The parking totem and the freestanding directory flank a clear entrance.
  box(-2.759,.822,.215,.11,1.64,.12,metal)
  box(-2.759,.054,.214,.302,.105,.254,slate)
  box(-2.759,1.904,.226,.674,.837,.114,walls)
  box(-2.759,1.905,.286,.63,.79,.034,metal)
  box(-2.196,.046,.348,1.39,.092,.114,slate)
  for(const x of [-2.68,-1.706])box(x,.096,.348,.181,.016,.119,0xe5bd56)
  const px=2.487
  box(px,.108,.616,1.291,.216,.499,slate)
  box(px,1.334,.612,1.199,2.259,.278,metal)
  box(px,2.461,.612,1.218,.05,.294,brass)
  box(px+.542,1.398,.621,.059,2.11,.297,tint)
  // A short planted return, visible from either approach direction.
  box(1.615,.186,.384,.434,.372,.731,stone)
  box(1.615,.373,.384,.461,.044,.76,trim)
  box(1.615,.397,.384,.398,.019,.699,0x62513b)
  for(let i=0;i<29;i++){
    const a=i*2.4,r=.2+.09*Math.sin(i),x=1.615+.07*Math.cos(a),z=.384+.203*Math.sin(a)
    const tip=[x+r*Math.cos(a),.613+.265*(.5+.5*Math.sin(i*.8)),z+r*Math.sin(a)]
    const ends=[-1,1].map(s=>[x+.091*Math.cos(a)+s*.055*Math.sin(a),tip[1]-.057,z+.088*Math.sin(a)-s*.055*Math.cos(a)])
    face(solids,[[x,.39,z],ends[0],tip,ends[1]],[0x587143,0x3d704f,0x81a65e,0x4c8555][i%4])
  }

  // Single local atlas for the illuminated fascia, return signs and floor legend.
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=1024
  const ctx=canvas.getContext('2d'),paper='#fff9e8',pine='#173d3d',gold='#ffcf73'
  const brand='#'+new T.Color(tint).getHexString()
  const fill=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function text(str,x,y,size,span,color,weight=700) {
    ctx.font=weight+' '+size+'px "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif'
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
    ctx.fillText(str,x,y,span)
  }
  function arrow(x,y,r,color) {
    ctx.strokeStyle=color;ctx.lineWidth=r*.18;ctx.lineJoin='round'
    ctx.beginPath();ctx.moveTo(x,y+r);ctx.lineTo(x,y-r)
    ctx.moveTo(x-r*.78,y-r*.21);ctx.lineTo(x,y-r);ctx.lineTo(x+r*.78,y-r*.21);ctx.stroke()
  }
  fill(0,0,2048,1024,pine)
  fill(33,32,329,252,gold)
  text(floor,197,153,157,289,pine,850)
  text(shop,1109,129,178,1370,paper,800)
  text(region+'   /   '+building,1109,258,59,1364,gold,650)
  arrow(1905,154,86,gold)
  fill(10,327,892,276,pine)
  fill(34,356,205,206,gold)
  text(floor,137,459,105,177,pine,850)
  text(shop,566,452,117,605,paper,800)
  fill(936,323,420,697,paper)
  fill(936,323,420,130,pine)
  text(region+'   /   '+building,1146,393,49,375,paper)
  text(floor,1146,568,145,321,pine,850)
  fill(980,666,332,11,brand)
  text(shop,1146,753,62,379,pine,800)
  text('餐厅入口',1146,849,43,275,pine,650)
  arrow(1146,939,37,pine)
  fill(1375,325,290,355,'#235678')
  text('P',1520,447,232,245,'#ffffff',800)
  text('骑行停放',1520,619,54,237,'#ffffff')
  fill(10,615,866,388,paper)
  fill(29,637,827,346,'#417467')
  text('P',174,813,254,174,paper,800)
  text('临时停放',560,807,128,546,paper)
  fill(1375,686,654,186,pine)
  text(building,1702,771,97,606,paper)
  function print(points,x,y,w,h) {
    face(signs,points)
    for(const [u,v] of [[0,1],[1,1],[1,0],[0,0]])
      signs.uv.push((x+u*w)/2048,1-(y+v*h)/1024)
  }
  function label(x,y,z,w,h,...rect) {
    print([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],...rect)
  }
  label(0,3.782,1.155,6.332,.943,16,12,2016,297)
  for(const s of [-1,1]){
    const x=s*3.227,a=-.15+s*1.291,b=-.15-s*1.291
    print([[x,3.377,a],[x,3.377,b],[x,4.18,b],[x,4.18,a]],14,333,878,262)
  }
  label(px-.025,1.355,.777,1.096,1.908,944,331,404,678)
  label(-2.759,1.905,.306,.614,.768,1381,333,278,340)
  label(0,2.743,-1.339,1.84,.464,1380,702,643,159)
  print([[-3.149,.005,1.157],[-1.255,.005,1.157],[-1.255,.005,.296],[-3.149,.005,.296]],14,619,855,380)

  const atlas=new T.CanvasTexture(canvas)
  atlas.colorSpace=T.SRGBColorSpace
  atlas.anisotropy=4
  const resources=[atlas]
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
    specular:0x9bbbc1,shininess:64,side:T.DoubleSide,depthWrite:false}),'Sliding glass doors')
  add(signs,new T.MeshBasicMaterial({map:atlas,toneMapped:false}),'Wayfinding · '+shop)
  root.userData.dispose=()=>{
    for(const resource of resources)resource.dispose()
    resources.length=0
    canvas.width=canvas.height=1
  }
  return root
}
