// Shaw East. The college distinguishes three A101 rooms. The shared
// approach and relative positions of the activities are inferred.
import {pi,signs,rectCorners} from './site.js'
import {edge,milk,metal,frame,concrete} from './envelope.js'
import {lights,pot} from './sports-fixtures.js'
import {couch,bolster} from './harmonia-rooms.js'
import {squish} from './dili-common.js'
import {column} from './spatial.js'
import {ceiling,room,white,ink,black,red,piano,partition} from './community-rooms.js'
import {entranceGlass,bulletin} from './teaching-halls.js'
import {piercedPlan} from './slab.js'
import {aircon} from './food-hall.js'
import {lounge,shelf} from './library-fixtures.js'
import {chair,table} from './hall-furniture.js'
import {glassPair} from './passage-doors.js'
import {glassWall,woodDoor} from './north-rooms.js'
import {pianoCover} from './harmonia-music.js'
import {T,aperture,shawFoyer} from './shaw-foyer.js'
import {band,A,B,F,V,H,gate} from './shaw-band.js'
import {dance} from './shaw-dance.js'

const wood=0xb07849,side=-6.548,aisle=8.703
function rehearsalWing(s,p){
  const {k,post,q}=s
  const m=-12.993,R=-8.173
  for(const [z,Z,title,name] of [[V,m,'A101b','钢琴房'],[m,R,'A101c','音乐室']]){
    const u=(A+B)/2,v=(z+Z)/2
    s.patch(u,v,B-A,Z-z,'terrazzoPale',.024,0xece4d7)
    ceiling(s,u,v,B-A,Z-z,H,white,3.02,false)
    woodDoor(s,p,[A,z],[A,Z],H,(Z-z)/2,title,name,0xdfad72)
    post(u,Z,B-A,.142,.012,H,white)
    post(B,v,.146,Z-z,.01,1.368,white)
    lights(s,p,[B,z+.047],[B,Z-.065],3,1.38,3.099,.054,frame,false)
    post(B,v,.146,Z-z,3.108,H,white)
    aircon(s,u,v,H-.019)
    k.passage('Shaw A · '+title,q(aisle,v,.018),q(A,v,.023),q(11.182,v,.034),q(12.556,v,.031))
  }
  // The additional door is visible from inside A101a. Allow a player
  // to continue into the piano room without doubling back to the hall.
  const bench=room(s,14.157,-13.476,pi,.032)
  piano(bench,0,0,0,black,{score:false})
  pianoCover(bench)
  piano(s,15.939,-15.255,pi*.5,black)
  // The music room photograph shows the keys uncovered. Only the
  // upper lid has a burgundy drape. A101b has a full cover in VR 93.
  piano(s,14.931,-8.617,pi,black,{score:false})
  post(14.937,-8.612,1.63,.562,1.235,1.298,0x5e172b)
  for(let i=0;i<23;i++){
    const a=i/22,z=-8.894+.025*Math.sin(i*3.27)
    post(14.124+a*1.624,z,.081,.042,1.079+.159*a+.039*Math.sin(i*.739),1.288+.015*Math.cos(i),i%2?0x581729:0x651d2e)
  }
  post(15.694,-8.673,.068,.459,1.001,1.294,0x672332)
  post(13.177,-8.953,.799,.882,.04,.767,0xe4b8c1)
  post(13.173,-8.962,.846,.896,.761,.817,0xebc6cc)
  for(let j=0;j<16;j++)post(12.782+j*.052,-9.396,.039,.041,.034,.776,j%2?0xd8a7b2:0xe6b9be)
  chair(s,13.893,-9.01,-pi/2,white)
  for(const u of [11.718,12.362])chair(s,u,-8.962,0,white)
  for(let i=0;i<2;i++){
    const u=12.982+i*1.118
    chair(s,u,-12.173,pi-.033,black)
    post(u,-11.684,.027,.038,.037,1.049,ink)
    post(u,-11.683,.425,.06,.972,1.228,black)
  }
  post(aisle,F,2.253,.169,.008,H,white)
  ceiling(s,aisle,-16.459,2.098,17.437,3.577,white,3.751)
  s.patch(aisle,-16.49,2.097,17.265,'mealTile',.017,0xd6d4cc)
  const opening=glassWall(s,p,[7.657,-8.063],[9.805,-8.063],H,[[aisle-7.657,1.543,'',glassPair('Shaw A101',90,{frame})]],
    {height:2.483,outdoor:true})
  opening.l.post(1.148,.126,1.643,.241,2.596,2.891,frame)
  opening.sign(.582,1.903,2.614,2.874,'A101 · 音乐室','',{bg:'#333842',fg:'#fff0d5'},.273)
  opening.l.post(1.039,.023,2.126,.121,3.163,4.086,white)
  post(9.752,-7.992,.143,.421,.01,H,white)
  post(7.744,-7.994,.161,.357,.01,H,white)
  const x=8.703
  k.passage('Shaw A · rehearsal wing',q(x,side,.02),q(x,-8.063,.016),q(x,(m+R)/2,.019),q(x,-12.139,.018),
    q(x,(m+V)/2,.018),q(x,-17.668,.016),q(x,gate,.021))
  k.passage('Shaw A · from outside passage',q(x,.926,-.021),q(x,side,.02))
  dance(s,p)
  band(s,p)
}
function games(s,p){
  const {q,k,post}=s,x=5.289,v=-12.139,L=2.983,R=7.603
  s.patch(x,v,R-L,7.328,'maple',.025,0xfbd7b3)
  ceiling(s,x,v,R-L,7.43,3.684,white,3.693)
  post(L,-12.198,.151,7.724,.012,3.852,white)
  for(const [a,b] of [[[R,-8.455],[R,-15.798]],[[R,-15.828],[L,-15.828]]]){
    const entries=a[0]===b[0]?[[a[1]-v,1.653,'A103   趣味活动室',glassPair('Shaw A103',90,{frame,warning:true})]]:[]
    const e=glassWall(s,p,a,b,3.702,entries,{height:2.527,frame})
    for(const [u,U] of (entries.length?[[.03,2.82],[4.549,e.w-.051]]:[[.018,e.w-.02]])){
      e.bar(u,U,.977,1.018,red,.078,-.041)
      e.panel(u+.013,U-.013,.077,2.506,0x879098,-.018)
    }
  }
  k.threshold(q(R,v,.028),s.angle-pi/2,1.447)
  const f=room(s,5.613,-13.903,.091,.029)
  f.post(0,0,1.57,.879,.617,.819,0xe8ae72,0x3c8352)
  for(const m of signs){
    for(const t of signs){
      f.post(.693*m,.336*t,.162,.151,.004,.644,0xd09a5c)
      f.post(.767*m,.413*t,.099,.088,.594,1.009,ink)
    }
    f.post(.753*m,0,.063,.811,.245,.356,ink)
    f.post(.799*m,0,.09,.813,.261,.571,0xdca065)
    f.post(.841*m,0,.073,.212,.733,.839,black)
    f.post(.81*m,0,.064,.776,.579,.616,ink)
    f.post(0,.423*m,1.358,.076,.448,.669,0x383335)
    f.post(.786*m,0,.092,.947,.703,1.014,wood)
    f.post(0,.442*m,1.532,.063,.762,1.028,wood)
    f.post(m*.613,0,.037,.879,.818,.826,white)
  }
  for(let i=0;i<8;i++){
    const x=-.662+.188*i
    f.post(x,0,.018,1.351,.931,.949,metal)
    f.post(x,(i%2?1:-1)*.685,.054,.205,.914,.972,ink)
    for(let j=-1;j<=1;j++){
      f.post(x,.264*j,.045,.051,.837,.973,i%2?0xe4b657:0x365f8a)
      f.post(x,.264*j,.044,.045,.973,1.022,0xeed0a6)
    }
  }
  lounge(s,3.637,-10.356,2.787,pi/2,0x657486)
  table(s,5.727,-9.839,[0x3e4346,0x7b9192],0xdeab71,0,2)
  k.passage('Shaw A · activities',q(aisle,v,.018),q(R,v,.031),q(6.695,v,.036),q(5.311,v,.033))
}
// The A201 photograph shows two yellow sofas, four small stools
// and a purple patterned rug. Their position in the room is inferred.
function yellowCorner(g){
  const {k}=g
  const s=room(g,10.023,-2.714,0,.023)
  const {q,post}=s
  for(const x of [-1.094,1.094]){
    couch(s,x,0,2.152,0,0xf2ab29)
    bolster(s,x+.382,-.071,.454,.151,.678,.416,0xf9f7ed,.019)
    const f=room(s,x+.382,-.166)
    for(const [u,y,a,b,c] of [[.089,.571,.179,.147,0x22794c],[-.088,.571,.168,.132,0x51758a],[.084,.781,.157,.166,0xe5ab23],[-.108,.783,.141,.13,0xe7c862]])
      squish(f,u,0,y,a,.027,b,c)
    bolster(s,x-.469,-.033,.442,.119,.626,.334,0xffba1d,.066)
  }
  for(const [j,c] of [0xf4b125,0x427e71,0xc8a096,0xcb8d84].entries()){
    const x=-1.624+j*1.076
    column(s,x,-1.122,.273,.017,.182,c,14,.321)
    squish(s,x,-1.122,.227,.638,.624,.437,c)
  }
  post(0,.628,4.838,.173,.003,1.992,0xf0e8d6)
  k.art.illustration('Shaw A201 · patterned rug',512,336,(c,w,h)=>{
    c.fillStyle='#edae39';c.fillRect(0,0,w,h)
    c.lineWidth=16;c.strokeStyle='#823469'
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      const a=12+i*127,b=11+j*115
      c.fillStyle=(j+i)%2?'#993875':'#df9241';c.fillRect(a,b,125,114)
      c.strokeStyle='#ffdf8b';c.lineWidth=9;c.strokeRect(a+8,b+6,99,91)
      c.save();c.translate(a+57,b+51);c.rotate(pi/4);c.fillStyle='#fbebbb';c.fillRect(-29,-29,58,58);c.restore()
    }
  })([q(-2.39,-2.166,.004),q(2.39,-2.166,.004),q(2.39,.456,.004),q(-2.39,.456,.004)])
}
function study(s,p){
  const g=room(s,0,0,0,T),{post,k,q}=g
  // Shaw A's upper storey projects beyond the ground floor on every
  // side. The stepped outline below leaves the stair open right to A201.
  const a=-19.643,b=17.837,u=-26.382,v=4.078
  const [l,r,t,h]=aperture
  piercedPlan(g,[[a,u],[a,v],[b,v],[b,u]],[[[l,t],[l,h],[r,h],[r,t]]],0,'polished',.298,white)
  post(-.903,-11.15,b-a,v-u,3.673,3.886,white,white,0,true)
  for(const [x,z,X,Z] of [[a,u,a,v],[a,v,b,v],[b,v,b,u],[b,u,a,u]]){
    const e=edge(g,[x,z],[X,Z])
    // The stair on the west side lands opposite the centre of a
    // window. Carry the ten equal bays along this return.
    const n=x===b&&X===b?10:Math.round(e.w/3.219)
    for(let i=0;i<n;i++){
      const L=e.w*i/n,R=e.w*(i+1)/n
      const d=L+.467,f=R-.437
      e.bar(L,d,-.017,3.81,0x8c8c8e,.261,-.121)
      e.bar(f,R,-.017,3.81,0x8d8e91,.265,-.125)
      e.bar(d,f,.009,.756,milk,.219,-.114)
      e.bar(d,f,3.006,3.817,milk,.22,-.115)
      lights(e.l,p,[d,-.056],[f,-.056],3,.704,3.009,.064,metal,false)
      e.bar(d,f,2.667,2.728,frame,.101,-.091)
      e.bar(L,R,-.221,.742,0x96989a,.237,.121)
      e.bar(L,R,3.009,3.871,0x929495,.237,.118)
    }
  }
  for(const [a,b] of [[[l,t],[l,h]],[[l,t],[r,t]],[[r,t],[r,h]],[[r,h],[-2.154,h]]]){
    g.kerb(a,b,.106,-.097,.121,concrete)
    g.rail(a,b,.108,1.108,0x504848,.206)
  }
  yellowCorner(g)
  // Two strips of shared study space with a darker timber band in the
  // middle. The high-level reading room and its partitions are inferred.
  s.k.passage('Shaw A · shared study',q(-3.168,-5.871,.007),q(1.949,-5.871,.017),q(1.949,-21.694,.013))
  const right=partition(g,p,[3.523,3.915],[3.523,-26.162],3.539,
    [[9.812,2.036,'A201   共享空间'],[25.649,1.826,'']])
  for(const u of [4.277,13.424,18.155])bulletin(right,u,1.206,.938,.094,Math.floor(u))
  for(const [x,z,w,d] of [[10.603,-11.137,13.792,29.96],[-12.948,-11.137,12.771,29.97],[-1.527,-10.56,8.53,29.01]])
    ceiling(g,x,z,w,d,3.537,white,4.059,false)
  for(const x of [-17.167,-13.383,-9.83,6.533,10.926,14.837]){
    for(let j=0;j<6;j++){
      const z=-23.312+j*4.826
      if(z> -7&&x<0)continue
      if(j===4&&x>0)continue
      table(g,x,z,[0x545348,0xdcb06b,0x304552],0xe7c993,pi*.5,4)
    }
  }
  for(const x of [-16.983,-12.112,-7.241]){
    for(const m of signs)lounge(g,x,-1.344+1.857*m,3.671,m===1?0:pi,m===1?0x9e6245:0x445253)
    post(x,-1.344,2.421,.977,.357,.431,0xdca869)
    for(const i of signs)post(x+i*1.017,-1.344,.071,.813,0,.356,0x8c6640)
  }
  for(const z of [-24.591,-21.534,-18.477])shelf(g,[-5.624,z],[-.014,z],6,.584)
  for(const x of [-5.786,2.382,11.134])pot(g,x,2.631,1.244)
  k.passage('Shaw A · A201',q(1.949,-5.871,.017),q(9.985,-5.889,.012))
}
export function shawHouse(base){
  const s=room(base,-.903,-11.152,pi,.206)
  const p=[],{k,post}=s
  k.art.area('Shaw A · lower lobby and activity rooms',.53)
  piercedPlan(s,rectCorners(.926,-12.762,31.587,25.563),[],0,'shawTile',.319,0x808589,0xd2d5da)
  // Align columns to the glass line. The OSM bounding rectangle
  // would put one in front of a door and others inside the studios.
  const support=(x,z)=>{
    post(x,z,.49,.523,-1.163,4.038,0xeae7de)
    post(x,z,.551,.59,-1.116,.243,0x535c63)
  }
  for(const x of [-18.343,-11.629,-5.321,.452,6.648,11.675,16.51])support(x,2.357)
  for(const z of [-4.512,-11.224,-17.826,-24.411]){
    support(-18.343,z)
    support(-11.629,z)
  }
  for(const z of [-4.618,-9.388,-15.417,-21.208])support(17.123,z)
  for(const x of [-18.343,-11.629])
    post(x,-11.153,.467,29.934,3.827,4.019,0xe6e4df,white,0,true)
  shawFoyer(s,p)
  rehearsalWing(s,p)
  games(s,p)
  study(s,p)
  k.flush('Shaw A · entrance, studios and shared study terrace')
  entranceGlass(k,p,'Shaw A · foyer, rehearsal rooms and reading hall glass')
  k.art.area('Shaw College')
}
