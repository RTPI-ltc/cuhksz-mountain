import * as T from 'three'

const PI=Math.PI, up=new T.Vector3(0,1,0)
const vector=a=>new T.Vector3(...a)
const paint=new T.MeshPhongMaterial({
  vertexColors:true,shininess:32,specular:0x292625,emissive:0x080705
})

// Bake small sculpted pieces into one indexed mesh per moving part.
function batch() {
  const positions=[],normals=[],colors=[],indices=[]
  function add(g,c,at=[0,0,0],rot=[0,0,0],scale=[1,1,1]){
    const q=rot.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(...rot))
    g.applyMatrix4(new T.Matrix4().compose(vector(at),q,vector(scale)))
    const base=positions.length/3, tint=new T.Color(c)
    const {position,normal}=g.attributes
    for(let i=0;i<position.count;i++){
      positions.push(position.getX(i),position.getY(i),position.getZ(i))
      normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
      colors.push(tint.r,tint.g,tint.b)
    }
    for(const k of g.index.array)indices.push(k+base)
    g.dispose()
  }
  function ball(at,scale,c,rot,n=14){
    add(new T.SphereGeometry(1,n,Math.max(6,n/2|0)),c,at,rot,scale)
  }
  function tube(a,b,r,c,r2=r,n=10){
    const A=vector(a),B=vector(b),axis=B.clone().sub(A)
    const height=axis.length()
    add(new T.CylinderGeometry(r2,r,height,n),c,A.lerp(B,.5).toArray(),
      new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
  }
  function ring(at,r,t,c,rot,arc=2*PI,scale,n=28){
    add(new T.TorusGeometry(r,t,8,n,arc),c,at,rot,scale)
  }
  // Cross sections are [height, longitudinal centre, half-width, half-depth].
  function loft(sections,c,e=1,n=24,at,rot){
    const points=[],index=[],curve=t=>Math.sign(t)*Math.abs(t)**e
    for(let i=0;i<sections.length;i++){
      const [y,z,w,d]=sections[i]
      for(let k=0;k<n;k++){
        const a=2*PI*k/n
        points.push(w*curve(Math.cos(a)),y,z+d*curve(Math.sin(a)))
        const j=i*n+k,b=i*n+(k+1)%n
        if(i)index.push(j-n,j,b-n,j,b,b-n)
      }
    }
    const end=points.length/3-n
    for(let i=1;i<n-1;i++)index.push(0,i,i+1,end,end+i+1,end+i)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points,3))
    g.setIndex(index);g.computeVertexNormals()
    add(g,c,at,rot)
  }
  function soft(at,size,r,c,rot){
    const [w,h,d]=size.map(v=>v/2)
    const k=Math.min(r,w*.95,h*.95,d*.95)
    const n=k<.023?3:5
    const g=new T.BoxGeometry(2,2,2,n,n,n),p=g.attributes.position,normal=g.attributes.normal
    const widths=[w,h,d],pt=new T.Vector3(),core=new T.Vector3(),axis=new T.Vector3()
    const remap=(v,j)=>Math.sign(v)*(widths[j]-k+(Math.abs(v)-1/n)*n/(n-1)*k)
    for(let i=0;i<p.count;i++){
      pt.set(remap(p.getX(i),0),remap(p.getY(i),1),remap(p.getZ(i),2))
      core.set(T.MathUtils.clamp(pt.x,k-w,w-k),T.MathUtils.clamp(pt.y,k-h,h-k),T.MathUtils.clamp(pt.z,k-d,d-k))
      axis.copy(pt).sub(core).normalize()
      pt.copy(core).addScaledVector(axis,k)
      normal.setXYZ(i,axis.x,axis.y,axis.z);p.setXYZ(i,pt.x,pt.y,pt.z)
    }
    add(g,c,at,rot)
  }
  function finish(parent,name,material=paint){
    const geo=new T.BufferGeometry()
    for(const [key,data] of [['position',positions],['normal',normals],['color',colors]])
      geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
    geo.setIndex(indices)
    const obj=new T.Mesh(geo,material)
    obj.name=name
    parent.add(obj)
    return obj
  }
  return {ball,tube,ring,loft,soft,finish}
}

function canvasMap(size,draw){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=size
  draw(canvas.getContext('2d'))
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  return tex
}

// Original parcel stamp. All four faces share this one texture and draw call.
function stamp(parent){
  const map=canvasMap(768,g=>{
    const ink='#381748',sun='#ffbf42',cream='#fff7dd'
    const path=(d,c)=>{
      g.fillStyle=c;g.fill(new Path2D(d))
    }
    const circle=(x,y,r,c)=>{
      g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()
    }
    const stroke=(d,c,w)=>{
      g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.lineJoin='round'
      g.stroke(new Path2D(d))
    }
    g.beginPath();g.roundRect(4,4,760,760,75)
    g.clip()
    g.fillStyle=ink;g.fillRect(0,0,768,768)
    circle(385,274,198,'#ffad26')
    path('M0 341 L163 166 L314 356 L447 290 L597 127 L768 301 V505 H0Z','#744297')
    path('M0 404 L150 315 L251 373 L527 358 L630 271 L768 360 V502 H0Z','#ac72be')
    path('M0 450 Q148 411 299 454 T768 419 V768 H0Z',ink)
    for(let i=-1;i<=1;i++){
      const y=i===0?0:26
      g.save();g.translate(382+i*59,y)
      stroke('M0 140 C34 104 -32 94 6 48',ink,30)
      stroke('M0 140 C34 104 -32 94 6 48',cream,17)
      g.restore()
    }
    const rice='M205 381 Q206 336 306 198 Q380 108 457 198 Q562 327 565 385 Q566 451 492 455 Q388 468 277 455 Q205 451 205 381Z'
    path(rice,cream);stroke(rice,ink,22)
    path('M320 450 L321 402 Q322 382 344 382 H427 Q448 382 448 402 L449 449Z',ink)
    for(const i of [-1,1]){
      circle(384+i*67,298,17,ink)
      circle(384+i*101,338,18,'#f98458')
      stroke('M'+(384+i*204)+' 373 l'+(i*62)+' 0',cream,13)
      stroke('M'+(384+i*221)+' 405 l'+(i*86)+' 0',sun,13)
    }
    stroke('M349 322 Q384 363 419 322',ink,13)
    g.textAlign='center';g.textBaseline='middle'
    g.font='900 165px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
    g.fillStyle=cream;g.fillText('山间速递',384,598,678)
    stroke('M74 710 H285 M483 710 H694',sun,10)
    stroke('M331 715 L364 684 L392 710 L411 693 L440 715',sun,12)
  })
  const pos=[],uv=[],indices=[]
  function face(center,right,top){
    const i=pos.length/3
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      for(let j=0;j<3;j++)pos.push(center[j]+right[j]*(u-.5)+top[j]*(v-.5))
      uv.push(u,v)
    }
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  face([0,1.026,.917],[.427,0,0],[0,.331,0])
  for(const s of [-1,1])face([.322*s,1.031,.642],[0,0,-s*.323],[0,.299,0])
  face([0,1.289,.642],[.355,0,0],[0,0,-.344])
  const g=new T.BufferGeometry()
  g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const logo=new T.Mesh(g,new T.MeshBasicMaterial({map,alphaTest:.3}))
  logo.name='山间速递 · 蒸汽饭团'
  parent.add(logo)
}

function groundShade(root){
  const map=canvasMap(256,g=>{
    function oval(x,y,w,d,a){
      g.save();g.translate(x,y);g.scale(w,d)
      const fade=g.createRadialGradient(0,0,0,0,0,1)
      fade.addColorStop(0,'rgba(30,19,13,'+a+')')
      fade.addColorStop(.42,'rgba(28,23,17,'+a*.72+')')
      fade.addColorStop(1,'rgba(24,21,17,0)')
      g.fillStyle=fade;g.fillRect(-1,-1,2,2);g.restore()
    }
    oval(128,129,126,121,.39)
    oval(128,148,89,91,.2)
    for(const y of [67,189])oval(128,y,30,34,.85)
  })
  const s=new T.Mesh(new T.PlaneGeometry(1.44,2.3),new T.MeshBasicMaterial({
    map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3
  }))
  s.rotation.x=-PI/2;s.position.y=.015;s.name='Wheel contact'
  root.add(s)
}

export function makeRider(){
  const root=new T.Group(),bike=new T.Group(),fork=new T.Group()
  root.name='山间速递 · 校园骑手'
  root.add(bike);bike.add(fork)
  groundShade(root)
  const cream=0xfff0c9,coal=0x192829,rubber=0x1c2428
  const amber=0xffa30c,orange=0xe2640d,gold=0xffc63c,white=0xfff8e2
  const nickel=0x9bafad,boot=0xdad8be,pants=0x272337,hair=0x352422,skin=0xe69c63
  // The courier wears a purple shell with darker abrasion panels and silver tape.
  const shell=0x9134b0,yoke=0x6d2189,plum=0x432051,trim=0x331935
  const tape=0xe3edeb,piping=0xbb7bcf,stitch=0x572568
  const radius=.238,base=.55,both=[-1,1]
  fork.position.z=-base
  const rotateY=[0,PI/2,0]
  function wheel(parent,z){
    const b=batch()
    b.ring([0,0,0],.185,.053,rubber,rotateY,PI*2,[1,1,1.08],32)
    b.tube([-.038,0,0],[.038,0,0],.145,coal,.145,24)
    for(const s of both){
      b.ring([.042*s,0,0],.142,.011,nickel,rotateY)
      b.ring([.038*s,0,0],.181,.004,0x354243,rotateY)
      b.tube([.041*s,0,0],[.058*s,0,0],.073,nickel,.067,16)
      b.tube([.058*s,0,0],[.065*s,0,0],.052,plum)
      for(let i=0;i<6;i++){
        const a=PI*i/3
        b.tube([s*.045,.069*Math.cos(a),.069*Math.sin(a)],
          [s*.044,.135*Math.cos(a+.24),.135*Math.sin(a+.24)],.012,cream,.009,6)
      }
    }
    const mesh=b.finish(parent,z?'Rear hub motor':'Steering wheel')
    mesh.position.set(0,radius,z)
    return mesh
  }
  const front=wheel(fork,0),rear=wheel(bike,base)
  const b=batch()
  // Enamel rear fairing, two-tone saddle, floor pan and front leg shield.
  b.loft([[.32,.397,.112,.19],[.38,.415,.171,.289],[.51,.404,.202,.37],
    [.604,.39,.201,.414],[.666,.36,.168,.411],[.692,.34,.142,.395]],cream,.66)
  b.loft([[.353,.406,.152,.267],[.398,.412,.181,.318],[.426,.421,.19,.337]],plum,.71)
  b.soft([0,.314,-.097],[.398,.09,.78],.044,plum)
  b.soft([0,.358,-.114],[.405,.038,.695],.017,cream)
  b.soft([0,.378,-.118],[.378,.022,.667],.01,coal)
  b.loft([[.31,-.385,.151,.09],[.43,-.424,.201,.103],[.65,-.49,.216,.102],
    [.855,-.529,.179,.098],[.94,-.521,.116,.08]],cream,.73)
  b.loft([[.414,-.467,.075,.068],[.696,-.549,.086,.072],[.883,-.543,.06,.074]],plum,.89)
  b.loft([[.573,.185,.152,.203],[.65,.2,.178,.294],[.699,.211,.171,.319]],plum,.8)
  b.soft([0,.718,.211],[.361,.088,.628],.043,0x563a2e)
  b.soft([0,.757,.207],[.353,.04,.61],.019,0x754937)
  b.soft([0,.738,.639],[.528,.054,.515],.022,coal)
  for(const s of both){
    b.tube([s*.088,radius,.55],[s*.115,.355,.117],.047,coal,.055)
    b.tube([s*.197,.558,.411],[s*.216,.738,.76],.017,nickel)
    b.tube([s*.126,.522,.674],[s*.185,.72,.76],.018,nickel)
    b.soft([s*.202,.525,.355],[.018,.056,.284],.009,yoke)
    b.ball([s*.171,.605,.721],[.039,.029,.054],orange)
  }
  b.soft([0,.568,.786],[.269,.105,.055],.027,coal,[-.12,0,0])
  b.soft([0,.493,.789],[.157,.055,.024],.01,cream,[-.21,0,0])
  b.soft([0,.466,.78],[.172,.014,.039],.006,plum)
  // Thick insulated carrier. The top and side marks remain visible from above.
  b.soft([0,.792,.642],[.653,.073,.558],.036,plum)
  b.soft([0,1.017,.642],[.64,.408,.546],.043,shell)
  b.soft([0,1.203,.642],[.657,.032,.559],.015,plum)
  b.soft([0,1.251,.642],[.669,.073,.57],.036,yoke)
  for(const s of both){
    b.soft([s*.26,1.013,.913],[.032,.345,.018],.009,tape)
    b.soft([s*.262,1.187,.92],[.069,.085,.027],.012,plum)
    b.soft([s*.262,1.196,.937],[.046,.028,.011],.005,nickel)
    for(const z of [.425,.862])b.soft([s*.319,1.015,z],[.018,.326,.019],.008,tape)
    b.soft([s*.24,1.286,.642],[.025,.012,.407],.006,gold)
  }
  b.soft([0,.837,.913],[.548,.013,.009],.004,gold)
  for(const s of both)b.soft([s*.319,.837,.642],[.009,.013,.432],.004,gold)
  stamp(bike)
  // Seated hips, cuffed trousers, bent knees, sneakers and rain jacket.
  b.ball([0,.829,.114],[.172,.117,.179],pants)
  for(const s of both){
    const hip=[s*.098,.84,.114],knee=[s*.161,.763,-.214],ankle=[s*.15,.484,-.115]
    b.tube(hip,knee,.101,pants,.078)
    b.ball(knee,[.082,.083,.085],pants)
    b.tube(knee,ankle,.078,pants,.056)
    b.tube([s*.151,.519,-.126],ankle,.058,coal)
    b.soft([s*.149,.414,-.183],[.125,.047,.252],.022,cream)
    b.ball([s*.149,.455,-.184],[.062,.055,.123],boot)
    b.ball([s*.149,.471,-.115],[.06,.058,.066],white)
    b.tube([s*.208,.444,-.196],[s*.207,.477,-.136],.009,plum)
  }
  // Offset the piping along the shell rather than placing flat strips across a curved jacket.
  const seam=(path,color,r=.003)=>{
    for(let i=1;i<path.length;i++)b.tube(path[i-1],path[i],r,color,r,6)
  }
  b.loft([[.853,.101,.152,.128],[.882,.1,.179,.149],[.942,.088,.179,.15],
    [1.067,.066,.164,.138],[1.202,.026,.202,.142],[1.268,.018,.187,.126],
    [1.305,.014,.101,.089]],shell,.82)
  b.loft([[.882,.102,.179,.152],[.916,.094,.181,.153]],plum,.82)
  b.loft([[1.059,.067,.168,.142],[1.089,.059,.175,.144]],tape,.82)
  b.loft([[1.097,.057,.178,.144],[1.104,.055,.18,.145]],gold,.82)
  b.loft([[1.197,.027,.205,.145],[1.262,.018,.194,.133],[1.291,.015,.139,.099]],yoke,.82)
  b.loft([[1.194,.028,.204,.146],[1.201,.026,.206,.147]],piping,.82)
  b.tube([0,1.266,.016],[0,1.366,.012],.089,skin)
  b.ring([0,1.305,.016],.107,.031,plum,[PI/2,0,0])
  b.ring([0,1.32,.016],.132,.005,gold,[PI/2,0,0],PI*2,undefined,20)
  // Zip placket, pull tab, inset pocket openings, topstitching and back yoke.
  const zip=[[0,.886,-.052],[0,1.063,-.076],[0,1.206,-.121],[0,1.279,-.111]]
  seam(zip,plum,.009)
  seam(zip.map(([u,v,w])=>[u,v,w-.008]),nickel,.0025)
  b.soft([0,1.233,-.13],[.014,.043,.007],.003,gold,[.135,0,0])
  for(const s of both){
    seam([[.078*s,.955,-.052],[.104*s,.994,-.05],[.122*s,1.036,-.044]],stitch,.006)
    seam([[.072*s,.956,-.053],[.099*s,.996,-.051],[.118*s,1.036,-.045]],piping,.0025)
    seam([[.18*s,.918,.094],[.165*s,1.064,.066],[.201*s,1.197,.026]],stitch)
    seam([[.109*s,.924,.22],[.098*s,1.067,.188],[.125*s,1.194,.148]],stitch)
    seam([[.208*s,.825,-.212],[.228*s,.731,-.204],[.212*s,.551,-.143]],0x47415a)
    b.tube([s*.153,.545,-.134],[s*.152,.527,-.127],.063,tape,.061)
  }
  b.soft([.078,1.157,-.096],[.068,.019,.007],.003,gold,[.28,-.22,0])
  b.finish(bike,'Enamel scooter · courier · parcel box')
  // Steering assembly, with mirrors, grips, levers, instruments and headlamp.
  const f=batch()
  f.ring([0,radius,0],.267,.022,amber,[0,PI/2,0],PI,[1,1,3.65],22)
  f.tube([0,.857,0],[0,1.035,.035],.044,nickel)
  f.soft([0,1.024,.012],[.329,.179,.211],.085,plum)
  f.tube([0,1.02,-.067],[0,1.02,-.139],.1,cream,.095,24)
  f.ring([0,1.02,-.139],.082,.011,nickel)
  f.soft([0,1.095,.064],[.162,.044,.077],.021,coal,[-.31,0,0])
  f.soft([0,1.113,.069],[.12,.017,.059],.007,0x83debd,[-.31,0,0])
  const grips=[]
  for(const s of both){
    f.tube([s*.079,radius,0],[s*.086,.563,.029],.024,nickel)
    f.tube([s*.075,.235,0],[s*.086,.379,.013],.031,plum)
    f.tube([s*.077,.532,.03],[0,.77,.051],.034,coal)
    f.tube([s*.07,radius,0],[s*.104,radius,0],.027,cream)
    f.tube([s*.126,1.019,.031],[s*.339,1.043,.109],.015,nickel)
    f.tube([s*.224,1.031,.066],[s*.351,1.047,.115],.024,coal)
    f.tube([s*.218,1.019,.049],[s*.33,1.014,.049],.008,nickel)
    f.ball([s*.158,1.012,-.047],[.044,.031,.04],orange)
    f.tube([s*.193,1.027,.056],[s*.245,1.162,.024],.009,nickel)
    f.tube([s*.245,1.162,.024],[s*.356,1.218,.045],.01,coal)
    const tilt=[-.155,-s*.18,s*.145]
    f.ball([s*.363,1.223,.043],[.078,.051,.025],plum,tilt)
    f.ball([s*.361,1.226,.056],[.065,.039,.022],0xb7d7da,tilt)
    const hand=[s*.288,1.049,.09]
    f.ball(hand,[.049,.043,.057],plum,[0,s*.16,0])
    f.ball([s*.272,1.074,.08],[.042,.02,.034],yoke)
    grips.push(vector(hand))
  }
  f.finish(fork,'Handlebar · mirrors · gloves')
  const lamp=new T.Mesh(new T.SphereGeometry(1,18,10),new T.MeshBasicMaterial({color:0xfff6d7}))
  lamp.scale.set(.079,.079,.024);lamp.position.set(0,1.02,-.142)
  lamp.name='Headlamp';fork.add(lamp)
  const lights=batch()
  lights.soft([0,.574,.813],[.232,.066,.031],.015,0xffffff,[-.12,0,0])
  const brake=lights.finish(bike,'Stop light',new T.MeshBasicMaterial({color:0xfa412b}))
  const status=batch()
  status.soft([0,1.25,.929],[.164,.027,.014],.006,white)
  const indicator=status.finish(bike,'Parcel lock',new T.MeshBasicMaterial({color:0x32183f}))

  // The face sits inside an open helmet. Its centre stripe follows the shell.
  const head=batch()
  head.ball([0,.137,0],[.181,.181,.166],hair)
  head.ball([0,.121,-.045],[.156,.159,.154],skin)
  head.ball([0,.097,-.193],[.022,.023,.021],0xd98653)
  for(const s of both){
    head.ball([s*.067,.122,-.181],[.016,.024,.011],hair)
    head.ball([s*.07,.13,-.191],[.005,.006,.004],white)
    head.ball([s*.104,.077,-.147],[.027,.014,.009],0xdb7245,[0,-s*.67,0])
    head.ball([s*.157,.095,-.029],[.029,.041,.023],skin)
    head.tube([s*.044,.157,-.188],[s*.089,.163,-.169],.008,hair)
    head.tube([s*.174,.117,-.056],[s*.107,.019,-.09],.011,coal)
    head.ball([s*.165,.121,.033],[.042,.096,.094],plum)
    head.tube([s*.19,.137,.016],[s*.211,.137,.016],.048,yoke)
    head.tube([s*.209,.137,.016],[s*.214,.137,.016],.032,gold)
  }
  head.ring([0,.094,-.189],.034,.005,hair,[0,0,PI*1.23],PI*.54,[1,.72,1],10)
  head.ball([0,.18,.073],[.214,.164,.162],yoke)
  head.loft([[.17,.015,.221,.227],[.191,.015,.227,.23],[.239,.016,.222,.225],
    [.3,.015,.203,.212],[.36,.014,.156,.167],[.395,.014,.095,.104],
    [.41,.014,.029,.034]],shell,1,32)
  head.loft([[.159,.014,.218,.223],[.17,.014,.228,.235],[.192,.014,.229,.235]],plum,1,32)
  head.ball([0,.187,-.187],[.198,.021,.117],plum,[.096,0,0])
  head.ball([0,.203,-.182],[.2,.018,.118],gold,[.096,0,0])
  head.loft([[.193,.015,.025,.234],[.239,.016,.025,.229],[.3,.015,.025,.216],
    [.36,.014,.025,.171],[.395,.014,.025,.108],[.411,.014,.024,.034]],gold,.21,16)
  head.soft([0,.219,.244],[.143,.045,.022],.011,plum,[.09,0,0])
  for(let i=-1;i<=1;i++)head.soft([i*.039,.219,.256],[.021,.013,.004],.002,white,[0,0,-.37])
  for(const s of both)head.ball([s*.089,.392,.026],[.013,.013,.057],trim,[.05,0,-s*.48])
  const helmet=head.finish(bike,'Helmet · rider')
  helmet.position.set(0,1.335,-.014)

  // Two-link arms. The wrist targets are taken from the rotating handlebar.
  const arms=both.map((s,i)=>{
    const upper=batch(),lower=batch()
    upper.tube([0,.027,0],[0,.242,0],.078,shell,.066)
    upper.ball([0,0,0],[.087,.083,.087],yoke)
    upper.tube([0,.124,0],[0,.155,0],.077,tape,.075)
    upper.tube([0,.163,0],[0,.173,0],.074,gold,.073)
    upper.tube([s*.082,.018,0],[s*.072,.122,0],.003,piping,.003,6)
    upper.tube([s*.072,.177,0],[s*.065,.238,0],.003,stitch,.003,6)
    lower.ball([0,0,0],[.071,.072,.071],yoke)
    lower.tube([0,0,0],[0,.245,0],.07,shell,.046)
    lower.tube([s*.067,.032,0],[s*.052,.183,0],.003,piping,.003,6)
    lower.tube([0,.168,0],[0,.183,0],.056,tape,.054)
    lower.tube([0,.195,0],[0,.226,0],.053,yoke,.051)
    lower.tube([0,.221,0],[0,.256,0],.051,plum,.047)
    return {s,grip:grips[i],shoulder:new T.Vector3(.186*s,1.189,.034),
      upper:upper.finish(bike,'Shoulder'),lower:lower.finish(bike,'Sleeve')}
  })
  const hand=new T.Vector3(),joint=new T.Vector3(),axis=new T.Vector3(),bend=new T.Vector3()
  function segment(mesh,a,b,l){
    mesh.position.copy(a)
    axis.subVectors(b,a)
    mesh.scale.y=axis.length()/l
    mesh.quaternion.setFromUnitVectors(up,axis.normalize())
  }
  function reach({s,grip,shoulder,upper,lower}){
    hand.copy(grip).applyQuaternion(fork.quaternion).add(fork.position)
    axis.subVectors(hand,shoulder)
    const d=axis.length()
    axis.normalize()
    const elbowDistance=(d*d+.24**2-.26**2)/(2*d)
    const extension=Math.sqrt(Math.max(.0021,.24**2-elbowDistance**2))
    bend.set(s*.53,-1,.13)
    bend.addScaledVector(axis,-bend.dot(axis)).normalize()
    joint.copy(shoulder).addScaledVector(axis,elbowDistance).addScaledVector(bend,extension)
    segment(upper,shoulder,joint,.242)
    segment(lower,joint,hand,.256)
  }
  let phase=0,lean=0,turn=0,last=0,stopping=0,loaded=false
  function update(speed=0,steer=0,carrying=false,dt=1/60){
    dt=T.MathUtils.clamp(dt,0,.1)
    steer=T.MathUtils.clamp(steer,-1,1)
    const pace=Math.abs(speed)
    phase+=dt*(2.6+pace*1.7)
    turn=T.MathUtils.damp(turn,-steer*(.37-.185*Math.min(1,pace/8)),13,dt)
    lean=T.MathUtils.damp(lean,-steer*Math.min(.305,pace*.041),7.5,dt)
    bike.rotation.z=lean
    fork.rotation.y=turn
    front.rotation.x=rear.rotation.x=(rear.rotation.x-speed*dt/radius)%(2*PI)
    helmet.position.y=1.335+.004*Math.sin(phase)
    helmet.rotation.set(.038*Math.min(pace/6,1)+.017*Math.sin(phase*.63),turn*.62,-lean*.29)
    for(const arm of arms)reach(arm)
    stopping=last-pace>dt*1.5?.18:Math.max(0,stopping-dt)
    last=pace
    brake.material.color.setHex(stopping>0?0xff9473:0xea3320)
    if(loaded!==!!carrying){
      loaded=!!carrying
      indicator.material.color.setHex(loaded?0x68ffad:0x32183f)
    }
  }
  update()
  return {root,update}
}
