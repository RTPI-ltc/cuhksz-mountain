// Conference Complex II. In the longitudinal section, the floor above
// the two-storey banquet hall is the stage level of the auditorium. Its
// stepped floor climbs from +9.60 to the upper foyer at +14.40.
import {edge,metal,milk,frame} from './envelope.js'
import {pi,signs} from './site.js'
import {room,partition,white,black} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {boards} from './meeting-boards.js'
import {coffer,theatre} from './theatre-seating.js'
import {fittings} from './fittings-batch.js'
import {beam} from './spatial.js'

const oak=0x98562f,gold=0xbb8751,cream=0xf5eddc,ivory=0xece3d5,silk=0xf3e9df
const grey=0x575052,walnut=0x5f3823,dark=0x262328
const center=-144.063,front=-135.163

// A cloth-covered banquet chair. Profiled back, piping and folds on
// the skirt are reused for every place setting.
function banquetChair(s){
  const {post,k,q}=s
  post(0,.013,.478,.482,0,.444,ivory)
  post(0,-.031,.487,.443,.441,.5,silk)
  for(const m of signs)for(const v of [-.157,-.019,.132]){
    k.quad(q(m*.252,v-.048,.018),q(m*.264,v+.051,.031),
      q(m*.232,v+.046,.461),q(.227*m,v-.035,.461),silk)
  }
  let prev
  for(let i=0;i<=8;i++){
    const a=pi*i/8,u=.244*Math.cos(a),h=.846+.163*Math.sin(a)
    const P=[q(u,.154,.437),q(u,.212,h),q(u,.286,h),q(u,.257,.437)]
    if(i)for(let j=0;j<3;j++)k.quad(prev[j],P[j],P[j+1],prev[j+1],silk)
    prev=P
  }
}

function banquetPlaces(s){
  const {post,k,q}=s,places=[]
  // Leave both long side aisles and the centre carpet clear. In VR 141
  // the tables and backs carry the same light-coloured fabric.
  for(let i=0;i<9;i++){
    const u=707.288+1.529*i
    for(const m of signs){
      const v=center+3.716*m
      post(u,v,.535,5.525,.013,.744,0xd9c9b7)
      post(u,v,.641,5.563,.734,.803,silk)
      for(let j=0;j<8;j++)places.push([s,u+.638,v+(j-3.5)*.661,.032,-pi/2])
      for(let j=0;j<25;j++){
        const z=v-2.742+j*.22
        const a=q(u-.317,z,.771),b=q(u-.313,z+.178,.771)
        const c=q(u-.398,z+.193,.046),d=q(u-.377,z-.016,.043)
        k.quad(a,b,c,d,ivory)
        k.quad(b,c,q(u-.314,z+.213,.05),q(u-.315,z+.227,.761),0xdfcdb8)
      }
    }
  }
  fittings(k,'Conference II · 101 banquet chairs',places,banquetChair)
}

function banquet(s,panes){
  const {post,patch,k,q}=s
  // Doors open off the east end of the foyer. The wood lining dies
  // into the folded black marble and dark green blinds at the back.
  post(701.858,center,.456,18.172,.004,9.254,white)
  post(724.012,center,.202,18.291,.006,9.224,walnut)
  post(725.137,-144.089,2.173,17.918,.014,4.964,white)
  const face=edge(s,[701.591,front],[726.233,front])
  face.bar(0,15.526,.006,9.593,white,.283,-.139)
  face.bar(15.487,face.w,3.637,9.59,white,.286,-.14)
  face.bar(22.413,face.w,.011,3.768,ivory,.286,-.142)
  face.panel(.106,face.w-.007,4.059,9.12,'porcelain',.153)
  const x0=717.101,x1=724.006
  partition(s,panes,[x0,front],[x1,front],3.661,
    [[1.209,1.916],[3.453,1.918],[5.698,1.917]],false,2.919,walnut)
  for(const x of [718.31,720.554,722.799]){
    k.threshold(q(x,front,.041),s.angle,1.659)
    k.passage('Conference II · banquet doors',q(x,-132.192,.014),q(x,-137.169,.046))
  }
  face.bar(13.743,15.187,1.307,1.918,oak,.072,.151)
  face.sign(13.803,15.126,1.382,1.856,'101 宴会厅','BANQUET HALL',{fg:'#ffeed5',bg:'#774223'},.241)
  for(let j=0;j<3;j++)face.bar(4.46+j*3.907,4.491+j*3.907,.083,3.64,0xcac4b9,.026,.148)
  const e=edge(s,[723.93,-153.274],[723.93,front-.159])
  e.panel(.123,e.w-.016,.046,9.01,'basalt',.085,0x746954)
  e.bar(8.041,10.197,.015,2.522,0x3f5424,.111,-.015)
  for(let j=0;j<5;j++){
    const u=1.431+j*.891
    e.pane(u,u+.819,1.314,2.946,0x7f7a70,.163)
    e.bar(u-.064,u+.042,1.277,2.967,metal,.102,.102)
  }
  for(let i=0;i<10;i++){
    const P=[11.137+i*.664,.119],M=[P[0]+.363,.49],B=[P[0]+.684,.121]
    e.l.panel(P,M,.041,8.663,0x0e5449)
    e.l.panel(M,B,.041,8.663,0x11635a)
  }
  const south=edge(s,[717.111,front-.166],[702.023,front-.166])
  south.panel(.004,south.w,.015,3.605,'timber',.038,0xf4ddd8)
  south.bar(-6.713,south.w,3.431,3.726,cream,1.362,.006,milk,true)
  south.panel(-6.711,south.w,3.71,7.007,'porcelain',1.354,0xfff8ed)
  south.bar(-6.711,south.w,3.73,6.961,cream,1.322,.002)
  south.panel(-6.722,south.w,6.992,8.682,'timber',.261)
  for(let j=0;j<7;j++)south.bar(j*3.016-4.79,j*3.016-4.685,6.953,8.689,oak,1.171,.211)
  const north=edge(s,[702.11,-153.205],[723.942,-153.205])
  north.panel(.016,north.w,.023,8.669,walnut,.055)
  // Paired high lights between the full-height wood piers.
  for(let j=0;j<7;j++){
    const a=.79+j*3.019
    north.pane(a,a+1.137,.217,8.122,0xc4bdb5,.12,2,3)
    north.bar(a+1.151,a+3.021,.033,8.63,oak,.341,.024)
    north.panel(a+1.147,a+3.019,.118,8.615,'maple',.376,0xe7b197)
  }
  patch(712.982,center,21.961,18.169,'ribbonStone',.041,0xfff7e9)
  const stage=edge(s,[702.121,-135.213],[702.121,-153.274])
  stage.panel(.083,stage.w,.119,8.488,'porcelain',.027)
  stage.bar(4.292,13.459,1.279,5.748,black,.119,.041)
  stage.bar(4.431,13.331,1.403,5.6,0x180f1e,.081,.169)
  stage.bar(3.077,15.084,.022,.54,0x422940,3.341,.09,0x724680)
  for(let j=0;j<3;j++){
    for(const z of [-135.213-3.089,-135.213-15.086]){
      const dir=z>center?1:-1
      post(704.307,z+dir*(.186+.338*j),1.782,.343,.023,.529-.12*j,oak,0x6b4974)
    }
  }
  post(705.014,center+4.652,.418,.715,.526,1.583,walnut)
  post(705.017,center+4.643,.587,.872,1.556,1.622,oak)
  for(const m of signs)for(const u of [707.896,716.416]){
    post(u,center+7.249*m,.344,.387,.031,4.844,0x271f25)
    post(u,center+7.249*m,.471,.491,4.612,5.013,0x403b3d)
  }
  k.passage('Conference II · 101 main aisle',q(720.554,-137.177,.042),q(721.979,-137.189,.042),
    q(721.983,center,.042),q(705.929,center,.042))
  k.flush('Conference II · 101 side lights, stage and rear screen')
  coffer(s,712.967,center,21.614,17.31,8.655)
  banquetPlaces(s)
}

export function meetingRooms(s,panes){
  boards(s)
  banquet(s,panes)
  auditorium(room(s,0,0,0,9.6))
}

function auditorium(s){
  const {post,k,patch,q}=s
  const cx=715.017,west=706.161,east=723.873
  const stage=-149.256,rear=-136.797,b=-153.07,depth=rear-stage,step=depth/14,H=4.8
  const red=0x9b361e,plaster=0xeddccb
  // Wood stage and acoustic panels. Both side recesses remain visible
  // from the lectern. The west one communicates with the gallery on 3F.
  patch(cx,-151.219,4.267,east-west+.106,'oakDeck',.051,0xf7bc68,pi/2)
  const screen=edge(s,[west-.266,b],[east+.262,b])
  screen.bar(0,screen.w,0,9.665,grey,.163,-.092)
  for(let i=0;i<14;i++)screen.bar(i*1.302,i*1.302+.028,.042,5.328,0x322f2b,.025,.091)
  screen.bar(0,screen.w,5.177,9.587,plaster,1.621,.01,plaster,true)
  screen.bar(4.752,13.318,1.419,5.052,0x211d1e,.082,.127)
  screen.bar(4.857,13.222,1.538,4.965,0xded1bb,.044,.219)
  screen.bar(4.62,13.452,5.065,5.192,frame,.283,.166)
  for(const u of [1.205,16.317]){
    screen.bar(u,u+.769,3.167,3.618,dark,.471,.141)
    screen.panel(u+.047,u+.734,3.213,3.592,'louver',.629,0x383736)
  }
  const desk=edge(s,[718.412,-151.647],[719.51,-151.647])
  desk.bar(.16,.946,.045,1.141,walnut,.55,-.134)
  desk.bar(.081,1.04,.069,.197,dark,.618,-.169)
  desk.bar(0,desk.w,1.146,1.261,0x4a3025,.713,-.211)
  desk.sign(.237,.867,.584,.851,'香港中文大学（深圳）','CUHK-SHENZHEN',{fg:'#ebc584',bg:'#603921'},.437)
  post(718.886,-151.476,.217,.161,1.275,1.298,black)
  beam(k,q(718.851,-151.481,1.292),q(718.864,-151.157,1.526),.019,.019,frame)
  for(const m of signs){
    const u=cx+m*(east-west)/2,tint=m>0?red:plaster
    const M=m===1?edge(s,[u,front],[u,stage]):edge(s,[u,stage],[u,front])
    const W=M.w
    M.bar(0,W,0,9.216,tint,.271,-.269)
    for(let i=1;i<8;i++)M.panel(i*W/8,i*W/8+.018,.756,8.454,m===1?0xbd4e2f:0xcfbea7,.041)
    M.panel(.017,W-.05,6.203,6.236,m===1?0xad512e:0xd7c6b6,.038)
    M.panel(0,W,8.046,9.275,'louver',.032,0x785d46)
    const z=(stage+b)/2
    post(u,z,.379,stage-b,3.143,9.269,tint,tint,0,true)
    post(u+m*1.218,z,2.18,stage-b,3.196,3.471,white,white,0,true)
    post(u+m*1.207,stage,2.396,.251,0,9.336,white)
    patch(u+m*1.112,z,2.357,stage-b,'porcelain',.031)
    if(m===1)post(u+m*1.626,z,.193,stage-b,0,3.366,white)
    if(m===1){
      const e=edge(s,[east+1.488,b],[east+1.488,stage])
      e.door(1.113,1.094,2.212,.028,1,.135,false)
      e.pane(1.99,3.452,1.078,2.263,0x585755,.12,2)
    }
  }
  // Stage approach through the 3F side corridor. The white recessed
  // return has a real opening rather than a painted door.
  const C=edge(s,[704.478,-149.171],[704.478,b])
  C.bar(.036,1.097,0,3.375,white,.347,-.075)
  C.bar(2.975,C.w,0,3.375,white,.347,-.075)
  C.bar(.96,3.072,2.583,3.214,white,.402,-.093,white,true)
  for(const x of [1.157,2.935])C.bar(x-.048,x+.051,.042,2.633,walnut,.336,.057)
  C.sign(1.318,2.796,2.691,3.094,'401 报告厅','LECTURE THEATRE',{bg:'#604331',fg:'#ffeec9'},.35)
  k.threshold(q(704.665,-151.217,.043),s.angle-pi/2,1.492)
  k.passage('Conference II · 3F to stage',q(703.155,-133.085,.012),q(703.155,-151.217,.027),
    q(704.658,-151.217,.039),q(708.044,-151.217,.046),q(cx,-151.214,.05))
  const upper=edge(s,[west,front],[east,front]),w=upper.w
  upper.bar(0,w,0,4.798,white,.252,-.083)
  upper.bar(0,w,7.486,9.766,ivory,.259,-.081)
  for(const [a,A] of [[0,3.176],[5.281,5.825],[7.928,w]])upper.bar(a,A,4.765,7.536,
    ivory,.244,-.079)
  for(const u of [4.229,6.876]){
    for(const m of signs){
      const t=u+m*1.023
      upper.bar(t-.067,t+.067,H,7.562,walnut,.329,-.097)
      upper.bar(t-.036,t+.037,H+.036,7.406,walnut,.903,-.211)
    }
    upper.bar(u-1.081,u+1.081,7.383,7.525,walnut,.314,-.088)
    upper.sign(u-.781,u+.781,7.714,8.146,'401 报告厅','LECTURE THEATRE',{bg:'#6d442d',fg:'#fff2dc'},.197)
    const x=west+u
    k.threshold(q(x,front,H+.013),s.angle,1.728)
    k.passage('Conference II · 4F to back row',q(x,-133.417,H+.01),q(x,-135.961,H+.019))
  }
  const rearWall=edge(s,[east,front-.16],[west,front-.16])
  rearWall.bar(0,w-8.107,H,8.815,oak,.121,-.062)
  rearWall.panel(0,w-8.11,H,8.813,'timber',.08)
  rearWall.bar(w-3.124,w,H,7.587,plaster,.218,-.054)
  for(const u of [w-4.216,w-6.88])rearWall.sign(u-.271,u+.263,7.606,7.823,
    '安全出口','',{bg:'#175c40',fg:'#eaffd4'},.086)
  post(cx,(front+rear)/2,east-west,front-rear,.027,H-.006,ivory,ivory)
  patch(cx,(front+rear)/2,east-west-.01,front-rear,'carpet',H+.021)
  const chairs=theatre(s,'Conference II · 401'),rowWidth=14.359
  const rowColors=Array.from({length:23},()=>0xc31327)
  for(let i=0;i<14;i++){
    const z=stage+i*step,h=(i+.5)*H/14+.018
    post(cx,z+step/2,rowWidth,step+.006,.024,h-.011,0xc6bbaa,ivory)
    patch(cx,z+step/2,rowWidth-.002,step+.001,'carpet',h,0xf8f0e1)
    chairs.row(cx,z+step*.488,h,rowColors)
    for(const m of signs)for(let j=0;j<2;j++){
      const x=cx+m*8.004,v=z+step*(j+.5)*.5,y=(i+(j+1)*.5)*H/14+.022
      post(x,v,1.671,step/2+.002,.009,y-.008,0xb5aba0,ivory)
      patch(x,v,1.658,step/2+.001,'carpet',y)
      patch(x,v-.188,.965,.054,0x50433f,y+.009)
    }
  }
  for(const x of [707.013,723.021]){
    k.passage('Conference II · 401 split-level side aisle',q(x,-150.142,.043),q(x,stage-.064,.045),
      q(x,rear+.069,H+.021),q(x,-135.976,H+.024),q(710.39,-135.976,H+.021))
  }
  k.passage('Conference II · upper gallery',q(702.397,-133.33,H),q(718.324,-133.33,H))
  k.flush('Conference II · 401 upper doors, stage and stepped floor')
  coffer(s,715.017,-143.558,17.39,15.727,9.037,0xd5baa0)
  chairs.finish()
}
