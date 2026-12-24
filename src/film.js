// Each ride interval is taken from a continuous 60 Hz replay of order 2-gate.
// The editor checks the order, counter, delivery result and cut boundaries
// before export. Scenic views use separate full-height phone lenses.
import {code} from './film-code.js'

export const duration=36
export const vertical=new URLSearchParams(globalThis.location?.search).has('tall')
export const dimensions=(preview=false,small=false)=>vertical?
  (small?[360,640]:preview?[648,1152]:[1080,1920]):
  (small?[640,360]:preview?[1152,648]:[1920,1080])
const fly=(t,from,to,portraitFov,phone)=>({t,from,to,portraitFov,phone})
const ride=(t,inTime,outTime)=>({t,inTime,outTime})
export const cuts=[
  fly(0,[1145,283,-178,529,68,36,42,.000231],
    [1020,224,-161,510,64,49,41,.000252],65,
    [[1183,375,-382,548,69,33,66,.000236],[1020,287,-303,506,69,72,64,.000255]]),
  fly(1.5,[732.352,75.4,-190.293,667.811,54.731,-118.491,49,.00041],
    [701.204,67.85,-155.656,640.31,60.587,-88.258,50,.00047],74),
  fly(3,[496.727,62.23,-27.699,464.246,66.826,-23.69,59,.0005],
    [491.536,61.9,-27.229,461.006,66.141,-28.234,62,.0005],81),
  ride(4.5,.52,4.95),
  ride(8,8.129,10.511),
  ride(9.75,12.091,14.578),
  ride(11.25,16.272,18.321),
  ride(12.5,21.512,23.76),
  ride(14.5,25.48,27.12),
  ride(15.75,35.17,37.253),
  ride(17,43.951,46.827),
  fly(18.5,[436,116,218,290,80,278,38,.00054],
    [399,103,231,290,81,282,37,.00058],57),
  fly(20,[-12,195,804,-188,82,539,41,.00047],
    [-125,163,773,-241,77,521,43,.00047],69),
  fly(21.5,[-1094,241,658,-752,56,368,41,.00043],
    [-937,171,550,-682,62,348,42,.00046],62),
  fly(23,[-711.07,67.34,254.72,-742,68.76,261.28,56,.00051],
    [-723.227,67.18,257.474,-744.778,68.945,263.326,56,.00051],76),
  ride(24.5,143.879,146.197),
  fly(26,[-99,267,133,-481,91,-185,42,.00042],
    [-204,223,21,-509,89,-182,43,.00043],61),
  ride(27.25,177.925,180.35),
  fly(29.75,[-501.124,84.973,-185.128,-500.578,84.898,-187.28,31,.0005],
    [-501.496,85.094,-185.397,-500.593,84.921,-187.296,31,.0005],60,
    [[-501.124,84.973,-185.128,-500.373,85.045,-187.28,59,.0005],
      [-501.496,85.094,-185.397,-500.365,85.07,-187.296,62,.0005]]),
  fly(31.25,[-496.639,83.948,-179.152,-481.056,85.4,-186.736,46,.0005],
    [-493.754,84.169,-181.043,-481.056,85.481,-186.736,48,.0005],78),
  fly(32.75,[746,513,1098,-206,82,-99,39,.00025],
    [1120,811,1497,-119,71,-87,42,.000237],59)
]

const titles=[
  [0,'三分钟能送到吗？','学二 · 尚荷轩   →   学勤书院','香港中文大学（深圳）'],
  [4.5,'到学生中心了','停好车，走向楼梯','下园'],
  [8,'上二楼，右转','穿过玻璃门就是学二','下园'],
  [12.5,'取 440 号餐','老长沙盖码饭','尚荷轩'],
  [15.75,'原路下楼','装箱，出发','下园'],
  [18.5,'经过钟楼','从下园到音乐学院','中园'],
  [21.5,'神仙湖','沿木栈道望向湖心亭','中园'],
  [24.5,'上山','穿过林荫道，去书院区','上园'],
  [27.25,'学勤书院','牌坊旁，世界路牌下','上园'],
  [29.75,'','', '学勤书院'],
  [32.75,'山间速递','你能快 0.3 秒吗？','']
]
export function frame(time){
  const cut=cuts.findLastIndex(s=>s.t<=time),a=cuts[cut]
  const progress=(time-a.t)/((cuts[cut+1]?.t??duration)-a.t)
  const ease=progress*(.7+.3*progress*(3-2*progress))
  const i=titles.findLastIndex(s=>s[0]<=time)
  const [start,title,caption,place]=titles[i],end=titles[i+1]?.[0]??duration
  const shot={cut,first:i===0,last:i===titles.length-1,title,caption,place,age:time-start,left:end-time}
  if(a.from){
    const [from,to]=vertical&&a.phone?a.phone:[a.from,a.to]
    shot.pose=from.map((v,j)=>v+(to[j]-v)*ease)
    if(vertical&&!a.phone)shot.pose[6]=a.portraitFov
  }else shot.seconds=a.inTime+progress*(a.outTime-a.inTime)
  return shot
}

const white='#fffdf7',gold='#ffda8b'
const sans='"Avenir Next", "PingFang SC", "Noto Sans CJK SC", sans-serif'
const serif='"Songti SC", "STSong", "Noto Serif CJK SC", serif'
function qr(g,x,y,step){
  g.fillStyle=white
  g.fillRect(x,y,code.length*step,code.length*step)
  g.fillStyle='#21182c'
  code.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(row[i]==='1')g.fillRect(x+i*step,y+j*step,step,step)
  })
}

function timecode(n){
  const z=v=>String(Math.floor(v)).padStart(2,'0')
  return z(n/60)+':'+z(n%60)
}

export function compositor(source){
  const out=document.createElement('canvas')
  const [w,h]=dimensions(),v=vertical
  out.width=w;out.height=h
  const g=out.getContext('2d',{alpha:false})
  function wash(y1,y2,c){
    const layer=g.createLinearGradient(0,y1,0,y2)
    layer.addColorStop(0,'rgba(14,9,36,0)')
    layer.addColorStop(.63,'rgba(17,10,34,'+c*.66+')')
    layer.addColorStop(1,'rgba(17,10,32,'+c+')')
    return layer
  }
  const gradient=wash(v?1080:587,v?1710:1080,.84)
  const upper=wash(v?520:283,0,.48)
  function label(text,x,y,size,weight=600,tracking=0,col=white,face=sans){
    g.font=weight+' '+size+'px '+face
    g.fillStyle=col
    g.letterSpacing=tracking+'px'
    g.fillText(text,x,y)
  }
  const routeGold='#ffdc79'
  const middle=w/2
  function receipt(){
    g.textAlign='center'
    if(v){
      label('山间速递',middle,401,139,800,16,white,serif)
      label('学二     →     学勤书院',middle,531,49,600,3,gold)
      label('本单用时    03:00.3',middle,646,60,650,2)
      label('你能快 0.3 秒吗？',middle,728,44,500,3)
      qr(g,270,830,12)
      label('扫码接同一单',middle,1460,46,600,5)
      label('rtpi-ltc.github.io/cuhksz-mountain/',middle,1546,36,600,1,gold)
      label('香港中文大学（深圳）  /  非官方开源游戏',middle,1642,30,500,2)
      label('© OpenStreetMap contributors  ·  RTPI-ltc',middle,1727,25,500)
      label('Copernicus WorldDEM-30 © DLR e.V. 2010–2014',middle,1762,23,500)
      label('and © Airbus Defence and Space GmbH 2014–2018',middle,1793,23,500)
      label('Provided under COPERNICUS by the European Union and ESA.',middle,1824,23,500)
      label('All rights reserved.',middle,1855,23,500)
    }else{
      g.textAlign='left'
      label('山间速递',257,398,135,800,16,white,serif)
      label('学二    →    学勤书院',265,498,43,600,3,gold)
      label('本单用时   03:00.3',263,628,61,650,2)
      label('你能快 0.3 秒吗？',264,709,40,500,3)
      label('rtpi-ltc.github.io/cuhksz-mountain/',266,796,34,600,1,gold)
      qr(g,1180,231,11)
      g.textAlign='center'
      label('扫码接同一单',1427,796,39,600,4)
      label('香港中文大学（深圳）   /   非官方三维校园   /   开源网页游戏',middle,907,29,500,4)
      label('© OpenStreetMap contributors  ·  Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018',middle,988,20,500)
      label('Provided under COPERNICUS by the European Union and ESA. All rights reserved.  /  RTPI-ltc',middle,1021,20,500)
    }
  }
  return (t,gameStill=false)=>{
    const {first,last,title,caption,place,age,left,seconds}=frame(t)
    g.filter='contrast(1.04) saturate(1.07)'
    g.drawImage(source,0,0,w,h);g.filter='none'
    g.save()
    g.fillStyle=gradient;g.fillRect(0,0,w,h)
    if(last){
      g.fillStyle='rgba(14,11,29,.69)';g.fillRect(0,0,w,h)
      g.globalAlpha=Math.min(1,.28+age*4.7)
      receipt()
    }else{
      const replay=gameStill||seconds!=null
      const x=v?66:92,top=v?183:92
      g.fillStyle=upper;g.fillRect(0,0,w,h)
      g.shadowColor='rgba(12,9,17,.44)';g.shadowBlur=8;g.shadowOffsetY=2
      g.textAlign='left'
      label('山间速递',x,top,v?48:34,750,v?6:4)
      const tag=replay?'游戏实机':'校园漫游'
      label(tag,v?x:x+214,v?top+56:top,v?34:28,550,3,routeGold)
      g.textAlign='right'
      const clock=seconds!=null&&seconds>=0
      const head=clock?timecode(seconds):place
      label(head,w-x,top,v?(clock?58:36):clock?43:31,clock?700:600,2)
      if(clock)label(place,w-x,top+(v?55:42),v?34:25,500,3)
      g.textAlign='left'
      const fade=Math.min(1,(first?.86:.09)+age*6.8,left*8)
      g.globalAlpha=fade
      g.translate(0,15*(1-fade)**2)
      if(title){
        const y=v?1440:866
        label(title,x-5,y,v?(first?105:90):(first?109:78),800,v?3:4)
        g.fillStyle=routeGold;g.fillRect(x,v?1520:936,v?48:42,5)
        label(caption,x+(v?77:69),v?1538:952,v?46:first?44:36,600,2)
      }else{
        label('03:00.3',x,v?1418:876,v?107:97,750,2)
        label('已送达   ★ ★ ★',x,v?1503:952,v?47:37,650,3,routeGold)
      }
      g.restore();g.save()
      if(!v){
        g.fillStyle='rgba(255,255,255,.42)';g.fillRect(x,1012,w-2*x,3)
        g.fillStyle=routeGold;g.fillRect(x,1011,(w-2*x)*Math.min(1,t/32.75),5)
      }
    }
    g.restore()
    return out
  }
}
