// One continuous camera per trip. The same collision solver, guide,
// lifts and section cuts drive the interactive version and this video.
import * as T from 'three'
import {routes,itinerary} from '../src/walk-routes.js'
import {guidedWalk} from '../src/guided-walk.js'
import {liftOperator} from '../src/lift-operator.js'
import {footing} from '../src/footing.js'
import {eye} from '../src/landings.js'
import {mapSheets} from '../src/map-sheets.js'
import {cutaway,framing,marker} from '../src/map-cutaway.js'

const trips={
  parceltea:['01','太清凉茶','学勤书院','来恩 C 栋一楼','太清的取餐柜台'],
  pizza:['02','麦当劳与乐凯撒','学勤书院','B 栋右侧乘电梯','乐凯撒的绿色柜台'],
  wind:['03','东南西北风','厚含与永平','厚含 B3 进楼','南洋小筑取餐口']
}
const W=1920,H=1080,edge=1376,left=1418,d=460,top=220
const ink='#0c3731',grey='#506a62',paper='#faf8f1',burnt='#aa491d'
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const page=()=>document.createElement('canvas')
function inset(studio,sheet,extra){
  const canvas=page()
  cutaway(canvas,studio,sheet,extra,{wrong:true},{x:0,y:0,z:0})
  const {cam}=framing(sheet,extra)
  return {canvas,project(p){
    const q=new T.Vector3(p.x,p.y,p.z).project(cam)
    return [(1+q.x)*240,(1-q.y)*240]
  }}
}

function graphics(key,spec,maps){
  const [number,title,area,details,arrival]=trips[key]
  const out=page()
  out.width=W;out.height=H
  const c=out.getContext('2d',{alpha:false})
  c.imageSmoothingQuality='high'
  function text(str,x,y,size,weight=600,color=ink,align='left',serif=false){
    c.font=weight+' '+size+'px '+(serif?'"Songti SC","STSong",serif':'"PingFang SC","Noto Sans CJK SC",sans-serif')
    c.fillStyle=color;c.textAlign=align
    c.fillText(str,x,y)
  }
  function line(y,width=d,color='#c2cdc3',height=2){
    c.fillStyle=color;c.fillRect(left,y,width,height)
  }
  function box(x,y,w,h,r,color){
    c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  }
  function instructions(str){
    const line=str.replace('走进电梯，前往 ','进电梯，选 ')
    c.font='600 31px "PingFang SC","Noto Sans CJK SC",sans-serif'
    if(c.measureText(line).width<=d)return text(line,left,827,31)
    const comma=line.indexOf('，')
    const i=comma>0&&comma<=14?comma:Math.ceil(line.length/2)
    text(line.slice(0,i),left,806,30)
    text(line.slice(i).replace(/^，/,''),left,846,30)
  }
  return function draw(view,{h,sheet,index,heading,code,look,flight,delayed},p){
    c.drawImage(view,0,0,edge,H)
    c.fillStyle=paper;c.fillRect(edge,0,W-edge,H)
    text('上园步行',left,65,24,650,burnt)
    text(number+'   /   03',left+d,65,23,650,burnt,'right')
    line(86)
    text(title,left,151,53,800,ink,'left',true)
    text('从'+spec.from+'出发',left,193,24,550,grey)
    text(area,left+d,193,23,600,grey,'right')
    const map=maps[index]
    c.save()
    box(left,top,d,d,12,ink);c.clip()
    c.drawImage(map.canvas,left,top,d,d)
    if(!flight){
      c.translate(left,top);c.scale(d/480,d/480)
      const pt=map.project(p)
      c.save();c.translate(...pt);c.scale(1.21,1.21)
      marker(c,[0,0],heading)
      c.restore()
    }else{
      const {src,dst,phase}=flight
      const x=left+27,y=top+d/2-53,w=d-54
      box(x,y,w,106,12,ink)
      text(src.code,x+30,y+52,32,700,paper)
      text(dst.code,x+w-30,y+52,32,700,paper,'right')
      text(dst.y>src.y?'电梯上行':'电梯下行',x+w/2,y+49,23,500,paper,'center')
      box(x+30,y+74,w-60,6,3,'#44635d')
      box(x+30,y+74,Math.max(6,(w-60)*phase),6,3,'#ffce6f')
    }
    c.restore()
    const badge=code||'室外'
    box(left,716,88,48,8,ink)
    text(badge,left+44,750,25,650,paper,'center')
    const caption=look?'麦当劳取餐区':flight?(key==='pizza'?'共用电梯':'厚含电梯')
      :h.arrived?arrival:h.at<.1?details:sheet.name.replace(/ (1F|LG|B1|B3)$/,'')
    text(caption,left+108,750,26,650)
    const cue=flight?'到 '+flight.dst.code+' 后出电梯':look?'经过麦当劳，继续走向乐凯撒'
      :h.waiting?'进电梯，选 '+h.choice:h.arrived?'已到达 · '+(key==='pizza'?'乐凯撒':title):delayed||h.label
    instructions(cue)
    const remain=Math.ceil(h.metres)
    text('约 '+Math.round(h.total)+' 米',left,908,23,550,grey)
    text(remainingCopy(remain),left+d,908,23,650,burnt,'right')
    line(928,d,'#dcded3',7);line(928,Math.max(4,d*(1-h.metres/h.total)),burnt,7)
    text('神仙岭下  ·  港中深三维校园',left,994,24,700,ink,'left',true)
    text('非官方模型     室内位置与距离为估算',left,1035,19,500,grey)
    return out
  }
}
const remainingCopy=m=>m?'剩余 '+m+' 米':'已到达'

export function guideFilm(key,context){
  const {studio,model,at,pose}=context
  const spec=routes.find(r=>r.key===key)
  const foot=footing(model,at),lifts=liftOperator(model.lifts)
  const tour=guidedWalk(model,foot,lifts,spec),p={...tour.start}
  const sheets=mapSheets(tour.plan)
  const burger=key==='pizza'?itinerary(model,routes.find(r=>r.key==='burger')):null
  const state={...studio,model,marks:{visible:false}}
  const maps=sheets.map((s,i)=>i?inset(state,s,s.level&&burger?[{text:'麦当劳',point:burger.counter}]:[]):null)
  const paint=graphics(key,spec,maps)
  let tick=0,end=0,wait=0,stop=0,once=false,heading=p.yaw,tilt=p.pitch,y=p.y
  let index=1,prior=''
  tour.toggle(p)
  function advance(){
    let h=tour.locate(p)
    const pivot=burger&&h.level===1&&!once&&!h.flight&&h.at>=h.stage.lengths[6]
    if(pivot){once=true;stop=192}
    if(tick>59&&stop<=0){
      lifts.update(p,1/60)
      tour.advance(p,1/60,h.metres>24&&!h.level)
    }else if(stop>0)stop--
    h=tour.locate(p)
    if(h.waiting&&wait++>=59){
      const floor=lifts.active.lift.stops.findIndex(item=>item.code===h.choice)
      if(!lifts.start(p,floor))throw Error('Unable to enter lift at '+key)
    }
    if(h.arrived)end++
    else if(!tour.following)throw Error('Stopped before '+key)
    const look=stop>35
    const yaw=look?Math.atan2(p.x-burger.face[0],p.z-burger.face[2]):p.yaw
    heading+=wrap(yaw-heading)*(look?.095:.186)
    tilt+=((look?.012:p.pitch)-tilt)*.145
    y+=((p.y-y)*(h.flight?.55:.24))
    if(!h.flight){
      const n=sheets.findLastIndex((s,i)=>i&&s.level===h.level&&s.a<=h.at+.01)
      if(n>0)index=n
    }
    tick++
  }
  function frame(){
    advance();advance()
    if(tick>60*106)throw Error('Tour limit on '+key)
    const h=tour.locate(p),sheet=sheets[index]
    const {flight}=lifts
    const {src,dst}=flight||{}
    const status=flight?{src,dst,phase:Math.min(1,Math.max(0,(p.y-src.y)/(dst.y-src.y)))}:null
    let code=h.stage.code
    if((key==='parceltea'&&index<3)||(key==='wind'||key==='pizza')&&index===1)code=''
    if(status)code=status.phase<.5?src.code:dst.code
    const look=stop>35
    let delayed=''
    if(key==='pizza'&&h.level===1&&!h.flight&&!look)delayed=once?'沿过道走向绿色柜台':'沿走廊进入两家共用的大厅'
    if(key==='parceltea'&&index===2)delayed='沿车位后的通道走向玻璃门'
    const name=status?'电梯':look?'麦当劳':h.arrived?'到达':h.waiting?'选层':index+' '+(delayed||h.label)
    const change=prior!==name
    prior=name
    const render=(scale=1)=>{
      // Match the pedestrian near plane. A long-distance orbit lens would
      // cut through the cabin panels as the viewer turns inside the lift.
      const v=8
      const co=Math.cos(tilt),z=p.z-v*Math.cos(heading)*co,x=p.x-v*Math.sin(heading)*co
      pose([p.x,y+eye,p.z,x,y+eye+v*Math.sin(tilt),z,65,.0017],edge*scale,H*scale,tick/60,.181)
      return paint(studio.renderer.domElement,{h,sheet,index,heading,code,look,flight:status,delayed},p)
    }
    return {time:tick/60,metres:h.metres,change,name,done:end>=167,render}
  }
  return {frame,reset:lifts.reset}
}
