// Seconds and camera positions in local metres, Y up. Each take uses its own lens.
export const cuts=[
 [0,[1210,585,1040,194,78,19,38,.00030],[860,425,925,220,86,15,38,.00032],'神仙岭下','香港中文大学（深圳）  ·  三维校园漫游'],
 [4,[528,235,800,236,68,324,39,.00048],[416,161,575,213,78,330,41,.00047],'下园','LOWER CAMPUS   /   田径场与科研楼'],
 [7,[480,109,196,292,82,280,32,.00057],[388,103,247,289,80,282,39,.00061],'钟楼','BELL TOWER   /   十四层挑檐'],
 [10,[655,131,61,523,73,-78,35,.00053],[661,100,-37,539,75,-82,33,.00060],'大学图书馆','UNIVERSITY LIBRARY   /   两座交错的 C 形楼体'],
 [13.5,[-24,204,784,-218,82,539,39,.00046],[-130,147,744,-230,76,539,43,.00051],'音乐学院','SCHOOL OF MUSIC'],
 [16,[-1094,226,666,-752,56,368,43,.00042],[-918,157,506,-676,63,360,42,.00048],'神仙湖','FAIRY LAKE   /   中园'],
 [19.5,[-847,112,398,-608,71,371,37,.00048],[-782,96,303,-608,74,373,39,.00053],'',''],
 [22,[-196,274,172,-484,83,-174,43,.00043],[-232,223,-29,-556,94,-211,43,.00045],'上园','UPPER CAMPUS   /   山间书院'],
 [24,[-494.911,84.79,-174.591,-489.689,84.65,-176.645,45,0.00054],[-495.617,84.49,-173.65,-489.689,84.35,-176.645,42,0.00054],'',''],
 [25.5,[-501.752,85.39,-173.387,-485.096,86.45,-182.848,39,0.00054],[-500.164,85.72,-176.679,-485.16,86.67,-182.983,41,0.00054],'学勤书院','DILIGENTIA COLLEGE'],
 [27.5,[-474.589,84.61,-193.388,-442.345,89.04,-193.009,52,0.00054],[-469.316,84.54,-195.102,-441.79,88.9,-191.833,54,0.00054],'',''],
 [29.5,[-244,399,794,-760,122,-229,40,.00036],[180,692,1360,-537,78,-286,42,.00029],'神仙岭','SHENXIAN RIDGE   /   山脊与湖谷'],
 [32,[1055,699,1325,55,87,58,38,.00027],[1270,867,1529,-48,70,1,40,.00025],'打开浏览器，飞越整座山。','rtpi-ltc.github.io/cuhksz-mountain/']
]
export function frame(t){
  const k=cuts.findLastIndex(q=>q[0]<=t)
  const [start,from,to,title,caption]=cuts[k]
  const duration=(cuts[k+1]?.[0]??36)-start
  const u=(t-start)/duration
  const w=u*.63+.37*u*u*(3-2*u)
  return {pose:from.map((a,i)=>a+(to[i]-a)*w),k,title,caption,age:t-start,left:start+duration-t}
}

export function compositor(source) {
  const out=document.createElement('canvas')
  out.width=1920;out.height=1080
  const g=out.getContext('2d',{alpha:false})
  const gradient=g.createLinearGradient(0,440,0,1080)
  gradient.addColorStop(0,'rgba(6,21,26,0)')
  gradient.addColorStop(1,'rgba(5,23,29,.72)')
  const serif='"Songti SC", "STSong", "Noto Serif CJK SC", serif'
  const sans='"Avenir Next", "PingFang SC", sans-serif'
  function label(text,x,y,size,face,tracking=0,col='#fff',weight=500){
    g.font=weight+' '+size+'px '+face
    g.fillStyle=col
    g.letterSpacing=tracking+'px'
    g.fillText(text,x,y)
  }
  return function(t){
    const {title,caption,age,left,k}=frame(t)
    const end=k===cuts.length-1
    g.filter="contrast(1.055) saturate(1.08)"
    g.drawImage(source,0,0,out.width,out.height)
    g.filter="none"
    g.save()
    g.fillStyle=gradient;g.fillRect(0,0,1920,1080)
    if(end){
      g.fillStyle='rgba(4,21,27,'+Math.min(.65,age*.56)+')'
      g.fillRect(0,0,1920,1080)
    }
    const fade=Math.min(1,age*2.8+.13,end?1:left*2.9)
    g.globalAlpha=k===0?Math.min(1,fade+.32):fade
    g.translate(0,24*(1-fade)**2)
    if(end){
      g.textAlign='center'
      label(title,960,476,82,serif,5,'#fffdf4',600)
      label(caption,960,570,40,sans,1,'#f5deb0')
      label('交互式三维校园    /    开源作品    /    非校方出品',960,680,25,sans,4)
      label('© OpenStreetMap contributors  ·  Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018',960,991,19,sans)
      label('Provided under COPERNICUS by the European Union and ESA. All rights reserved.  /  RTPI-ltc',960,1024,19,sans)
    }else if(title){
      label(title,107,897,k===0?112:79,serif,k===0?18:7,'#fffdf5',600)
      g.fillStyle='#f1d69e';g.fillRect(111,948,56,3)
      label(caption,188,958,k===0?34:27,sans,3,'#fff7e5')
    }
    g.restore()
    if(!end){
      g.save()
      g.textAlign='right'
      label('CUHK-SHENZHEN   /   3D',1816,964,21,sans,3,'#fff9ed')
      g.restore()
    }
    return out
  }
}
