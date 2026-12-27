// Dao Yuan faces across the brick forecourt to the steps at the old gate,
// perpendicular to Longxiang Avenue. Use the ground view (VR 29) to place
// the deep porch separately from the piers of the upper floors.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,milk,concrete,metal,frame} from './envelope.js'
import {festoon} from './start-street.js'
import {shield} from './admin.js'
const white=0xf1efee, charcoal=0x42434b, blue=0x485463

// Draw the two flourishes at banner scale. The campus mark itself is
// represented by the same original feather ornament as the other facades.
function welcome(c,w,h){
  const bg=c.createLinearGradient(0,0,w,0)
  for(const [t,color] of [[0,'#4c2477'],[.48,'#69338e'],[1,'#9155b0']])bg.addColorStop(t,color)
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  for(const side of signs){
    c.save()
    c.translate(side<0?.084*w:.922*w,.418*h);c.scale(-side,1)
    c.fillStyle=side<0?'#ae83d0':'#a46dc1'
    for(let i=0;i<7;i++){
      c.rotate(pi*2/7)
      c.beginPath();c.moveTo(7,0);c.bezierCurveTo(110,5,76,-71,166,-68)
      c.bezierCurveTo(90,-38,104,52,7,18);c.fill()
      c.beginPath();c.arc(76,-3,10,0,2*pi);c.fill()
    }
    c.restore()
  }
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff9ea'
  c.font='700 66px "PingFang SC",sans-serif';c.fillText('香港中文大学（深圳）欢迎您',w*.506,h*.377,w*.598)
  c.font='38px Arial,sans-serif';c.fillText('Welcome to The Chinese University of Hong Kong, Shenzhen',w*.506,h*.777,w*.58)
  c.font='600 15px serif';c.fillText('香港中文大學（深圳）',w*.903,h*.78)
  c.font='11px Georgia,serif';c.fillText('The Chinese University of Hong Kong, Shenzhen',w*.903,h*.883)
}

function canopy(e){
  const {l}=e,{k,q}=l
  const u=2.892,v=17.385
  e.bar(u,v,5.206,5.764,white,8.523,.02,milk,true)
  e.bar(u,v,5.185,6.852,0x642d87,.213,8.556)
  k.art.illustration('Dao Yuan · 香港中文大学（深圳）欢迎您',1728,200,welcome)(
    [q(u,8.783,5.185),q(v,8.783,5.185),q(v,8.783,6.852),q(u,8.783,6.852)])
  for(const x of [u,v]){
    l.panel([x,.63],[x,8.759],5.185,6.849,0x632f8c)
    e.bar(x-.02,x+.02,6.849,6.901,0xc3bdc4,8.127,.639)
  }
  for(let j=0;j<7;j++)e.bar(3.014+j*2.329,3.339+j*2.329,4.846,5.253,0xc7bbb6,8.235,.381,milk,true)
  for(let j=0;j<4;j++)e.bar(3.004,17.261,4.834,5.218,white,.23,1.336+j*2.293,white,true)
  for(const x of [5.991,14.271]){
    e.bar(x-.328,x+.328,.133,5.25,0xdedbd5,.68,7.609)
    e.bar(x-.372,x+.372,.125,.388,0xb3aaa4,.752,7.577)
  }
  for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)l.diffuser(10.135+i*2.318,2.404+j*2.393,5.193,.261,.266,3.13,4.973,.57)
  e.bar(6.326,13.943,-.866,.576,0xcac6c1,7.692,.015)
  e.panel(6.303,13.974,.551,.581,milk,7.708)
  for(let i=0;i<3;i++){
    const y=.576-i*.144,d=7.696+i*.407
    e.bar(6.315,13.959,-.61,y,0xa99d96,.41,d,0xe2ddd3)
    e.bar(6.315,13.959,y-.021,y+.002,milk,.043,d+.374)
  }
}

function topiary(s,x,z){
  s.post(x,z,2.272,2.582,.129,.692,0xe1dcd7,0x554733)
  s.patch(x,z,2.243,2.522,'hedge',.746,0x8f9849)
  s.post(x,z,.227,.227,.67,1.436,0x594332)
  const rings=[]
  for(let i=0;i<=6;i++){
    const t=i*pi/12,r=1.452*Math.max(.037,Math.cos(t))
    rings.push(arc(x,z,r*.886,r,0,2*pi,19).map(p=>s.q(...p,1.351+Math.sin(t)*1.642)))
  }
  for(let i=0;i<6;i++)for(let j=0;j<19;j++){
    const r=rings[i],R=rings[i+1],n=(j+1)%19
    const u=j/6,U=(j+1)/6
    s.k.art.put('hedge',[r[j],r[n],R[n],R[j]],[[u,i/6],[U,i/6],[U,(i+1)/6],[u,(i+1)/6]],0xc5cd78)
  }
}
export function daoEntrance(s){
  const {k,post}=s
  const f=edge(s,[51.83,104.12],[51.83,136.79])
  // Paired concrete frames, deep louvers and light gaps at the top right.
  f.bar(.01,31.11,4.293,21.736,white,1.427,-.266)
  f.panel(11.93,22.577,5.897,20.41,charcoal,1.186)
  for(let j=0;j<=60;j++){
    const x=11.957+j*.1765
    f.bar(x,x+.072,6.026,20.575,j%2===0?metal:0x6b6d72,.413,1.197)
  }
  shield(f,17.175,16.609,1.843,1.691,true)
  for(let j=0;j<4;j++){
    const y=5.051+j*3.813
    f.pane(2.861,4.32,y,y+1.386,0x91a3aa,1.207,1)
    f.pane(23.08,30.266,y,y+2.582,0xd4dfe8,1.185,4)
    f.bar(22.977,30.458,y-.126,y+1.107,white,.169,1.707)
    f.bar(22.861,27.63,y+1.107,y+3.349,white,.164,1.702)
    f.bar(22.91,30.731,y-.518,y-.077,white,1.738,1.137,concrete,true)
  }
  for(const x of [1.5,4.736,30.852])f.bar(x-.38,x+.38,-.219,23.924,white,1.94,1.113)
  for(const [z,d] of [[105.621,.55],[134.92,.45]]){
    post(55.437,z,14.176,d,23.26,23.879,milk,white)
  }
  for(const x of [48.627,62.19]){
    post(x,120.365,.51,29.974,23.354,23.968,milk)
    for(let j=0;j<13;j++)post(x,107.643+j*2.124,.613,.215,21.55,23.35,white)
  }
  for(let i=0;i<16;i++)post(55.489,112.297+i*1.324,12.587,.191,20.538,20.974,metal)
  post(57.221,129.3,5.738,10.288,21.589,25.547,0xd5d1cc,0xeae6e1)
  for(let j=0;j<3;j++)post(57.221,134.511,5.722,.205,22.445+j*.724,22.732+j*.724,charcoal)
  // Dark threshold and segmented soffit below the purple welcome fascia.
  const e=edge(s,[51.82,111.213],[51.82,131.413])
  e.bar(.06,20.16,-.728,4.331,0xe3dfdb,2.745,-2.589)
  e.curtain(.562,4.29,1,1.02,{left:7.017,right:15.16,light:0,d:.182,fins:.087,trim:frame,
    openings:[e.doorCut(10.801,4.176,3.07,.577)]})
  e.door(10.801,4.176,3.07,.577,4,.338,false)
  e.sign(4.45,6.719,1.986,2.694,'道远楼','DAO YUAN BUILDING',{bg:'#b9ab87',fg:'#302d34',serif:true},.191)
  e.bar(6.901,15.213,3.69,3.775,0x6f6b69,.576,.021)
  for(let j=0;j<4;j++)e.bar(8.911+j*1.063,9.654+j*1.063,2.738,2.775,0xddd9ce,.032,.561)
  canopy(e)
  for(const z of [115.808,126.894])topiary(s,42.144,z)
  k.flush('Dao Yuan · shield, entry and rooftop pergola')
}

export function daoForecourt(k){
  const s=site(k,lowerGrid,55.61),g=site(k)
  // On the plaza, the red pavers end 1.6 m before the first riser.
  // The cross-guide leads into the left hand bay of the canopy.
  const edgeX=29.46,midZ=120.88,width=12.42,floor=.156,dy=.146,dx=.426
  s.post(45.383,117.517,28.092,43.316,-3.478,.132,0xa79f9e)
  s.patch(45.383,117.517,28.092,43.316,'redPavers',floor,0xe3d4e7)
  s.patch(36.46,117.312,10.23,.341,'tactile',.17,0xebdcc9)
  s.patch(32.811,106.172,22.609,.362,'tactile',.172,0xebdcc9,pi/2)
  s.patch(32.811,117.307,.362,.362,'tactileStop',.18,0xebdcc9)
  const f=(x,y,z=midZ)=>s.q(x,z,y)
  const end=edgeX-18*dx-1.106
  k.passage('Dao Yuan steps',f(17.91,-2.55),f(end,-2.495),f(edgeX,floor),f(38.85,floor),f(42.801,floor),f(44.21,.578),f(50.858,.578))
  k.passage('Dao Yuan guide paving',f(34.173,floor,102.613),f(34.173,floor,117.314),f(34.173,floor,124.86))
  // Grey landings and a recessed linear drain above the two flights.
  s.post(30.403,midZ,1.914,width,-3.3,.128,concrete)
  s.patch(30.406,midZ,1.902,width,'courtyardTile',.148,0xf4f4fc)
  s.patch(31.217,midZ,.262,width,'granite',.159)
  for(const x of [30.12,30.763,31.142])s.patch(x,midZ,.023,width,0x857878,.167)
  s.patch(30.439,midZ,.041,width,0xd79e4d,.166)
  for(let i=0;i<5;i++)for(let j=0;j<51;j++)
    s.patch(31.111+i*.05,midZ-6+j*.24,.02,.025,0xa19a92,.169)
  for(let j=0;j<18;j++){
    const x=edgeX-(j+.5)*dx-(j>=9?1.106:0),y=.146-(1+j)*dy
    s.post(x,midZ,dx+.004,width,-3.6,y,0x9d968e,0xded9d2)
    s.post(x-.193,midZ,.033,width,y-.018,y+.003,0xb2a597)
  }
  s.post(edgeX-9*dx-.553,midZ,1.112,width,-3.3,.146-9*dy,concrete,0xd1cec6)
  for(const z of [114.47,127.29]){
    const high=z<midZ
    const top=high?.42:-.121
    s.post(26.026,z,9.721,.458,-3.84,top,0xb0a6a3,0xefe9e4)
    for(const dir of signs)s.panel([21.147,z+dir*.235],[30.895,z+dir*.235],-2.92,top-.039,'paleBrick',0xcac8d1)
    if(high)festoon(s,[21.281,z],[30.696,z],5,1.033,1.033,.317)
  }
  // Wrapped planting terraces rise above the original gate forecourt.
  for(let j=0;j<3;j++){
    const r=11.447-j*2.263,y=-1.29+j*.771
    const P=[[36.599-r,127.595],...arc(36.599,133.737,r,r,pi,pi/2,11),[49.286,133.737+r]]
    for(let i=0;i<P.length-1;i++){
      s.kerb(P[i],P[i+1],2.327,-4.01,y,0x9a938b)
      s.kerb(P[i],P[i+1],2.191,y-.125,y+.518,j%2?0x827f37:0x652f46)
    }
    s.path(P,2.211,'hedge',y+.534,false,j%2?0xa7b56a:0x985778)
  }
  g.patch(17.87,120.88,11.48,13.74,'clay',.205)
  festoon(s,[30.74,128.036],[30.74,135.995],4,1.233,1.233,.27)
  festoon(s,[30.74,135.995],[34.873,139.719],3,1.233,1.233,.27)
  festoon(s,[34.873,139.719],[47.284,139.719],6,1.233,1.233,.27)
  // The first row is parallel to the edge of the landing. The second
  // turns to frame the trees facing Longxiang Avenue.
  s.post(31.184,132.615,.878,10.454,-2.062,.468,0xbcb1ae)
  s.post(31.184,132.615,.753,10.21,.46,.761,0x63582d)
  s.patch(31.184,132.615,.772,10.21,'hedge',.782,0xb8779a)
  s.patch(31.184,132.615,.646,10.21,'pink',.799,0xfac4bc)
  for(const [x,z] of [[31.877,128.689],[41.006,136.978]]){
    s.post(x,z,.232,.21,.147,3.671,metal,milk)
    s.post(x,z-.102,.201,.039,1.252,3.495,0xe6e0d2)
  }
  g.patch(47.65,148.746,54.089,12.286,'granite',.118)
  g.patch(33.71,141.18,24.511,4.387,'terrazzo',.142)
  for(let i=0;i<5;i++){
    g.tree(47.196+5.34*i,150.11+Math.cos(i)*2,3.13+i*.34,i===2?.021:.173+i*.11)
    g.tree(54.686+6.31*i,143.3,3.813,.46+i*.067)
  }
  for(let j=0;j<7;j++){
    const x=25.678+j*3.223
    g.post(x,141.256,.09,.093,.134,1.11,metal)
    if(j>0)g.kerb([x-3.223,141.256],[x,141.256],.055,.972,1.051,metal)
  }
  k.flush('Dao Yuan · terrace, welcome festoons and curved planting beds')
}
