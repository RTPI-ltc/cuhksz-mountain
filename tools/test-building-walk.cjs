// Walk continuous multi-floor routes in the public app. Move only by
// keyboard and by dragging the canvas. Page state is read for wayfinding,
// never assigned to. Local coordinates in each route are in metres.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const output=process.env.WALK_SHOTS
const lower=[293.5,287.5,-.8468]
const base=61.376
const stair=[0,1,2].flatMap(j=>{
  const y=base+4.8*j
  return [[703.094,-133.069,y],[703.094,-126.349,y+2.4],
    [700.861,-126.349,y+2.4],[700.861,-133.073,y+4.8,(2+j)+'F']]
})
const main=60.492,balcony=main+8.948,foyer=main+5.972
const courtFrame=[-282.399,371.891,.291],lawnFrame=[-303.494,408.179,.009]
const toWorld=([x,z,a])=>([u,v,h,title])=>[x+u*Math.cos(a)-v*Math.sin(a),z+v*Math.cos(a)+u*Math.sin(a),h,title]
const diligence=[-485.8,-184.34,1.13]
const db1=82.666,db2=86.034,dc1=82.404,dc2=85.42
const duA=[-662.34866044,-305.70945547,-.04130074],du1=96.531
const duB=[-644.18040358,-334.61340922,-1.50845913],du2=101.189
const duC=[-628.94464867,-372.45972605,-.45378157]
const mNW=[-562.49977835,-419.29498743,-.03809130],mC=[-527.7072193,-429.89427439,-.46234308]
const m1=96.531,mCB=m1-4.61
const minervaEntrance=[
  ...[[1.224,9.561,m1],[1.224,6.21,m1,'inside'],[1.224,2.334,m1,'gate'],
      [10.817,2.334,m1,'turn']].map(toWorld(mNW)),
  ...[[-24.228,.551,m1],[-21.937,.551,m1,'C']].map(toWorld(mC))]
const mA=[-531.67209095,-356.53559407,-.48027716]
const mB=[-536.83843213,-395.54330676,-1.987452]
const mBase=[-590,-364,-.456]
const lg=77.59,brick=82.406
// The two stores share a lift and a continuous room. Start from 1F,
// register the two counters in one trip and exit via the rear glass doors.
const dining=([x,z,n])=>[7.084-x,-69.334-z,lg,n]
const fromCar=[[-11.816,-2.113],[-11.816,-5.461,'return'],[-9.601,-5.461,'door'],[-8.367,-5.461],[-8.367,-3.622],[-7.271,-3.622],[-6.098,-3.622],
  [-6.098,-2.545],[-6.611,-2.545],[-6.611,.84,'desks'],[-6.098,-.628],[-2.397,-.627],
  [.312,-.942],[.612,-2.59,'pizza']].map(dining)
const gratia=[-476.455612,-269.386261,1.646]
const teaPath=(...rows)=>rows.map(([x,z,n])=>[x,z,82.423,n])
const teaTill=teaPath([13.939,.502],[13.939,-1.731,'front'],[13.939,-4.839],[16.973,-4.839,'display'],
  [19.974,-5.117],[19.972,-10.367,'highstools'],[19.992,-13.826],[17.035,-13.841,'counter'])
const teaEast=teaPath([11.446,-13.85],[9.787,-13.894],[9.787,-16.324,'terrace'],[9.787,-20.488])
const paths={
  teastart:{frame:gratia,nodes:[
    ...teaPath([38.662,39.9],[34.313,32.797],[28.814,24.787],[25.548,19.315,'cars'],[20.999,11.966],[17.693,8.201]),
    ...teaTill,...teaEast
  ],reverse:true},
  teareturn:{frame:[0,0,0],nodes:[
    ...[[-40.333,-44.158,82.338],[-41.081,-42.973,82.395],[-43.031,-42.973,82.423,'door']].map(toWorld(diligence)),
    ...teaPath([23.591,-13.94,'glass'],[20.673,-13.322],[19.992,-13.826],[19.959,-10.347],[21.164,-10.361],
      [22.993,-10.343,'round'],[22.881,-5.279,'mosaic']).map(toWorld(gratia))
  ],reverse:true},
  teaplant:{frame:gratia,nodes:[
    ...teaEast.slice().reverse(),...teaPath([10.712,-12.06],[10.714,-5.063,'shelves'])
  ],reverse:true},
  diligentiafood:{frame:diligence,lift:'diligentia',nodes:[
    ...fromCar,...[[.252,-.877],[-.444,.202],[-.454,6.96],[-.991,9.332,'window'],
    [-.991,12.238,'lane'],[29.584,12.238]].map(dining),
    [-20.679,-78.24,lg],[-20.679,-59.084,lg,'stairs'],[-20.679,-47.432,brick,'top'],
    [-21.683,-47.432,brick],[-21.683,-39.734,brick],[-35.823,-39.734,brick],
    [-35.823,-29.08,brick,'jets']
  ],reverse:true},
  dilistaircourt:{frame:diligence,nodes:[
    [.427,-45.619,brick,'rail'],[.427,-57.684,lg,'landing'],[.243,-61.345,lg],
    ...[[6.841,-4.616,'doors'],[6.841,-2.59],[10.21,-2.606],[17.85,-2.262],[20.224,-2.864,'access'],
      [17.85,-2.262],[10.21,-2.606],[6.841,-2.59],[.612,-2.59,'pizza']].map(dining)
  ],reverse:true},
  dilisunken:{frame:diligence,nodes:[
    [-33.717,-63.96,lg],[-46.422,-63.96,lg],[-46.422,-59.13,lg],[-46.422,-47.424,brick,'C'],
    [-20.679,-47.424,brick,'B'],[-20.679,-59.18,lg],[-20.679,-63.96,lg,'square']
  ],reverse:true},
  minervalift:{frame:[0,0,0],lift:true,nodes:[
    ...[[-13.71,40.376,m1,'1F'],[-6.45,40.376,m1],[3.027,40.376,m1],
        [8.42,40.376,m1],[21.681,40.376,m1],[26.375,40.338,m1],[26.516,43.026,m1,'gallery']].map(toWorld(mBase)),
    ...[[-19.568,10.661,m1],[-8.547,10.676,m1],[-8.547,.081,m1,'A'],
        [11.976,.081,m1],[11.976,-5.151,m1]].map(toWorld(mA)),
    ...[[-29.512,.416,m1],[-20.5,.416,m1,'lawn'],[-11.418,.416,m1,'B'],
        [-11.418,-4.516,m1,'desk'],[-11.418,-10.942,m1,'foyer']].map(toWorld(mB))
  ],reverse:true},
  minervasouth:{frame:[0,0,0],nodes:[
    ...[[-11.418,-9.826,m1],[-11.418,-4.718,m1,'lobby'],[-11.418,.416,m1,'B101'],
        [8.567,.416,m1],[8.567,4.965,m1+.072,'small'],[8.567,.416,m1],[13.883,.416,m1],
        [13.883,5.236,m1+.072,'large'],[13.883,.416,m1],[24.821,.416,m1]].map(toWorld(mB)),
    ...[[-21.937,.551,m1,'C'],[-24.228,.551,m1]].map(toWorld(mC)),
    ...[[10.817,2.334,m1],[1.224,2.334,m1],[1.224,6.214,m1,'desk'],[1.224,13.331,m1,'north']].map(toWorld(mNW))
  ],reverse:true},
  minervaa:{frame:mA,nodes:[
    [-8.573,.081,m1],[-12.878,.081,m1],[-12.878,-2.548,m1,'study'],[-12.878,.081,m1],
    [-12.908,2.547,m1],[-13.497,4.692,m1,'books'],[-12.908,2.547,m1],[-12.908,.081,m1],
    [3.134,.081,m1],[3.134,-4.294,m1,'laundry'],[3.134,.081,m1],[5.199,.081,m1],
    [5.199,2.329,m1],[4.997,5.431,m1],[.219,5.517,m1,'dance'],[4.997,5.431,m1],
    [5.199,2.329,m1],[5.199,.081,m1],[7.729,.081,m1],[7.729,-3.612,m1,'common'],
    [7.729,.081,m1],[15.397,.081,m1],[15.397,2.314,m1],[15.102,3.612,m1],
    [15.005,6.714,m1],[14.438,7.646,m1],[9.418,7.66,m1],[8.91,4.947,m1,'AG'],
    [9.418,7.66,m1],[14.438,7.646,m1],[15.005,6.714,m1],[15.102,3.612,m1],
    [15.397,2.314,m1],[15.397,.081,m1],[16.006,.081,m1],[16.006,-2.491,m1,'retreat']
  ],reverse:true},
  minervanorth:{frame:[0,0,0],nodes:[...minervaEntrance,...[
    [-14.264,.551,m1],[-14.264,-1.33,m1],[-14.264,-5.47,m1-2.305],
    [-14.264,-6.348,m1-2.305,'landing'],[-12.249,-6.348,m1-2.305],[-12.249,-5.401,m1-2.305],
    [-12.249,-1.342,mCB],[-12.249,.542,mCB,'CB'],[-6.816,.542,mCB],
    [-6.816,-3.451,mCB,'CB105'],[-2.089,-3.486,mCB],[-2.079,-1.335,mCB],
    [-1.221,-1.345,mCB],[1.61,-1.345,mCB+1.038,'seats']
  ].map(toWorld(mC))],reverse:true},
  minervac:{frame:mC,nodes:[
    [-23.117,.551,m1],[-10.511,.551,m1],[-10.511,3.342,m1],[-9.75,5.401,m1,'pool'],
    [-10.511,3.342,m1],[-10.511,.551,m1],[1.131,.551,m1],
    [1.131,-2.019,m1],[1.11,-3.616,m1,'C103'],[3.49,-3.617,m1,'C105'],
    [3.584,-2.05,m1],[3.59,.551,m1],[2.412,.551,m1],[2.412,3.013,m1],
    [1.11,3.454,m1],[.406,4.216,m1,'C104'],[1.11,3.454,m1],[2.412,3.013,m1],
    [2.412,.551,m1],[6.866,.551,m1],[6.866,2.886,m1,'av'],[6.866,.551,m1],
    [12.935,.551,m1],[12.935,3.132,m1,'tatami']
  ],reverse:true},
  minervacorridor:{frame:mNW,nodes:[
    [3.974,2.334,m1],[3.974,-1.191,m1],[6.878,-3.529,m1,'TV'],
    [3.974,-1.191,m1],[3.974,2.334,m1],[-2.045,2.334,m1],[-2.045,.458,m1],
    [-1.341,-.898,m1],[-1.274,-5.429,m1,'CG'],[-1.341,-.898,m1],
    [-2.045,.458,m1],[-2.045,2.334,m1],[-9.43,2.334,m1],[-9.43,5.57,m1],
    [-12.69,5.604,m1,'memory']
  ],reverse:true},
  minervacb:{frame:mC,nodes:[[-6.816,.542,mCB],[-1.04,.542,mCB],
    [-1.04,4.274,mCB,'band'],[-4.012,4.513,mCB,'strings'],[-6.499,4.582,mCB,'piano']
  ],reverse:true},
  duanpass:{frame:[-590,-364,-.456],nodes:[
    [-100.877,2.496,du1,'street'],[-87.059,8.194,du1],[-77.76,8.876,du1],
    [-73.835,11.114,du1],[-59.122,19.506,du1,'court'],[-54.168,12.372,du1,'B'],
    [-51.581,6.596,du1],[-41.155,-11.865,du1],[-37.638,-14.166,du1],
    [-14.087,-14.555,du1,'C'],[-.277,-14.09,du1],[10.112,-14.568,du1,'stair'],
    [10.112,-12.287,du1],[10.112,5.561,91.88],[10.112,14.642,91.88,'B1'],
    [-8.33,13.71,91.88],[-27.723,16.934,91.88],[-30.441,20.741,91.88],
    // The noodle queue is centred at -2.698 in the counter frame.
    // Its right-hand barrier runs between -2.128 and -2.220.
    [-38.22,20.744,91.85,'restaurant'],[-38.22,16.713,91.85],[-49.694-2.698,16.713,91.85],
    [-49.694-2.698,17.281-2.309,91.85,'queue'],[-49.694-2.698,17.281-4.317,91.85,'counter']
  ],reverse:true},
  duanb:{frame:duB,nodes:[
    [-4.879,11.321,du1],[-4.879,5.748,du1,'entrance'],[-4.879,4.165,du1],
    [-5.253,2.765,du1],[-5.253,-1.272,du1+2.329],[-5.253,-2.343,du1+2.329,'turn'],
    [-3.219,-2.343,du1+2.329],[-3.219,-1.272,du1+2.329],[-3.219,2.765,du2],
    [-3.219,4.023,du2,'upstairs'],[-.211,4.02,du2],[-.211,1.268,du2,'B211'],
    [-.211,-2.344,du2],[-.211,-5.842,du2],[.818,-6.193,du2],
    [2.839,-6.181,du2,'fridge'],[4.365,-6.511,du2,'window']
  ],reverse:true},
  duanc:{frame:duC,nodes:[
    [17.176,10.152,du1],[17.176,.041,du1,'entrance'],[13.107,.041,du1,'gate'],
    [10.521,.041,du1],[10.521,-2.427,du1],[9.902,-4.399,du1,'C103'],
    [10.521,-2.427,du1],[10.521,.041,du1],[10.632,3.129,du1,'AI-A'],
    [10.632,.041,du1],[7.178,.041,du1],[7.178,3.129,du1,'AI-B'],
    [7.178,.041,du1],[3.724,.041,du1],[3.724,3.129,du1,'AI-C'],
    [3.724,.041,du1],[-.979,.041,du1],[-.979,-2.455,du1],[.263,-3.11,du1,'C102'],
    [-.979,-2.455,du1],[-.979,.041,du1],[-2.034,.041,du1],[-2.034,3.456,du1],
    [.234,3.442,du1,'C104'],[-2.034,3.456,du1],[-2.034,.041,du1],
    [-4.823,.041,du1],[-4.823,-2.448,du1],[-4.564,-3.884,du1],[-4.248,-6.267,du1,'C101']
  ],reverse:true},
  duanyellow:{frame:duA,nodes:[
    [-16.627,-12.324,du1],[-16.627,-6.551,du1],[-12.298,-6.551,du1],[-12.292,-4.184,du1,'A105'],
    [-12.298,-6.551,du1],[-16.627,-6.551,du1],[-16.627,-2.524,du1],[-22.351,-2.524,du1,'A104'],
    [-16.627,-2.524,du1],[-16.627,.887,du1],[-21.834,.887,du1],[-22.983,1.628,du1,'A103'],
    [-21.834,.887,du1],[-16.627,.887,du1],[-16.627,9.012,du1,'court'],[-9.749,9.012,du1],
    [-9.749,2.934,du1,'desk'],[-2.148,2.934,du1],[-2.148,1.042,du1,'A101']
  ],reverse:true},
  dilicentry:{frame:diligence,nodes:[
    [-44.401,-2.282,dc1,'desk'],[-44.416,-5.903,dc1],[-44.776,-6.675,dc1],
    [-44.776,-8.984,dc1],[-44.776,-13.944,dc2],[-44.776,-15.192,dc2,'2F'],
    [-50.507,-15.192,dc2],[-50.507,-18.44,dc2],
    [-54.466,-18.44,dc2,'C203'],[-50.507,-18.44,dc2],[-47.731,-18.44,dc2,'C222'],
    [-50.507,-18.44,dc2],[-50.507,-22.406,dc2],[-54.71,-22.406,dc2,'C202'],
    [-50.507,-22.406,dc2],[-47.956,-22.406,dc2,'C224'],[-50.507,-22.406,dc2],
    [-50.507,-25.168,dc2],[-49,-25.168,dc2],[-49,-28.912,dc2,'lane'],[-49,-44.953,dc2],
    [-49,-25.168,dc2],[-50.507,-25.168,dc2],[-50.507,-7.669,dc2],
    [-55.888,-7.669,dc2],[-55.888,-4.317,dc2],[-56.811,-3.848,dc2],[-56.811,-1.349,dc2,'C206'],
    [-56.811,-3.848,dc2],[-55.888,-4.317,dc2],[-55.888,-7.669,dc2],
    [-35.715,-7.669,dc2,'street'],[-25.174,-7.669,dc2],[-25.174,-4.875,dc2,'C214'],
    [-25.174,-7.669,dc2],[-25.174,-10.219,dc2,'C215'],[-25.174,-7.669,dc2],
    [-50.507,-7.669,dc2],[-50.507,-15.192,dc2],[-44.776,-15.192,dc2],[-44.776,-13.945,dc2],
    [-44.776,-8.984,dc1],[-44.776,-6.675,dc1],[-44.416,-5.903,dc1],
    [-44.401,-2.282,dc1],[-34.033,-2.28,82.374,'outside']
  ]},
  dilibentrance:{frame:diligence,nodes:[
    [-10.218,-44.552,82.54],[-10.218,-46.918,db1],[-10.218,-49.543,db1,'desk'],
    [-17.17,-49.543,db1],[-17.17,-58.995,db1,'west'],
    [-12.815,-58.995,db1],[-12.815,-65.865,db1],[-8.753,-65.865,db1,'B107'],
    [-8.753,-64.222,db1],[-8.753,-65.865,db1],[-12.815,-65.865,db1],
    [-12.815,-71.868,db1],[-5.687,-71.868,db1],[-5.687,-74.573,db1],[-5.779,-78.071,db1,'B105'],
    [-5.687,-74.573,db1],[-5.687,-71.868,db1],[-12.815,-71.868,db1],[-12.815,-59.088,db1],[-16.911,-59.088,db1],
    [-16.911,-60.571,db1],[-16.911,-66.383,db2],[-16.911,-67.392,db2,'2F'],
    [-12.815,-67.392,db2],[-12.815,-51.817,db2],[-15.337,-51.817,db2],
    [-15.645,-51.962,db2],[-18.392,-51.962,db2,'B203'],[-15.645,-51.962,db2],
    [-15.337,-51.817,db2],[-12.815,-51.817,db2],
    [-12.815,-72,db2],[-17.278,-72,db2],[-17.278,-76.688,db2],
    [-10.679,-76.688,db2,'B216'],[-17.278,-76.688,db2],[-17.278,-72,db2],
    [8.544,-72,db2,'bridge'],[24.99,-72,db2],[24.99,-74.485,db2],
    [25.041,-79.452,db2],[22.611,-79.452,db2],[22.611,-73.929,db2],
    [19.349,-73.929,db2],[19.349,-79.452,db2,'B226'],[19.349,-73.929,db2],
    [22.611,-73.929,db2],[22.611,-79.452,db2],[25.041,-79.452,db2],
    [24.99,-74.485,db2],[24.99,-72,db2],[-12.815,-72,db2],
    [-12.815,-67.392,db2],[-16.911,-67.392,db2],[-16.911,-66.382,db2],
    [-16.911,-60.568,db1],[-17.17,-58.995,db1],[-17.17,-49.543,db1],
    [-10.218,-49.543,db1],[-10.218,-39.107,82.42,'outside']
  ]},
  eighth:{frame:[0,0,0],nodes:[
    ...[[16.148,11.764,56.6],[16.148,6.883,56.61,'SF'],[16.148,4.426,56.61],
      [16.148,11.78,56.6],[12.63,11.78,56.6,'A'],[7.842,11.772,56.604],
      [7.842,4.65,56.61],[7.842,-4.41,61.571],[7.842,-5.584,61.571,'top'],
      [4.097,-5.084,61.571],[-.384,-5.084,61.59,'A202'],[-2.79,-5.701,61.59],
      [-9.58,-5.707,61.59],[-15.942,-5.711,61.59,'books'],
      [-9.581,-5.707,61.59],[-2.79,-5.701,61.59],[-.382,-5.084,61.59],
      [3.91,-5.084,61.571],[3.925,8.337,61.571],[3.851,9.393,61.571,'bridge']].map(toWorld(courtFrame)),
    ...[[25.342,-9.561,61.571],[25.342,-5.394,61.571],[15.531,-5.644,61.571],
      [11.418,-5.61,61.571],[8.116,-3.119,61.571],[-4.075,-3.113,61.571],
      [-4.075,1.841,61.591,'B202'],[-4.075,4.284,61.61],[-5.381,4.612,61.61,'piano'],
      [-4.075,4.284,61.61],[-4.075,-3.113,61.571],[8.116,-3.119,61.571],
      [11.418,-5.61,61.571],[15.531,-5.644,61.571],[15.531,-4.409,61.571],
      [15.531,4.65,56.608],[15.531,5.733,56.607,'lobby'],[13.671,5.636,56.606],
      [11.388,4.549,56.606],[5.517,4.278,56.607],[5.517,8.833,56.593,'B']].map(toWorld(lawnFrame)),
    [-298.06,420.32,56.573],[-281.41,420.073,56.57],[-271.509,420.067,56.57],
    ...[[25.38,37.413,56.58],[26.241,32.295,56.58],[26.439,26.553,56.58,'garden'],
      [23.756,22.678,56.61],[21.781,18.639,56.593],[18.266,16.554,56.611],[17.726,13.685,56.615]].map(toWorld(courtFrame))
  ]},
  musbank:{frame:[0,0,0],nodes:[
    [-397.274,436.131,56.469,'bank'],[-389.23,436.131,54.203,'lower'],
    [-383.113,439.068,54.203],[-377.884,440.336,54.203],
    [-366.029,439.202,54.203,'seats'],[-361.131,439.583,54.203],
    [-352.991,441.013,54.203],[-347.123,441.023,54.203],
    [-343.834,441.023,55.37,'landing'],[-341.137,441.023,55.37],
    [-337.812,441.023,56.469],[-333.864,441.023,56.563,'stair'],
    [-333.864,439.38,56.564],[-333.864,421.93,61.63,'bridge'],
    [-329.246,421.703,61.63],[-324.94,420.094,61.63],
    [-299,420.175,61.63,'B']
  ],reverse:true},
  muswest:{frame:[0,0,0],nodes:[
    [-333.864,439.38,56.563],[-333.864,421.93,61.63,'top'],
    [-329.246,421.703,61.63],[-324.94,420.094,61.63],[-299,420.175,61.63],
    [-272.629,420.191,61.63],[-265.009,421.654,61.63],[-256.446,422.729,61.63,'Yuren'],
    [-247.809,424.967,61.63],[-238.476,427.644,61.63],[-231.457,429.754,61.63],
    [-222.346,431.019,61.63],[-214.676,433.292,61.63],[-205.394,435.874,61.63],
    [-201.765,439.753,61.63],[-200.125,444.432,61.63,'pool'],
    [-200.965,470.266,61.63],[-201.593,482.572,61.63],
    [-202.904,488.069,61.63,'canopy'],[-209.728,493.753,61.63],[-217.438,495.558,61.63],
    [-246.731,493.394,61.63,'hall'],[-254.491,493.671,61.63],[-273.719,493.691,61.63],
    [-300.375,492.904,61.63,'link'],[-317.869,491.431,61.63],[-325.652,488.147,61.63],
    [-326.816,481.488,61.63],[-327.333,464.774,61.63,'channel'],[-328.973,430.597,61.63],
    [-329.246,421.703,61.63],[-333.864,421.93,61.63],
    [-333.864,439.38,56.563],[-333.864,444.987,56.508]
  ]},
  substeps:{frame:lower,nodes:[
    [344.021,-10.38,59.562],[344.021,-15.97,56.997,'landing'],[344.021,-22.57,54.432,'lower'],
    [347.62,-22.57,54.552],[347.62,-34.43,54.552,'deck'],[347.62,-36.954,54.432],
    [345.597,-36.954,54.432],[345.597,-42.66,54.456,'inside'],
    [349.401,-42.66,54.456,'counter']
  ],reverse:true},
  giftroom:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [359.328,-8.16,54.432],[359.328,9.613,54.33,'arcade'],[353.909,9.613,54.374,'lounge'],
    [367.799,9.613,54.374,'salon'],[359.328,9.613,54.33],[359.328,21.206,54.33,'sky'],
    [355.626,21.206,54.33],[355.626,30.845,54.362,'books'],[355.626,36.51,54.362,'coffee'],
    [355.626,30.845,54.362],[364.352,30.845,54.33,'side'],[364.352,41.548,54.33],
    [364.352,51.248,54.33],[364.352,52.911,54.348],[365.234,52.911,54.348],
    [365.234,54.294,54.348],[361.59,54.294,54.348],[361.59,57.864,54.348],
    [364.012,60.112,54.348,'stairs'],[368.82,62.61,54.35],[366.789,61.329,54.359],
    [370.832,59.202,54.363,'shop'],[379.612,54.58,54.361,'meals']
  ],reverse:true},
  giftshop:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[339.998,-4.523,54.459],[339.998,-1.412,54.459],
    [339.331,.057,54.459],[335.573,.057,54.459,'display'],
    [335.004,-.982,54.459],[335.004,-4.523,54.459],[337.601,-4.523,54.459],
    [337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [349.047,-3.177,54.459],[345.72,-3.177,54.459,'lobby']
  ],reverse:true},
  sustairs:{frame:lower,nodes:[
    [384.112,-37.50,59.562,'top'],[384.112,-15.077,59.562],
    [347.884,-15.078,59.562,'bridge'],[347.884,-8.296,59.562],
    [344.021,-8.296,59.562],[344.021,-22.64,54.432,'lower'],
    [347.62,-22.64,54.552],[347.62,-36.904,54.432],[370.123,-37.508,54.432]
  ]},
  suway:{frame:lower,nodes:[
    [329.991,-12.861,54.432],[319.237,-12.925,54.796,'canopy'],
    [289.489,-13.294,56.276],[246.321,-13.833,58.427,'ramp']
  ],reverse:true},
  sisteps:{frame:lower,nodes:[
    [711.409,-14.311,main-.016,'bridge'],[711.409,-41.682,main-.016],
    [704.571,-41.682,main-.016],[704.574,-56.691,main,'lobby'],
    [712.19,-56.69,main],[712.19,-61.718,main],[713.498,-61.718,main],
    [713.498,-68.23,main+1.656,'stalls'],[716.883,-68.23,main+1.656],
    [716.883,-94.092,main+.022,'first-row'],[725.601,-94.092,main+.022],
    [725.601,-96.81,main+1.047],[711.476,-96.811,main+1.047,'stage'],
    [711.476,-101.971,main+1.047]
  ],reverse:true},
  siweststeps:{frame:lower,nodes:[
    [695.705,-61.821,foyer,'return'],[695.818,-65.082,foyer],
    [702.629,-65.088,balcony,'upper-door'],[702.629,-68.214,balcony],
    [704.462,-68.214,balcony],[704.462,-78.157,main+5.553,'balcony'],
    [704.462,-68.214,balcony],[711.185,-68.214,balcony],
    [711.185,-65.118,balcony],[717.515,-65.115,foyer,'east'],
    [717.515,-48.43,foyer],[714.735,-48.431,foyer],
    [714.735,-61.417,main,'floor'],[712.21,-61.417,main],[712.21,-56.268,main],
    [704.582,-56.271,main],[704.578,-48.243,main],[695.693,-48.243,main]
  ]},
  siwest:{frame:lower,nodes:[
    [706.984,-56.693,main],[689.913,-56.691,main-.027,'side'],
    [689.91,-75.236,main-.027],[690.299,-80.022,main-.027],
    [690.299,-86.135,main+1.24,'landing'],[681.095,-86.135,main+1.24],
    [680.822,-87.942,main+1.24],[680.822,-95.863,main+.021,'front'],
    [678.088,-95.861,main+.024],[678.088,-98.874,main+.812],
    [684.117,-99.411,main+.812,'concert-stage'],[684.117,-102.917,main+.812]
  ],reverse:true},
  simdoor:{frame:lower,nodes:[
    [690.3,-82.995,main],[689.346,-82.995,main],[688.888,-83.303,main],
    [677.276,-83.302,main+6.278,'upper'],[677.276,-85.93,main+6.278],
    [687.087,-85.93,main+6.278],[687.405,-87.933,main+6.278],
    [687.405,-92.514,main+4.675,'railing']
  ],reverse:true},
  cx2steps:{frame:lower,nodes:[
    [736.238,-128.191,base,'landing'],[706.885,-128.191,base,'foyer'],
    [706.87,-133.06,base],...stair,
    [710.39,-133.33,base+14.4,'gallery'],[710.39,-136.036,base+14.4,'rear'],
    [723.018,-136.036,base+14.4,'aisle'],[723.018,-150.231,base+9.6,'stage'],
    [716.521,-150.241,base+9.6],[711.981,-151.214,base+9.6],
    [703.161,-151.214,base+9.6,'return'],[703.161,-133.094,base+9.6],
    ...stair.slice(0,8).reverse(),
    [706.867,-133.071,base],[706.874,-128.191,base],
    [736.238,-128.191,base],[736.238,-113.452,59.903,'street']
  ]},
  cx2101door:{frame:lower,nodes:[
    [720.554,-137.058,base],[721.957,-137.189,base],
    [721.974,-144.061,base,'hall'],[706.229,-144.063,base,'screen']
  ],reverse:true}
}
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a))
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...process.platform==='darwin'?['--use-angle=metal']:[]]})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
    const state=()=>page.evaluate(()=>window.walking.position)
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    const ids=process.argv.slice(3).length?process.argv.slice(3):Object.keys(paths)
    await page.goto(root+'?benchmark#'+ids[0])
    await page.waitForSelector('.ready',{timeout:65000})
    for(const id of ids){
      const {frame:[x,z,a],nodes,reverse}=paths[id],c=Math.cos(a),s=Math.sin(a)
      const route=nodes.map(([u,v,y,label])=>({x:x+c*u-s*v,z:z+s*u+c*v,y,label}))
      await page.evaluate(id=>location.hash=id,id)
      await page.waitForTimeout(540)
      await page.keyboard.press('v')
      await page.waitForFunction(()=>window.walking.active)
      const initial=await state()
      assert.equal(initial.id,id)
      async function ride(code,y){
        await page.getByRole('button',{name:new RegExp(code)}).click()
        await page.waitForFunction(y=>window.walking.lifts.ready&&Math.abs(window.walking.position.y-y)<.08,y,{timeout:15000})
        assert.ok((await page.textContent('#here')).endsWith(code))
        console.log(id,'lift',code,(await state()).y.toFixed(3),'m')
      }
      if(paths[id].lift){
        await page.keyboard.down('w')
        await page.waitForFunction(()=>window.walking.lifts.ready&&window.walking.lifts.active.v< -1.12,null,{timeout:7500})
        await page.keyboard.up('w')
        if(paths[id].lift==='diligentia')await ride('LG',lg)
        else await ride('1F',m1-.02)
      }
      const first=await state()
      if(reverse)route.push(...route.slice(0,-1).reverse(),first)
      let total=0
      for(const [i,target] of route.entries()){
        let here=await state(),len=distance(here,target)
        const yaw=Math.atan2(here.x-target.x,here.z-target.z)
        const dx=norm(here.yaw-yaw)/.00395
        await page.mouse.move(640-dx/2,389)
        await page.mouse.down()
        await page.mouse.move(640+dx/2,389+(here.pitch+.029)/.00395,{steps:Math.max(1,Math.ceil(Math.abs(dx)/243))})
        await page.mouse.up()
        assert.ok(Math.abs(norm((await state()).yaw-yaw))<.014,id+' turn '+i)
        const run=len>3.75
        if(run)await page.keyboard.down('Shift')
        await page.keyboard.down('w')
        try{
          // At a low refresh rate one running step can exceed the entire
          // 256 mm target diameter. Release Shift before the last metre.
          if(run){
            await page.waitForFunction(({x,z})=>{
              const q=window.walking.position
              return Math.hypot(x-q.x,z-q.z)<1.2
            },target,{timeout:Math.ceil(3100+len*198)})
            await page.keyboard.up('Shift')
          }
          await page.waitForFunction(({x,z})=>{
            const q=window.walking.position
            return Math.hypot(x-q.x,z-q.z)<.128
          },target,{timeout:Math.ceil(3100+len*198)})
        }catch(err){
          console.error('Blocked',id,i,await state(),target)
          if(output)await page.screenshot({path:output+'/'+id+'-blocked.jpg'})
          throw err
        }finally{
          await page.keyboard.up('w')
          if(run)await page.keyboard.up('Shift')
        }
        const q=await state()
        assert.ok(Math.abs(q.y-target.y)<.268,id+' unexpected floor on leg '+i+' at '+q.y)
        total+=distance(q,here)
        if(target.label){
          console.log(id,i,target.label,q.y.toFixed(3),'m')
          if(output){
            await page.waitForTimeout(305)
            await page.screenshot({path:output+'/'+id+'-'+i+'-'+target.label+'.jpg',quality:88})
          }
        }
      }
      const end=await state()
      assert.ok(distance(first,end)<.32 && Math.abs(first.y-end.y)<.13)
      if(paths[id].lift){
        await page.waitForFunction(()=>window.walking.lifts.ready,null,{timeout:5000})
        if(paths[id].lift==='diligentia')await ride('1F',brick)
        else await ride('B3',84.071)
        await page.keyboard.down('w')
        await page.waitForFunction(()=>!window.walking.lifts.active||window.walking.lifts.active.v>.748,null,{timeout:4800})
        await page.keyboard.up('w')
      }
      console.log(id,'returned to start',total.toFixed(2),'m',route.length,'legs')
      await page.keyboard.press('Escape')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
