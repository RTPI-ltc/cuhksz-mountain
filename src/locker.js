import * as T from 'three'

// One reusable bank of lockers. Each destination has its own nameplate.
let geometry
const shell = new T.MeshLambertMaterial({vertexColors:true})
// Keep local colour visible below the awning and in shaded campus courtyards.
shell.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight = mix(outgoingLight, diffuseColor.rgb, 0.28);\n#include <opaque_fragment>')
}
const fir=0x125342, pine=0x073c36, cream=0xfff2d2, peach=0xe99e58
const black=0x1d3332, teal=0x0c907e, sky=0x91dcd0
const tau=2*Math.PI

// Bake hard edges and flat colours at build time. Local +Z is the service side.
function build() {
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

export function makeLocker(name) {
  geometry??=build()
  const group=new T.Group(),body=new T.Mesh(geometry,shell)
  group.name='Dropoff · '+name
  body.name='locker'
  body.castShadow=true;body.receiveShadow=true
  const labels=lockerSigns(name)
  labels.name='Signs · '+name
  group.add(body,labels)
  return group
}
