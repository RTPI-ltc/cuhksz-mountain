// Repeating materials and a shared, original sign atlas. The source panoramas
// are visual references only. No photograph is downloaded by the viewer.
import * as T from 'three'
import {lampSheen} from './floor-light.js'

const surfaces={
  weatheringSteel:[4.19,3.917,4,2,0x95472b,0,'oxide'],
  leStone:[2.4,2.4,2,4,0xcca06a,0,'breccia'],
  leBrown:[1.703,1.284,1,1,0x79533c,0,'breccia'],
  leFrost:[.52,.662,1,1,0xefa976,0,'reed'],
  leScreen:[.781,1.427,1,1,0xe9cc96,0,'reed'],
  lakeTravertine:[3.67068,4.39818,3,6,0xbd9f7e,0,'travertine'],
  rakedOak:[3.677,3.62,3,24,0xd19859,0,'stripBoard'],
  darkBoards:[3.512,3.508,3,23,0x2f2120,0,'stripBoard'],
  concertBoards:[3.814,3.349,4,22,0xdb6431,0,'stripBoard'],
  meetingGranite:[5.719,5.73,5,5,0x7c7778,11,'stone'],
  meetingTimber:[3.62,3.622,4,4,0x784024,4,'ashlar'],
  meetingBasalt:[4.912,4.925,4,4,0x353035,11,'stone'],
  forumWalnut:[1.803,3.607,1,1,0xcb824e,0,'grain'],
  forumWool:[2.218,2.218,1,1,0xd4be98,0,'grain'],
  adminCalcite:[3.31,4.416,6,4,0xffdc9f,0,'breccia'],
  banquetMarble:[3.975,4.097,2,3,0xf6d095,0,'breccia'],
  lectureCrimson:[1.43,3.23,1,1,0xc83b13,0,'grain'],
  lectureLinen:[1.43,3.23,1,1,0xf5e9df,0,'grain'],
  lectureBoards:[3.761,3.613,3,20,0xc27111,0,'stripBoard'],
  lectureTiles:[3.615,3.607,4,4,0xc7b5a1,7,'ashlar'],
  banquetVein:[3.294,3.476,2,2,0x13130e,0,'goldLines'],
  banquetPlaster:[2.4,2.4,1,1,0xfffaec,0,'grain'],
  banquetPiers:[1.954,3.176,1,1,0xa25516,0,'grain'],
  conferenceOak:[2.19,2.697,1,1,0xda8b1f,0,'acousticRibs'],
  conferenceLights:[2.19,2.697,1,1,0xfac16b,0,'acousticRibs'],
  conferenceWalnut:[2.19,2.697,1,1,0xa47131,0,'acousticRibs'],
  boardMaple:[1.261,1.832,1,1,0xffb039,0,'grain'],
  meetingCloth:[2.076,2.076,4,4,0xbea79c,6,'ashlar'],
  acousticFolds:[1.172,6.345,1,1,0x95523c,0,'walnut'],
  soundPanel:[1.172,3.538,1,1,0xb58a66,0,'walnut'],
  houseFlutes:[4.125,9.521,1,1,0xa65124,0,'houseWall'],
  stageFloor:[2.73,2.73,3,3,0x4d4940,0,'stage'],
  theatrePanels:[1.76,1.76,2,2,0x4e3a2a,0,'punch'],
  arcadePorcelain:[4.92,4.92,8,8,0xd2c7c1,6,'stone'],
  towerGallery:[3.254,2.888,1,1,0x869197,0,'balcony'],
  waveScreen:[4.054,4.777,1,1,0xf2f3ee,0,'diagonalScreen'],
  walkStone:[5.73,3.73,5,6,0xbeb8b4,12,'stone'],
  courtSteps:[7.238,1.248,7,4,0xedeae7,7,'ashlar'],
  benchSlats:[1.36,1,16,1,0xab593b,17,'teakBattens'],
  courtStone:[4,4,5,8,0x3d3940,9,'ashlar'],
  northPavers:[7.2,7.2,12,24,0xa49996,0,'courtBond'],
  northEdge:[7.2,7.2,12,72,0xcec1bd,0,'courtBond'],
  courtPavers:[7.2,7.2,24,12,0xddd1c9,0,'courtBond'],
  courtEdge:[7.2,7.2,72,12,0xe4dfda,0,'courtBond'],
  ribbonStone:[5.884,5.884,4,19,0xf1d4ad,5,'ashlar'],
  stacks:[1.832,1.552,2,5,0x53402b,1,'books'],
  examFelt:[2.736,2.736,3,3,0xaa3299,0,'felt'],
  mediaCarpet:[2.24,2.24,4,4,0xbeb7a6,4,'ashlar'],
  studyCarpet:[2.36,2.36,4,4,0x786f61,4,'ashlar'],
  libraryFelt:[1.896,1.896,1,1,0xd0bc90,0,'grain'],
  libraryCork:[1.779,1.779,1,1,0xcf9561,0,'grain'],
  stripMetal:[.666,1.332,1,1,0xe7e6dc,0,'pinholes'],
  perforatedWhite:[.604,1.208,1,1,0xf3f1e8,0,'pinholes'],
  perforatedBirch:[.671,1.342,1,1,0xe5bc82,0,'pinholes'],
  inkMesh:[1.612,1.612,1,1,0x171928,0,'ceiling'],
  acousticMesh:[1.241,1.241,1,1,0x95846e,0,'ceiling'],
  collegeTile:[3.48,3.48,4,4,0xe0d7c8,3,'ashlar'],
  studyTile:[3.636,3.636,4,4,0xbac7cb,4,'ashlar'],
  carpet:[2.12,2.12,4,4,0xaca69e,3,'ashlar'],
  dormitoryVinyl:[5.092,5.092,1,1,0xd9d2c3,7,'grain'],
  laundryStone:[2.514,2.514,4,4,0xdfdddd,12,'ashlar'],
  practiceCarpet:[1.862,1.862,4,4,0xc1bba8,24,'ashlar'],
  concertSlats:[1.28,2.97,1,1,0xe7bd81,0,'grain'],
  officeCarpet:[2.02,2.02,4,4,0xb0a38b,9,'ashlar'],
  maple:[2.44,3.61,18,1,0xbb935f,12,'ashlar'],
  blondeOak:[3.321,3.276,2,21,0xebc995,20,'running'],
  acousticOak:[1.382,1.382,1,1,0xdeb680,0,'grain'],
  scaffolding:[7.3,7.3,1,1,0x2d716e,0,'scaffold'],
  shuttering:[5.76,5.76,3,6,0xc48466,26,'running'],
  folded:[4.18,4.18,16,1,0xf2f2eb,5,'ashlar'],
  acrylicCourt:[6.311,6.311,1,1,0xf6f4f0,0,'grain'],
  rubber:[3.51,3.51,1,1,0xb5473e,0,'grain'],
  earth:[6.2,6.2,1,1,0xc19261,0,'grain'],
  truss:[3,1.45,1,1,0xefb645,0,'truss'],
  triangleSoffit:[5.4,4.676,3,3,0xf0e6d5,0,'triangleSoffit'],
  bridgeScreen:[.896,.896,1,1,0xe6e2df,0,'bridgeScreen'],
  pickets:[1.94,1,1,1,0xbebfc9,0,'pickets'],
  ironwood:[4,4,22,1,0x8c5d54,13,'ashlar'],
  teal:[8.1,8.1,1,1,0x6ebcae,0,'grain'],
  lagoon:[15,15,1,1,0x556f62,0,'water'],
  foyer:[1,1,1,1,0x436a7c,0,'foyer'],
  champagne:[4.5,4.5,7,6,0xd4c6ae,31,'brushed'],
  piano:[8,8,8,8,0xdadad6,18,'squares'],
  courtyardTile:[4.8,4.8,12,6,0xead9be,22,'stone'],
  piazza:[12,12,16,16,0xd4cbbc,12,'keys'],
  racquetNet:[.72,.72,16,16,0x182222,0,'racquetNet'],
  chain:[1.62,1.62,1,1,0x1a4137,0,'chain'],
  shawBay:[1,1,1,1,0x70747b,0,'chamber'],
  louver:[1,.98,1,1,0xe0deda,0,'slat'],
  airScreen:[1,1,1,1,0xf0efed,0,'airScreen'],
  lightBay:[1,1,1,1,0xf2f1ed,0,'lightBay'],
  solar:[2.1,1.5,1,1,0x394457,0,'solar'],
  acPlant:[1,1,1,1,0xc1c4ca,0,'ac'],
  mosaic:[7.2,7.2,4,13,0x9b9493,106,'running'],
  banded:[7.2,7.2,5,15,0xcac0b9,68,'running'],
  basalt:[5,5,6,11,0x45464b,20,'ashlar'],
  diliSlate:[2.616,2.616,13,26,0x807982,30,'running'],
  diliRed:[2.616,2.616,13,26,0xc47c68,29,'running'],
  courtyardBuff:[2.608,2.608,13,26,0xc9a885,23,'running'],
  marketWalk:[4.8,4.8,8,16,0x97938e,25,'running'],
  ashBrick:[3,3,12,24,0x796e6a,23,'running'],
  redPavers:[3.25,3.25,13,26,0xc0745d,26,'running'],
  museApron:[4.168,4.168,14,36,0xe4b979,67,'running'],
  museDrain:[2.01,.441,4,1,0xbdbdb6,9,'stone'],
  amberBrick:[5.74,5.74,34,12,0xe6be7a,49,'running'],
  guideBrick:[5.74,5.74,34,12,0x969596,23,'running'],
  windAsh:[.811,.356,1,1,0xd1a56c,0,'grain'],
  healthFloor:[5.992,5.992,6,6,0xf2d58c,2,'stone'],
  clinicVinyl:[4.17,4.17,1,1,0xeff1e9,3,'grain'],
  whiteQuartz:[1.795,1.906,1,1,0xf4eee4,0,'grain'],
  serviceFloor:[3.2,3.2,4,4,0xd4c4a8,3,'chips'],
  windStone:[1.64,1.64,2,2,0xd6c39e,3,'chips'],
  bookStone:[5.264,5.264,4,4,0xbd9b7f,37,'stone'],
  salonStone:[1.794,1.794,2,2,0x59616a,3,'chips'],
  terrazzoPale:[2.26,2.26,1,1,0xede5d7,5,'chips'],
  shawMaple:[5.11,3.19,3,28,0xe4bd82,21,'running'],
  shawTile:[6.328,6.322,8,8,0xb8b8ae,4,'stone'],
  mealTile:[5.088,5.088,8,8,0xe6e5d9,9,'stone'],
  lunaTile:[5.144,5.112,8,8,0xd8d7c9,7,'stone'],
  polished:[5.27,5.27,8,8,0xdedccd,17,'stone'],
  tactile:[.448,.448,2,2,0xcda164,14,'stone'],
  tactileStop:[.448,.448,2,2,0xcda164,12,'stone'],
  studyWall:[4.12,3.5,1,1,0xeff1ec,1,'studyWall'],
  limewash:[6.493,3.54,1,1,0xf1f0ea,4,'limewash'],
  reedMat:[.261,.244,48,5,0xeac480,13,'reedMat'],
  poolWallLight:[2.05,3.496,1,1,0xf5f3df,0,'wallLight'],
  lingVinyl:[3.548,3.548,2,2,0xfbfaf7,4,'ashlar'],
  harmoniaVinyl:[4.974,4.974,2,2,0xf1f4f6,2,'ashlar'],
  harmoniaStone:[6.4,6.4,20,20,0xcfb38e,0,'buffBond'],
  harmoniaTile:[4.48,4.48,20,20,0x9ba3ad,0,'buffBond'],
  honey:[4.5,4.5,8,16,0xe1bd89,19,'stone'],
  roomBay:[1,1,1,1,0xf0eee8,0,'chamber'],
  openBay:[1,1,1,1,0x6e6b68,0,'balcony'],
  portal:[1,1,1,1,0x45545d,0,'glass'],
  studioMirror:[1,1,1,1,0xbbc4c4,0,'glass'],
  glass:[1,1,1,1,0x526370,0,'glass'],
  perforated:[1.04,1.04,1,1,0xa44652,0,'perforated'],
  yellowTile:[1.92,1.92,32,32,0xeabb62,15,'ashlar'],
  screen:[1,1,1,1,0x8a8d92,0,'fins'],
  grill:[1,1,1,1,0xbfbeb3,0,'grill'],
  key:[1.28,.64,1,1,0xbab6af,0,'key'],
  pink:[1.4,1.4,1,1,0xc14061,0,'bloom'],
  gold:[1.4,1.4,1,1,0xeaa430,0,'bloom'],
  sprig:[1,1,1,1,0xfbfdf2,0,'sprig'],
  bouquet:[1.2,1.2,1,1,0x563848,0,'bloom'],
  bridgeStone:[6.335,5.634,5,18,0xcec7c8,15,'running'],
  promenade:[4.62,4.62,10,5,0xd2ccc3,18,'running'],
  gateGranite:[1.72,1.02,1,1,0xc3bab2,0,'grain'],
  gateSlabs:[4.8,4.8,8,8,0x81828a,11,'stone'],
  granite:[6,6,10,18,0xc3c1ba,14,'stone'],
  ash:[5,5,9,16,0x9a9c9e,12,'stone'],
  sand:[6,6,9,18,0xd3cec1,12,'stone'],
  paving:[4,4,8,12,0x9a9290,15,'stone'],
  clay:[3.6,3.6,12,24,0xad6554,24,'running'],
  buff:[3.6,3.6,12,24,0xc19461,18,'running'],
  terrazzo:[4,4,6,6,0xbeb4aa,11,'stone'],
  flutedDeck:[1.824,1.824,1,16,0xad7351,26,'ashlar'],
  retreatOak:[3.548,2.356,2,16,0xd2ad73,8,'running'],
  danceOak:[3.802,3.659,2,18,0xc18440,18,'running'],
  washedDeck:[2.87,2.928,2,16,0xb4aca7,48,'running'],
  oakDeck:[3.7,3.16,2,18,0xd0a27a,36,'running'],
  deck:[4.5,4.5,2,32,0x805b45,18,'running'],
  slate:[4,4,8,18,0x747675,15,'running'],
  limestone:[5.4,5.4,9,18,0xdedcd6,13,'running'],
  paleBrick:[3.6,3.6,10,27,0xd4cab6,18,'running'],
  rearBrick:[3.6,3.6,10,31,0xb1aaae,21,'running'],
  greyBrick:[3.6,3.6,10,31,0x656269,16,'running'],
  redBrick:[3.6,3.6,10,29,0x924f3a,20,'running'],
  ochre:[3.6,3.6,10,29,0xa85a3b,22,'running'],
  loftyRibs:[.739,1.19,18,1,0xffe7a7,12,'ashlar'],
  teaMarble:[2.911,2.168,1,1,0xf2ebda,0,'creamMarble'],
  loftyTiles:[1.68,1.68,14,14,0x2c5141,14,'ashlar'],
  loftySlate:[3.59,3.59,6,3,0x786754,9,'running'],
  loftyGlass:[.954,.328,34,1,0x978166,31,'ashlar'],
  vitreous:[2.16,2.16,14,14,0xdadfdd,17,'ashlar'],
  libraryMarble:[6.472,6.472,4,4,0xf3eee2,5,'ashlar'],
  honedTile:[5.208,5.20,8,8,0xddd9c7,8,'stone'],
  shawVein:[5.74,5.392,5,6,0xe7e4e0,3,'stone'],
  shawCalcite:[5.018,5.018,4,4,0xe9dfcf,9,'stone'],
  foyerMarble:[5.04,5.04,4,4,0xe7e1d5,6,'ashlar'],
  porcelain:[4.8,4.8,4,6,0xe5e3df,6,'ashlar'],
  quartz:[6,6,6,9,0xe0d7c7,12,'ashlar'],
  charcoal:[6,6,6,12,0x56565a,12,'ashlar'],
  terrazza:[6,6,6,6,0x9a9591,15,'ashlar'],
  acoustic:[1,1,3,2,0xb2a595,0,'barrel'],
  zinc:[6,6,5,3,0x96999b,7,'ashlar'],
  beech:[2.74,3.67,1,1,0xc18b5d,0,'grain'],
  diffuserWood:[1.4,1.4,8,8,0xc6905f,0,'grain'],
  timber:[4,4,24,1,0x986034,19,'ashlar'],
  wall:[6,6,6,3,0xcfc9bd,11,'ashlar'],
  avenue:[1,8,3,1,0x5a5c60,0,'carriageway'],
  highway:[1,9,4,1,0x5e6166,0,'carriageway'],
  twoway:[1,8,2,1,0x636469,0,'carriageway'],
  serviceLane:[1,8,1,1,0x636368,0,'carriageway'],
  asphalt:[5,5,1,1,0x62646a,0,'grain'],
  lawn:[14,14,1,1,0x78994c,0,'grass'],
  sedum:[8,8,1,1,0x778c42,0,'grass'],
  hedge:[3,3,1,1,0x416c3a,0,'leaves'],
  lapPool:[13.4,13.4,1,1,0x456565,0,'water'],
  reflection:[12,12,1,1,0x456565,0,'water'],
  roof:[6,6,6,6,0x989794,15,'stone']
}

function canvas(w,h=w) {
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d')
}
function texture(ctx,wrap=true){
  const t=new T.CanvasTexture(ctx.canvas)
  t.colorSpace=T.SRGBColorSpace
  if(wrap)t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  return t
}
const random=(seed=2014)=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
const rgb=(hex,t)=>'rgb('+[(hex>>16)+t,((hex>>8)&255)+t,(hex&255)+t].map(x=>Math.round(x)).join(',')+')'
// Seamless, irregular vegetation and wind bands. Independent grids avoid
// a checkerboard on distant, uninterrupted sheets of water or grass.
function valueNoise(seed,w,h,size){
  const rng=random(seed)
  const data=Float32Array.from({length:w*h},()=>rng()-.5)
  return (i,j)=>{
    const a=i*w/size,b=j*h/size
    const x=Math.floor(a),z=Math.floor(b)
    const u=(a-x)**2*(3-2*(a-x)),v=(b-z)**2*(3-2*(b-z))
    const l=x%w,r=(x+1)%w,p=z%h*w,q=(z+1)%h*w
    return (data[p+l]*(1-u)+data[p+r]*u)*(1-v)+(data[q+l]*(1-u)+data[q+r]*u)*v
  }
}
function surfaceTexture(name){
  const [,,cols,rows,base,variation,kind]=surfaces[name]
  const size=kind==='breccia'||kind==='buffBond'||kind==='courtBond'||kind==='books'||kind==='grass'||kind==='leaves'||kind==='water'?512:256
  const w=size/cols,h=size/rows,rng=random(base)
  const ctx=canvas(size)
  ctx.fillStyle=rgb(base,0);ctx.fillRect(0,0,size,size)
  if(kind==='oxide'){
    // Large patches of original mill scale, long rain tracks and folds
    // at the vertical joints of the weathering steel in panorama 161.
    for(let i=0;i<cols;i++){
      const shade=rng()*17-9
      for(let j=0;j<rows;j++){
        ctx.fillStyle=rgb(base,shade+rng()*12-6);ctx.fillRect(i*w,j*h,w,h)
        ctx.fillStyle='#47231d';ctx.fillRect(i*w,j*h,w,.469)
      }
      for(let j=0;j<104;j++){
        const x=(i+rng())*w
        ctx.fillStyle=rng()<.5?'rgba(39,23,11,.061)':'rgba(248,139,62,.07)'
        ctx.fillRect(x,rng()*size-.3*size,.24+rng()*1.3,h*(.61+rng()*1.36))
      }
      ctx.fillStyle='#4b291d';ctx.fillRect(i*w,0,.934,size)
      ctx.fillStyle='#ba7550';ctx.fillRect(i*w+.979,0,.576,size)
    }
  }
  if(kind==='punch'){
    const p=size/44
    for(let i=0;i<44;i++)for(let j=0;j<44;j++){
      ctx.fillStyle='#a67f58';ctx.beginPath();ctx.arc((i+.5)*p,(j+.53)*p,1.99,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#271c1b';ctx.beginPath();ctx.arc((i+.5)*p,(j+.44)*p,1.861,0,Math.PI*2);ctx.fill()
    }
  }
  if(kind==='breccia'){
    // Two cuts of warm stone in the restaurant. The coarser one is
    // the polished display case. Its lip follows the curved nosing.
    const dark=name==='leBrown'
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      ctx.fillStyle=rgb(base,(rng()-.5)*13)
      ctx.fillRect(i*w,j*h,w,h)
    }
    for(let n=0;n<(dark?183:107);n++){
      ctx.save()
      ctx.translate(rng()*size,rng()*size);ctx.rotate(rng()*3.142)
      let a=0
      const distance=43+224*rng()
      ctx.beginPath();ctx.moveTo(-distance/2,0)
      for(let j=-distance/2;j<distance/2;j+=2){
        a+=(rng()-.497)*7.1
        ctx.lineTo(j,4*Math.sin(j*.086)+a)
      }
      for(const width of [5.132,1.51,.795]){
        ctx.lineWidth=width
        ctx.strokeStyle=n%5?'rgba(255,232,194,'+(dark?.123:.042)/width+')':'rgba(80,55,40,.037)'
        ctx.stroke()
      }
      ctx.restore()
    }
    if(!dark){
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        ctx.fillStyle=name==='adminCalcite'?'#a3835a43':name==='banquetMarble'?'#79542f3b':'#563615c8';ctx.fillRect(i*w,j*h,1.128,h);ctx.fillRect(i*w,j*h,w,1.128)
        ctx.fillStyle='#f7ead984';ctx.fillRect(i*w+1.17,j*h,.53,h);ctx.fillRect(i*w,j*h+1.17,w,.53)
      }
    }
  }
  if(kind==='creamMarble'){
    // Dark veins in pale marble, with smaller, lighter branches.
    ctx.lineCap='round'
    for(let n=0;n<15;n++){
      const x=rng()*size*2-size,drift=rng()*.866+.571
      const phase=rng()*6,base=rng()*9
      const vein=i=>x+drift*i+5.37*Math.sin(phase+i*.067)+11.34*Math.sin(i*.021+base)+2.18*Math.sin(.268*i+phase)
      for(const [width,alpha] of [[22,.043],[6,.081],[1.31,.218]]){
        ctx.lineWidth=width;ctx.strokeStyle='rgba(84,65,49,'+alpha+')'
        ctx.beginPath()
        for(let i=0;i<size;i+=3)ctx.lineTo(vein(i)+rng()*3,i)
        ctx.stroke()
      }
      for(let n=0;n<4;n++){
        const y=rng()*size
        ctx.beginPath();ctx.moveTo(vein(y),y)
        for(let j=0;j<21;j++)ctx.lineTo(vein(y+2*j)+.93*j+rng()*2,y+2*j)
        ctx.lineWidth=.66;ctx.stroke()
      }
    }
  }
  if(kind==='travertine'){
    // Wide slabs interrupted by a narrow course with much shorter joints.
    for(let j=0;j<6;j++)for(const thin of [false,true]){
      const n=thin?12:3,v=h*(j+(thin?.842:0)),d=h*(thin?.158:.842),a=size/n
      for(let i=-1;i<n;i++){
        const u=a*(i+(thin?0:.25+.5*(j&1)))
        ctx.fillStyle=rgb(base,(rng()-.5)*13)
        ctx.fillRect(u,v,a+.9,d+.9)
        ctx.fillStyle='rgba(41,35,29,.37)'
        ctx.fillRect(u,v,.68,d);ctx.fillRect(u,v,a+.5,.719)
        ctx.fillStyle='rgba(240,220,178,.38)'
        ctx.fillRect(u+.72,v+.74,a-.72,.61)
      }
    }
  }
  if(kind==='stripBoard'){
    const dark=name==='darkBoards'
    for(let j=0;j<rows;j++){
      const offset=rng()
      for(let i=-1;i<cols;i++){
        const u=(i+offset)*w,v=j*h
        ctx.fillStyle=rgb(base,(rng()-.5)*(dark?14:name==='lectureBoards'?42:77))
        ctx.fillRect(u,v,w+.09,h+.09)
        for(let k=0;k<24;k++){
          ctx.strokeStyle=rng()>.42?'rgba(24,15,12,.076)':'rgba(255,230,202,.093)'
          ctx.lineWidth=.16+rng()*.251
          const y=v+rng()*h
          ctx.beginPath();ctx.moveTo(u,y);ctx.quadraticCurveTo(u+w*.58,y+rng()*2-1,u+w,y);ctx.stroke()
        }
        ctx.fillStyle=dark?'rgba(248,223,186,.126)':'rgba(54,31,12,.173)'
        ctx.fillRect(u,v,w,.336);ctx.fillRect(u,v,.386,h)
      }
    }
    return texture(ctx)
  }
  if(kind==='goldLines'){
    // Thin calcite veins branching over the almost black rear wall of 101.
    for(let j=0;j<107;j++){
      const x0=rng()*size,y0=rng()*size,n=9+rng()*38
      let x=x0,y=y0
      ctx.strokeStyle=j%5?'rgba(224,193,118,.36)':'rgba(248,235,184,.58)'
      ctx.lineWidth=.117+rng()**3*1.049
      ctx.beginPath();ctx.moveTo(x,y)
      for(let i=0;i<n;i++){
        x+=rng()*6-2.67
        y+=rng()*6-2.069
        ctx.lineTo(x,y)
        if(rng()<.194){
          ctx.lineTo(x+2.614*rng(),y-6.415*rng())
          ctx.moveTo(x,y)
        }
      }
      ctx.stroke()
    }
    return texture(ctx)
  }
  if(kind==='acousticRibs'){
    // The narrow grooved acoustic lining in both boardrooms.
    for(let i=0;i<size;i++){
      ctx.fillStyle=rgb(base,5*Math.sin(i*.233)+3*Math.sin(i*1.59)+7*rng())
      ctx.fillRect(i,0,1,size)
    }
    for(let i=0;i<76;i++){
      const u=i*size/76
      ctx.fillStyle='rgba(36,11,6,.57)';ctx.fillRect(u,0,.885,size)
      ctx.fillStyle='rgba(250,222,160,.28)';ctx.fillRect(u+1.033,0,1.194,size)
    }
    const grad=ctx.createLinearGradient(0,0,0,size)
    grad.addColorStop(0,'rgba(61,22,6,.20)')
    grad.addColorStop(.071,'rgba(255,220,163,.074)')
    grad.addColorStop(.783,'rgba(233,155,49,.01)')
    grad.addColorStop(1,'rgba(22,9,3,.15)')
    ctx.fillStyle=grad;ctx.fillRect(0,0,size,size)
    return texture(ctx)
  }
  if(kind==='walnut'){
    const atBase=name==='soundPanel'
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const angle=(x/size)*Math.PI*2
      const value=10*Math.sin(angle)+10*Math.sin(angle+.19)+5*Math.cos(angle*2)
      ctx.fillStyle=rgb(base,value+4*rng()+2*Math.sin(x*1.75)+3*Math.sin(x*.425+.004*y)-6*y/size)
      ctx.fillRect(x,y,1,1)
    }
    if(atBase){
      ctx.fillStyle='rgba(50,19,12,.433)'
      for(let i=0;i<43;i++)for(let j=0;j<87;j++){
        ctx.fillRect(size*(i+.5*(j%2))/43,size*j/87,1.763,1.152)
      }
    }
    return texture(ctx)
  }
  if(kind==='houseWall'){
    // The soft falloff on the slats is baked in, below the row of spots.
    for(let j=0;j<size;j++){
      const y=(j+.5)/size,p=Math.sin(Math.min(1.57,31*y))*Math.exp(-y*2.624)
      const r=(.119+Math.sqrt(y)*.831)*size
      const glow=ctx.createLinearGradient(size*.5-r,0,size*.5+r,0)
      for(const [t,v] of [[0,.01],[.25,.081],[.416,.637],[.5,1],[.584,.637],[.75,.081],[1,.01]])
        glow.addColorStop(t,'rgba(255,232,188,'+p*v+')')
      ctx.fillStyle=glow;ctx.fillRect(0,j,size,1)
    }
    for(let i=0;i<61;i++){
      ctx.fillStyle='rgba(67,31,14,.316)';ctx.fillRect(i*size/61,0,.742,size)
      ctx.fillStyle='rgba(255,225,167,.227)';ctx.fillRect(i*size/61+.719,0,1.361,size)
    }
    return texture(ctx)
  }
  if(kind==='stage'){
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      ctx.fillStyle=rgb(base,(rng()-.5)*11)
      ctx.fillRect(i*w,j*h,w,h)
      ctx.fillStyle='#817e72';ctx.fillRect(i*w,j*h,.565,h);ctx.fillRect(i*w,j*h,w,.449)
    }
    for(let i=0;i<87;i++){
      const x=rng()*size,y=rng()*size
      ctx.strokeStyle='rgba(234,232,224,.192)';ctx.lineWidth=.477
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rng()*14-7,y+rng()*11-5);ctx.stroke()
    }
  }
  if(kind==='wallLight'){
    // Repeated light pools on matte plaster. The cone widens towards
    // the floor while the beam loses intensity. No new realtime lights.
    for(let j=0;j<size;j++){
      const t=j/size,l=Math.min(1,t*6.7),base=1-.115*(1-l)-.128*t*t
      ctx.fillStyle=rgb(base<.95?0xd5cebd:0xd8d1c1,Math.round((base-.916)*146))
      ctx.fillRect(0,j,size,1)
      const span=8+size*Math.pow(t,.715)*.926
      const glow=ctx.createLinearGradient(size/2-span,0,size/2+span,0)
      const power=Math.sin(Math.min(t*7.65,1.57))*Math.pow(1-t,1.53)
      for(const [x,y] of [[0,0],[.172,.23],[.352,.86],[.5,1],[.648,.86],[.828,.23],[1,0]])
        glow.addColorStop(x,'rgba(255,252,216,'+power*y+')')
      ctx.fillStyle=glow
      ctx.fillRect(0,j,size,1)
    }
    return texture(ctx)
  }
  if(kind==='studyWall'){
    // Diffuse falloff on the two short walls that are seen at arm's length.
    const daylight=ctx.createLinearGradient(0,0,size,0)
    for(const [p,t] of [[0,'#d5d9ce'],[.06,'#dee2d7'],[.52,'#f6f9ef'],[.91,'#e5e8dd'],[1,'#d5d9ce']])daylight.addColorStop(p,t)
    ctx.fillStyle=daylight
    ctx.fillRect(0,0,size,size)
    const wash=ctx.createLinearGradient(0,0,0,size)
    for(const [p,a] of [[0,.119],[.138,0],[.473,.025],[.796,.131],[1,.211]])wash.addColorStop(p,'rgba(90,87,59,'+a+')')
    ctx.fillStyle=wash
    ctx.fillRect(0,0,size,size)
    return texture(ctx)
  }
  if(kind==='limewash'){
    // Above the skirting in the ball rooms, light grades away from the
    // window even across an otherwise unbroken stretch of white paint.
    const wash=ctx.createLinearGradient(0,0,size,0)
    for(const [p,t] of [[0,'#bdc0c2'],[.086,'#d7dadf'],[.326,'#e1e2e5'],[.762,'#f1f0ee'],[.964,'#fafaf8'],[1,'#c6ccd0']])
      wash.addColorStop(p,t)
    ctx.fillStyle=wash
    ctx.fillRect(0,0,size,size)
    const shade=ctx.createLinearGradient(0,0,0,size)
    for(const [p,t] of [[0,.16],[.106,.035],[.39,0],[.914,.035],[1,.187]])
      shade.addColorStop(p,'rgba(52,50,54,'+t+')')
    ctx.fillStyle=shade
    ctx.fillRect(0,0,size,size)
    for(let i=0;i<18546;i++){
      ctx.fillStyle=rng()>.5?'#4243440c':'#f9fafa2c'
      ctx.fillRect(rng()*size,rng()*size,1+3*rng(),1.2)
    }
    return texture(ctx)
  }
  if(kind==='reedMat'){
    for(let i=0;i<cols;i++){
      ctx.fillStyle=rgb(base,(rng()-.5)*variation)
      ctx.fillRect(i*w,0,w,size)
      ctx.fillStyle='#66320c55'
      ctx.fillRect(i*w,0,1,size)
      ctx.fillStyle='#f8e1af90'
      ctx.fillRect(i*w+1,0,1.34,size)
      for(let j=0;j<rows;j++){
        ctx.fillStyle=i%2?'#7035144a':'#ffe2ab78'
        ctx.fillRect(i*w,h*j+.453,w,2.19)
      }
    }
    return texture(ctx)
  }
  if(kind==='books'){
    // Narrow vertical shadows, publisher's rules, library labels and the
    // dark strip of air above the spines. Every shelf shares this one tile.
    const palette=[0x314968,0xb89472,0xe2d4b7,0xe4dcba,0x4b6286,0x493641,0x883031,0x4c6d6d,
      0x172d4e,0x423f39,0xf2e5c7,0xd2d0ca,0xa3744f,0x6388a4,0x945e41,0x5a2122,0xaa3928,0xb68b67]
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*w,y=j*h
      ctx.fillStyle='#3c2d28';ctx.fillRect(x,y,w,h)
      let hue=0,height=0,width=0
      for(let t=6;t<w-9;){
        const r=rng()
        if(t===6||r<.741){
          hue=palette[Math.floor(rng()*palette.length)]
          height=h*(.491+rng()*.391)
          width=6+rng()*10
        }
        const size=Math.min(w-t-5,width),H=h-height-7
        if(size<3)break
        const u=x+t,v=y+H
        ctx.fillStyle=rgb(hue,rng()*12-6);ctx.fillRect(u,v,size,height)
        ctx.fillStyle='#ffffff48';ctx.fillRect(u,v,size*.17,height)
        ctx.fillStyle='#2110087c';ctx.fillRect(u+size-1.26,v,1.24,height)
        ctx.fillStyle=height>68?'#ddbb72':'#fff9e4'
        for(let l=0;l<4;l++){
          ctx.fillRect(u+1.1,v+6+l*2.611,size-2.134-(l%2)*.96,1.22)
        }
        if(rng()<.64)ctx.fillRect(u+.79,v+height-22.2,size-1.7,1.041)
        ctx.fillStyle='#eee8d6';ctx.fillRect(u+.376,y+h-22,size-1,10)
        ctx.fillStyle=rng()<.37?'#903026':'#463b3a';ctx.fillRect(u+1.343,y+h-18,size-2.77,1.632)
        t+=width+.686
        if(rng()<.096)t+=rng()*13
      }
      ctx.fillStyle='#42271b';ctx.fillRect(x,y,w,6.27)
      ctx.fillStyle='#ac7848';ctx.fillRect(x,y+h-7,w,7.741);ctx.fillRect(x-4,y,8,h)
      ctx.fillStyle='#d7a067';ctx.fillRect(x,y+h-6,w,1.541);ctx.fillRect(x-3.8,y,1.5,h)
      ctx.fillStyle='#24120661';ctx.fillRect(x+4,y,3.741,h)
    }
    return texture(ctx)
  }
  if(kind==='barrel'){
    // One bay of a curved, translucent roadside enclosure. Ribs in
    // both directions remain legible even at the aerial camera distance.
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*w,y=j*h
      ctx.fillStyle=rgb(base,rng()*24-11);ctx.fillRect(x,y,w+1,h+1)
      ctx.fillStyle='#756d61';ctx.fillRect(x,y,6,h);ctx.fillRect(x,y,w,5)
      ctx.fillStyle='#fff8e9';ctx.fillRect(x,y,4.07,h);ctx.fillRect(x,y,w,3.29)
      ctx.fillStyle='#d8cbb82f'
      for(let l=0;l<8;l++)ctx.fillRect(x+2,y+2+rng()*(h*.994),w-3,rng()*7.31)
    }
    return texture(ctx)
  }
  if(kind==='sprig'){
    ctx.clearRect(0,0,size,size)
    for(let j=0;j<19;j++){
      const a=j*2.4,r=39+rng()*66
      const x=126+r*Math.cos(a),y=128+r*Math.sin(a)
      ctx.beginPath();ctx.moveTo(126,139);ctx.lineTo(x,y)
      ctx.strokeStyle='#aea9a3';ctx.lineWidth=2.5;ctx.stroke()
      for(let n=0;n<13;n++){
        const theta=n*2.33+.22*a,h=rng()*1.01
        ctx.fillStyle=rgb(0xcdcdce,95*rng()-42+15*Math.cos(a))
        ctx.beginPath()
        ctx.ellipse((x-128)*h+128+13*Math.cos(theta),(y-128)*h+128+16*Math.sin(theta),8.2+rng()*7,4+5*rng(),theta,0,Math.PI*2)
        ctx.fill()
      }
    }
    return texture(ctx)
  }
  if(kind==='carriageway'){
    // Across the texture: gutter, edge lines, wheel bands and dashed paint.
    const pad=cols<2?12:cols===2?11:8,span=(size-pad*2)/cols
    for(const j of [0,1]){
      const x=j===0?0:size-pad
      ctx.fillStyle='#717175';ctx.fillRect(x,0,pad,size)
      ctx.fillStyle='#adaba5';ctx.fillRect(x+(j?pad-4:0),0,4,size)
      ctx.fillStyle=cols===4?'#ddd9c9':'#d7b971'
      ctx.fillRect(x+(j?-3:pad+.5),0,cols===4?2.4:2.9,size)
      for(let h=0;h<size;h+=32){
        ctx.fillStyle='#878580';ctx.fillRect(x,h,pad,1)
      }
    }
    for(let i=0;i<cols;i++){
      const left=pad+span*i
      for(const k of [.274,.736]){
        const x=left+span*k
        const wear=ctx.createLinearGradient(x-9,0,x+9,0)
        wear.addColorStop(0,'rgba(30,27,25,0)');wear.addColorStop(.5,'rgba(30,27,25,.108)')
        wear.addColorStop(1,'rgba(30,27,25,0)');ctx.fillStyle=wear;ctx.fillRect(x-9,0,18,256)
      }
      if(i>0){
        ctx.fillStyle=cols===2?'#e4d8b7':'#e0e0d7'
        const thickness=cols===4?2.71:3.92
        ctx.fillRect(left-thickness*.5,8,thickness,108)
      }
    }
  }
  if(kind==='foyer'){
    const grad=ctx.createLinearGradient(0,0,0,256)
    for(const [t,c] of [[0,'#203042'],[.16,'#2d4250'],[.43,'#668292'],[.69,'#67838a'],[.73,'#546b6a'],[.81,'#3d5360'],[1,'#455960']])grad.addColorStop(t,c)
    ctx.fillStyle=grad;ctx.fillRect(0,0,256,256)
    for(let j=0;j<48;j++){
      const x=rng()*256
      ctx.fillStyle=j%3?'rgba(18,32,42,.15)':'rgba(240,233,212,.08)'
      ctx.fillRect(x,128+rng()*74,3+12*rng(),103)
    }
    for(const i of [30,111,151,203]){
      ctx.fillStyle='rgba(16,26,30,.53)'
      ctx.fillRect(0,i,256,1.6)
      ctx.fillStyle='#d8d2b7';ctx.fillRect(0,i+2,256,.56)
    }
    for(const i of [0,127,251]){
      ctx.fillStyle=i===127?'rgba(28,39,43,.37)':'#394144';ctx.fillRect(i,0,i===127?2:5,256)
      ctx.fillStyle='rgba(239,234,221,.38)';ctx.fillRect(i+4,0,2,256)
    }
    for(let i=0;i<10;i++){
      ctx.fillStyle='rgba(238,240,216,.068)'
      ctx.beginPath();ctx.moveTo(256-i*15,0);ctx.lineTo(224-i*15,0)
      ctx.lineTo(151-i*15,256);ctx.lineTo(173-i*15,256);ctx.fill()
    }
  }
  if(kind==='truss'){
    ctx.clearRect(0,0,256,256)
    ctx.lineWidth=8;ctx.strokeStyle='#d69429';ctx.beginPath()
    ctx.moveTo(0,244);ctx.lineTo(128,8);ctx.lineTo(256,246);ctx.moveTo(3,0);ctx.lineTo(3,256)
    ctx.stroke()
    ctx.lineWidth=3.45;ctx.strokeStyle='#fdd573';ctx.stroke()
    for(const y of [0,242]){
      ctx.fillStyle='#aa641b';ctx.fillRect(0,y,256,14)
      ctx.fillStyle='#f2b537';ctx.fillRect(0,y+1,256,7)
    }
    return texture(ctx)
  }
  if(kind==='scaffold'){
    const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    for(let i=0;i<2;i++)for(let j=0;j<6;j++){
      r(j*43+2,i*128+27,39,77,'#1d393c8c')
      r(j*43+1,i*128+80,39,12,'#204d4f8c')
      r(0,i*128+111,256,16,'#b7b9af48')
      r(0,i*128+105,256,5,'#438279')
    }
    for(let i=0;i<256;i+=16){
      r(i,0,2,256,'#2c3c4196');r(i+1,0,1.6,256,'#a4b78080')
      r(0,i,256,2,'#6e9b7ad9');r(0,i+2,256,1.6,'#2b4c4db0')
    }
    ctx.lineWidth=5;ctx.strokeStyle='#1c454a';ctx.beginPath()
    ctx.moveTo(0,0);ctx.lineTo(256,256);ctx.moveTo(0,256);ctx.lineTo(256,0);ctx.stroke()
    ctx.lineWidth=2;ctx.strokeStyle='#a6b2ae';ctx.stroke()
    r(0,123,256,3,'#345352');r(0,1,256,6,'#654f34')
    r(0,9,256,2,'#cca151')
  }
  if(kind==='triangleSoffit'){
    // Equilateral aluminium panels and the narrow dark shadow joints.
    ctx.beginPath()
    for(let j=0;j<=2;j++){
      ctx.moveTo(0,j*128)
      ctx.lineTo(256,j*128)
    }
    for(let j=-1;j<=3;j++){
      ctx.moveTo(j*128,0)
      ctx.lineTo(j*128+128,256)
      ctx.moveTo(j*128,0)
      ctx.lineTo(j*128-128,256)
    }
    ctx.strokeStyle='#998d7c'
    ctx.lineWidth=1.11
    ctx.stroke()
    for(const [x,z] of [[64,42],[192,214]]){
      ctx.fillStyle='#ae9e86'
      ctx.beginPath();ctx.arc(x,z,5.32,0,2*Math.PI);ctx.fill()
      ctx.fillStyle='#fff7e6'
      ctx.beginPath();ctx.arc(x,z+.41,4.33,0,2*Math.PI);ctx.fill()
    }
    return texture(ctx)
  }
  if(kind==='bridgeScreen'){
    // The bridge screen is punched through, so that the pool and the
    // lawn remain visible between the tilted uprights at walking height.
    ctx.fillStyle='#fffdf7'
    ctx.fillRect(0,0,size,size)
    ctx.globalCompositeOperation='destination-out'
    for(let j=0;j<16;j++)for(let i=-1;i<16;i++){
      ctx.beginPath()
      ctx.ellipse(i*16+(j%2)*8+4,j*16+8,6.4,5.6,0,0,Math.PI*2)
      ctx.fill()
    }
    ctx.globalCompositeOperation='source-over'
    return texture(ctx)
  }
  if(kind==='pickets'){
    ctx.clearRect(0,0,size,size)
    for(let i=0;i<256;i+=16){
      ctx.fillStyle='#7d848f';ctx.fillRect(i,0,4.1,256)
      ctx.fillStyle='#dcdedd';ctx.fillRect(i,0,2.6,256)
      ctx.fillStyle='#fbf7ed';ctx.fillRect(i,0,1.4,256)
    }
    return texture(ctx)
  }
  if(kind==='racquetNet'){
    ctx.clearRect(0,0,size,size)
    ctx.fillStyle='#22292b'
    for(let i=0;i<256;i+=16){
      ctx.fillRect(i,0,2.25,256);ctx.fillRect(0,i,256,2.25)
      for(let j=0;j<256;j+=16)ctx.fillRect(i-.53,j-.53,3.41,3.41)
    }
    return texture(ctx)
  }
  if(kind==='chain'){
    ctx.clearRect(0,0,size,size)
    ctx.strokeStyle='#2f5747';ctx.lineWidth=1.6
    ctx.beginPath()
    for(let i=-256;i<512;i+=16){
      ctx.moveTo(i,0);ctx.lineTo(i+256,256)
      ctx.moveTo(i,0);ctx.lineTo(i-256,256)
    }
    ctx.stroke()
    return texture(ctx)
  }
  if(kind==='teakBattens'){
    for(let i=0;i<cols;i++){
      const x=i*w
      ctx.fillStyle=rgb(base,19*rng()-13);ctx.fillRect(x,0,w,size)
      ctx.fillStyle='#4b2824';ctx.fillRect(x,0,1.39,size)
      ctx.fillStyle='#f0a176';ctx.fillRect(x+1.41,0,.79,size)
      for(let j=0;j<9;j++){
        ctx.strokeStyle=j%2?'#fed7a62b':'#49131025';ctx.lineWidth=.67
        const u=x+1.782+rng()*(w-2.211),a=rng()*4
        ctx.beginPath();ctx.moveTo(u,0)
        for(let n=1;n<=16;n++)ctx.lineTo(u+Math.sin(n*.21+a)*.795,n*size/16)
        ctx.stroke()
      }
    }
    return texture(ctx)
  }
  if(kind==='buffBond'){
    // The paving of 185d mixes whole and half slabs. The upper terrace
    // in 198d uses smaller square tiles and a thin, pale mortar line.
    const stone=name==='harmoniaStone'
    const palette=[0xcfb28f,0xd9bea1,0xc5a887,0xe4cdb3,0xceb094,0xbfa58d,0xd8b998]
    for(let j=0;j<rows;j++)for(let i=0;i<cols;){
      const span=stone&&i<cols-1&&rng()>.29?2:1
      const tone=stone?palette[Math.floor(rng()*palette.length)]:base
      const x=w*i,y=h*j
      ctx.fillStyle=rgb(tone,(rng()-.5)*(stone?23:9))
      ctx.fillRect(x,y,w*span+1,h+1)
      if(stone){
        ctx.fillStyle='#3f2c2180'
        ctx.fillRect(x,y,.543+rng()*.431,h)
        ctx.fillRect(x,y,w*span,.484+rng()*.241)
        ctx.fillStyle='#fff7e664'
        ctx.fillRect(x+1,y+1,w*span-2,.652)
        ctx.fillRect(x+1,y+1,.622,h-2)
      }else{
        ctx.fillStyle='#59636c79'
        ctx.fillRect(x,y,w,.662)
        ctx.fillRect(x,y,.636,h)
        ctx.fillStyle='#e3dfceaf'
        ctx.fillRect(x+.672,y+.7,w,.823)
        ctx.fillRect(x+.672,y+.7,.805,h)
      }
      i+=span
    }
  }
  if(kind==='courtBond'){
    // The paving turns a quarter turn on the lower square. The joints
    // in both views sit on a 10 cm grid. A broad course alternates with
    // two narrow ones. Avoid a high-poly tile for every single stone.
    const lower=name.startsWith('court')
    const thin=name.endsWith('Edge')
    const tones=lower
      ?thin?[0xf3efeb,0xebe4df,0xe3d9cf,0xcec2ba,0xf2efed,0xe3dcdb]
        :[0xb7aea6,0xd0c6be,0xeee9e4,0xe7dfd6,0xded6d1,0xd6d2cf]
      :thin?[0xd2c3bd,0xa79994,0xcbc2bf,0xe3d8d0,0x8a807d,0xb3a4a0]
        :[0x827777,0x766c6b,0x9c8f8d,0xb1a4a0,0xdbd0cc,0xcac0bc,0xa89c9b]
    const t=size/72
    ctx.save()
    if(lower)ctx.transform(0,1,1,0,0,0)
    for(let j=0;j<72;){
      const row=thin?1:j%6===0?3:j%6===3?1+(rng()<.52?0:1):6-j%6
      for(let i=0;i<72;){
        const step=72-i<8?72-i:rng()<.651?6:4
        const x=i*t,y=j*t
        const tone=tones[Math.floor(rng()*tones.length)]
        ctx.fillStyle=rgb(tone,(rng()-.5)*13)
        ctx.fillRect(x,y,step*t+1,row*t+1)
        ctx.fillStyle=lower?'#51474561':'#443d3f88'
        ctx.fillRect(x,y,.47,row*t)
        ctx.fillRect(x,y,step*t,.51)
        ctx.fillStyle='#fff9e932'
        ctx.fillRect(x+.58,y+.58,step*t-.76,.47)
        i+=step
      }
      j+=row
    }
    ctx.restore()
    if(name==='courtPavers'){
      // Shallow parallel cuts on the darker inlaid paving (VR 192 d).
      ctx.lineWidth=.71
      ctx.strokeStyle='#6b574e80'
      ctx.beginPath()
      for(let j=-40;j<=120;j++){
        ctx.moveTo(0,size*j/120)
        ctx.lineTo(size,size*(j+40)/120)
      }
      ctx.stroke()
    }
  }
  if(variation){
    for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
      const x=(i+(kind==='running'?.5*(j%2):0))*w,y=j*h
      const darkTile=kind==='squares'&&((i+2*j)%5===0||((i-j)%4===0&&j%2===0))
      const keyTile=kind==='keys'&&((i+Math.floor(j/3))%7===0&&(j%4<3))
      const clay=name==='courtyardTile'&&((i+2*j)%4===1||(3*i-j)%5===2)
      ctx.fillStyle=rgb(darkTile?0x999a9b:keyTile?0x9e9287:clay?0xd6b9a3:base,(rng()-.5)*variation)
      ctx.fillRect(x,y,w+1,h+1)
      ctx.fillStyle='rgba(255,255,245,.17)'
      ctx.fillRect(x,y+1,w,.85);ctx.fillRect(x+1,y,.8,h)
      ctx.fillStyle=name==='meetingGranite'||name==='meetingTimber'||name==='meetingCloth'||name==='lectureTiles'?'rgba(97,75,71,.106)':name==='shawVein'?'rgba(86,78,76,.047)':name==='shawCalcite'?'rgba(86,78,76,.081)':name==='loftyTiles'?'rgba(215,210,181,.93)':name==='loftySlate'?'rgba(29,26,22,.191)':name==='shawTile'?'rgba(49,48,38,.154)':name==='practiceCarpet'?'rgba(82,71,67,.15)':name==='harmoniaVinyl'||name==='lingVinyl'?'rgba(61,77,97,.086)':name==='courtSteps'?'rgba(74,77,79,.19)':name==='collegeTile'?'rgba(86,62,39,.126)':name==='studyTile'?'rgba(57,73,84,.157)':name==='libraryMarble'?'rgba(66,47,20,.125)':kind==='ashlar'?'rgba(24,29,31,.40)':'rgba(28,24,20,.28)'
      ctx.fillRect(x,y,w,.85);ctx.fillRect(x,y,.85,h)
    }
  }
  if(kind==='chamber'||kind==='balcony'){
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    const balcony=kind==='balcony'
    const dark=name==='shawBay'
    const wall=dark?'#7f858e':'#eae7e1'
    rect(0,0,256,256,wall)
    rect(0,5,256,37,dark?'#6e7278':'#cecfc9')
    rect(0,13,256,228,balcony?'#4b4643':wall)
    if(balcony)rect(9,20,236,220,'#63605c')
    const x=balcony?32:61,y=balcony?36:39,w=balcony?190:145,h=balcony?182:146
    rect(x-9,y-9,w+18,h+18,dark?'#4c5159':'#a0a097')
    rect(x-4,y-4,w+8,h+8,'#343b41')
    const g=ctx.createLinearGradient(0,y,0,h+y)
    g.addColorStop(0,'#303944');g.addColorStop(.42,'#638495')
    g.addColorStop(.55,'#557586');g.addColorStop(.74,'#405763');g.addColorStop(1,'#2f3e46')
    rect(x,y,w,h,g)
    rect(x+w*.48,y,4,h,'#252d36');rect(x,y+38,w,5,'#353943')
    rect(x+3,y+2,w-6,3,'#98aaac')
    for(let i=0;i<5;i++)rect(x+7+i*4,y+4,2,h-4,'#71818a')
    rect(x,y+h+1,w,5,'#969a9c')
    if(!balcony){
      rect(15,37,29,148,'#313640')
      for(let i=0;i<13;i++)rect(15,38+i*11,30,5,dark?'#818689':'#c0c1bd')
      rect(54,190,164,5,'#adaeab')
      rect(56,195,164,13,dark?'#5c636a':'#b4b6b1')
    }else{
      rect(0,164,256,5,'#424344')
      for(let x=0;x<256;x+=13)rect(x,165,3,80,'#2d3538')
      rect(0,224,256,22,'#9fa6a4')
    }
    rect(0,248,256,5,'#848889');rect(0,253,256,3,'#a3a8a5')
  }
  if(kind==='airScreen'){
    // Some C-wing shades stand clear of the wall. Preserve the alternating
    // blades, rails and outline of the condenser without 40 separate meshes.
    const bar=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    bar(0,0,size,size,'#423c3c')
    bar(19,17,219,107,'#988e83')
    bar(28,22,194,92,'#aea498')
    ctx.save();ctx.scale(2.1,1)
    for(const [r,c] of [[39,'#615b56'],[32,'#514b46'],[6,'#aba49a']]){
      ctx.beginPath();ctx.arc(54,68,r,0,6.284);ctx.fillStyle=c;ctx.fill()
    }
    ctx.restore()
    bar(32,165,188,85,'#696262')
    for(const x of [0,116,244])bar(x,0,11,size,'#aba398')
    for(let j=0;j<41;j++){
      const y=j*256/41
      bar(0,y,256,3.27,'#c0b9b3')
      bar(0,y,256,1.79,'#f6f3ef')
      bar(0,y+3.27,256,1.41,'#4038367d')
    }
  }
  if(kind==='slat'){
    ctx.fillStyle='#706f6a';ctx.fillRect(0,0,size,size)
    for(let i=0;i<size;i+=10.667){
      ctx.fillStyle='#898580';ctx.fillRect(0,i,256,5)
      ctx.fillStyle='#d9d9d4';ctx.fillRect(0,i,256,3.15)
      ctx.fillStyle='#f8f8f6';ctx.fillRect(0,i,256,1.85)
      ctx.fillStyle='#645f5a';ctx.fillRect(0,i+5,256,2)
    }
    for(const x of [0,242]){ctx.fillStyle='#e4e3df';ctx.fillRect(x,0,14,256)}
  }
  if(kind==='lightBay'){
    const bar=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    bar(0,0,256,256,'#e8e4df')
    const shade=ctx.createLinearGradient(0,0,0,89)
    shade.addColorStop(0,'rgba(72,60,53,.3)');shade.addColorStop(1,'rgba(84,73,63,0)')
    bar(0,0,256,90,shade)
    bar(52,50,180,145,'#ebedee')
    bar(26,62,50,121,'#a9a299')
    bar(56,52,175,137,'#e7e1d8')
    for(let i=0;i<3;i++){
      const x=60+56*i,g=ctx.createLinearGradient(0,55,0,184)
      g.addColorStop(0,'#415a73');g.addColorStop(.58,'#8199a9');g.addColorStop(1,'#4e6575')
      bar(x,54,51,132,g);bar(x+1,55,2,130,'#dddfdb')
      bar(x,55,51,4,'#5b6570');bar(x,80,51,5,'#ebeae3')
      for(let j=0;j<4;j++)bar(x+j*5,86,3,99,'#d0d4dd42')
    }
    bar(54,188,179,9,'#a09992')
    bar(52,188,181,3,'#f9f6ea')
  }
  if(kind==='ac'){
    ctx.fillStyle='#d9d9d4';ctx.fillRect(0,0,256,256)
    ctx.fillStyle='#aeb3b5';ctx.fillRect(38,31,177,132)
    ctx.fillStyle='#4a555c';ctx.beginPath();ctx.arc(131,97,55,0,2*Math.PI);ctx.fill()
    for(let j=0;j<8;j++){
      ctx.save();ctx.translate(131,97);ctx.rotate(j*Math.PI/4)
      ctx.fillStyle='#757d84';ctx.beginPath();ctx.ellipse(10,26,9,24,.14,0,2*Math.PI);ctx.fill()
      ctx.restore()
    }
    for(let y=2;y<256;y+=13){
      ctx.fillStyle='#fafaf9ef';ctx.fillRect(0,y,256,6.27)
      ctx.fillStyle='#6569709f';ctx.fillRect(0,y+6.72,256,3.17)
    }
    for(const x of [0,248]){ctx.fillStyle='#f0eeec';ctx.fillRect(x,0,8,256)}
    for(const y of [0,251]){ctx.fillStyle='#cfd1d2';ctx.fillRect(0,y,256,5)}
  }
  if(kind==='solar'){
    for(let i=0;i<10;i++)for(let j=0;j<8;j++){
      ctx.fillStyle=rgb(base,rng()*18);ctx.fillRect(i*25.6,j*32,25.1,31)
      ctx.fillStyle='#95a5b545';ctx.fillRect(i*25.6,j*32,25,1.5);ctx.fillRect(i*25.6,j*32,1.15,32)
    }
    ctx.fillStyle='#b1b7be';ctx.fillRect(0,0,256,6);ctx.fillRect(0,0,4,256)
    ctx.fillStyle='#727e8a';ctx.fillRect(0,252,256,4)
  }
  if(kind==='glass'){
    const g=ctx.createLinearGradient(0,0,0,256)
    for(const [x,c] of [[0,'#263238'],[.067,'#344759'],[.18,'#5a7687'],[.51,'#607c88'],
      [.64,'#556a72'],[.65,'#4d6269'],[.81,'#495e62'],[.985,'#33454b'],[1,'#18262e']])g.addColorStop(x,c)
    ctx.fillStyle=g;ctx.fillRect(0,0,256,256)
    ctx.fillStyle='rgba(224,228,222,.12)';ctx.fillRect(4,6,244,4);ctx.fillRect(5,7,3,245)
    ctx.fillStyle='rgba(22,27,41,.21)';ctx.fillRect(238,0,18,256)
    for(const i of name==='portal'?[34]:[34,178]){
      ctx.fillStyle='rgba(12,24,33,.42)';ctx.fillRect(0,i,256,3)
      ctx.fillStyle='rgba(204,211,215,.27)';ctx.fillRect(0,i+3,256,1)
    }
    for(let i=0;i<256;i+=8){
      ctx.fillStyle='rgba(207,221,222,.044)';ctx.fillRect(0,i,256,1.5)
    }
    ctx.fillStyle='#28323b';ctx.fillRect(0,0,4,256);ctx.fillRect(253,0,4,256)
    ctx.fillStyle='#aeada8';ctx.fillRect(1,0,2,256)
    if(name==='portal'){
      // Etched safety band, silver shoe and narrow return on a glass door.
      ctx.fillStyle='#a8a8a4';ctx.fillRect(2,249,251,5)
      ctx.fillStyle='rgba(234,238,229,.55)';ctx.fillRect(0,152,256,1.3)
      ctx.fillStyle='rgba(225,236,231,.45)';ctx.fillRect(0,155,256,5.6)
      for(let i=0;i<10;i++)ctx.fillRect(5+i*25.6,162,14,1)
      ctx.fillStyle='rgba(241,233,218,.39)';ctx.fillRect(7,42,3.2,204)
    }
  }
  if(kind==='pinholes'){
    const wood=name==='perforatedBirch'
    const strip=name==='stripMetal',n=strip?15:wood?38:32,m=n*2
    // Subtle grain remains visible after the holes fall below a pixel.
    if(wood)for(let i=0;i<size;i++){
      ctx.fillStyle=rgb(base,17*rng()-8)
      ctx.fillRect(i,0,1,size)
    }
    ctx.fillStyle=strip?'#333336':wood?'#784a24':'#b6b1a8'
    for(let i=1;i<n;i++)for(let j=1;j<m;j++){
      const x=size*i/n,y=size*j/m
      if(!wood&&!strip&&Math.abs(i-n/2)<1)continue
      if(strip){ctx.beginPath();ctx.ellipse(x,y,3.56,1.78,0,0,Math.PI*2);ctx.fill()}
      else ctx.fillRect(x-1.035,y-.67,2.07,1.337)
    }
    ctx.fillStyle=wood?'#bd905a':'#d9d4cc'
    ctx.fillRect(0,0,1.02,size)
    ctx.fillRect(0,0,size,.659)
    return texture(ctx)
  }
  if(name==='inkMesh'){
    ctx.fillStyle='#101322';ctx.fillRect(0,0,size,size)
    for(let i=0;i<16;i++){
      const v=i*size/16
      ctx.fillStyle=i%6?'#303447':'#3e4558'
      ctx.fillRect(v,0,1.65,size);ctx.fillRect(0,v,size,1.81)
      ctx.fillStyle='#202636'
      ctx.fillRect(v+1.78,0,1.094,size);ctx.fillRect(0,v+1.786,size,1.192)
    }
  }else if(kind==='ceiling'){
    ctx.fillStyle='#514b41';ctx.fillRect(0,0,256,256)
    for(let j=0;j<48;j++)for(let i=0;i<48;i++){
      const x=i*256/48+(j%2)*2.667,y=j*256/48
      ctx.fillStyle='#a49377';ctx.fillRect(x,y,1.54,5.37)
      ctx.fillStyle='#978774';ctx.fillRect(x,y,5.39,1.17)
    }
    for(const d of [0,128,255]){
      ctx.fillStyle='#c7bb96';ctx.fillRect(0,d-1,256,3);ctx.fillRect(d-1,0,3,256)
    }
  }
  if(kind==='perforated'){
    const metal=ctx.createLinearGradient(0,0,256,0)
    for(const [a,c] of [[0,'#7b2d38'],[.02,'#b7585e'],[.43,'#aa464e'],[1,'#943644']])metal.addColorStop(a,c)
    ctx.fillStyle=metal;ctx.fillRect(0,0,256,256)
    for(let j=0;j<32;j++)for(let i=0;i<32;i++){
      const x=i*8+2+(j%2)*4,y=j*8+4
      ctx.fillStyle='#cd7575';ctx.beginPath();ctx.arc(x,y+.8,1.92,0,2*Math.PI);ctx.fill()
      ctx.fillStyle='#59242e';ctx.beginPath();ctx.arc(x,y,1.68,0,2*Math.PI);ctx.fill()
    }
  }
  if(kind==='diagonalScreen'){
    ctx.fillStyle='#787e86'
    ctx.fillRect(0,0,size,size)
    for(let i=-128;i<size+16;i+=11.13){
      ctx.strokeStyle='#edebe5'
      ctx.lineWidth=7.284
      ctx.beginPath();ctx.moveTo(i,-2);ctx.lineTo(i+90,258);ctx.stroke()
      ctx.strokeStyle='#ced1d8'
      ctx.lineWidth=1.084
      ctx.beginPath();ctx.moveTo(i+3,-2);ctx.lineTo(i+93,258);ctx.stroke()
    }
    ctx.fillStyle='#f0f0eb'
    ctx.fillRect(0,149,256,5.11)
    return texture(ctx)
  }
  if(name==='museDrain'){
    for(let j=0;j<26;j++){
      const x=j*256/26
      ctx.fillStyle='#E3E1DA'
      ctx.fillRect(x+.9,78,3.227,106)
      ctx.fillStyle='#56524C'
      ctx.fillRect(x+.6,75,3.087,104)
      ctx.fillStyle='#292724'
      ctx.fillRect(x+.62,76,2.434,102)
    }
  }
  if(kind==='fins'||kind==='grill'){
    ctx.fillStyle='#38414b';ctx.fillRect(0,0,256,256)
    for(let i=0;i<256;i+=16){
      ctx.fillStyle=rgb(base,0);ctx.fillRect(i,0,8,256)
      ctx.fillStyle=rgb(base,28);ctx.fillRect(i,0,3,256)
      ctx.fillStyle=rgb(base,-47);ctx.fillRect(i+8,0,3,256)
      if(kind==='grill'){
        ctx.fillStyle='#a8a9a1';ctx.fillRect(0,i,256,6)
        ctx.fillStyle='#d1d2c6';ctx.fillRect(0,i,256,1)
      }
    }
  }
  // Tactile paving. Atlas U follows the walking line. A dot field at
  // each turn can share the same 224 mm joints as the ribbed tiles.
  if(name==='tactile'||name==='tactileStop'){
    for(let i=0;i<2;i++)for(let j=0;j<2;j++)
      for(let t=0;t<4;t++)for(const [color,offset,rad] of [[-61,2,9],[34,-2,8],[3,0,7]]){
        const y=j*h+(t+.5)*h/4+offset
        ctx.fillStyle=ctx.strokeStyle=rgb(base,color)
        if(name==='tactile'){
          ctx.lineWidth=rad*1.644
          ctx.lineCap='round'
          ctx.beginPath();ctx.moveTo(i*w+14,y);ctx.lineTo((i+1)*w-14,y);ctx.stroke()
        }else for(let b=0;b<4;b++){
          ctx.beginPath();ctx.arc(i*w+(b+.5)*w/4,y,rad,0,Math.PI*2);ctx.fill()
        }
      }
  }
  if(kind==='key'){
    ctx.strokeStyle='#464342';ctx.lineWidth=21;ctx.lineCap='square'
    ctx.beginPath();ctx.moveTo(0,12)
    for(const [x,y] of [[245,12],[245,173],[154,173],[154,90],[91,90],[91,244],[256,244]])ctx.lineTo(x,y)
    ctx.moveTo(0,244);ctx.lineTo(13,244);ctx.lineTo(13,12);ctx.stroke()
  }
  if(kind==='bloom'){
    const colors=name==='pink'?['#dc2662','#fb88a2','#ba1743','#ea6072','#f2ccd6']:
      name==='gold'?['#ffe05b','#ffd455','#e49727','#ffef92','#cf7946']:
      ['#ec6aac','#c84583','#62a046','#7f364c','#fff0ca']
    for(let j=0;j<(name==='bouquet'?1700:3100);j++){
      ctx.fillStyle=colors[Math.floor(rng()*colors.length)]
      ctx.beginPath();ctx.arc(rng()*size,rng()*size,1.7+rng()*5,0,Math.PI*2);ctx.fill()
    }
  }
  if(kind==='chips'){
    const flecks=name==='salonStone'?['#e8edf0','#ededff','#939fa9','#323b47','#bbc5c7','#dee5df']:name==='windStone'?['#eddfbf','#988054','#fff2d3','#928578','#ffefd8','#fff8e8']:['#795f55','#46454b','#b39a7e','#caac93','#fff8e9','#fff7f1']
    const close=name==='serviceFloor'||name==='salonStone'
    for(let i=0;i<(close?18532:3881);i++){
      ctx.fillStyle=flecks[Math.floor(flecks.length*rng())]
      const r=close?.182+.468*rng():.164+.739*rng()
      ctx.beginPath()
      ctx.ellipse(rng()*size,rng()*size,r,r*.764,6.28*rng(),0,Math.PI*2)
      ctx.fill()
    }
  }
  const data=ctx.getImageData(0,0,size,size),p=data.data
  const coarse=valueNoise(base,6,kind==='water'?23:7,size)
  const detail=valueNoise(base+613,kind==='water'?13:37,kind==='water'?113:32,size)
  const amplitude={breccia:31,reed:57,felt:34,travertine:28,creamMarble:7,oxide:27,stage:30,punch:9,buffBond:name==='harmoniaStone'?27:11,courtBond:23,ceiling:6,chips:8,perforated:5,carriageway:23,scaffold:26,foyer:8,brushed:14,squares:12,keys:13,ac:6,slat:6,airScreen:6,lightBay:6,solar:7,bloom:25,key:6,glass:6,chamber:6,balcony:6,fins:6,grill:6,ashlar:6,grain:27,water:4,grass:34,leaves:44,running:15,stone:17}[kind]
  for(let j=0,k=0;j<size;j++)for(let i=0;i<size;i++,k+=4){
    let d=(rng()+rng()-1)*amplitude
    if(kind==='oxide'){
      const q=coarse(i,j),g=detail(i,j)
      d=d*.343+39*q+23*g+7*Math.cos(96*i*Math.PI/size+g)
      p[k+1]-=9*q+7*g
      p[k+2]+=17*q+7*g
    }
    if(name==='shawVein')d=d*.371+8*coarse(i,j)+6*detail(i,j)
    if(name==='meetingBasalt')d=d*.542+7*coarse(i,j)+3*detail(i,j)
    if(name==='meetingTimber')d=d*.236+1.073*Math.sin(i*1.44)+2.311*detail(i,j)+3.042*coarse(i,j)
    if(name==='meetingGranite')d=d*.571+13.18*coarse(i,j)+6.935*detail(i,j)
    if(name==='shawCalcite'){
      const v=coarse(i,j),r=detail(i,j)
      const t=v+r*.186
      d=d*.51+8*v+13*r+17*Math.exp(-Math.abs(t-.076)*58)
    }
    if(name==='gateGranite')d=1.78*d+12*detail(i,j)
    if(kind==='breccia')d=(d*.523+16*coarse(i,j)+14*detail(i,j))*(name==='adminCalcite'?.459:name==='banquetMarble'?.764:1)
    if(kind==='reed')d+=24*detail(i,j)+13*Math.cos(i*1.371)
    if(kind==='felt'){
      const s=size/3,x=i%s,y=j%s
      d=d*.59+11*coarse(i,j)+21*detail(i,j)+4*Math.sin((j+2*i)*1.21)
      if(x<1.12||y<1.12)d-=33
      else if(x<1.9||y<1.9)d+=11
    }
    if(kind==='travertine')d=d*.574+13*coarse(i,j)+9*detail(i,j)
    if(kind==='stage')d=d*.373+12*coarse(i,j)+14*detail(i,j)
    if(kind==='punch')d=d*.232+18*coarse(i,j)+7*detail(i,j)
    if(name==='lunaTile'||name==='healthFloor')d=d*.136+1.53*coarse(i,j)+.66*detail(i,j)
    if(name==='banquetPlaster')d=.71*coarse(i,j)+.676*detail(i,j)
    if(name==='lectureCrimson'||name==='lectureLinen')d=1.53*coarse(i,j)+1.211*detail(i,j)+.99*Math.sin(i*1.63)
    if(name==='forumWalnut'){
      const v=i+1.56*Math.sin(j*.024)+.32*Math.cos(j*.153)
      d=d*.243+7.471*Math.sin(v*.791)+6.182*Math.sin(v*2.319)+5.96*detail(i,j)+13.482*coarse(i,j)+3.71*Math.sin(i*.116)
    }
    if(name==='forumWool')d=d*1.44+9.967*detail(i,j)+6.34*Math.cos(j*2.031)+2.331*Math.sin(i*1.903)
    if(name==='banquetPiers')d=.109*d+2.134*Math.sin(i*1.37)+2.38*detail(i,j)+6*coarse(i,j)
    if(name==='boardMaple')d=.204*d+3.23*Math.cos(j*1.06+.222*Math.sin(i*.211))+3.931*detail(i,j)
    if(name==='beech'||name==='diffuserWood'){
      const x=i/size,z=j/size
      d=d*.247+2.8*Math.sin(2*Math.PI*x*57+.52*Math.sin(6*Math.PI*z))
      if(name==='diffuserWood'){
        const u=Math.abs((8*(x+z)+.5)%1-.5),v=Math.abs((8*(x-z)+8.5)%1-.5)
        if(Math.min(u,v)<.042)d-=26
        else if(Math.min(u,v)<.089)d+=9
        if(Math.hypot(u-.25,v-.25)<.076)d-=21
      }
    }
    if(name==='acrylicCourt')d=d*.86+24*coarse(i,j)+12*detail(i,j)-6
    if(name==='libraryFelt')d+=6*detail(i,j)
    if(name==='libraryCork')d=d*1.92+26*detail(i,j)
    if(name==='officeCarpet'||name==='studyCarpet'||name==='mediaCarpet'){
      // Adjacent carpet squares in the visitor centre are laid a quarter turn apart.
      const k=((i>>6)+(j>>6))%2?i:j
      d=d*3.2+Math.cos(k*Math.PI/4)*5+(k%23===0?-11:0)
    }
    if(name==='bookStone'){
      // Uneven, copper-brown aggregate, with light veins between
      // darker clouds. Both noise fields are periodic at tile edges.
      const q=coarse(i,j),g=detail(i,j)
      const vein=Math.cos(i/size*Math.PI*10+j/size*Math.PI*6+q*7.46+g*.73)
      d=d*.73+106*q+51*g+19*Math.pow(vein,18)+4*Math.cos(i/size*Math.PI*114+6*g)
    }
    if(name==='maple'){
      const u=i/size*2*Math.PI,v=j/size*2*Math.PI
      const grain=u+.004*Math.sin(3*v+.5*Math.cos(u*7))+.012*Math.cos(v+u*2)
      d=d*.28+7*Math.sin(37*grain)+4*Math.cos(83*grain)+4*Math.cos(13*grain)
    }
    if(name==='windAsh'){
      const x=i/size*2*Math.PI,y=j/size*2*Math.PI
      const u=y+.087*Math.sin(2*x+.388*Math.sin(2*y))+.262*Math.cos(x-y)+.058*Math.cos(5*x+y)
      d=.381*d+7*Math.sin(u*34)+11*Math.cos(u*6)+6*Math.cos(u*19)+5*Math.cos(u*55)
    }
    if(name==='whiteQuartz'){
      const q=coarse(i,j),g=detail(i,j)
      const u=(i/size+j/size)*2*Math.PI+q*2.1+g*.159
      d=d*.083+4.13*q+2.009*g-18*Math.pow(Math.cos(u),116)-6*Math.pow(Math.cos(u-.23),26)
    }
    if(name==='concertSlats'){
      const v=i%8
      d=.14*d+2.8*Math.sin(i*.889+j*.016)+2*coarse(i,j)
      d+=v===0?-86:v===1?-32:v===2?16:0
    }
    if(name==='acousticOak'){
      d=d*.31+3.4*Math.sin(i*.788+.18*Math.sin(j*.17))
      if(i%4===0&&j%4===1)d-=58
      if(i%64===1)d-=17
    }
    if(name==='flutedDeck'){
      const grain=(j+.14*Math.sin(i*Math.PI/128))%2
      d=d*.78+grain*35-19+16*detail(i,j)+26*coarse(i,j)
      if(j%16===1)d-=43
      if((i%128===9||i%128===10)&&j%16===3)d-=72
    }
    if(name==='retreatOak'||name==='oakDeck'||name==='washedDeck'||name==='blondeOak'||name==='danceOak'){
      d+=7*Math.sin(j*3.57+.36*Math.sin(i*.41)+.31*Math.cos(.042*i))+
        2*Math.sin(i*.27+j*.08)
    }
    if(name==='washedDeck'){
      const z=j+.59*Math.sin(6*i/size)+.27*Math.cos(9*i/size)
      d+=9*Math.sin(z*2.31+.077*i)+11*Math.cos(z*3.782+.044*i)+12*detail(i,j)+7*coarse(i,j)
    }
    if(kind==='grass'||kind==='leaves'||kind==='water'){
      const q=coarse(i,j),g=detail(i,j)
      d+=kind==='water'?3.7*q+14.27*g+2.7*Math.cos(j*70*Math.PI*2/size+q*6+g*2):13*q+18*g
    }
    p[k]+=d;p[k+1]+=d;p[k+2]+=d
  }
  ctx.putImageData(data,0,0)
  if(kind==='leaves'||kind==='water'){
    const water=kind==='water'
    for(let n=0;n<(water?920:14850);n++){
      const x=rng()*size,y=rng()*size
      ctx.fillStyle=rng()<.52?'rgba(214,232,183,.18)':'rgba(19,39,27,.24)'
      ctx.beginPath()
      ctx.ellipse(x,y,water?1+rng()*11:rng()*5+1,water?.35+rng()*.55:rng()*2+.55,
        (rng()-.5)*(water?.16:5),0,Math.PI*2)
      ctx.fill()
    }
  }
  return texture(ctx)
}

// Bucket triangles by finish. Splitting the buckets by precinct keeps culling
// effective when the camera is down on a footpath.
export function finishes(model){
  const buckets=new Map(),mats=new Map(),colors=new Map()
  if(model.surfaceAudit)model.lettering=[]
  let edition='',section='Lower',warmth=.29,page=0,atlas=null,slot=0
  const labels=new Map()
  let polish=null
  function sheen(key,height,tint,gain,spread=1){
    polish={key,height,tint,gain,spread,spots:[],contacts:[]}
  }
  function contact(s,x,z,w,d,a=0,strength=.45){
    if(!polish)return
    const [X,Z]=s.p(x,z)
    polish.contacts.push([X,Z,w,d,s.angle+a,strength])
  }
  function batten(origin,length,angle,spread=1,gain=1){
    model.battens??=new Map()
    if(!model.battens.has(section))model.battens.set(section,[])
    model.battens.get(section).push([origin,length,angle,spread,gain])
  }
  function reflector([x,y,z],height,width,depth,angle,energy){
    if(!polish||!width||!depth||Math.abs(height-polish.height)>.65)return
    polish.spots.push([x,y,z,width,depth,angle,energy])
  }
  function material(key){
    if(mats.has(key))return mats.get(key)
    const water=surfaces[key]?.[6]==='water'
    const params={map:key==='lapPool'?material('reflection').map:surfaceTexture(key),vertexColors:true,side:T.DoubleSide}
    if(key==='leFrost')Object.assign(params,{transparent:true,opacity:.401,depthWrite:false})
    if(key==='racquetNet')params.alphaTest=.304
    if(key==='lapPool')Object.assign(params,{transparent:true,depthWrite:false,opacity:.55})
    if(key==='bridgeScreen'||key==='sprig'||key==='chain'||key==='pickets'||key==='truss')params.alphaTest=.33
    const mat=water?new T.MeshPhongMaterial({...params,specular:0x333739,shininess:56}):new T.MeshLambertMaterial(params)
    mat.name=key
    mats.set(key,mat)
    return mat
  }
  const faces=[[0,1,2],[0,2,3]]
  function put(key,pts,st,shade=0xffffff,tri=faces,cast=true,draped=false,object=''){
    const k=object||section+' · '+key+(cast?'':' · ground')
    if(!buckets.has(k))buckets.set(k,{xyz:[],uv:[],rgb:[],indices:[],key,cast,edition,polish:!cast&&polish?.key===key?polish:null})
    const b=buckets.get(k),o=b.xyz.length/3
    if(model.surfaceAudit&&!cast){
      b.draped??=[]
      for(let i=0;i<tri.length;i++)b.draped.push(draped)
    }
    for(let i=0;i<pts.length;i++){
      const color=Array.isArray(shade)?shade[i]:shade
      if(!colors.has(color))colors.set(color,new T.Color(color).toArray())
      b.xyz.push(...pts[i]);b.rgb.push(...colors.get(color));b.uv.push(...st[i])
    }
    for(const [i,j,l] of tri)b.indices.push(o+i,o+j,o+l)
  }
  function skin(key,pts,width,height,color=0xffffff,s=0,t=0){
    const [w,h]=surfaces[key]
    put(key,pts,[[s,t],[s+width/w,t],[s+width/w,t+height/h],[s,t+height/h]],color)
  }
  // Simple or concave polygons. UVs are in local site coordinates, so joints
  // meet across triangles even on ramps. Upward winding is independent of input.
  function floor(key,pts,uv,color=0xffffff,rect=false) {
    const [w,h]=surfaces[key]
    const triangles=rect?faces:T.ShapeUtils.triangulateShape(pts.map(([x,,z])=>new T.Vector2(x,z)),[]).map(([a,b,c])=>[a,c,b])
    put(key,pts,uv.map(([a,b])=>[a/w,-b/h]),color,triangles,false)
  }
  function label(text,sub,options,ratio){
    const {fg='#fefdf6',bg=null,font='600',serif=false,border=null,vertical=false,halo=null}=options
    // Project the signboard's real proportions into the atlas. A full 8.6:1
    // slot applied to a 3:1 board used to squeeze four characters together.
    // Rounding here lets near-identical boards share the same atlas entry.
    ratio=Math.max(.64,Math.min(14,Math.round(10*ratio)/10))
    const id=JSON.stringify([text,sub,fg,bg,font,serif,border,vertical,ratio,halo])
    if(labels.has(id))return labels.get(id)
    if(!atlas||slot===32){
      atlas=canvas(2048);slot=0;page++
      const mat=new T.MeshLambertMaterial({map:texture(atlas,false),vertexColors:true,alphaTest:.39,side:T.FrontSide})
      mat.name='Wayfinding '+page
      mats.set('Wayfinding '+page,mat)
    }
    const x=(slot%2)*1024+5,y=Math.floor(slot/2)*128+5
    const w=Math.min(1014,Math.round(118*ratio)),h=Math.min(118,Math.round(w/ratio))
    slot++
    const ctx=atlas
    ctx.save();ctx.translate(x,y)
    if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
    if(border){ctx.strokeStyle=border;ctx.lineWidth=3;ctx.strokeRect(5,5,w-10,h-10)}
    ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
    if(vertical){
      ctx.translate(w,0);ctx.rotate(Math.PI/2)
      const chars=Array.from(text)
      const size=Math.min(h*.83,(w-12)/chars.length)
      ctx.font=font+' '+size+'px "Songti SC","Noto Serif CJK SC",serif'
      for(let j=0;j<chars.length;j++)ctx.fillText(chars[j],h/2,w*(j+.5)/chars.length)
    }else{
      const type=serif?'"Songti SC","Noto Serif CJK SC",serif':'"PingFang SC","Noto Sans CJK SC",sans-serif'
      const fit=(str,y,face,limit)=>{
        const space=w-(border?24:bg?16:6),n=Array.from(str).length
        let size=limit
        ctx.font=face(size)
        const desired=ctx.measureText(str).width
        if(desired>space*1.14){
          size*=Math.max(.61,Math.min(1,space*1.14/desired))
          ctx.font=face(size)
        }
        // Short backlit names need a light keyline against a pierced
        // metal fascia. Paint it once into the shared sign atlas.
        const letter=(x,limit)=>{
          if(halo){
            ctx.strokeStyle=halo;ctx.lineJoin='round';ctx.lineWidth=size*.143
            ctx.strokeText(str,x,y,limit)
          }
          ctx.fillText(str,x,y,limit)
        }
        if(n>1&&desired<space*.88&&'letterSpacing' in ctx){
          const spacing=Math.min(size*(sub?.24:.33),(space-desired)/(n-1))
          ctx.letterSpacing=spacing+'px'
          letter((w+spacing)/2,space+spacing)
          ctx.letterSpacing='0px'
        }else letter(w/2,space)
      }
      fit(text,h*(sub?.363:.515),size=>font+' '+size+'px '+type,h*(sub?.536:border?.705:.822))
      if(sub)fit(sub,h*.788,size=>'500 '+size+'px Georgia,"PingFang SC",serif',h*.242)
    }
    ctx.restore()
    const l=x/2048,r=l+w/2048,t=1-y/2048,b=t-h/2048
    const out=['Wayfinding '+page,vertical?[[l,t],[l,b],[r,b],[r,t]]:[[l,b],[r,b],[r,t],[l,t]]]
    labels.set(id,out)
    return out
  }
  // Unique hand-drawn details (murals, cast-metal reliefs and patterns).
  function illustration(key,w,h,paint){
    if(!mats.has(key)){
      const ctx=canvas(w,h)
      paint(ctx,w,h)
      const mat=new T.MeshLambertMaterial({map:texture(ctx,false),vertexColors:true,alphaTest:.37,side:T.DoubleSide})
      mat.name=key
      mats.set(key,mat)
    }
    return (pts,tint=0xffffff,coords=[[0,0],[1,0],[1,1],[0,1]])=>{
      if(model.surfaceAudit)model.lettering.push({section,text:key,pts,art:true})
      put(key,pts,coords,tint,faces,false)
    }
  }
  function sign(pts,text,sub='',options={}){
    const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
    if(model.surfaceAudit)model.lettering.push({section,text,pts})
    const ratio=length(pts[0],pts[1])/Math.max(.001,length(pts[1],pts[2]))
    const [key,uv]=label(text,sub,options,options.vertical?1/ratio:ratio)
    put(key,pts,uv,0xffffff,faces,false)
  }
  // A decal on a door leaf needs its own transform even though it
  // shares the static sign atlas. Keep both faces in one draw call.
  function movingLabel(name,quads,text,options={}){
    const [a,b,c]=quads[0].map(p=>new T.Vector3(...p))
    const [key,uv]=label(text,'',options,a.distanceTo(b)/b.distanceTo(c))
    for(const pts of quads)put(key,pts,uv,0xffffff,faces,false,false,name)
    const m=surface(name,buckets.get(name))
    buckets.delete(name)
    m.renderOnly=true
    return m
  }
  function surface(k,b){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(b.xyz,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
    g.setIndex(b.indices)
    g.computeVertexNormals()
    const m=material(b.key)
    const mesh=new T.Mesh(g,b.polish?lampSheen(m,b.polish):m)
    if(b.draped)mesh.draped=b.draped
    if(b.edition)mesh.edition=b.edition
    mesh.name=k;mesh.castShadow=b.cast;mesh.receiveShadow=true
    model.add(mesh)
    return mesh
  }
  function finish(){
    for(const [k,b] of buckets)surface(k,b)
    buckets.clear()
  }
  // Room finishes also determine the mix of neutral and warm luminaires
  // for the offline bake. Outdoor courts inherit the neutral setting.
  function area(name,tint=.29,version=''){section=name;warmth=tint;edition=version;polish=null}
  return {prints:model.prints,windPrints:model.windPrints,skin,floor,sign,movingLabel,illustration,put,finish,area,sheen,batten,contact,reflector,get warmth(){return warmth},surfaces,mats,texture,canvas}
}
