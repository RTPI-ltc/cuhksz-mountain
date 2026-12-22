import * as T from 'three'
import {diner} from './diners.js'
import {makeStall} from './stalls.js'
import {orders} from './dining.js'

// Local dining halls are mounted directly behind the doors of the walkable lobby.
const themes={
  one:[0xa51e26,0xf7f5e9,0xe3e6df,0x333b3c,0xccad78],
  two:[0xefd349,0xe4ca81,0xe6dbc6,0x423a28,0xd3a364],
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
  if(m.site==='conference')return 'lake'
  return ({music:'music',wind:'wind',muse:'muse',shaw:'shaw',harmonia:'bistro',teaching:'hotel'})[m.site]||m.kind
}
const neighbours={
  one:['粤式烧腊','东方宫牛肉拉面','杨国福麻辣烫','手工早点','水吧饮品'],
  two:['铁板炒饭','韩式拌饭','干锅风味','长沙盖码饭'],
  lake:['红荔村','淮南风味','顺德干蒸','鲜焖三味','乐悠格'],
  wind:['精选热炒','云吞面','南洋小筑','卤味水吧'],
  muse:['风味烧腊','云贵米线','现烤面包','笼仔面'],
  shaw:['手工水饺','西北面食','包点','自选小碗菜'],
  music:['铁板扒档','云涧小食','川渝水煮','潮味粉面'],
  fast:['麦当劳','乐凯撒'],hongkong:['港式饮品','点心'],
  bistro:['西式扒饭','意式披萨'],hotel:['Le Stelle','Pasta'],
  cafe:['COFFEE','BAKERY'],tea:['招牌饮品','取杯处'],store:['鲜食','饮品']
}
// Positions remain fixed across orders. The central bay in each hall has
// space for the main counter; neighbouring bays are numbered from the centre.
const bays={
  0:0,12:1,13:-1,1:0,2:0,9:3,14:-3,15:-2,16:-1,17:1,18:2,
  10:0,11:1,23:0,24:-1
}
const display={0:'粤式烧腊',1:'老长沙盖码饭',2:'手工水饺',3:'精选热炒',4:'现包水饺',5:'云贵米线',6:'意式披萨',7:'潮味粉面'}
export const stallName=m=>display[m.index]||m.shop
export function room(m,active=true){
  const theme=style(m),hall=['one','two','lake','wind','muse','shaw','music'].includes(theme)
  const [seat,top,tile,roof,accent]=themes[theme]
  const iron=0x323734,white=0xf7f2e5,light=0xfff8d9,green=0x40794d,oak=0xc78f5c
  const rows=m.site==='conference'?3:hall?2:1
  const bar=m.site==='txd'
  const width=m.site==='conference'?40:hall?28:18,depth=bar?11:hall?19:15,H=hall?4.6:4.15
  const scene=new T.Group()
  const student=theme==='one'||theme==='two'
  const pitch=5.68,pickX=theme==='two'?-11.2:(bays[m.index]||0)*pitch
  const shared=orders.filter(o=>o.site===m.site&&o.floor===m.floor)
  const stall=student||bar?null:makeStall('pickup',stallName(m),{...m,shop:stallName(m)})
  if(stall){stall.position.x=pickX;scene.add(stall)}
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
  // The door threshold is shared with the floor landing, not a back wall.
  for(const s of [-1,1]){
    const x=s*(width/2-.04),view=depth/2-2
    box(x,.32,view,.12,.64,depth,white)
    box(x,.08,view,.15,.155,depth,iron)
    box(x,H-.37,view,.13,.74,depth,accent)
    box(x,.69,view,.28,.095,depth,oak)
    box(x,H-1.15,view,.082,.077,depth,iron)
    for(let i=0;i<=depth;i+=1.57)box(x,H/2,-2+i,.115,H,.074,iron)
    box(x,H/2,view,.07,H,depth,0x839da2)
    for(let i=0;i<depth-.8;i+=1.57){
      box(x-s*.042,H*.51,-1.22+i,.02,H*.42,1.39,i%3<1?0x87a8af:0x9fb5ae)
    }
    for(let j=0;j<3;j++){
      box(x-s*.14,H*.5,1.3+j*depth*.34,.43,H,.42,white)
      box(x-s*.14,.125,1.3+j*depth*.34,.45,.25,.45,accent)
    }
  }
  // Visible hall references include the hexagonal baffles, flared columns,
  // timber slats and restaurant booths in the campus dining gallery.
  if(bar){
    symposium({box,lit,sign,cylinder,planter,block,shadow})
  }else if(student){
    studentHall({one:theme==='one',box,lit,sign,cylinder,block,shadow,planter,pickX,active,H})
  }else if(theme==='muse'){
    for(let z=2;z<17;z+=3.5){
      box(0,H-.214,z,27.8,.42,.25,0xe1dfce)
      for(const x of [-10,-5,0,5,10]){
        cylinder(x,H-.567,z,.023,.745,iron,8)
        for(let i=-4;i<=4;i++)
          cylinder(x,H-.967+i*.058,z,Math.sqrt(.079-i*i*.00335),.061,0xfffbe1,12)
      }
    }
    for(let i=-1;i<=1;i++)box(i*8,H-.31,7.48,.269,.37,18.9,0xeee8d7)
  }else if(['wind','lake','fast'].includes(theme)){
    for(let i=0;i<width-.18;i+=.225)
      box(-width/2+i,H-.14,depth/2-2,.093,.21,depth,theme==='fast'?0x484849:theme==='wind'?0xd8b090:0xe1ddcd)
  }else{
    for(let x=-width*.4;x<width*.5;x+=3.6)
      box(x,H-.077,depth/2-2,.21,.153,depth,theme==='bistro'?iron:0xd5c9af)
  }
  if(!student&&!bar)for(let z=1.2;z<depth-2;z+=3.38){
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
  const named=new Map(shared.map(o=>[bays[o.index]||0,stallName(o)]))
  const signs=neighbours[theme].filter(n=>![...named.values()].some(k=>n.includes(k)||k.includes(n)))
  if(!student&&!bar)for(let slot=-rows;slot<=rows;slot++){
    if(slot===(bays[m.index]||0))continue
    const w=pitch,x=slot*pitch
    const name=named.get(slot)||signs.shift()||'餐具回收'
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
    box(x,2.975,-.4,w-.03,.91,2,theme==='wind'?0xc9834b:0x393630)
    if(theme==='wind')for(let k=-16;k<=16;k++)box(x+k*.156,2.57,.624,.135,.207,.051,0x688750)
    sign(name,x,2.98,.606,w-.23,.603,theme==='lake'?'#41585a':'#473931')
    lit(x,2.514,.29,w-.09,.041,.104,0xffe8bc)
  }
  if(!student)for(const s of [-1,1]){
    planter(2.62*s+pickX,1.34,1.09);block(2.62*s+pickX,1.34,.76,.81)
    if(hall){
      const x=5.5*s,z=6.08
      cylinder(x,H/2,z,.36,H,theme==='muse'?accent:white,24)
      if(theme==='lake'){
        cylinder(x,H-.84,z,.37,1.16,theme==='muse'?accent:white,24,3.25)
        cylinder(x,H-.32,z,1.28,.13,white,24)
      }
      block(x,z,.94,.94)
    }
  }
  // Floor-specific landmarks: planters, glazed partitions and banquettes.
  if(theme==='wind'){
    for(const s of [-1,1]){
      const x=4.82*s
      const z=7.35
      const length=5.76
      block(x,z,.527,length)
      box(x,.525,z,.462,1.05,length,accent)
      box(x,1.04,z,.499,.092,length+.05,0xdba46e)
      for(let j=-5;j<=5;j++)planter(x,z+j*length/11,.43,1.08)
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
  if(!bar&&['cafe','store','tea'].includes(theme)){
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
    const color=theme==='muse'?[0xf7efdc,0x304580,0x87ac53,0xda8842,0x263332][Math.abs(Math.floor(13*x+7*z))%5]:seat
    box(x,.459,z,.483,.076,.455,color)
    box(x,.694,z+facing*.201,.486,.427,.056,color)
    box(x,.91,z+facing*.201,.426,.045,.056,color)
  }
  if(!student&&!bar)for(const side of [-1,1]){
    for(let row=0;row<(hall?4:3);row++)for(let col=0;col<(hall?3:1);col++){
      if(theme==='store'&&row!==1)continue
      if(['tea','cafe'].includes(theme)&&row===0&&side===1)continue
      const x=side*((hall?3.21:3.29)+col*3.16)
      const z=4.47+row*(hall?3.25:3.05)
      const wide=1.77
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
  if(active){
    for(let j=0;j<3;j++)for(const s of [-1,1])
      box(.17*s,.008,4.87+j*.51,.44,.01,.063,tone,-.65*s)
    const side=Math.sign(pickX)
    for(let i=0;i<Math.abs(pickX)-.75;i+=1.45)for(const k of [-1,1])
      box(side*(.61+i),.008,2.55+k*.134,.39,.01,.064,tone,side*.65*k)
  }
  sign('出 口   EXIT',0,2.98,depth-2.105,2.18,.4,'#16613f','#ffffff',Math.PI)
  // A continuous directional strip over the service line.
  const title=active?'取餐  ·  '+stallName(m):m.shop
  if(!student&&!bar)sign(title,pickX,3.97,.37,4.94,.5,active?'#653686':'#484d46')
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
  scene.name=m.from+' · 餐厅'
  function dispose(){
    // The stall's solid body and its material are shared. Its text is per order.
    for(const ob of [...batches,...prints,...(stall?[stall.children[1]]:[])]){
      ob.geometry.dispose();ob.material.map?.dispose();ob.material.dispose()
      if(ob.isInstancedMesh)ob.dispose()
    }
    scene.clear()
  }
  return {root:scene,blocks,width,depth,pickX,dispose}
}

// The student-centre floors have continuous counters. Food stalls share
// their work surface, ticket screens and queue lanes, including the pickup.
function studentHall({one,box,lit,sign,cylinder,block,shadow,planter,pickX,active,H}){
  const ink=0x292e2d,cream=0xf9f7ee,steel=0x9baba9,brass=0xc59b58
  const frame=one?0xc99c64:0xeee6d6,base=one?0xc2ded3:0xc6a278
  const width=one?5.68:4.48
  const names=one?['手工早点','东方宫牛肉拉面','粤式烧腊','杨国福麻辣烫','水吧饮品']:
    ['老长沙盖码饭','黄焖水煮系列','牛肉饭','三及第','哥们铁板饭串烧','粉面担当']
  const en=one?['BREAKFAST','BEEF NOODLES','CANTONESE ROASTS','SPICY HOT POT','DRINKS']:
    ['DONBURI','BRAISED DISHES','BEEF RICE','SAN JI DI SOUP','IRON PLATE GOURMET CORNER','NOODLES']
  const mint=0xbce3d7,red=0xad1e30
  // A light drop ceiling over the line gives way to suspended hexagons
  // downstairs and a timber ceiling with recessed strips upstairs.
  box(0,H-.17,.97,27.9,.32,5.94,one?0xe7ede9:0xeee6d5)
  for(let x=-12;x<=12;x+=2){
    lit(x,H-.341,2.26,one?.62:.19,.023,one?1.32:.19,0xfffcf3)
    if(one){
      box(x,H-.375,.774,1.996,.036,.042,ink)
      cylinder(x,H-.477,.774,.067,.156,cream)
      lit(x,H-.559,.774,.101,.012,.101,0xfff8df)
    }
  }
  if(one){
    for(let j=0;j<9;j++)for(let i=-7;i<=7;i++){
      const x=i*1.778+(j%2?.878:0),z=4.89+j*1.397
      cylinder(x,H-.287,z,.899,.148,(i+2*j)%4?0xe1e6e5:0xfffef7,6)
      if((i+2*j)%4===0){
        // Three overlapping luminous panels approximate a recessed hexagon.
        for(let a=0;a<3;a++)lit(x,H-.369,z,1.47,.017,.851,0xfffffc,a*Math.PI/3)
      }
    }
  }else{
    for(let i=-66;i<=66;i++)box(i*.207,H-.116,10.47,.111,.236,13.03,0xd5b36c)
    for(let x=-12;x<=12;x+=3)for(const z of [5.69,9.22,12.75,15.72])
      lit(x,H-.251,z,.082,.03,2.14,0xfff8e8)
  }
  // Queue barriers stop well short of the transverse walking aisle at z=2.65.
  function post(x,z){
    cylinder(x,.034,z,.159,.067,ink)
    cylinder(x,.52,z,.026,.956,ink,8)
    cylinder(x,.981,z,.052,.124,ink,8)
  }
  for(let i=0;i<names.length;i++){
    const x=(i-(names.length-1)/2)*width,w=one?5.6:width
    const selected=active&&Math.abs(x-pickX)<.02
    box(x,1.435,-1.747,w,2.87,.312,0xd4dcd8)
    box(x,.508,-.273,w,1.016,1.521,base)
    box(x,.066,-.218,w,.132,1.56,ink)
    box(x,1.009,-.237,w,.103,1.603,cream)
    if(one){
      for(const s of [-1,1]){
        lit(x+s*1.57,.542,.506,2.405,.037,.024,0xf5fff8)
        lit(x+s*.179,.566,.51,.322,.037,.021,0xf5fff8)
      }
    }else{
      box(x,.53,.491,w-.15,.504,.046,0xab845c)
      box(x,.532,.521,w-.212,.435,.022,0xe7c89d)
      lit(x,.724,.545,w-.242,.032,.022,0xffe2a6)
    }
    // Glazed kitchen hatch with warmers and small terminals beneath the menu.
    for(const side of [-1,1]){
      const cx=x+side*w*.246
      box(cx,1.082,-.108,w*.405,.086,.76,steel)
      for(let k=-1;k<=1;k++){
        const ax=cx+k*w*.129
        box(ax,1.121,-.079,w*.113,.067,.674,0xbcc5bd)
        for(let j=-1;j<=1;j++)cylinder(ax+.066*Math.sin(i+k+j),1.182,-.105+j*.164,.141,.081,
          [0x6ba042,0xe8b545,0xb84b2d,0xe39242][(k+i+j+6)%4],7,.74)
      }
      box(cx,1.864,.19,.048,1.693,.056,frame)
      box(cx,2.163,-1.465,w*.449,.102,.22,steel)
      for(let j=-1;j<=1;j++)cylinder(cx+j*.22,2.281,-1.356,.081,.189,j?cream:0x814532)
      if(one){
        cylinder(cx-.437,2.119,-.538,.022,.96,ink,6)
        cylinder(cx-.437,1.719,-.538,.208,.198,i%2?0x834237:0x3f5361,10,.42)
        lit(cx-.437,1.613,-.538,.256,.023,.244,0xffe498)
      }
      const mx=x+side*(one?.89:1.05)
      box(mx,2.788,.491,.938,.556,.102,ink)
      box(mx,3.144,.375,.045,.49,.049,ink)
      const menu=one?'#edf3e9':'#ebe3ca'
      sign(names[i],mx,2.882,.549,.853,.237,menu,'#25383d')
      sign(side<0?'堂食    小份    大份':'校园卡    移动支付',mx,2.669,.549,.853,.177,menu,'#8c4137')
    }
    box(x,1.793,.211,w,.058,.069,frame)
    box(x-w/2+.04,1.923,.169,.083,1.734,.089,frame)
    box(x,3.334,-.593,w,1.154,1.883,one?0xe0e8e6:0xa98764)
    box(x,3.976,-.532,w,.459,1.933,one?0xe9eeeb:0xe9ddbb)
    box(x,3.215,.451,w,.064,.086,brass)
    box(x,4.122,.452,w,.078,.091,brass)
    sign(names[i],x,3.799,.481,w-.016,.532,one?'#b1c2b5':'#e6debf',one?'#143f34':'#293556')
    sign(en[i],x,3.402,.481,w-.016,.268,one?'#b1c2b5':'#e6debf',one?'#234739':'#293556')
    // Front ticket terminal and tray stack.
    box(x+.79,1.125,.426,.342,.147,.266,ink)
    box(x+.79,1.30,.432,.42,.248,.065,ink)
    lit(x+.79,1.307,.471,.37,.17,.018,0xb8e2cf)
    for(let j=0;j<6;j++)box(x-1.036,1.084+j*.039,.24,.538,.028,.435,one?0x82c63c:0xe0ddd0)
    for(const side of [-1,1]){
      const p=x+side*.909,q=x+side*(w*.5-.355)
      post(p,1.704);post(q,1.704);post(q,.791)
      box((p+q)/2,.925,1.704,Math.abs(p-q),.079,.02,one&&side<0?ink:red)
      box(q,.925,1.247,.022,.079,.91,red)
      block((p+q)/2,1.229,Math.abs(p-q)+.31,1.223)
    }
    // Staff stand in the recess between the hotplates and the back wall.
    if(i%2===0||selected){
      const u=x+(i%3?.29:-.26),z=-1.051,apron=one?0x344a46:0x503f34
      box(u,1.219,z,.437,.649,.255,cream)
      box(u,1.174,z+.133,.356,.503,.038,apron)
      cylinder(u,1.651,z,.145,.283,0xe0ac88,10)
      cylinder(u,1.832,z,.177,.131,cream,10,1.065)
      box(u,1.612,z+.135,.251,.131,.057,0xc8e1df)
      for(const s of [-1,1]){
        box(u+s*.066,1.702,z+.135,.027,.031,.018,ink)
        box(u+s*.134,1.469,z+.136,.031,.154,.028,apron)
        box(u+s*.264,1.366,z+.057,.139,.324,.164,cream,0,-.36)
        box(u+s*.254,1.226,z+.245,.109,.102,.304,0xd5ac92)
        box(u+s*.254,1.246,z+.437,.121,.112,.135,0xbadcd9)
      }
    }
    if(selected){
      const board=x+1.301
      box(board,1.295,1.704,1.525,.368,.043,ink)
      sign('取餐  ·  '+names[i],board,1.295,1.733,1.481,.324,'#633477')
      for(const s of [-1,1])box(board+s*.334,1.036,1.704,.033,.247,.041,ink)
    }
  }
  if(!one)sign('餐具回收',-13.457,2.54,1.052,1.72,.42,'#866e4c',undefined,Math.PI/2)
  // Floor-specific seating groups, with space to change doors behind them.
  for(const side of [-1,1]){
    const x=side*6.203,z=8.849
    block(x,z,.738,8.972)
    box(x,.57,z,.631,1.141,8.9,one?0xc99d61:0xecd55f)
    for(let j=-6;j<=6;j++)planter(x,j*.671+z,.426,1.083)
    lit(x+side*.328,1.023,z,.028,.036,8.85,0xffeeac)
    const a=side*9.271
    block(a,7.568,1.319,1.07)
    box(a,H/2,7.568,1.046,H,.925,one?mint:cream)
    box(a,.14,7.568,1.12,.28,.976,ink)
    if(one){
      for(const s of [-1,1])box(a+s*.489,H/2,8.04,.029,H,.033,brass)
    }else{
      const u=side*6.203
      cylinder(u,2.493,8.849,.374,2.832,0xe2ac31,20)
      for(let j=0;j<7;j++)cylinder(u,3.608+j*.103,8.849,.412+j*j*.027,.111,0xf2ca48,24,1.097)
      cylinder(u,4.247,8.849,1.609,.104,cream,24)
      for(let j=-17;j<=17;j++)box(u,.637,z+j*.25,.72,.957,.227,0xf2d965)
    }
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const cx=side*[3.678,8.115,11.679][col],cz=5.119+row*3.608
      const len=col===0?3.16:2.339
      block(cx,cz,len+.164,2.252);shadow(cx,cz,len*1.44,3.064)
      box(cx,.734,cz,len,.069,.832,one?0xf6f7f4:0xe3cd90)
      for(const k of [-1,1])for(const s of [-1,1])box(cx+k*(len/2-.143),.363,cz+s*.307,.043,.726,.043,ink)
      for(const t of [-1,1])for(const k of [-1,0,1]){
        const ax=cx+k*len*.319,az=cz+t*.781
        const color=one?(side<0?0x145747:0xb91d35):((col+row)%2?0xadd6c3:0xefdb4b)
        for(const s of [-1,1])for(const r of [-1,1])box(ax+s*.181,.221,az+r*.176,.031,.45,.031,one?color:0x6d695f)
        box(ax,.467,az,.471,.061,.451,color)
        box(ax,.705,az+t*.221,.447,.382,.047,color,0,t*.083)
        box(ax,.907,az+t*.236,.386,.045,.041,color)
        if(k===0&&t===side&&(row+col)%2===0)diner({box,cylinder},ax,az,t,13+row*3+col+side)
      }
      box(cx,.819,cz,.221,.109,.129,0xebe4d6)
      box(cx,.89,cz,.117,.051,.026,cream)
      if((row+col)%2===0)box(cx,.779,cz+side*.14,.508,.023,.319,one?0x9fd432:0xb9a470)
    }
  }
}

// Open coffee counter beneath the teaching complex, panorama 82486955.
function symposium({box,lit,sign,cylinder,planter,block,shadow}){
  const ink=0x302e2f,white=0xeee9e1,wood=0xbd7c41
  for(const z of [1,4.6,8.26]){
    box(0,3.943,z,17.95,.4,.296,white)
    for(const x of [-6.7,-3.6,3.6,6.7])box(x,1.99,z,.41,3.98,.41,white)
  }
  for(const s of [-1,1]){
    box(s*5.72,1.737,-.32,4.47,3.47,1.12,white)
    box(s*5.57,1.94,.265,2.6,1.32,.07,ink)
    box(s*5.19,1.933,.309,.66,1.07,.046,0xf0e0c1)
    sign('咖啡 · 轻食',s*5.19,2.173,.334,.568,.197,'#e8cba4','#6c452c')
    planter(4.21*s,2.42,1.46);block(s*4.21,2.42,.94,.94)
    for(const x of [3.6,6.7])for(const z of [1,4.6,8.26])block(s*x,z,.41,.41)
  }
  box(0,3.6,0,7.17,.786,1.47,wood)
  sign('會 飲 咖 啡    Symposium Coffee',0,3.61,.74,6.79,.737,'#955828')
  box(0,2.784,-1.914,6.87,1.04,.12,0x934324)
  for(let j=0;j<9;j++)for(let i=0;i<20;i++)
    box(-3.31+i*.342+.147*(j%2),2.337+j*.111,-1.841,.331,.099,.021,(i+j)%3?0xa15737:0xb8664c)
  for(const x of [-2.09,-.709,.683,2.076]){
    box(x,2.741,-1.764,1.25,.75,.076,ink)
    for(let j=0;j<5;j++)box(x,2.948-j*.097,-1.718,.756+.17*Math.cos(j+x),.024,.017,white)
    cylinder(x,3.152,-.971,.084,.182,ink,8)
    lit(x,3.054,-.971,.132,.019,.132,0xffedb2)
  }
  box(.45,.53,.12,4.92,1.06,.79,wood)
  for(let i=0;i<41;i++)box(-1.935+i*.119,.53,.52,.114,.992,.024,i%3?0xd5975e:0xe0ae68)
  box(.45,1.063,.121,4.985,.081,.872,ink)
  box(-2.658,.48,.126,1.25,.96,.86,ink)
  for(let j=0;j<3;j++){
    const h=.686+j*.351
    box(-2.646,h,.119,1.257,.046,.806,0xc7d0cb)
    for(let i=0;i<3;i++){
      const x=-3.03+i*.391
      cylinder(x,h+.06,.383,.157,.077,0xf4e7ce)
      cylinder(x,h+.163,.383,.134,.134,(i+j)%2?0xc46d36:0xf6ca7a,8,.82)
    }
  }
  for(const s of [-1,1])box(-2.658+s*.636,1.117,.49,.042,1.09,.048,white)
  box(-2.658,1.673,.106,1.34,.075,.826,ink)
  box(1.56,1.461,0,1.131,.751,.656,ink)
  box(1.56,1.669,.336,1.035,.209,.055,0xaaa9a9)
  for(const x of [1.24,1.63,1.915])cylinder(x,1.302,.386,.075,.18,white)
  for(let i=0;i<5;i++)cylinder(-1.697+.153*i,1.287,0,.063,.366,0x805332,10)
  box(-.025,1.422,.177,.582,.481,.12,ink)
  sign('取餐  PICK UP',-.025,1.49,.242,.542,.219,'#2b4940','#f8edd8')
  planter(2.56,.114,.691,1.09)
  shadow(0,.512,7.1,1.56)
}
