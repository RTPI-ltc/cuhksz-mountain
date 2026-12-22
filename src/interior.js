import * as T from 'three'
import {diner} from './diners.js'
import {makeStall} from './stalls.js'
import {clamp} from './courses.js'

// The interior is a separate, local metre-scale room. At most one room and
// one menu texture are resident. This also keeps the mountain out of its draw.
const themes={
  one:[0xa51e26,0xf7f5e9,0xe3e6df,0x565c58,0xf5b529],
  two:[0x38352f,0xc99157,0xbdbdb7,0xf8ecd7,0xd3a364],
  lake:[0xf8f5ec,0xe9c9a3,0xdbc6af,0x645f55,0xb67a46],
  wind:[0xb69468,0xe8d3b3,0xe6e1ce,0x845a49,0x80a784],
  muse:[0x9cc5bd,0xf6e8d1,0xcbc7b8,0xaea18a,0xe6ae23],
  shaw:[0xa36d49,0xe4c7a2,0xa9a7a1,0xc0ae98,0x855e43],
  music:[0x565369,0xf1cda3,0xcbc5c2,0x433847,0x964846],
  bistro:[0x4b473e,0xc4945f,0xb69d82,0x292e2c,0x8a653f],
  hotel:[0x84644f,0xfcf5e7,0xdad4cc,0xf3ebd8,0xb79671],
  hongkong:[0x367566,0xfaf3de,0x8e9184,0xfff3df,0xd3a247],
  fast:[0x393939,0xd9a368,0xc2bdb4,0x2e2e30,0xecb137],
  cafe:[0x816044,0xe3b17e,0xbeb7a5,0x443833,0x397260],
  tea:[0x668674,0xe4cbac,0xd7d9cb,0xf3ead9,0xa65e32],
  store:[0x407f78,0xdab98e,0xe5e3d7,0xfafbf9,0x82ac62]
}
function style(m){
  if(m.site==='student')return m.floor==='1F'?'one':'two'
  if(m.site==='conference')return m.index===9?'hongkong':'lake'
  return ({music:'music',wind:'wind',muse:'muse',shaw:'shaw',harmonia:'bistro',teaching:'hotel'})[m.site]||m.kind
}
const neighbours={
  one:['粤式烧腊','东方宫牛肉拉面','杨国福麻辣烫','手工早点','水吧饮品'],
  two:['铁板炒饭','韩式拌饭','干锅风味','长沙盖码饭'],
  lake:['红荔村','淮南风味','顺德干蒸','鲜焖三味','乐悠格'],
  wind:['精选热炒','特色粉面','东南亚风味','卤味水吧'],
  muse:['风味烧腊','云贵米线','现烤面包','笼仔面'],
  shaw:['手工水饺','西北面食','包点','自选小碗菜'],
  music:['铁板扒档','云涧小食','川渝水煮','潮味粉面'],
  fast:['麦当劳','乐凯撒'],hongkong:['港式饮品','点心'],
  bistro:['西式扒饭','意式披萨'],hotel:['Le Stelle','Pasta'],
  cafe:['COFFEE','BAKERY'],tea:['招牌饮品','取杯处'],store:['鲜食','饮品']
}
export function room(m){
  const theme=style(m),hall=['one','two','lake','wind','muse','shaw','music'].includes(theme)
  const [seat,top,tile,roof,accent]=themes[theme]
  const iron=0x323734,white=0xf7f2e5,light=0xfff8d9,green=0x40794d,oak=0xc78f5c
  const width=hall?23:theme==='fast'?17:13.6,depth=hall?19:15,H=hall?4.6:4.15
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.055,90)
  scene.background=new T.Color(0xcbe5f3)
  scene.add(new T.HemisphereLight(0xfffbf3,0xffedd7,1.86))
  const key=new T.DirectionalLight(0xfff4df,2.04)
  key.position.set(-6,9,5);scene.add(key)
  const fill=new T.DirectionalLight(0xf0faff,.83)
  fill.position.set(6,3,-4);scene.add(fill)
  const stall=makeStall('pickup',m.shop,m)
  scene.add(stall)
  const boxes=[],glowing=[],soft=[],rounds=new Map(),blocks=[]
  const box=(...args)=>boxes.push(args)
  const lit=(...args)=>glowing.push(args)
  const block=(x,z,w,d)=>blocks.push([x-w/2-.24,x+w/2+.24,z-d/2-.24,z+d/2+.24])
  function cylinder(x,y,z,r,h,c,n=12,ratio=1){
    const k=n+':'+ratio
    if(!rounds.has(k))rounds.set(k,{g:new T.CylinderGeometry(ratio,1,1,n),instances:[]})
    rounds.get(k).instances.push([x,y,z,r,h,r,c])
  }
  function shadow(x,z,w,d){soft.push([x,.008,z,w,1,d,0x322519])}
  function planter(x,z,k=1,y=0){
    cylinder(x,y+.29*k,z,.23*k,.58*k,0xfff7e7,10,1.25)
    cylinder(x,y+.59*k,z,.267*k,.02,0x493327)
    for(let j=0;j<11;j++){
      const a=2.4*j
      box(x+.185*k*Math.sin(a),y+k*(.77+j*.016),z+.185*k*Math.cos(a),.134*k,(.46+j*.039)*k,.066*k,
        [0x2a6039,0x548344,0x93b147,0x63863e][j%4],a,.75-j*.054)
    }
    if(!y)shadow(x,z,1.04*k,1.04*k)
  }
  // Label planes, all generated locally. Signs use only text, no brand marks.
  const prints=[]
  function sign(str,x,y,z,w,h,bg,fg='#fff8e5',yaw=0){
    const cv=document.createElement('canvas')
    cv.width=768;cv.height=Math.round(768*h/w)
    const g=cv.getContext('2d')
    g.fillStyle=bg;g.fillRect(0,0,768,cv.height);g.fillStyle=fg
    g.font='bold '+Math.floor(cv.height*.61)+'px "PingFang SC","Microsoft YaHei",sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText(str,384,cv.height*.53,695)
    const tex=new T.CanvasTexture(cv)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
    mesh.rotation.y=yaw;mesh.position.set(x,y,z);scene.add(mesh);prints.push(mesh)
  }
  // Back wall, porcelain floor, kick plates and a continuous bank of windows.
  box(0,-.08,depth/2-2,width,.157,depth,tile)
  for(let i=1;i<width;i++)box(i-width/2,0,depth/2-2,.009,.002,depth,0xa49884)
  for(let i=1;i<depth;i++)box(0,0,i-2,width,.002,.009,0xa49884)
  box(0,H+.085,depth/2-2,width,.16,depth,roof)
  box(0,H/2,-2.19,width,H,.18,white)
  box(0,H/2,depth-2,width,H,.16,white)
  for(const s of [-1,1]){
    const x=s*(width/2-.04),view=depth/2-2
    box(x,.32,view,.12,.64,depth,white)
    box(x,.08,view,.15,.155,depth,iron)
    box(x,H-.37,view,.13,.74,depth,accent)
    box(x,.69,view,.28,.095,depth,oak)
    box(x,H-1.15,view,.082,.077,depth,iron)
    for(let i=0;i<=depth;i+=1.57)box(x,H/2,-2+i,.115,H,.074,iron)
    for(let i=0;i<depth+8;i+=1.4){
      const height=1.6+Math.sin(i*1.35)*.9
      cylinder(x+s*4,.7,-5+i,.105,2.9,0x876947,7)
      cylinder(x+s*4,1.7,-5+i,1.4,height,0x79a56e,8,.54)
      cylinder(x+s*4,1.85+height*.4,-5+i,1,height*.8,0xa4c687,7,.23)
    }
    box(x+s*8,.25,view,1,1.4,depth*3,0x859f81)
    for(let j=0;j<3;j++){
      box(x-s*.14,H*.5,1.3+j*depth*.34,.43,H,.42,white)
      box(x-s*.14,.125,1.3+j*depth*.34,.45,.25,.45,accent)
    }
  }
  // Visible hall references include the hexagonal baffles, flared columns,
  // timber slats and restaurant booths in the campus dining gallery.
  if(theme==='one'){
    for(let j=0;j<11;j++)for(let i=-6;i<=6;i++){
      const x=i*1.88+(j%2)*.94,z=j*1.63-1
      cylinder(x,H-.126,z,1.036,.138,(i+j)%5===0?0xfff7d2:0xecece2,6)
      if((i+j)%4===0)lit(x,H-.21,z,.75,.023,.35,0xfffdf6)
    }
  }else if(['wind','lake','fast','muse'].includes(theme)){
    for(let i=0;i<width-.18;i+=.225)
      box(-width/2+i,H-.14,depth/2-2,.093,.21,depth,theme==='fast'?0x484849:theme==='wind'?0xd8b090:0xe1ddcd)
  }else{
    for(let x=-width*.4;x<width*.5;x+=3.6)
      box(x,H-.077,depth/2-2,.21,.153,depth,theme==='bistro'?iron:0xd5c9af)
  }
  for(let z=1.2;z<depth-2;z+=3.38){
    for(let x=-width*.37;x<width*.45;x+=width*.25){
      const pend=!hall&&theme!=='fast'&&theme!=='store'
      if(pend){
        cylinder(x,H-.47,z,.016,.94,iron,6)
        cylinder(x,H-.89,z,.29,.3,accent,12,.38)
        lit(x,H-1.055,z,.31,.04,.31,0xffeab8)
      }else{
        box(x,H-.268,z,1.72,.064,.385,0xc2bca8)
        lit(x,H-.307,z,1.63,.03,.302,0xfffdf7)
      }
    }
    if(theme==='music'){
      for(let i=0;i<5;i++)box(-2.4+i*.172,H-.26,z+.8,.106,.095,1.28,iron)
    }
  }
  // Other staffed counters in the same hall with warming pans, heat lamps and
  // a glass guard rail. Co-located businesses keep their actual neighbours.
  const signs=neighbours[theme].filter(n=>!m.shop.includes(n))
  for(const s of [-1,1])for(let col=0;col<(hall?2:1);col++){
    const w=(width/2-2.84)/(hall?2:1),x=s*(2.84+w*(col+.5))
    const name=signs[col+(s===1?(hall?2:1):0)]||'餐具回收'
    box(x,1.6,-1.69,w-.04,3.2,.48,0xa9967a)
    box(x,.52,-.23,w-.035,1.04,1.15,accent)
    box(x,.15,-.23,w-.015,.3,1.19,iron)
    const retail=['store','cafe','tea'].includes(theme)
    const quick=theme==='fast',service=retail||quick
    // A backlit drinks case, a bread shelf, stacked crockery or a kitchen
    // service hatch give the side counters a different depth from the till.
    box(x,1.85,-1.408,w-.34,1.35,.092,retail?0x385452:quick?0x383435:0x82908e)
    for(const h of [1.31,1.79,2.19]){
      box(x,h,-1.22,w-.32,.05,.37,service?0xbfb7a4:0xc9d1cb)
      lit(x,h-.04,-1.13,w-.48,.031,.1,0xffecc3)
      for(let k=0;k<10;k++){
        const a=x+w*.079*(k-4.5)
        if(retail){
          const c=[0xf4ebd1,0xf2c660,0x78aa99,0xc35f41,0xdca595][(Math.floor(k/2)+Math.round(h*5))%5]
          box(a,h+.157,-1.184,.19,.28,.191,c)
          box(a,h+.191,-1.078,.144,.073,.026,white)
          box(a+.04,h+.316,-1.182,.067,.045,.084,c)
        }else if(k%4===0||k%4===1){
          for(let l=0;l<3;l++)cylinder(a,h+.052+l*.054,-1.19,.121,.054,white,10,1.15)
        }else if(k%3===0){
          cylinder(a,h+.141,-1.184,.084,.24,0x8b3b28,9)
          cylinder(a,h+.283,-1.184,.061,.04,white,9)
        }
      }
    }
    if(service){
      box(x,.543,.406,w-.13,.824,.08,quick?0x4c4541:0x735241)
      box(x,1.05,-.122,w-.09,.079,1.178,white)
    }
    for(let i=-1.5;i<=1.5;i++){
      const a=x+i*w/4
      if(service){
        if(i<0){
          box(a,1.2,-.08,.073,.29,.17,iron)
          box(a,1.423,.031,.53,.391,.078,iron)
          box(a,1.423,.076,.472,.339,.018,0x376062)
          for(let j=-1;j<=1;j++)box(a-.03,1.423+j*.084,.09,.333,.032,.016,j?0xc6d7bf:0xfabe56)
        }else{
          for(let j=-1;j<=1;j++){
            cylinder(a+j*.19,1.26,0,.076,.344,j?0xa9583e:white,10,1.12)
            cylinder(a+j*.19,1.434,0,.095,.038,white,10)
          }
        }
      }else{
        box(a,1.108,-.1,w*.22,.125,.72,0xc3c9c6)
        box(a,1.171,-.1,w*.2,.083,.63,[0x66a436,0xc97032,0xe8bd58,0xad522c][i+1.5])
        for(let j=0;j<8;j++){
          cylinder(a+.3*Math.sin(j*7),1.241,-.11+.175*Math.cos(j*4),.087,.077,
             [0x94b954,0xcf8242,0xedd598,0xc26639][i+1.5],6,.55)
        }
        box(a,.909,.424,.432,.186,.053,white)
        box(a,.945,.452,.31,.028,.009,0x4e5858)
        box(a,.88,.452,.235,.02,.009,0x93433a)
      }
      cylinder(a,2.24,-.42,.21,.15,0xc48143,10,.48)
      cylinder(a,2.407,-.42,.017,.23,iron,6)
      lit(a,2.155,-.42,.27,.032,.27,0xffe8a4)
    }
    for(const k of [-1,1])box(x+k*(w/2-.096),1.79,.345,.055,1.56,.055,iron)
    box(x,1.52,.353,w-.12,.059,.063,0xd8edeb)
    box(x,2.975,-.4,w-.03,.91,2,0x393630)
    sign(name,x,2.98,.606,w-.23,.603,theme==='lake'?'#41585a':'#473931')
    lit(x,2.514,.29,w-.09,.041,.104,0xffe8bc)
  }
  for(const s of [-1,1]){
    planter(2.62*s,1.34,1.09);block(2.62*s,1.34,.76,.81)
    if(hall){
      const x=5.5*s,z=6.08
      cylinder(x,H/2,z,.36,H,theme==='muse'?accent:white,24)
      if(theme==='lake'||theme==='muse'){
        cylinder(x,H-.84,z,.37,1.16,theme==='muse'?accent:white,24,3.25)
        cylinder(x,H-.32,z,1.28,.13,white,24)
      }
      block(x,z,.94,.94)
    }
  }
  // Floor-specific landmarks: planters, glazed partitions and banquettes.
  if(theme==='one'||theme==='two'||theme==='wind'){
    for(const s of [-1,1]){
      const x=4.82*s
      const greenery=theme!=='two'
      const z=theme==='wind'?7.35:6.65
      const length=theme==='one'?6.93:5.76
      block(x,z,.527,length)
      box(x,.525,z,.462,1.05,length,accent)
      box(x,1.04,z,.499,.092,length+.05,greenery?0xdba46e:oak)
      if(greenery)for(let j=-5;j<=5;j++){
        planter(x,z+j*length/11,.43,1.08)
      }else{
        for(let j=0;j<24;j++)box(x,1.44,z-length/2+j*.24,.081,.8,.053,0xa97046)
        box(x,1.84,z,.13,.093,length,oak)
      }
    }
  }
  if(theme==='music'){
    for(const s of [-1,1]){
      const x=5.5*s
      for(let j=0;j<5;j++){
        cylinder(x,1.24+j*.063,6.08,.375,.019,iron,24)
        cylinder(x,1.73+j*.063,6.08,.375,.019,iron,24)
      }
      for(const k of [-1,0,1]){
        const h=1.32+.06*k
        box(x+.154*k,h,6.444,.083,.061,.033,iron)
        box(x+.154*k+.039,h+.098,6.444,.013,.21,.023,iron)
      }
    }
  }
  if(['cafe','store','tea'].includes(theme)){
    const groceries=theme==='store',books=m.shop==='内山书店'
    const x=4.89
    for(const s of [-1,1]){
      const z=5.84
      block(s*x,z,.69,5.4)
      box(s*x,1.02,z,.43,2.04,5.41,books?0x85502e:groceries?0x28444b:oak)
      for(let i=0;i<5;i++){
        const h=.295+i*.37
        box(s*x-s*.107,h,z,.551,.053,5.46,books?oak:white)
        for(let j=0;j<25;j++){
          const c=[0xdfbd6c,0xc56957,0x9ab573,0xefe0bc,0xf7f2ef,0x5f969c][(i+Math.floor(j/3))%6]
          const a=z-2.487+j*.207
          box(s*x-s*.267,h+.161,a,.155,.27,.166,c)
          box(s*x-s*.346,h+.172,a,.021,.06,.135,white)
        }
      }
      if(groceries){
        box(s*x,2.18,z,.57,.238,5.52,0x286c9b)
        lit(s*x-s*.304,2.23,z,.029,.043,5.52,0x90d35f)
      }
    }
  }
  // Actual 3D tables, chairs, trays and condiments with contact shadows.
  const booth=['hongkong','wind','bistro','tea'].includes(theme)
  const dining=['lake','hotel','hongkong'].includes(theme)
  function chair(x,z,facing){
    for(const t of [-1,1])for(const k of [-1,1])
      box(x+.183*t,.226,z+.177*k,.042,.45,.042,dining?oak:iron)
    box(x,.459,z,.483,.076,.455,seat)
    box(x,.694,z+facing*.201,.486,.427,.056,seat)
    box(x,.91,z+facing*.201,.426,.045,.056,seat)
  }
  for(const side of [-1,1]){
    for(let row=0;row<(hall?4:3);row++)for(let col=0;col<(hall?3:1);col++){
      if(theme==='store'&&row!==1)continue
      if(['tea','cafe'].includes(theme)&&row===0&&side===1)continue
      const x=side*((hall?3.21:3.29)+col*3.16)
      const z=4.47+row*(hall?3.25:3.05)+(theme==='two'&&side===1?.51:0)
      const wide=theme==='one'?2.33:1.77
      block(x,z,wide+.1,2.25);shadow(x,z,wide*1.85,3.27)
      if(dining&&col!==1){
        cylinder(x,.735,z,.87,.083,top,20);cylinder(x,.37,z,.083,.74,iron)
        cylinder(x,.039,z,.397,.035,iron)
      }else{
        box(x,.74,z,wide,.078,.881,top)
        for(const a of [-1,1])for(const b of [-1,1])
          box(x+.411*wide*a,.346,z+b*.351,.063,.7,.063,iron)
      }
      let occupied=false
      for(const t of [-1,1]){
        if(booth&&(col===0||col===2)&&t===side){
          box(x,.28,z+t*.73,1.875,.56,.56,seat)
          box(x,.62,z+t*.998,1.88,.97,.15,accent)
          box(x,.518,z+t*.69,1.898,.104,.51,0xe2b77f)
        }else for(const k of [-1,1]){
          const a=x+k*.429,b=z+t*(dining?.924:.75)
          chair(a,b,t)
          const seed=17*row+7*col+(side>0?2:1)+m.index
          if(!dining&&theme!=='store'&&k===side&&t===(seed%2?-1:1)&&(row===0||seed%3===0)){
            diner({box,cylinder},a,b,t,seed)
            occupied=true
          }
        }
      }
      if((row+col)%2===1){
        box(x,.867,z,.205,.181,.13,0xb2804e)
        box(x,.975,z,.135,.047,.032,white)
        cylinder(x+.247,.914,z,.052,.269,0x9c412c)
        cylinder(x+.247,1.07,z,.032,.051,0xe3d293)
      }else planter(x,z,.306,.791)
      if(!occupied&&(row+col*2+side)%3===0){
        box(x-.45,.794,z+.11,.49,.029,.347,0x725040)
        cylinder(x-.45,.855,z+.11,.081,.119,white,12,1.48)
        cylinder(x-.45,.92,z+.11,.109,.021,0xb87735)
      }
    }
    if(hall&&!dining&&!['wind','one','two'].includes(theme)){
      const x=side*(hall?7.4:5.49)
      box(x,.48,8.3,.62,.96,7.9,theme==='one'?0xf2be36:accent)
      block(x,8.3,.62,7.9)
      for(let i=0;i<11;i++)planter(x,4.7+i*.7,.53,.96)
    }
  }
  // A floor inlay leads to the collection point.
  const tone=theme==='one'?0xc49a58:0xb39261
  for(const t of [-1,1])box(t*1.41,.005,depth/2+.41,.036,.009,depth-5,tone)
  for(let j=0;j<3;j++)for(const s of [-1,1])
    box(.17*s,.008,4.87+j*.51,.44,.01,.063,tone,-.65*s)
  const label=m.from+'    /    '+m.shop
  sign(label,0,2.63,depth-2.09,5.97,.69,'#263b35','#f3dfb7',Math.PI)
  const batches=[]
  function batch(g,items,mat){
    if(!items.length)return
    const mesh=new T.InstancedMesh(g,mat,items.length)
    const obj=new T.Object3D(),color=new T.Color()
    items.forEach(([x,y,z,w,h,d,c,ry=0,rx=0],i)=>{
      obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(rx,ry,0,'YXZ')
      obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,color.setHex(c))
    })
    batches.push(mesh);scene.add(mesh)
  }
  batch(new T.BoxGeometry(),boxes,new T.MeshLambertMaterial())
  batch(new T.BoxGeometry(),glowing,new T.MeshBasicMaterial())
  for(const {g,instances} of rounds.values())batch(g,instances,new T.MeshLambertMaterial())
  const cv=document.createElement('canvas');cv.width=cv.height=64
  const ctx=cv.getContext('2d'),grad=ctx.createRadialGradient(32,32,3,32,32,32)
  grad.addColorStop(0,'#0008');grad.addColorStop(.68,'#0003');grad.addColorStop(1,'#0000')
  ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
  batch(new T.PlaneGeometry().rotateX(-Math.PI/2),soft,new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(cv),depthWrite:false,opacity:.68}))
  const start=hall?11.9:9.78
  const person={x:0,z:start,yaw:0,pitch:0,steps:0,auto:false}
  const clear=(x,z)=>Math.abs(x)<width*.5-.74&&z>=2.57&&z<depth-2.52&&!blocks.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)
  // Flood the free floor from the hatch on demand. A guided walk can
  // recover from a side aisle without crossing a table or column.
  let waypoints=[]
  function guide(){
    const v=person,step=.15,x0=v.x,z0=v.z
    const queue=[{x:0,z:0}],seen=new Set([0])
    waypoints=[]
    for(let i=0;i<queue.length;i++){
      const q=queue[i],x=x0+q.x*step,z=z0+q.z*step
      if(Math.abs(x)<.17&&z<3.41){
        for(let a=q;a.parent;a=a.parent)waypoints.push([x0+step*a.x,z0+step*a.z])
        break
      }
      for(const [dx,dz] of [[0,-1],[1,0],[-1,0],[0,1]]){
        const u=q.x+dx,w=q.z+dz,key=u*1024+w
        if(seen.has(key))continue
        seen.add(key)
        if(clear(x0+step*u,z0+step*w))queue.push({x:u,z:w,parent:q})
      }
    }
    v.auto=waypoints.length>0
  }
  const walk=(keys,dt)=>{
    const v=person
    let a=Number(!!keys.right)-Number(!!keys.left),b=Number(!!keys.gas)-Number(!!keys.brake)
    if(a||b)v.auto=false
    if(v.auto){
      v.yaw*=Math.exp(-dt*9);v.pitch*=Math.exp(-dt*9)
      let left=dt*3.45
      while(left>0&&waypoints.length){
        const [u,w]=waypoints.at(-1),d=Math.hypot(v.x-u,v.z-w)
        const f=Math.min(1,left/(d||1))
        v.x+=(u-v.x)*f;v.z+=(w-v.z)*f
        if(left>=d)waypoints.pop()
        left-=d
      }
      v.steps+=dt*3.45
      v.auto=waypoints.length>0
    }
    const y=v.yaw,dist=dt*3.45/Math.max(1,Math.hypot(a,b))
    const dx=(a*Math.cos(y)-b*Math.sin(y))*dist,dz=(-b*Math.cos(y)-a*Math.sin(y))*dist
    if(clear(v.x+dx,v.z))v.x+=dx
    if(clear(v.x,v.z+dz))v.z+=dz
    if(a||b)v.steps+=dist
    const remaining=Math.max(0,Math.hypot(v.x,v.z-2.57)-1.14)
    const near=!remaining
    if(near)v.auto=false
    return {near,remaining,progress:clamp(1-remaining/(start-3.71),0,1)}
  }
  function render(renderer){
    const v=person
    camera.aspect=innerWidth/innerHeight
    camera.fov=camera.aspect<1?82:63
    camera.position.set(v.x,1.65+.022*Math.sin(v.steps*4),v.z)
    camera.rotation.set(v.pitch+.038,v.yaw,0,'YXZ')
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }
  function dispose(){
    // The stall's solid body and its material are shared. Its text is per order.
    for(const ob of [...batches,...prints,stall.children[1]]){
      ob.geometry.dispose();ob.material.map?.dispose();ob.material.dispose()
      if(ob.isInstancedMesh)ob.dispose()
    }
    scene.clear()
  }
  return {walk,render,dispose,person,guide}
}
