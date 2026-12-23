import * as T from 'three'
import {fronts,hex} from './frontages.js'
import {studentFront} from './student-doors.js'
import {orders} from './dining.js'
import {room} from './interior.js'
import {layout,pedestrian,stairX as X,halfStair as R,stairHeight,RISE,BASE,TOP,RUN,LAND,levels} from './walk.js'

// Cut a single opening in the original, solid campus meshes. Keep all the
// surrounding terrain, entrances and the scooter in the same world space.
export function cutaway(renderer,model){
  renderer.localClippingEnabled=true
  const planes=Array.from({length:6},()=>new T.Plane())
  model.traverse(o=>{
    if(!o.isMesh)return
    for(const m of [].concat(o.material)){
      m.clippingPlanes=planes;m.clipIntersection=true;m.clipShadows=true
    }
  })
  return hall=>{
    if(!hall){
      for(const plane of planes)plane.setComponents(0,1,0,20000)
      return
    }
    const {width,depth,step}=hall
    hall.root.updateMatrixWorld()
    const bounds=[width/2+.02,width/2+.02,Math.max(0,step)*RISE+5.14,.3-Math.min(0,step)*RISE,1.475,depth+.32]
    for(let i=0;i<6;i++){
      const axis=new T.Vector3().setComponent(i>>1,i%2?-1:1)
      planes[i].set(axis,-bounds[i]).applyMatrix4(hall.root.matrixWorld)
    }
  }
}

export function concourse(meta,entry){
  const plan=layout(meta),{target,step,width,student,door,lifts}=plan
  const profile=fronts[meta.site]
  const root=new T.Group(),floors=new Map(),fixed=[],glass=[],light=[],cars=[],panels=[]
  const decks=step?[0,step]:[0],low=Math.min(0,step)*RISE,high=Math.max(0,step)*RISE
  const W=width/2,stone=0xbcb9b0,slate=0x3a4548,tile=0xddd7c9,oak=0xbc8654,
    brass=0xd4a461,white=0xf4f0e6,steel=0x87918f,red=0x93383c,smoke=0x516872
  root.name=meta.building+' · 入口与公共楼层'
  root.position.copy(entry.position);root.rotation.copy(entry.rotation)
  // q increases into the building. All heights use the same datum as the gate.
  const box=(...args)=>fixed.push(args)
  const lit=(...args)=>light.push(args)
  const pane=(...args)=>glass.push(args)
  function sign(text,x,y,q,w,h,bg='#27383b',fg='#fff3ce',rotation=0){
    const cv=document.createElement('canvas')
    cv.width=768;cv.height=Math.round(768*h/w)
    const g=cv.getContext('2d')
    g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height)
    g.fillStyle=fg;g.font='600 '+Math.round(cv.height*.64)+'px "PingFang SC","Microsoft YaHei",sans-serif'
    g.textBaseline='middle';g.textAlign='center';g.fillText(text,384,cv.height*.526,714)
    const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
    o.position.set(x,y,-q);o.rotation.y=rotation;root.add(o)
    return o
  }
  function assemble(list,mat,parent=root){
    if(!list.length)return
    const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,list.length)
    const dummy=new T.Object3D(),color=new T.Color()
    list.forEach(([x,y,q,w,h,d,c,rx=0,ry=0],i)=>{
      dummy.position.set(x,y,-q);dummy.rotation.set(rx,ry,0)
      dummy.scale.set(w,h,d);dummy.updateMatrix()
      mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,color.setHex(c))
    })
    parent.add(mesh)
  }
  // Split the slab at the stair and lift shafts. Grout lines stop at the opening.
  function paving(x0,x1,q0,q1,y){
    if(x1<=x0||q1<=q0)return
    const x=(x0+x1)/2,q=(q1+q0)/2,w=x1-x0,d=q1-q0
    box(x,y-.13,q,w,.26,d,stone)
    for(let a=x0;a<x1-.002;){
      const b=Math.min(x1,Math.floor(a+.001)+1)
      for(let u=q0;u<q1-.002;){
        const v=Math.min(q1,Math.floor(u+.001)+1)
        box((a+b)/2,y-.011,(u+v)/2,b-a-.008,.025,v-u-.008,((Math.floor(a)+Math.floor(u))%4)?tile:0xd7d1c5)
        u=v
      }
      a=b
    }
  }
  function slab(level){
    const y=level*RISE
    if(!step){paving(-W,W,1.65,door,y);return}
    const start=level===step?BASE:1.65
    const a=lifts[0]-1.36,b=lifts.at(-1)+1.36
    paving(-W,a,start,door,y)
    paving(a,b,start,9.4,y);paving(a,b,12.25,door,y)
    paving(b,X-R,start,door,y)
    paving(X+R,W,start,door,y)
    paving(X-R,X+R,start,BASE,y)
    paving(X-R,X+R,TOP,door,y)
    if(level===step){
      if(step>0)box(0,y-.21,BASE,width,.39,.09,slate)
      for(const [l,r] of [[-W,X-R],[X+R,W]]){
        box((l+r)/2,y+.52,BASE,r-l,1.03,.05,steel)
        box((l+r)/2,y+1.04,BASE,r-l,.08,.113,slate)
        for(let a=l;a<r;a+=.15)box(a,y+.51,BASE-.04,.025,.97,.036,oak)
      }
    }
    if(level===0){
      box(X,y+(step>0?2.44:.5),TOP,2*R,step>0?4.87:1,.12,stone)
      box(X,y+1,TOP+.06,2*R,.069,.15,slate)
    }
  }
  function stairs(){
    const tread=RUN/15
    function height(q){return step*RISE*stairHeight(q)}
    const bottom=low-.17
    for(const start of [BASE,BASE+RUN+LAND]){
      for(let i=0;i<15;i++){
        const q=start+(i+.5)*tread,h=height(q)
        box(X,(h+bottom)/2,q,2*R,h-bottom,tread,stone)
        box(X,h-.038,q,2*R,.076,tread+.003,tile)
        box(X,h+.001,q-step*(tread/2-.044),2*R,.005,.036,0x706e61)
      }
    }
    box(X,(step*RISE*.5+bottom)/2,BASE+RUN+LAND/2,2*R,step*RISE*.5-bottom,LAND,tile)
    for(const s of [-1,1]){
      const x=X+s*(R-.056)
      for(const [a,b] of [[BASE,BASE+RUN],[BASE+RUN,BASE+RUN+LAND],[BASE+RUN+LAND,TOP]]){
        const slope=Math.atan2(height(b)-height(a),b-a)
        const len=Math.hypot(height(b)-height(a),b-a)
        const y=(height(a)+height(b))/2
        for(const z of [.16,.71,1.012])box(x,y+z,(a+b)/2,.068,.057,len,z===1.012?oak:slate,slope)
        for(let u=a;u<b;u+=.148)box(x,height(u)+.55,u,.03,.91,.03,slate)
      }
      for(const end of [BASE,TOP])box(x,height(end)+.5,end,.087,1.07,.095,slate)
      // Guard rail along the high side of the stair opening.
      box(x+s*.094,high+1.04,(BASE+TOP)/2,.084,.068,TOP-BASE,slate)
      for(let q=BASE;q<TOP;q+=.16)box(x+s*.094,high+.52,q,.031,1.04,.031,slate)
      for(let q=BASE;q<TOP;q+=.88){
        const h=height(q)
        box(x+s*.063,h-.06,q,.078,.107,.75,slate)
        lit(x+s*.065,h-.056,q,.082,.034,.49,0xffd38a)
      }
    }
    const below=orders.find(o=>o.site===meta.site&&layout(o).target===step)
    const name=student?'2F    学二 · 尚荷轩':levels[step+1]+'    '+(target?meta:below).shop
    const y=step*RISE+2.95
    sign(student?name+'   →':name,X,y,TOP+2.84,3.82,.56,'#323b40')
    for(const x of [X-1.7,X+1.7])box(x,y+1.06,TOP+2.86,.031,2.12,.031,slate)
    box(X,y,TOP+2.87,3.84,.58,.05,slate)
    for(const x of [-1.18,1.18])box(x,3.96,5.53,.022,1.79,.025,slate)
    box(0,3.14,5.53,3.72,.52,.085,slate)
    sign('←  '+name+'     |     电梯',0,3.14,5.48,3.68,.495)
    sign('出  口   EXIT   ↑',0,3.14,5.58,3.65,.48,'#21634c','#ffffff',Math.PI)
  }
  function lift(x,index){
    const car=new T.Group(),elements=[]
    root.add(car);cars.push(car)
    for(const s of [-1,1]){
      box(x+s*1.37,(low+high+4.92)/2,10.87,.135,high-low+4.92,3.01,stone)
      elements.push([x+s*1.24,1.29,10.85,.09,2.58,2.83,steel])
      elements.push([x+s*1.15,.92,10.92,.071,.062,2.22,brass])
    }
    box(x,(low+high+4.95)/2,12.33,2.83,high-low+4.95,.16,slate)
    elements.push([x,-.06,10.83,2.68,.125,2.887,smoke],[x,1.29,12.15,2.65,2.58,.12,0xa8a595],
      [x,1.56,12.072,1.75,1.28,.04,smoke],[x,.926,12,2.3,.067,.06,brass],
      [x,2.63,10.85,2.65,.12,2.84,white],[x,2.55,10.85,1.8,.051,1.92,0xffebca])
    for(const s of [-1,1])elements.push([x+s*.845,1.56,12.025,.039,1.26,.03,brass])
    const labels=decks.map(l=>sign(levels[l+1],x,1.785,12.003,.54,.23,'#162529','#ffca75'))
    const going=sign('▲',x-.41,1.785,12.003,.238,.23,'#162529','#ffca75')
    const down=sign('▼',x-.41,1.785,12.003,.238,.23,'#162529','#ffca75')
    for(const c of [...labels,going,down,
      sign(meta.building+'   /   '+(index+1)+' 号梯',x,1.478,12.011,1.27,.175,'#354853','#ffebc1'),
      sign('1F    ·    '+levels[step+1],x,1.249,12.011,.82,.112,'#354853','#f5f1df')
    ])car.add(c)
    elements.push([x,1.785,12.032,1.065,.268,.033,0x162529])
    car.userData.refresh=c=>{
      const m=c?.motion
      labels[0].visible=!c?.at;labels[1].visible=!!c?.at
      going.visible=!!m&&m.to>m.from&&c.open<.97
      down.visible=!!m&&m.to<m.from&&c.open<.97
    }
    assemble(elements,new T.MeshLambertMaterial(),car)
    for(const level of decks){
      const y=level*RISE
      for(const s of [-1,1]){
        box(x+s*1.174,y+1.3,9.415,.52,2.6,.18,slate)
        box(x+s*.943,y+1.3,9.296,.083,2.6,.104,steel)
        const panel=new T.Mesh(new T.BoxGeometry(.947,2.59,.07),new T.MeshLambertMaterial({color:0xc1bdb3}))
        panel.position.set(x,y+1.298,-9.424);root.add(panel)
        panels.push({panel,x,index,s,level})
      }
      box(x,y+3.74,9.421,2.87,2.31,.16,slate)
      box(x+1.17,y+1.3,9.296,.14,.44,.083,steel)
      lit(x+1.17,y+1.3,9.25,.056,.061,.008,0xfbeac6)
      sign(levels[level+1]+'    电梯  '+(index+1),x,y+2.936,9.33,1.92,.413,'#272e2f')
    }
  }
  function restaurant(level){
    const y=level*RISE
    const first=orders.find(o=>o.site===meta.site&&layout(o).target===level)
    if(!first){
      box(0,y+2.49,door,width,5,.3,stone)
      sign('←    '+meta.shop+'    '+meta.floor,0,y+2.15,door-.16,4.15,.72)
      return
    }
    const active=level===target,m=active?meta:first
    const f=room(m,active)
    floors.set(level,f);root.add(f.root)
    f.root.position.set(0,y,-door-f.depth+2)
    if(student)return studentFront({root,level,door,box,lit,pane,sign})
    if(plan.cafe){
      box(0,y+4.47,door,width,1.34,.46,white)
      for(const s of [-1,1]){
        box(s*(W+4.9)/2,y+1.9,door,W-4.9,3.8,.47,white)
        box(s*5.14,y+1.9,door,.51,3.8,.74,white)
      }
      return
    }
    const half=Math.max(width,f.width)/2
    const tone=profile.sign
    // A pair of open glazed leaves, transoms and side lights. The fixed
    // facade belongs to the dining hall, irrespective of the selected stall.
    const label=meta.site==='conference'?first.shop:m.shop
    const frame=profile.frame
    box(0,y+4.069,door,2*half,2.16,.25,stone)
    box(0,y+3.58,door-.16,14,.98,.29,tone)
    sign(label,0,y+3.58,door-.311,5.7,.91,hex(tone))
    sign(levels[level+1],4.85,y+3.58,door-.312,1.14,.91,'#353e3b')
    box(0,y+3.083,door-.268,14,.066,.152,brass)
    lit(0,y+3.038,door-.279,13.83,.026,.092,0xffe7a9)
    const span=6.84
    box(0,y+2.885,door,span*2,.063,.111,frame)
    box(0,y+2.534,door,span*2,.077,.118,frame)
    pane(0,y+2.718,door,span*2,.33,.03,0x9ecccc)
    for(const s of [-1,1]){
      const w=half-span
      box(s*(span+w/2),y+1.495,door,w,3,.32,stone)
      const n=4,d=(span-1.8)/n
      for(let i=0;i<=n;i++){
        const x=s*(1.8+i*d)
        box(x,y+1.47,door,.066,2.94,.135,frame)
        if(i===n)break
        pane(x+s*d/2,y+1.275,door,d-.06,2.49,.035,0x89b8be)
        box(x+s*d/2,y+.086,door,d,.172,.094,frame)
        box(x+s*d/2,y+1.025,door-.045,d,.094,.021,0xe1dbbe)
      }
      for(let i=0;i<2;i++)box(s*(1.8+i*1.37),y+1.25,door-.146,.052,2.5,.098,frame)
      pane(s*2.49,y+1.24,door-.146,1.34,2.46,.031,0xa8ccca)
      for(const h of [.06,2.458])box(s*2.49,y+h,door-.146,1.41,.085,.092,frame)
      box(1.965*s,y+1.18,door-.268,.036,.875,.041,brass)
      for(const h of [.78,1.58])box(1.965*s,y+h,door-.196,.046,.047,.147,brass)
      for(let k=0;k<Math.min(w/.143,38);k++)
        box(s*(span+.067+k*.143),y+2.21,door-.214,.069,4.42,.132,profile.blade)
      box(s*3.96,y+1.66,door-.206,.72,.92,.067,white)
      sign(s<0?'餐厅公告':'营业时间',s*3.96,y+1.949,door-.244,.677,.217,'#784034')
      for(let j=0;j<6;j++)box(s*3.96,y+1.735-j*.084,door-.246,.513-(j%3)*.062,.022,.01,steel)
    }
    box(0,y+.008,door-.61,3.64,.014,1.14,0x504845)
    for(let i=-17;i<=17;i++)box(i*.099,y+.016,door-.61,.014,.006,1.104,0x74655f)
  }
  for(const level of decks){
    slab(level);restaurant(level)
    const y=level*RISE
    for(const s of [-1,1]){
      box(s*W,y+2.575,(door+1.65)/2,.18,5.15,door-1.65,stone)
      for(let q=1.74;q<door;q+=.197)
        box(s*(W-.143),y+2.53,q,.145,4.9,.081,student?(s>0?oak:red):(s>0?profile.blade:profile.trim))
      box(s*(W-.136),y+.12,(door+1.65)/2,.173,.24,door-1.65,slate)
      if(!student){
        const opening=level?0:1.58
        box(s*(W+opening)/2,y+2.575,1.74,W-opening,5.15,.18,stone)
        if(meta.site==='muse')for(let i=3;i<W-.55;i+=1.39){
          box(s*i,y+1.992,1.628,1.31,2.83,.088,smoke)
          box(s*i,y+2.58,1.56,1.32,.058,.089,white)
        }
      }
    }
    if(!student&&!level)box(0,4.123,1.754,3.176,2.055,.194,stone)
    for(let q=3.92;q<door;q+=3.69)for(let x=-W+2.68;x<W-1.2;x+=3.78){
      if(level*RISE<high&&Math.abs(x-X)<R+1&&q<TOP+.8)continue
      box(x,y+4.824,q,2.13,.064,.19,slate)
      lit(x,y+4.781,q,2.051,.039,.128,0xfff3d1)
    }
  }
  box(0,high+5.01,(door+1.65)/2,width,.282,door-1.65,white)
  for(let q=1.78;q<door;q+=.214)
    box(0,high+4.866,q,width,.093,.096,student?0xe2ded6:stone)
  if(step)stairs()
  lifts.forEach(lift)
  assemble(fixed,new T.MeshLambertMaterial())
  assemble(glass,new T.MeshBasicMaterial({transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide}))
  assemble(light,new T.MeshBasicMaterial())
  function animate(cabs){
    cars.forEach((car,i)=>{
      car.position.y=cabs[i]?.y||0
      car.userData.refresh(cabs[i])
    })
    for(const {panel,x,index,s,level} of panels){
      const c=cabs[index]
      const open=c?(c.at===level?c.open:0):Number(!level)
      panel.position.x=x+s*(.474+.923*open)
    }
  }
  animate([])
  function dispose(){
    root.removeFromParent()
    for(const f of floors.values()){root.remove(f.root);f.dispose()}
    root.traverse(o=>{
      if(!o.isMesh)return
      o.geometry.dispose();o.material.map?.dispose();o.material.dispose()
      if(o.isInstancedMesh)o.dispose()
    })
    root.clear()
  }
  return {root,floors,animate,dispose,start:preview=>pedestrian(plan,floors,preview),
    step,student,width:Math.max(width,...Array.from(floors.values(),f=>f.width)),
    depth:door+Math.max(...Array.from(floors.values(),f=>f.depth))}
}
