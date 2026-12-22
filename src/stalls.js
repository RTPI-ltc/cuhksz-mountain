import * as T from 'three'

// Two opaque batches per stop. All shops of one style share a single solid mesh.
// The lettering and menu are painted locally onto one small atlas per name.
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
function build(pickup,tea) {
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
    // Hardwood pushcart with four wheels, a framed counter and brass trim.
    for(const s of [-1,1])for(const t of [-1,1]){
      const x=s*1.32,z=t*.69
      disc(x,.28,z,.28,.15,black,20)
      disc(x,.28,z+.079*t,.205,.029,peach,18)
      disc(x,.28,z+.096*t,.161,.023,pine,16)
      for(let i=0;i<4;i++){
        const dx=.161*Math.cos(i*Math.PI/4),dy=.161*Math.sin(i*Math.PI/4)
        bar([x-dx,.28-dy,z+.111*t],[x+dx,.28+dy,z+.111*t],.026,peach)
      }
      disc(x,.28,z+.136*t,.058,.03,gold)
    }
    box(0,.713,0,3.52,.72,1.2,cedar,.06)
    box(0,.398,0,3.6,.122,1.25,pine)
    for(let i=0;i<17;i++)box((i-8)*.2,.735,.613,.186,.552,.045,[0xe29550,0xd98741,0xd27936][i%3])
    for(const s of [-1,1]){
      box(s*1.71,.74,0,.135,.65,1.29,fir)
      for(let i=0;i<4;i++)box(s*1.785,.532+i*.135,0,.032,.122,1.10,peach)
      for(const z of [-.674,.56]){
        box(s*1.687,1.801,z,.115,1.502,.128,fir)
        box(s*1.687,1.21,z,.143,.138,.149,gold)
        bar([s*1.687,2.1,z],[s*1.3,2.49,z],.061,peach)
      }
    }
    box(0,1.021,0,3.73,.151,1.64,pine,.04)
    box(0,1.105,0,3.78,.061,1.70,peach,.018)
    box(0,.728,.666,1.87,.47,.111,pine,.085)
    for(const s of [-1,1])disc(.85*s,.73,.727,.027,.023,gold,8)
    // Back counter with ingredient tins, cups, a menu and a potted herb.
    box(0,1.859,-.719,3.39,1.542,.117,fir)
    // Back panel: layered wooden hill silhouettes and an orange sunrise.
    disc(-.41,2.014,-.792,.321,.025,orange,24)
    const peak=(left,right,top,y0,y1,z,c)=>prism([[left,y0,z],[right,y0,z],[top,y1,z]],.017,c)
    peak(-1.58,.63,-.59,1.34,1.974,-.813,0x70a17b)
    peak(-.82,1.57,.55,1.34,2.246,-.834,teal)
    peak(-.2,1.54,1.04,1.34,1.9,-.856,0x9fbb73)
    for(let i=0;i<2;i++)box(0,1.23+i*.067,-.798,2.71-i*.57,.025,.032,gold)
    for(let i=0;i<10;i++)box((i-4.5)*.325,1.883,-.649,.306,1.44,.024,0x195b4c)
    for(const y of [1.4,1.91]){
      box(-.53,y,-.487,2.04,.075,.372,cedar)
      box(-.53,y+.013,-.288,2.065,.045,.032,peach)
      for(let i=0;i<6;i++){
        const x=-1.38+i*.313,h=.214+((i+(y>1.6?2:0))%3)*.043
        pot(x,y+.04,-.483,.103,.103,h,[cream,0xd8893e,0x8dad69,0xe0c47a][i%4])
        pot(x,y+.04+h,-.483,.11,.11,.042,y<1.6?paper:peach)
        box(x,y+.04+h*.54,-.38,.108,.077,.014,i%2?pine:rust)
      }
    }
    box(1.043,1.832,-.587,.94,1.204,.133,peach,.034)
    box(1.043,1.832,-.514,.879,1.133,.022,black)
    herbs(-1.411,1.14,.263,.146)
    // Enamel pendant lamps and warm glass bulbs.
    for(const x of [-1.18,-.42,.343]){
      const y=x===-.42?2.08:1.99
      pot(x,y+.174,.237,.013,.013,2.506-y-.174,black,6)
      pot(x,y+.176,.237,.069,.069,.089,gold)
      pot(x,y+.01,.237,.203,.072,.172,orange,12)
      pot(x,y,.237,.211,.211,.031,cream,12)
      pot(x,y-.089,.237,.043,.086,.096,0xffe494)
    }
    // Paper bags, a folded top, raised handles and a circular seal.
    for(const [x,z,h] of [[.732,.418,.442],[1.183,.242,.535]]){
      box(x,1.14+h/2,z,.389,h,.27,0xf2b86d,.02)
      box(x,1.14+h-.023,z,.409,.072,.299,peach)
      for(const t of [-1,1]){
        for(const s of [-1,1])box(x+s*.089,1.182+h,z+t*.08,.023,.157,.017,cedar)
        box(x,1.251+h,z+t*.08,.192,.023,.023,cedar)
      }
      disc(x,1.13+h*.53,z+.14,.097,.019,pine)
      box(x,1.125+h*.53,z+.154,.112,.042,.011,cream,.014)
    }
    // Tea stalls have sealed cups. Kitchens have ceramic bowls and egg halves.
    for(let i=0;i<3;i++){
      const x=-.873+i*.513,z=.48+(i%2)*-.1
      if(tea){
        pot(x,1.14,z,.116,.15,.354,[0xe3933e,0x82b267,0xe27f53][i])
        pot(x,1.23,z,.133,.145,.158,cream)
        pot(x,1.485,z,.158,.158,.036,paper)
        bar([x,1.49,z],[x+.026,1.695,z],.025,pine)
        disc(x,1.307,z+.14,.051,.017,teal)
      }else{
        pot(x,1.14,z,.107,.218,.169,paper,12)
        pot(x,1.288,z,.226,.226,.032,i%2?fir:orange,12)
        pot(x,1.319,z,.2,.15,.044,0xf4b24f)
        pot(x-.028,1.357,z+.055,.094,.074,.035,paper)
        pot(x-.028,1.392,z+.055,.044,.036,.018,orange)
        for(let j=0;j<4;j++)box(x-.113+.069*j,1.365,z-.095,.054,.056,.045,j%2?0x66a442:rust)
        for(let j=0;j<2;j++)bar([x+.039*j,1.332,z-.08],[x+.157+.053*j,1.61,z-.136],.017,cedar)
      }
    }
    // Sloped fabric panels with a separate curved valance for each stripe.
    box(0,2.499,-.08,3.65,.084,1.59,pine)
    const w=4.14/15
    for(let i=0;i<15;i++){
      const x=-2.07+w*i,c=i%2?cream:i%4?0xff9b30:orange
      const front=[[x,2.48,1.05],[x,2.385,1.05]]
      for(let j=1;j<=8;j++)front.push([x+w*(.5-.5*Math.cos(j*Math.PI/8)),2.385-.109*Math.sin(j*Math.PI/8),1.05])
      front.push([x+w,2.48,1.05])
      prism(front,.048,c)
      const roof=(u,v)=>[x+u,2.48+.421*v,1.05-2.023*v]
      face([roof(0,0),roof(w,0),roof(w,1),roof(0,1)],c)
      face([roof(0,1),roof(w,1),roof(w,0),roof(0,0)],c)
    }
    for(const x of [-2.059,2.059])bar([x,2.458,1.035],[x,2.879,-.979],.045,cream)
    box(0,2.858,-.974,4.14,.084,.06,orange)
    for(const x of [-1.02,1.02])box(x,2.882,-.16,.099,.617,.074,pine)
    box(0,3.163,-.16,3.348,.771,.176,gold,.116)
    box(0,3.163,-.16,3.275,.704,.194,pine,.081)
    herbs(-1.929,.003,.621,.206)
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

// Atlas contains a double-sided sign, the order panel, and either a menu
// or locker numbers. Opaque planes avoid alpha sorting on slower devices.
function printwork(pickup,name,tea) {
  const cv=document.createElement('canvas')
  cv.width=1024;cv.height=512
  const ctx=cv.getContext('2d'),positions=[],uv=[],indices=[]
  const paper='#fff4d8', green='#0b4237', mint='#50d7bd', gold='#ffc352'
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
  rect(0,0,1024,182,pickup?green:'#097e6d')
  if(pickup){
    for(const x of [92,932]){
      dot(x,90,62,gold)
      if(tea){
        rect(x-28,70,55,55,green);rect(x-34,60,69,10,green)
        rect(x+6,42,8,21,green)
        for(let j=-1;j<=1;j++)dot(x+j*15,112,5,gold)
      }else{
        ctx.fillStyle=green;ctx.beginPath();ctx.arc(x,85,42,0,Math.PI);ctx.fill()
        rect(x-23,123,46,7,green)
        for(let j=-1;j<=1;j++)rect(x+j*17,49+8*Math.abs(j),7,25-8*Math.abs(j),green)
      }
    }
    label(name,512,96,138,672)
    rect(0,194,260,312,'#143c35')
    label('今日推荐',130,235,39,207,gold)
    rect(24,271,212,3,paper)
    const menu=tea?['金桔柠檬','桂花乌龙','抹茶鲜奶']:['香菇鸡饭','番茄鸡蛋','鲜蔬拌面']
    menu.forEach((item,i)=>{
      dot(29,317+i*61,6,gold)
      label(item,119,317+i*61,28,149)
      label(String((tea?9:16)-2*i),211,317+i*61,27,41,gold)
    })
    label('取 餐 口',615,304,83,420)
    rect(361,367,508,6,gold)
    place(0,3.162,-.056,3.13,.572,0,0,1024,182)
    place(0,3.162,-.264,3.13,.572,0,0,1024,182,true)
    place(1.043,1.832,-.498,.846,1.067,0,194,260,312)
    place(0,.726,.729,1.517,.379,295,232,640,160)
  }else{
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
  }
  const map=new T.CanvasTexture(cv)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  return new T.Mesh(g,new T.MeshBasicMaterial({map,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
}

export function makeStall(type,name) {
  const pickup=type==='pickup',tea=pickup && /茶|饮|咖啡|果汁/.test(name)
  const style=pickup?(tea?'tea':'kitchen'):'locker'
  if(!bodies.has(style))bodies.set(style,build(pickup,tea))
  const group=new T.Group(),body=new T.Mesh(bodies.get(style),shell)
  group.name=type+' · '+name
  body.name=style
  body.castShadow=true;body.receiveShadow=true
  const labels=printwork(pickup,name,tea)
  labels.name='Signs · '+name
  group.add(body,labels)
  return group
}
