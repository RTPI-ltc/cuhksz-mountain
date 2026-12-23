// Edit on a 120 bpm grid. Campus lenses use metres, Y up. The two
// numbers in each ride shot are in-game seconds on a single delivery.
import {code} from './film-code.js'

export const duration=36
const fly=(t,from,to)=>({t,from,to})
const ride=(t,inTime,outTime)=>({t,inTime,outTime})
export const cuts=[
  fly(0,[1202,334,-166,536,69,32,43,.000238],[1004,233,-165,495,64,54,42,.000254]),
  fly(2.5,[792.61,68.433,-255.77,550.51,67.14,5.28,55,.00041],
    [744.91,71.692,-204.06,523.41,66.718,38.145,52,.00039]),
  fly(4,[655,131,61,523,73,-78,36,.00048],[666,112,-8,540,75,-82,35,.00058]),
  ride(5.5,.57,4.49),
  ride(9,7.962,10.434),
  ride(11,12.15,13.712),
  ride(12.5,24.199,25.552),
  ride(14,30.944,32.842),
  fly(15.5,[436,116,218,290,80,278,38,.00054],[393,101,234,290,81,283,37,.00058]),
  ride(17,79.167,81.36),
  fly(18.5,[-12,195,804,-188,82,539,41,.00047],[-155,154,768,-241,77,521,43,.00047]),
  fly(20.5,[-1094,241,658,-752,56,368,41,.00043],[-928,161,540,-679,62,351,42,.00046]),
  fly(22.5,[-711.07,67.34,254.72,-742,68.76,261.28,56,.00051],
    [-723.227,67.18,257.474,-744.778,68.945,263.326,56,.00051]),
  ride(24,144.58,146.825),
  fly(25.5,[-96,275,139,-481,91,-185,43,.00042],[-209,217,20,-509,89,-182,43,.00043]),
  ride(27,182.395,185.35),
  fly(29.5,[-497.629,85.077,-184.435,-496.931,84.876,-187.526,43,.0005],
    [-496.889,84.844,-184.552,-496.948,84.716,-187.531,42,.0005]),
  fly(31,[-465.703,84.457,-222.171,-484.29,86.37,-235.328,68,.0005],
    [-462.181,84.202,-225.933,-482.64,86.54,-234.68,66,.0005]),
  fly(32.5,[730,493,1087,-215,83,-108,40,.000255],[1200,841,1464,-136,72,-93,43,.000239])
]

// Keep the caption stable across related actions, including cuts between
// the street, the staircase, the dining hall and the return with the bag.
const titles=[
  [0,'在港中深，送一单','学二 · 尚荷轩   →   学勤书院','香港中文大学（深圳）'],
  [2.5,'沿着下园中轴','经过图书馆，去学生中心','下园'],
  [5.5,'到学生中心了','停车，步行去取餐','下园'],
  [9,'学二在楼上','沿左侧楼梯上二楼，右转进门','下园'],
  [12.5,'老长沙盖码饭','取餐，提袋下楼','下园'],
  [15.5,'从钟楼出发','沿山路骑向上园','下园'],
  [18.5,'音乐学院','从下园到神仙湖','中园'],
  [20.5,'神仙湖','沿湖边的木栈道','中园'],
  [24,'上山','穿过林荫道，骑到书院区','上园'],
  [27,'送到学勤书院','牌坊旁，世界路牌下','上园'],
  [31,'','', '学勤书院'],
  [32.5,'山间速递','你能多快送到学勤？','']
]
export function frame(time){
  const cut=cuts.findLastIndex(s=>s.t<=time),a=cuts[cut]
  const progress=(time-a.t)/((cuts[cut+1]?.t??duration)-a.t)
  const ease=progress*(.63+.37*progress*(3-2*progress))
  const i=titles.findLastIndex(s=>s[0]<=time)
  const [start,title,caption,place]=titles[i],end=titles[i+1]?.[0]??duration
  const shot={cut,first:i===0,last:i===titles.length-1,title,caption,place,age:time-start,left:end-time}
  if(a.from)shot.pose=a.from.map((v,j)=>v+(a.to[j]-v)*ease)
  else shot.seconds=a.inTime+progress*(a.outTime-a.inTime)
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

export function compositor(source){
  const out=document.createElement('canvas')
  out.width=1920;out.height=1080
  const g=out.getContext('2d',{alpha:false})
  const gradient=g.createLinearGradient(0,494,0,1080)
  gradient.addColorStop(0,'rgba(12,9,30,0)')
  gradient.addColorStop(.66,'rgba(13,13,28,.39)')
  gradient.addColorStop(1,'rgba(13,11,27,.79)')
  const upper=g.createLinearGradient(0,0,0,233)
  upper.addColorStop(0,'rgba(10,13,28,.31)');upper.addColorStop(1,'rgba(12,14,24,0)')
  function label(text,x,y,size,weight=600,tracking=0,col=white,face=sans){
    g.font=weight+' '+size+'px '+face
    g.fillStyle=col
    g.letterSpacing=tracking+'px'
    g.fillText(text,x,y)
  }
  return (t,gameStill=false)=>{
    const {first,last,title,caption,place,age,left,seconds}=frame(t)
    g.filter='contrast(1.052) saturate(1.081)'
    g.drawImage(source,0,0,1920,1080);g.filter='none'
    g.save()
    g.fillStyle=gradient;g.fillRect(0,0,1920,1080)
    if(last){
      g.fillStyle='rgba(14,11,29,.64)';g.fillRect(0,0,1920,1080)
      g.globalAlpha=Math.min(1,.25+age*3.5)
      label(title,321,471,127,800,14,white,serif)
      label(caption,328,573,49,600,4)
      label('rtpi-ltc.github.io/cuhksz-mountain/',329,679,43,600,1,gold)
      qr(g,1251,276,9)
      g.textAlign='center'
      label('扫码接同一单',1454,739,35,600,3)
      label('香港中文大学（深圳）   /   非官方三维校园   /   开源网页游戏',960,868,28,500,4)
      label('© OpenStreetMap contributors  ·  Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018',960,988,20,500)
      label('Provided under COPERNICUS by the European Union and ESA. All rights reserved.  /  RTPI-ltc',960,1021,20,500)
    }else{
      g.fillStyle=upper;g.fillRect(0,0,1920,244)
      g.shadowColor='rgba(12,9,17,.42)';g.shadowBlur=7;g.shadowOffsetY=2
      label('山 间 速 递',98,96,31,700,2)
      label('／   '+(gameStill||seconds!=null?'游戏实机':'校园漫游'),310,96,26,500,2)
      g.textAlign='right'
      label(place,1822,96,30,600,3)
      g.textAlign='left'
      const fade=Math.min(1,(first?.76:.1)+age*5.5,left*6)
      g.globalAlpha=fade
      g.translate(0,20*(1-fade)**2)
      if(title){
        label(title,94,881,first?111:74,800,first?6:4)
        g.fillStyle=gold;g.fillRect(99,947,48,4)
        label(caption,174,961,first?44:34,600,2)
      }
      g.restore();g.save()
      g.fillStyle='rgba(255,255,255,.33)';g.fillRect(99,1011,1723,3)
      g.fillStyle=gold;g.fillRect(99,1010,1723*Math.min(1,t/32.5),5)
    }
    g.restore()
    return out
  }
}
