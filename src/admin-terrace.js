// The paved roof and cube wall at the rear of Administration (VR 12).
// A continuous circulation route connects to the hill passage (VR 11).
// The connecting stair is inferred. The panorama shows the landing and
// glass doors but does not cover that interior or show its exact plan.
import {edge,volume,metal,frame,milk,concrete} from './envelope.js'
import {pi} from './site.js'
import {stair} from './teaching.js'
import {flowerTrough} from './horticulture.js'

const top=12.47,grey=0xbab6af,porcelain=0xf2f0e9,wood=0x725043
function mosaic(s){
  // Small cream cubes, some turned so that a red or violet face shows.
  const wall=edge(s,[581.179,-78.047],[581.179,-68.243])
  const pixel=wall.w/60,h=top+.06
  wall.bar(0,wall.w,h-.164,h+pixel*19,0xd8d6d2,.363,-.352,milk)
  const chars=[
    ['111','100','100','100','111'],
    ['101','101','101','101','111'],
    ['101','101','111','101','101'],
    ['1001','1010','1100','1010','1001'],
    ['111','100','010','001','111'],
    ['111','001','010','100','111']]
  const letterI=['1111','0110','0110','0110','0110','0110','1111']
  const heart=['011000110','111111111','111111111','111111111','011111110','001111100','000111000']
  for(let j=0;j<19;j++)for(let i=0;i<60;i++){
    let color=[0xeae8e6,0xf2efeb,porcelain,0xf6f2ea,0xe7e5de,0xf1eee9][(i*17+31*j+(i*j)%11)%6]
    let forward=.035
    if(j>=2&&j<=8){
      if(letterI[j-2][i-43]==='1'||heart[j-2][i-48]==='1'){
        color=(j+i)%3?0xdb2446:0xdb143f
        forward=.064
      }
    }
    if(j>=11&&j<=15){
      let origin=32
      for(const rows of chars){
        if(rows[j-11][i-origin]==='1'){
          color=(i+j)%3?0x972669:0xb03d85
          forward=.066
        }
        origin+=rows[0].length+1
      }
    }
    const y=h+(18-j)*pixel
    wall.panel(i*pixel+.005,(i+1)*pixel-.005,y+.005,y+pixel-.005,color,forward)
  }
}

function connection(s){
  const {post,patch,k}=s,red=0x7a4f46
  const low=4.42,mid=8.457
  // Behind the office elevation a double-height stair reaches the glazed
  // entrance. The stair has distinct lower, intermediate and top landings.
  // Leave the lower crossing and the north end of W201 hollow.
  post(567.63,-43.014,27.127,12.651,-2.473,4.394,0x706b69)
  post(567.63,-43.014,27.127,12.651,10.696,16.915,0x706b69,0x797473,0,true)
  post(557.164,-43.014,6.202,12.651,4.384,10.697,0x706b69)
  post(566.112,-48.833,12.186,1.011,4.384,10.697,0x817d7c)
  post(576.368,-49.213,8.211,.252,4.394,10.694,0xe9e4d9)
  post(554.64,-52.989,6.43,7.97,-.216,16.902,0x605d5d)
  post(569.594,-53.39,23.274,8.199,-.516,low-.026,0x838380)
  patch(569.614,-53.374,23.223,8.148,'granite',low)
  // Spandrel over the entrance and the inner shadow gap.
  post(569.09,-53.017,24.216,7.63,15.956,16.909,0x675d55,concrete,0,true)
  post(580.633,-52.901,1.144,7.465,8.713,16.823,0x62605f)
  post(580.852,-55.681,.688,2.332,4.298,10.466,0x736f69)
  post(579.891,-49.409,1.039,.148,7.556,8.081,0xf8f5e6)
  post(580.951,-51.221,.308,3.312,7.628,8.761,0x46444b,0xbdb9ad,0,true)
  s.sign([581.23,-50.083],[581.23,-52.474],7.678,8.34,'步行楼梯','STAIRS',{bg:'#393846',fg:'#faf3df'})
  const rear=volume(s,573.481,-55.687,13.956,2.302,4.399,16.83,'charcoal','roof')
  rear[3].panel(.018,13.827,5.01,15.886,'charcoal',.241)
  // Flight and landing widths follow the glazed return seen from the deck.
  stair(s,578.188,-51.863,low,mid-low,7.623,2.206,pi,grey)
  post(569.655,-51.863,1.851,2.238,mid-.354,mid,grey,milk,0,true)
  for(const z of [-50.767,-52.959])s.rail([568.765,z],[570.548,z],mid+.01,1.092,frame)
  stair(s,568.744,-51.863,mid,top-mid,7.513,2.209,pi,grey)
  post(560.157,-53.807,2.193,6.168,top-.483,top,grey,concrete,0,true)
  patch(560.157,-53.807,2.182,6.163,'granite',top+.022)
  s.rail([559.069,-50.751],[559.069,-55.751],top+.024,1.118,frame)
  s.rail([561.216,-53.034],[561.216,-55.803],top+.027,1.121,frame)
  // The top landing turns at the glass wall. The open exit and glazed
  // side door are separate from the opaque office next to the stairs.
  post(562.154,-55.868,8.828,1.956,-.143,top-.144,0x6b6661)
  post(561.787,-56.117,9.193,1.412,15.892,16.988,0x737171)
  for(const [a,b] of [[553.371,558.921],[561.364,566.704]]){
    const left=edge(s,[b,-56.938],[a,-56.938])
    left.curtain(top+.079,16.678,1,1.174,{d:.071,fins:.133,band:.087,trim:metal})
    if(a>560)left.door(2.643,2.307,3.22,top+.072,2,.185,false)
  }
  const door=edge(s,[574.65,-57.102],[566.593,-57.102])
  door.door(5.682,1.373,3.019,top+.043,1,.176)
  const prohibition=k.art.illustration('Parking restriction',128,128,c=>{
    c.fillStyle='#faf7f4';c.beginPath();c.arc(64,64,58,0,pi*2);c.fill()
    c.fillStyle='#272530';c.font='bold 84px sans-serif';c.fillText('P',37,94)
    c.strokeStyle='#c02e3c';c.lineWidth=10
    c.beginPath();c.arc(64,64,57,0,pi*2);c.stroke()
    c.beginPath();c.moveTo(23,22);c.lineTo(105,106);c.stroke()
  })
  prohibition([[7.146,14.12],[7.702,14.12],[7.702,14.676],[7.146,14.676]].map(([a,b])=>door.l.q(a,.242,b)))
  const end=edge(s,[553.24,-56.973],[553.24,-38.673])
  end.curtain(top+.041,16.796,1,1.705,{left:.036,right:7.649,trim:metal,fins:.116,band:.127})
  for(const j of [0,1]){
    post(557.967+j*1.296,-57.363,.136,.725,top+3.267,top+3.361,metal,milk,0,true)
  }
  post(558.604,-57.382,1.879,.796,top+3.36,top+3.443,metal,milk,0,true)
  for(let j=0;j<5;j++){
    const x=560.278+j*3.41
    post(x,-51.687,.178,1.179,15.847,16.021,0xfff5da,milk,0,true)
    post(x,-49.409,.232,.088,5.383,15.874,0xcec4b4,concrete,0,true)
  }
  k.passage('Administration · across to the stair',s.q(595.53,-47.01,4.447),
    s.q(591.095,-51.877,4.452),s.q(582.298,-51.877,4.452))
  k.passage('Admin sheltered stair',s.q(582.298,-51.877,4.452),s.q(578.204,-51.877,low),
    s.q(570.581,-51.877,mid),s.q(568.74,-51.877,mid),s.q(561.216,-51.877,top),
    s.q(560.113,-51.877,top),s.q(560.113,-61.813,top+.063))
  k.flush('Administration · sheltered stair and glass return')
}
export function rearTerrace(s){
  const {post,patch,k}=s
  k.art.area('Administration terrace')
  connection(s)
  // The smooth deck leads up three steps to a glazed lookout.
  const left=549.864,right=581.481,cx=(left+right)/2
  post(cx,-67.914,right-left,22.179,-.98,top-.033,0x817d76)
  patch(568.419,-67.81,25.606,21.795,'granite',top+.039,0xe8e8df)
  patch(568.868,-57.858,24.633,1.943,'deck',top+.073,0xdfb490)
  for(const v of [-71.731,-65.209])patch(568.423,v,25.606,.189,'ash',top+.063)
  for(const u of [558.207,568.367,578.611])patch(u,-67.984,.173,17.688,'ash',top+.067)
  post(552.773,-68.172,5.813,21.686,top-.097,top+.556,concrete)
  patch(552.774,-68.073,5.811,21.598,'granite',top+.583)
  for(let i=0;i<3;i++){
    const y=top+.051+.169*(i+1)
    post(556.725-.423*i,-68.482,.427,15.01,top-.24,y,0x9c9792,concrete)
    patch(556.725-.423*i,-68.482,.424,15.011,'granite',y+.021)
  }
  const glass=edge(s,[left,-78.93],[left,-56.94])
  glass.curtain(top+.657,top+1.61,1,1.59,{trim:metal,fins:.04,band:.03,d:.117})
  glass.bar(.077,21.927,top+1.601,top+1.666,metal,.138)
  const stone=0x8e897f
  for(const [x,z,w,d] of [[580.983,-62.293,.662,10.427],[551.581,-57.12,3.277,.642],[565.64,-78.765,31.538,.514]]){
    post(x,z,w,d,top-.214,top+.913,stone,concrete)
  }
  for(const [x,z,w,d] of [[553.131,-77.38,6.142,2.117],[563.672,-77.773,14.442,1.221],[554.11,-58.829,2.641,1.913]]){
    s.planter(x,z,w,d,top+.579)
  }
  for(let i=0;i<13;i++)post(561.162,-78.391,20.69,.121,top+.91+i*.083,top+.966+i*.083,wood)
  for(const x of [556.182,570.41,575.26])flowerTrough(s,x,-75.841,1.859,.711,top+.047)
  for(const [x,z,r] of [[552.058,-77.549,1.421],[555.136,-77.466,1.07],[566.233,-77.767,1.444],[569.158,-77.781,1.211]]){
    s.tree(x,z,r,.16,2,top+.654)
  }
  for(const x of [571.851,573.174]){
    post(x,-76.441,.631,.643,top+.03,top+1.029,0x505053,0xa2a3a0)
    post(x,-76.091,.482,.13,top+.636,top+.819,0x282e39)
  }
  // The lookout sits on the office wing above the small parking court.
  // Finish the visible side instead of extending the slab across the hill.
  const road=edge(s,[left,-78.971],[left,-42.376])
  road.bar(21.999,36.597,-1.11,top-.023,0x504d4e,3.46,-3.455)
  road.panel(.012,36.584,.031,6.174,'charcoal',.059)
  for(let j=0;j<10;j++){
    const u=j*3.657
    road.panel(u+.009,u+3.649,6.232,top-.069,'quartz',.085,0xe3e0d8)
    road.panel(u+3.113,u+3.617,6.261,top-.08,0x443e42,.11)
    road.pane(u+3.152,u+3.546,7.293,10.927,0x9fbbc8,.127)
    road.panel(u+3.098,u+3.647,9.478,9.546,frame,.151)
    if(j>2&&j<9)road.pane(u+.108,u+3.32,2.73,5.896,0x8693a4,.192,2)
    road.bar(u+.005,u+.074,6.122,top-.044,metal,.142,.002)
  }
  road.bar(.008,36.594,5.871,6.235,0x60605f,.447,-.061,concrete,true)
  road.bar(22.043,36.594,top-.062,16.741,0x878381,3.43,-3.42,concrete)
  for(let i=0;i<8;i++)road.pane(22.152+1.776*i,23.821+1.776*i,top+.079,16.582,0x89a5bd,.078)
  mosaic(s)
  k.passage('Administration · portrait wall',s.q(560.113,-61.813,top+.063),
    s.q(560.113,-68.452,top+.064),s.q(565.554,-70.281,top+.066),
    s.q(572.693,-70.692,top+.068),s.q(579.433,-70.702,top+.069))
  k.passage('Admin roof garden',s.q(576.8,-68.452,top+.079),s.q(557.298,-68.452,top+.084),
    s.q(555.517,-68.452,top+.576),s.q(550.566,-68.452,top+.587))
  k.flush('Administration · lookout, flower planters and I love CUHKSZ wall')
  k.art.area('Administration')
}
