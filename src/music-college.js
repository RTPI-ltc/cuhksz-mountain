// The Music School district has a low, terraced dining and sports building,
// three tall pink-and-white residential wings and two teaching courtyards.
import {site,arc,pi,smooth} from './site.js'
import {volume,shell,parapet,roofPlant,concrete,milk} from './envelope.js'
import {origin} from './streetscape.js'
import {arrayRoof} from './residential.js'
import {green} from './music-lawn.js'
import {residences} from './eighth.js'
import {musicDining} from './music-dining.js'
import {musicLevel} from './music-halls.js'
import {channel} from './music-channel.js'

const brick=0x964e3b,flame=0xb5543d,copper=0xbd6a52,butter=0xd08b6b,white=0xf1eee8

function terraces(k,s){
  const west=[[-248.22,377.7],[-260.28,417.25],[-236.12,423.86],[-228.91,404.73],[-226.43,397.19],[-227.91,391.26],[-231.14,387.44],[-238.59,382.8]]
  const middle=[[-238.37,383.07],[-236.21,423.71],[-222.11,427.17],[-219.31,400.78],[-219.95,396.41],[-224.16,391.97],[-231.41,387.22]]
  const east=[[-235.02,377.94],[-238.24,383.01],[-231.37,387.32],[-224.21,392.04],[-220.16,396.18],[-218.91,401.28],
    [-222.38,427.39],[-215.88,429.61],[-215.31,399.58],[-217.77,394.37],[-226.01,385.14]]
  const O=[[-248.22,377.7],[-260.28,417.25],[-236.12,423.86],[-222.38,427.39],[-215.88,429.61],[-215.31,399.58],[-217.77,394.37],[-226.01,385.14],[-235.02,377.94],[-238.24,383.01]]
  shell(s,O,4.63,4.914,0xefe8dc,0x7d7672,0xffffff,true)
  musicDining(s,O)
  function floor(poly,H,step){
    // Horizontal red slat courses continue around the curved corners.
    const P=poly,E=shell(s,P,4.924,H,'redBrick','sedum',0xd39884,true)
    for(let i=0;i<E.length;i++){
      const e=E[i]
      e.panel(.03,e.w-.03,5.11,H-.412,0x6e402e,.096)
      e.curtain(5.17,H-.754,step,2.86,{left:.13,right:e.w-.13,band:.542,trim:brick,light:0,d:.167})
      for(let y=5.44,j=0;y<H-.34;y+=.442,j++){
        const d=j%3?.37:.443
        e.panel(-.076,e.w+.076,y,y+.254,[brick,copper,flame,butter][j%4],d)
        if(j%3===0)e.bar(-.076,e.w+.076,y+.291,y+.365,brick,.35,.112)
      }
      // Pale reveals on the lawn face split the long screens into bays.
      // On the return towards the residence only the bronze posts show.
      const lawn=poly===west?i===1:poly===middle?i===1:i===6
      if(lawn||poly===west&&i===0){
        const n=Math.round(e.w/(lawn?2.71:3.43)),r=lawn?.121:.067
        for(let j=0;j<=n;j++){
          const x=.153+(e.w-.306)*j/n
          e.bar(x-r,x+r,4.911,H-.476,lawn?0xebe1cd:0x774834,lawn?.524:.28,.219)
        }
      }
      e.bar(.04,e.w-.04,H-.572,H+.021,white,.569,.031)
    }
    parapet(s,P,H,white,.24,.496)
  }
  floor(west,22.41,4)
  floor(middle,15.23,2)
  floor(east,8.74,1)
  const p=site(k,[-239.17,393.51,.285],musicLevel)
  p.post(-.58,-1.18,8.96,10.33,22.4,22.803,concrete,0x668146)
  roofPlant(p,-2.04,-3.71,4.9,3.27,22.77,2)
  roofPlant(p,.843,1.19,3.87,3.39,22.77,2)
  roofPlant(p,-4.15,1.75,1.98,2.85,22.77,1)
  for(let i=0;i<2;i++)roofPlant(s,-230.2+i*4.02,418.13,2.48,4.15,15.39,1)
  roofPlant(s,-218.54,419.37,2.83,4.14,8.85,1)
  k.flush('Yuren · stepped green roofs, dining hall and sports terrace')
}
export function musicCollege(k,items){
  const s=site(k,origin,musicLevel)
  k.art.area('Eighth College')
  centralGardens(k,s)
  terraces(k,s)
  residences(k,s)
  k.art.area('Music teaching rooms',0.21)
  for(const o of items)if([1551647490,1551647491].includes(o.osmId)&&o.kind==='building')teachingWing(k,s,o,o.osmId===1551647490)
}

function teachingWing(k,s,obj,studio){
  const P=k.ring(obj.pts),ctr=k.mid(P)
  // Three brick courses at full floor height, set back beneath a lighter
  // upper wall. Studio windows are grouped with narrow dark returns.
  const height=studio?50.15:41.7,plinth=studio?15.02:12.58,rooms=studio?9:7
  const floor=P.map(a=>[ctr[0]+(a[0]-ctr[0])*.946,ctr[1]+(a[1]-ctr[1])*.946])
  // The bridge passes beneath the upper link between the two teaching
  // wings. At the lower levels the red courtyard continues through it.
  const lintel=9.628
  const L=shell(s,floor,studio?-1.63:lintel,plinth+.141,'ochre','roof',0xd7c0b6,!studio)
  const returns=new Map()
  if(!studio){
    for(const indices of [Array.from({length:8},(_,i)=>i+3),[14,15,16,17,18,0]]){
      const wing=indices.map(i=>i===14?[-281.719,488.652]:floor[i])
      const edges=shell(s,wing,-1.63,lintel-.004,'ochre',milk,0xd7c0b6)
      const last=edges.at(-1)
      last.curtain(.611,4.112,1,1.84,{left:.36,right:last.w-.36,trim:0x644334,band:.162})
      last.windows(4.312,9.39,1,{bay:2.667,width:.533,height:.546,margin:.764,trim:0x65382e})
      indices.slice(0,-1).forEach((i,j)=>returns.set(i,edges[j]))
    }
    k.passage('Music teaching rooms · under the link',s.q(-298.37,494.444,.178),s.q(-280.733,494.444,.211))
  }
  const E=shell(s,P,plinth,height,'porcelain','roof',0xfffdf5,true)
  parapet(s,P,height,0xe6e1db,.315,.843)
  const vertical=new Set(studio?[0,4,8,10,13,16,18,22]:[2,8,11,16,17])
  for(let i=0;i<P.length;i++){
    const e=E[i],l=returns.get(i)||L[i]
    const entrance=e.w>=11.72&&[8,15,20].includes(i)
    if(l.w>4.63&&(studio||returns.has(i))){
      l.panel(.046,l.w-.073,.04,.583,'basalt',.059)
      l.curtain(.59,4.14,1,1.67,{left:.69,right:l.w-.64,trim:0x643c36,light:0,band:.163,
        openings:entrance?[l.doorCut(l.w*.48,5.83,3.547,.181)]:[]})
      l.windows(4.25,plinth-.19,2,{bay:3.71,width:.419,height:.71,dep:.343,div:1,margin:.641,trim:0x723830})
      for(let x=.41;x<l.w-.024;x+=3.68){
        const above=entrance&&Math.abs(x-l.w*.48)<3.391
        l.bar(x-.27,x+.36,above?4.21:.21,plinth,brick,.587,.063)
      }
    }
    if(!studio&&[2,10,11].includes(i)&&l.w>2.71){
      const n=l.w>5?3:2
      for(let t=0;t<n;t++){
        const x=l.w*(t+.5)/n,r=l.w/n*.346
        l.reveal(x-r,x+r,10.243,12.134,.123,0xd3d7e1,0x663528,1,.071)
      }
    }
    if(vertical.has(i)){
      e.panel(.017,e.w-.018,plinth,height,'ochre',.091,0xf4cabc)
      if(e.w>6.82)e.windows(plinth,height,rooms,{face:.091,margin:1.41,bay:4.18,width:.226,dep:.222,trim:0x814130})
      if(e.w>13.64)e.panel(.18,2.18,plinth+.42,height-.51,'screen',.201,0xc58369)
    }else if(e.w>4.01){
      const margin=Math.min(2.336,e.w*.117),n=Math.max(1,Math.round((e.w-2*margin)/3.168))
      e.windows(plinth+.47,height-1.06,rooms,{margin,width:.493,height:.766,
        bay:(e.w-2*margin)/n,sill:.114,div:2,dep:.188,trim:0xb6b8b6})
      for(let j=0;j<=n;j++){
        const x=margin+(e.w-2*margin)*j/n
        e.bar(x-.118,x+.117,plinth+.156,height-.33,white,.324,.036)
      }
      for(const side of [0,1]){
        const start=side?e.w-margin:0
        for(let a=start+.21;a<start+margin;a+=.267)e.panel(a,a+.084,plinth+.24,height-.06,0xbcbcb4,.135)
      }
      e.bar(.019,e.w-.019,plinth,plinth+.227,milk,.42,.062)
    }
    if(entrance){
      l.bar(l.w*.48-3.392,l.w*.48+3.392,-.334,.195,0x908a85,2.853,-.047,0xcac4bb)
      l.door(l.w*.48,5.83,3.547,.181,4,.316)
      l.bar(l.w*.48-3.569,l.w*.48+3.569,4.157,5.478,0x884534,.653,.031,milk,true)
      l.sign(l.w*.48-3.491,l.w*.48+3.491,4.182,5.42,studio?'练琴楼':'美音楼',studio?'PRACTICE ROOMS':'MUSIC TEACHING',
        {bg:'#884534',fg:'#f4ecdc',serif:true},.723)
    }
  }
  if(studio){
    arrayRoof(s,-375.8,469.684,61.47,10.81,height+.14,.011)
    arrayRoof(s,-403.94,509.5,13.57,12.33,height+.13)
    for(let i=0;i<4;i++)roofPlant(s,-407.64,469.41+i*5.97,8.41,4.13,height+.38,3)
    roofPlant(s,-391.52,511.9,8.68,5.91,height+.32,2)
    for(let j=0;j<6;j++)roofPlant(s,-381.09+j*6.15,511.42-j*1.77,4.83,3.21,height+.21,1)
    // The smaller inner court is visible from above.
    s.patch(-381.67,492.44,44.73,19.19,'piazza',.231)
    s.patch(-376.96,493.92,19.75,5.76,'lawn',.273)
    for(let i=0;i<3;i++)s.tree(-383.23+i*6.34,493.72,2.42,.53+i*.11)
    const stair=volume(s,-412.17,471.11,9.15,9.44,height-.15,height+3.19,'wall','roof')
    stair[1].panel(.21,8.23,height+.414,height+2.41,'louver',.078)
  }else{
    for(const [x,z,w,d] of [[-302.74,474.76,12.81,6.88],[-304.66,508.11,10.64,4.43]]){
      s.post(x,z,w,d,height,height+2.23,0xd7d3c9,0xc9c4b6)
      roofPlant(s,x,z,w-.44,d-.39,height+2.29,4)
    }
    for(const [x,z,w,d] of [[-314.84,476.88,7.41,9.13],[-286.71,480.63,6.42,7.87],[-285.61,508.64,7.62,7.26]]){
      s.patch(x,z,w,d,'sedum',height+.184)
    }
    roofPlant(s,-317.1,505.2,7.2,5.15,height+.41,2)
    roofPlant(s,-284.47,483.61,6.5,5.26,height+.29,2)
  }
  k.flush(studio?'Music · practice courtyard':'Music · teaching and rehearsal rooms')
}

function centralGardens(k,s){
  const g=site(k,origin)
  const bands=[
    [[-405.41,452.67],[-376.34,451.47],[-345.564,452.594],[-334.56,450.031],[-313.921,456.546],[-277.413,456.887],[-263.48,462.319],[-247.71,466.84],[-252.64,485.43]],
    [[-277.83,484.51],[-252.23,485],[-213.26,485.59],[-203.67,480.42]]]
  for(const p of bands)s.path(smooth(p,4,false),10.74,'piazza',.161)
  s.fill(smooth([[-273.21,456.87],[-263.03,457.23],[-247.561,462.34],[-218.851,466.776],
    [-207.14,471.28],[-202.18,483.4],[-217.11,488.222],[-245.342,485.221],[-256.344,475.215],[-272.303,464.286]]),'piazza',.157)
  const island=smooth([[-248.614,475.6],[-244.59,470.947],[-237.27,471.131],
    [-225.71,474.448],[-221.103,479.215],[-232.68,481.092],[-247.087,480.112]])
  s.base(island,.13,.342,concrete,0x577d3f)
  s.fill(island,'hedge',.363,0xfff791)
  green(s)
  for(const [x,z,rad] of [[-243.619,475.646,3.19],[-232.242,475.197,2.45],[-225.57,477.442,2.94],
    [-283.45,461.348,2.65],[-318.04,461.343,3.23],[-336.938,457.719,2.24],[-346.33,455.02,2.61]]){
    s.tree(x,z,rad,.34+.05*Math.abs(x%9))
    s.base(arc(x,z,.886,.887,0,2*pi,10),.144,.212,0x7b684d)
  }
  for(let i=0;i<11;i++){
    if(i<10)s.tree(-393.76+i*5.66,456.19,2.47,.371+i*.044,3)
    s.tree(-328.03+i*6.13,523.94,2.85,.775-i*.043)
  }
  for(const [x,z,a] of [[-257.533,472.971,.11],[-232.254,482.254,.03],[-337.826,448.661,pi/2]])
    s.bench(x,z,a,false)
  channel(s)
  g.path([[-411,450.57],[-416.24,460.1],[-416.64,478.39],[-419.8,514.77],[-411.02,534.86],[-388.12,542.1],
    [-359.4,543.2],[-315.77,525.37],[-282.63,531.82],[-266.53,526.19]],11.33,'sand',.103)
  g.path([[-212.11,430.19],[-207.41,405.03],[-217.63,387.04],[-239.53,363.41],[-269.92,352.45],[-289.37,351.54]],12.21,'sand',.136)
  k.flush('School of Music · lawns and stepped rain garden')
}
