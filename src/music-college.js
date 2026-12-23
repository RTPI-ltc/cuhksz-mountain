// The Music School district has a low, terraced dining and sports building,
// three tall pink-and-white residential wings and two teaching courtyards.
import {site,arc,pi,signs,smooth,rectCorners} from './site.js'
import {volume,shell,edge,parapet,roofPlant,metal,frame,concrete,milk} from './envelope.js'
import {origin,asphalt,crossing} from './streetscape.js'
import {column,beam} from './spatial.js'
import {arrayRoof} from './residential.js'
import {dormStrip} from './shaw.js'
import {musicDining} from './music-dining.js'
import {musicLevel} from './music-halls.js'
import {pebble} from './residences.js'

const brick=0x964e3b,flame=0xb5543d,copper=0xbd6a52,butter=0xd08b6b,blush=0xc99188,
  rose=0xd5a69c,white=0xf1eee8,grey=0x6a6567,stone=0xb4a99f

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
function dormFacade(e,H,n,glass=false){
  const w=e.w,offset=5.41,width=3.49,side=w*.089
  const dx=(w-2*side)/Math.max(2,Math.round((w-2*side)/width)),dy=(H-offset-.673)/n
  e.panel(.035,w-.035,offset-.24,H,'porcelain',.031,0xfdfcfe)
  e.panel(.086,side*.837,offset+.16,H-.34,rose,.079)
  e.panel(w-side*.88,w-.08,offset+.16,H-.34,blush,.079)
  for(let i=0;i<n;i++){
    const y=offset+i*dy
    const b=i>=n-2?0xefece7:i%3===0?0xdaab9e:0xc98e83
    e.panel(side,w-side,y+.033,y+dy-.022,b,.067)
    e.bar(side-.37,w-side+.37,y-.062,y+.088,0xece4d9,.578,.022)
    for(let j=0;j<Math.round((w-2*side)/dx);j++){
      const x=side+j*dx
      e.panel(x-.123,x+.153,y,y+dy,0xeee6de,.208)
      e.reveal(x+.38,x+dx-.318,y+dy*.246,y+dy*.833,.261,0xc1d3df,0x694d49,j%4?2:1,.102)
      e.panel(x+.32,x+dx-.241,y+dy*.444,y+dy*.48,frame,.466)
      if(glass){
        e.panel(x+.079,x+dx-.176,y+.19,y+.669,0x61747e,.514)
        e.panel(x+.079,x+dx-.176,y+.67,y+.743,0x964734,.521)
      }
    }
  }
  for(const u of [side-.213,w-side])e.bar(u,u+.272,offset,H,white,.442,.115)
}
function dormEnd(e,H,n,clear=0){
  const w=e.w,x=.5*w,dx=Math.min(w*.2,2.331)
  e.panel(.01,w-.01,4.92,H-6.54,'terrazza',.05,0xf9c0b2)
  e.panel(x-dx*.54,x+dx*.54,4.99,H-.294,0xe2b9af,.091)
  for(let i=0;i<n;i++){
    const dy=(H-5.6)/n,y=i*dy+5.03
    if(y+dy*.31<clear)continue
    e.reveal(x-dx*.341,x+dx*.341,y+dy*.31,y+dy*.837,.137,0xd5d8db,0x716262,1,.137)
  }
}
function dorms(k,s){
  const group=[
    // centre, width, depth, angle, floor count and the stepped entrance label
    [-283.1,371.27,44.67,16.73,.294,16,'A'],
    [-298.57,408.14,49.31,16.62,.009,10,'A'],
    [-353.67,401.75,22.34,16.23,.378,14,'B']
  ]
  for(const [x,z,w,d,a,n,tag] of group){
    const f=site(k,[x,z,a],musicLevel),H=n*3.261+6.55
    const E=volume(f,0,0,w,d,5.09,H,'porcelain','roof',0xfffefc,true)
    for(const j of [0,2])dormEnd(E[j],H,n,j===2?H-8.16:0)
    for(const j of [1,3])dormFacade(E[j],H,n,j===1)
    parapet(f,rectCorners(0,0,w,d),H,concrete,.292,.761)
    const base=volume(f,-1.62,-.64,w-4.13,d-2.28,-.6,5.181,0xac6554,'basalt')
    const t=base[1]
    for(const e of base)e.curtain(.22,4.51,1,2.49,{trim:0x975b49,band:.17,fins:.191,
      openings:e===t?[t.doorCut(t.w*.55,6.349,3.396,.242)]:[]})
    t.door(t.w*.55,6.349,3.396,.242,4,.294)
    t.l.post(t.w*.55,1.663,8.402,3.362,.006,.195,concrete)
    t.l.patch(t.w*.55,1.663,8.395,3.36,'piazza',.225)
    t.l.patch(t.w*.55,2.807,8.366,.151,'louver',.237)
    k.passage('Eighth College '+tag+' · forecourt',t.l.q(t.w*.55,.823,.225),t.l.q(t.w*.55,3.157,.225))
    if(tag==='B')t.l.patch(t.w*.55-3.14,2.146,8.692,3.814,'piazza',.207)
    t.bar(t.w*.55-4.266,t.w*.55+4.266,3.959,4.879,0x7c4032,.351,4.371,brick,true)
    t.sign(t.w*.55-4.19,t.w*.55+4.19,3.996,4.831,'第 八 书 院','EIGHTH COLLEGE',{bg:'#61362c',fg:'#fff6e5'},4.749)
    t.sign(2.735,4.618,.68,3.81,tag,'',{bg:'#ede5d9',fg:'#302c29',font:'800'},.47)
    for(const i of signs)for(const j of signs){
      const a=(w/2-.679)*i,b=(d/2-.465)*j
      f.post(a,b,1.196,1.025,-.159,5.28,0xeae3da)
    }
    const canopy=volume(f,.12,d*.5+.97,w-.58,3.67,4.738,5.25,0x9a4d3f,0xac5a42,0xd9bcad,true)
    for(let j=0;j<12;j++)f.post(.12,d*.5-.65+j*.3,w-.81,.15,4.614,4.748,brick)
    const roof=Math.min(12,w*.461)
    const room=volume(f,-.066*w,-.912,roof,7.212,H,H+3.234,'porcelain',0xcac3b2)
    room[1].panel(.14,roof-.16,H+.289,H+2.889,'louver',.09)
    roofPlant(f,0,-2,roof*.466,2.78,H+3.336,2)
    for(const side of signs)arrayRoof(f,w*.339*side,0,w*.238,13.49,H+.24)
    const q=volume(f,w*.463,0,w*.165,d+.19,5.18,H-8.16,rose,'roof')
    dormEnd(q[2],H-8.16,n-3)
    for(const j of [1,3])q[j].panel(.228,q[j].w-.225,5.42,H-8.61,'screen',.037,0xc89284)
    k.flush('Eighth College '+tag+' · '+(n+1)+' storey wing')
  }
  const link=volume(s,-278.26,391.44,9.92,22.7,4.9,24.489,'wall','sedum',0xe2a19c,true)
  for(const i of [0,2]){
    link[i].curtain(5.61,23.84,5,2.164,{trim:white,band:.674,fins:.274})
    for(let j=0;j<5;j++)link[i].bar(.11,22.59,5.74+3.53*j,6.53+3.53*j,copper,.51,.137)
  }
  s.patch(-296.47,390.63,56.3,25.96,'piazza',.205)
  s.patch(-266.23,393.44,19.32,58.7,'piazza',.146,0xffffff,.254)
  s.patch(-339.52,396.63,37.39,32.88,'piazza',.185)
  k.flush('Eighth College · high-level connection')
}

// North of the terrace is a shaded court with a ribbed ceiling, an ivy
// number wall, a row of lockers and a pair of bridges to the dormitories.
function court(k,s){
  const f=site(k,[-266.31,402.67,.296],musicLevel)
  s.path([[-245.49,386.93],[-211.58,399.14],[-209.86,433.16]],9.55,'piazza',.164)
  s.patch(-213.5,411.43,6.71,35.64,'piazza',.173)
  f.patch(0,-.43,16.44,31.29,'piazza',.221)
  f.patch(1.11,11.98,12.45,7.18,'piano',.227)
  const deck=volume(f,-1.66,-6.24,14.24,12.14,4.667,5.23,0x452820,0x796456,0xffffff,true)
  for(let j=0;j<46;j++){
    const x=-8.48+j*.306
    f.post(x,-6.24,.165,12.05,4.52,4.687,0xaa5438,0xae5441,0,true)
    if(j%7===2)for(const z of [-10.32,-6.39,-2.26])f.post(x,z,.13,1.77,4.48,4.523,0xfff9d7,white,0,true)
  }
  for(const x of [-6.65,4.38]){
    for(const z of [-11.67,-1.49]){
      f.post(x,z,.796,.832,-.458,4.59,0xe5ddce)
      for(const i of signs)beam(k,f.q(x,z,2.428),f.q(x+1.62*i,z,4.77),.39,.654,milk,.611,.694)
    }
  }
  const leaf=edge(f,[-5.35,-7.31],[4.37,-7.31])
  leaf.bar(0,leaf.w,-.445,4.62,0x314525,.54)
  leaf.panel(.11,leaf.w-.11,.158,4.5,'hedge',.61)
  for(let j=0;j<3;j++){
    leaf.panel(.76+j*1.59,2.084+j*1.59,1.37,2.57,0xe5d9c2,.666)
    leaf.panel(.865+j*1.59,1.981+j*1.59,1.449,2.47,[0x69989e,0xcc8969,0x666986][j],.701)
  }
  leaf.sign(5.22,9.28,.504,4.38,'8','',{fg:'#f3e7d4',font:'900'},.833)
  f.post(4.48,-4.06,1.44,4.08,.311,.46,0xa57145)
  f.patch(4.48,-4.06,1.37,3.87,'pink',.54)
  for(let i=0;i<7;i++){
    const x=-7.9+i*1.377
    f.post(x,-12.44,1.298,.91,.283,2.03,i%2?0x947a60:0x8d934c)
  }
  for(const i of signs){
    const p=arc(3.58*i,5.96,1.55,3.91,0,2*pi,20)
    f.base(p,.19,.398,concrete,0x6b8137)
    f.fill(p,'hedge',.416)
    f.tree(3.58*i,5.87,2.421,.684)
    f.bench(2.99*i,11.97,pi/2)
  }
  pebble(f,-2.84,9.9,.638,.55,.566,.467,0xb97842)
  pebble(f,-2.77,9.87,1.284,.308,.336,.351,0xcc9257)
  pebble(f,-2.91,9.48,1.458,.242,.127,.074,0xf1e9de)
  f.path([[-5.76,11.96],[-4.46,9.04],[-4.46,1.57],[-3.71,-2.16],[1.72,-2.16],[2.34,-3.21]],.117,0xd6ad62,.246)
  k.flush('Eighth College · number wall and timber soffit')
}

export function musicCollege(k,items){
  const s=site(k,origin,musicLevel)
  k.art.area('Eighth College')
  centralGardens(k,s)
  terraces(k,s)
  dorms(k,s)
  court(k,s)
  k.art.area('Music teaching rooms',0.21)
  for(const o of items)if([1551647490,1551647491].includes(o.osmId)&&o.kind==='building')teachingWing(k,s,o,o.osmId===1551647490)
}

function teachingWing(k,s,obj,studio){
  const P=k.ring(obj.pts),ctr=k.mid(P)
  // Three brick courses at full floor height, set back beneath a lighter
  // upper wall. Studio windows are grouped with narrow dark returns.
  const height=studio?50.15:41.7,plinth=studio?15.02:12.58,rooms=studio?9:7
  const floor=P.map(a=>[ctr[0]+(a[0]-ctr[0])*.946,ctr[1]+(a[1]-ctr[1])*.946])
  const L=shell(s,floor,-1.63,plinth+.141,'ochre','roof',0xd7c0b6)
  const E=shell(s,P,plinth,height,'porcelain','roof',0xfffdf5,true)
  parapet(s,P,height,0xe6e1db,.315,.843)
  const vertical=new Set(studio?[0,4,8,10,13,16,18,22]:[2,8,11,16,17])
  for(let i=0;i<P.length;i++){
    const e=E[i],l=L[i]
    const entrance=e.w>=11.72&&[8,15,20].includes(i)
    if(l.w>4.63){
      l.panel(.046,l.w-.073,.04,.583,'basalt',.059)
      l.curtain(.59,4.14,1,1.67,{left:.69,right:l.w-.64,trim:0x643c36,light:0,band:.163,
        openings:entrance?[l.doorCut(l.w*.48,5.83,3.547,.181)]:[]})
      l.windows(4.25,plinth-.19,2,{bay:3.71,width:.419,height:.71,dep:.343,div:1,margin:.641,trim:0x723830})
      for(let x=.41;x<l.w-.024;x+=3.68){
        const above=entrance&&Math.abs(x-l.w*.48)<3.391
        l.bar(x-.27,x+.36,above?4.21:.21,plinth,brick,.587,.063)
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
  const lawn=[[-336.1,424.24],[-278.11,425.39],[-253.69,431.04],[-222.33,437.89],
    [-204.66,441.13],[-205.63,466.3],[-219.25,468.1],[-248.92,458.7],[-320.4,453.98],[-334.73,444.31]]
  s.fill(smooth(lawn,3),'lawn',.134,0xe3edb8)
  const bands=[
    [[-405.41,452.67],[-376.34,451.47],[-334.56,448.43],[-263.08,453.53],[-245.71,461.84],[-252.64,485.43]],
    [[-277.83,484.51],[-252.23,485],[-213.26,485.59],[-203.67,480.42]],
    [[-333.52,418.29],[-319.2,433.44],[-305.8,429.43],[-285.33,427.46],[-232.41,425.6]],
    [[-288.19,433.12],[-298.51,441.37],[-307.47,445.98],[-313.45,439.91],[-314.35,421.19]]
  ]
  for(const r of bands)s.path(smooth(r,4,false),10.74,'piazza',.161)
  const path=[[-325.32,418.96],[-322.44,432.94],[-316.67,447.91],[-300.03,450.51],[-272.97,451.36],
    [-264.92,453.75],[-260.18,460.45],[-237.08,464.36],[-223.76,466.64],[-211.57,472.97],[-198.61,485.12]]
  const park=[[-322.81,434.51],[-317.26,442.52],[-310.55,444.15],[-299.1,437.56],[-289.01,431.27],
    [-283.17,429.09],[-266.34,431.26],[-261.58,445.44],[-260.73,457.13]]
  const lab=[[-273.89,458.04],[-273.4,470.34],[-270.11,478.31],[-261.87,478.44],[-223.91,479.26],[-208.33,482.7]]
  const service=[[-370.62,390.87],[-375.76,399.59],[-384.21,425.91],[-391.52,451.91],[-394.58,459.3]]
  for(const [j,f] of [path,park,lab,service].entries()){
    const P=smooth(f,4,false)
    const a=j<3?s:g
    a.path(P,j===1?4.54:6.44,'sand',.226)
    a.path(P,j===1?4.27:6.12,'asphalt',.243,false,0xe3e3e1)
    a.path(P,.091,0xedecdf,.268)
  }
  for(const [x,z,t] of [[-259.49,461.47,.15],[-316.91,447.38,.19],[-272.12,475.44,1.14]]){
    const f=site(k,[x,z,t],musicLevel)
    for(let j=0;j<2;j++)f.patch(0,j*.51,6.03,.142,0xd6bd69,.283)
  }
  // Low seat walls and planting along the two islands on the lawn.
  const islands=[
    [[-265.02,472.81],[-260.69,466.31],[-247.09,468.1],[-236.24,468.9],[-227.13,472.51],[-222.6,475.76],[-234.61,476.09],[-257,474.34]],
    [[-290.98,422.76],[-306.51,432.67],[-313.07,438.47],[-317.97,433.47],[-318.72,425.82],[-315.43,423.31]]
  ]
  for(const P of islands){
    const Q=smooth(P,4)
    s.base(Q,.122,.342,concrete,0x577d3f)
    s.fill(Q,'hedge',.363,0xfff791)
  }
  for(const [x,z,rad] of [[-315.53,428.03,2.39],[-307.73,429.16,2.86],[-300.02,428.04,2.86],
    [-281.32,434.66,2.83],[-264.11,435.32,2.76],[-254,436.21,2.69],[-245.61,436.74,3.39],
    [-235.49,438.54,2.83],[-227.03,442.96,2.48],[-216.28,444.05,2.87],[-208.2,450.37,3.812],
    [-259.25,471.44,2.52],[-244.65,470.4,3.19],[-231.81,472.06,2.45],[-223.31,474.81,2.94],
    [-283.45,458.04,2.65],[-318.04,457.72,3.23],[-330.84,455.89,2.75],[-346.33,455.02,2.61]]){
    s.tree(x,z,rad,.34+.05*Math.abs(x%9))
    s.base(arc(x,z,.886,.887,0,2*pi,10),.144,.212,0x7b684d)
  }
  for(let i=0;i<11;i++){
    if(i<10)s.tree(-393.76+i*5.66,456.19,2.47,.371+i*.044,3)
    s.tree(-328.03+i*6.13,523.94,2.85,.775-i*.043)
  }
  for(const [x,z,a] of [[-261.3,469,.11],[-228.11,478.36,.03],[-223.91,463.95,.214],
    [-279.51,432.89,.33],[-269,434.56,.63],[-334.41,450.21,pi/2]])s.bench(x,z,a,false)
  // Small rain garden west of the arcade and the pale bridge across it.
  const basin=smooth([[-379.62,430.04],[-371.4,423.36],[-358.4,426.98],[-343.01,431.18],[-341.58,440.5],
    [-355.77,441.48],[-369.66,441.28],[-375.94,438.41]],4)
  s.base(basin,-.387,.099,0x928971,0x60766a)
  s.fill(basin,'reflection',.116,0xb8a275)
  s.path(basin,.794,'ash',.148,true)
  for(let i=0;i<3;i++){
    s.post(-349.19+i*.35,435.48,.347,10.73,.14,.315,stone,milk,.294)
  }
  s.path([[-379.46,433.16],[-367.9,439.63],[-352.7,440.84],[-340.9,442.59]],1.16,'sand',.224)
  for(let i=0;i<15;i++){
    const x=-380.22+i*2.6,z=426.16-1.67*Math.cos(i*.43)+i*.372
    if(i%3===1)s.tree(x,z,2.41,.54)
    pebble(s,x,z,.65,1.16,1.38,.647,0x577339,.32,.5)
  }
  for(let j=0;j<5;j++){
    s.light(-311.46+j*22.75,454.87+j*1.226,4.5)
    s.light(-301.36+j*23.93,420.73+j*.142,4.28)
  }
  g.path([[-411,450.57],[-416.24,460.1],[-416.64,478.39],[-419.8,514.77],[-411.02,534.86],[-388.12,542.1],
    [-359.4,543.2],[-315.77,525.37],[-282.63,531.82],[-266.53,526.19]],11.33,'sand',.103)
  g.path([[-212.11,430.19],[-207.41,405.03],[-217.63,387.04],[-239.53,363.41],[-269.92,352.45],[-289.37,351.54]],12.21,'sand',.136)
  k.flush('School of Music · lawns and stepped rain garden')
}
