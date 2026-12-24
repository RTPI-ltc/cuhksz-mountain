// The two gardens have different circulation and depth. The one at Muse
// turns inward from the covered arrival. Harmonia steps up past the blue court.
// Reference: university panoramic tour, aerial 181/182 and views 185-187,212.
import {site,rectCorners,signs,pi,arc,smooth} from './site.js'
import {edge,shell,volume,parapet,frame,milk,metal,concrete} from './envelope.js'
import {haroma,wordmark} from './haroma.js'
import {harmoniaCourt} from './harmonia.js'
import {facadeShield} from './muse-crest.js'
import {haiyueting} from './muse-hall.js'
import {word} from './lettering.js'
import {cantilever,accessCore} from './residential.js'
import {museRoof,harmoniaRoof} from './college-roofs.js'
import {museFrame,harmoniaFrame,hatch,asphalt} from './streetscape.js'
import {stair} from './teaching.js'
const green=0x85944f,bark=0x604532,red=0x8f3d37,ink=0x363c44,stone=0xd7d1c8,cream=0xf2f0e9
// Column lines remain open along the circulation route. Ground-floor glazing
// is set behind the upper skin, so one can look under the room wings.
function lobby(s,x,z,w,d,base,accent,entrance=1,joined={}){
  const E=volume(s,x,z,w,d,-.48,base-.21,accent,concrete)
  for(let i=0;i<E.length;i++){
    const e=E[i]
    if(e.w<8)continue
    const left=e.w*.133
    const r=e.w-left
    const entry=i===entrance&&e.w>12.38
    const openings=joined[i]?.slice()||[]
    if(entry)openings.push(e.doorCut(e.w*.5,4.95,2.84,.18))
    e.curtain(.28,base-.38,1,1.81,{left,right:r,light:2,trim:frame,band:.16,fins:.1,openings})
    e.panel(left,r,base-.95,base-.88,metal,.19)
    if(entry)e.door(e.w*.5,4.95,2.84,.18,4,.34)
  }
  for(const j of signs)for(let i=0;i<=Math.round(w/6);i++){
    const u=x+w*(i/Math.round(w/6)-.5)
    if((j===1&&entrance===1||j===-1&&entrance===3)&&Math.abs(u-x)<2.84)continue
    s.post(u,z+j*(d*.5+1.25),.591,.591,-1.3,base,stone)
  }
  for(const j of signs)for(let i=1;i<Math.round(d/6);i++){
    const v=z+d*(i/Math.round(d/6)-.5)
    if((j===1&&entrance===2||j===-1&&entrance===0)&&Math.abs(v-z)<2.82)continue
    s.post(x+j*(w*.5+1.2),v,.542,.542,-1.3,base,stone)
  }
}
function museBays(e,base,top,floors,side){
  const w=e.w,dx=w/Math.max(2,Math.round(w/3.46))
  const n=Math.round(w/dx),dy=(top-base)/floors
  const pillar=side?0xcec9bf:0xe1dfd8
  for(let j=0;j<floors;j++){
    const y=base+j*dy
    const shift=(j*(side?1:2)+1)%5
    for(let i=0;i<n;i++){
      const x=i*dx,b=x+dx
      const solid=side&&i>n*.43&&j%3!==1
      const shade=[0xd1d4e1,0xe2e6f4,0xfffaff,0xf8ede7,0xc0cdd9][(j*9+i*7)%5]
      if(solid){
        e.panel(x,b,y,y+dy,'terrazza',.076,0xe0dad6)
        e.pane(x+.42,b-.44,y+dy*.588,y+dy*.84,shade,.109,2)
      }else{
        e.pane(x+.08,b-.09,y+.19,y+dy-.17,shade,.106,2)
        if((i+j*2)%7===2){
          // Roll shades partly drawn. A strip of the glazing remains
          // visible, even on upper storeys seen from the other slope.
          const bottom=dy*(.42+(i+3*j)%3*.126)
          e.panel(x+.451,b-.393,y+bottom,y+dy*.846,0xb1b5ae,.148)
          e.panel(x+.45,b-.389,y+bottom-.057,y+bottom+.018,0x807866,.16)
        }
        e.panel(x+.162,x+.393,y+.19,y+dy-.17,0xaaaca9,.16)
        const tint=i%2?0x93a052:0xb8bd98
        e.bar(x+.068,x+.536,y+.11,y+dy-.03,tint,.488,.141)
        e.panel(b-.12,b,y,y+dy,0x696b67,.212)
      }
      const l=(i+shift)%6
      e.bar(x-.025,x+.152,y-.035,y+dy,pillar,.881,-.06)
      if(l<3){
        e.panel(x,b,y+.135,y+.815,'louver',.923,0xa6a4a7)
        e.panel(x,b,y+.803,y+.894,0xa9adab,.967)
      }else e.panel(x,b,y+.115,y+.52,0xb4ac9f,.662)
    }
    e.bar(0,w,y-.097,y+.151,pillar,1.049,-.035,concrete,true)
    e.panel(0,w,y+.158,y+.193,0x746e6a,.951)
  }
  e.bar(0,w,top-.241,top+.12,pillar,1.059,-.024,milk,true)
}
function museTowers(k,s,items){
  const base=3.96
  for(const p of items.filter(p=>p.kind==='building'&&p.name.startsWith('思廷'))){
    const label=p.name.at(-2),A=label==='A',B=label==='B',C=label==='C'
    const h=C?30.86:B?29.85:30.17
    // The map joins B and C at podium level. The upper floors turn in
    // opposite directions around a triangular terrace (aerial 181/182).
    const P=A?k.ring(p.pts.map(s.uv)):B?
      [[40.1,.201],[40.1,-42.52],[9.427,-60.4],[1.378,-46.441],[24.19,-33.219],[23.91,.426]]:
      [[-53.125,-52.86],[-53.18,-30.22],[-18.38,-30.04],[-.695,-67.135],[-16.251,-75.99],[-29.47,-52.733]]
    const E=shell(s,P,base-.23,h,'wall','roof',0xfbf6f1,true)
    for(let i=0;i<E.length;i++){
      const e=E[i]
      if(e.w<2)continue
      if(B&&i===5){
        e.panel(0,e.w,0,h,0xdddcd5,.052)
        for(let j=0;j<8;j++)e.reveal(5.18,6.45,5.02+j*3.12,7.71+j*3.12,.104,0x9caab3,frame,1,.152)
        facadeShield(e,10.7,10.31,1.91)
        e.sign(7.21,14.35,5.34,7.23,'思廷書院','M U S E   C O L L E G E',{fg:'#343b42',serif:true},.238)
        e.bar(.12,e.w,0,3.77,0xd9d7ce,.18,-.044)
        e.panel(5.02,6.48,base,h,0x44494a,.109)
      }else if(A&&i===1){
        // Road end, opposite the walk to the pavilion. A straight slot
        // exposes successive landings between two large concrete planes.
        e.panel(.012,e.w-.021,base,h,'terrazza',.059,0xe3e0db)
        e.panel(6.217,7.484,base,h-.498,0x39393f,.087)
        for(let j=0;j<8;j++){
          const y=base+j*(h-base)/8
          e.bar(6.186,7.527,y-.13,y+.177,0xbfbfbb,.17)
          e.panel(6.417,7.346,y+.251,y+1.117,'screen',.144,0xb7b6b4)
        }
        e.sign(10.026,11.357,21.033,27.643,'思廷書院','',{vertical:true,serif:true,fg:'#343642'},.182)
        for(const j of [0,1])e.panel(.613+2.242*j,2.783+2.242*j,11.68,19.051,'louver',.181,0xc7c7cd)
      }else if(A&&i===3){
        e.panel(.05,e.w-.05,base,h-.42,0xd0cdc6,.061)
        e.panel(3.31,3.56,base,h,frame,.107)
        for(const i of [0,1])e.sign(8.84+i*1.56,10.37+i*1.56,4.45,22.92,i===0?'博文約禮':'思廷書院','',
          {bg:'#265f77',vertical:true,serif:true},.135)
      }else if(C&&i===0){
        // West return opposite the tennis court (267), also seen
        // between the lamp standards at 194. Only the legible parts
        // of the two calligraphy strips are transcribed.
        // The two banners hang from the upper block. Below them the wall
        // turns into a colonnade, letting daylight into the red-chair room.
        e.panel(.064,e.w-.046,3.401,h,'terrazza',.044,0xe2dfdf)
        e.bar(.044,e.w-.013,3.252,3.812,milk,3.316,-3.196,cream,true)
        e.bar(.1,4.906,-.297,3.399,concrete,2.986,-2.926,cream)
        e.panel(.289,4.631,.149,3.083,'terrazza',.081)
        e.bar(3.714,4.835,.045,2.539,0x9cb259,.124,.113)
        for(const u of [5.361,10.588,15.877,21.263]){
          e.bar(u,u+.482,-.443,3.278,milk,.601,-.68)
          e.bar(u-.043,u+.52,-.3,.218,0x898b84,.65,-.683)
        }
        s.patch(-51.48,-41.366,3.186,21.941,'ashBrick',.181)
        s.patch(-51.48,-29.378,3.124,3.99,'amberBrick',.184)
        e.panel(10.684,11.598,base,h-.35,0x464246,.104)
        for(let j=0;j<7;j++){
          const y=base+j*3.314
          e.bar(10.657,11.639,y,y+.582,0x98908d,.186,.027)
          e.panel(10.802,11.517,y+1.813,y+2.041,0x27262c,.145)
        }
        const top=h-3.618
        e.bar(0,e.w,top-.056,h-.042,0x736f6d,.239,.057)
        e.bar(.031,e.w,top-.094,top+.124,cream,.431,.056)
        for(const [x,w] of [[3.21,2.694],[7.219,1.897],[13.636,6.16]]){
          e.pane(x,x+w,top+.798,h-.53,0x9eaabd,.337,Math.round(w/1.356))
          e.bar(x-.121,x+w+.111,h-.556,h-.434,frame,.284,.24)
          e.panel(x-.082,x+w+.097,top+.512,top+.754,0x494346,.39)
        }
        for(let j=0;j<2;j++){
          const x=2.041+j*4.117,w=2.734
          e.panel(x,x+w,3.708,top,0x8f9bd8,.166)
          e.sign(x+.144,x+w-.144,6.733,top-3.574,j?'今天是桃李芬芳':'明天係國家棟樑','',
            {vertical:true,serif:true,fg:'#ffffff'},.201)
          for(const y of [4.982,top-1.763]){
            const p=(a,r)=>e.l.q(x+w*.5+Math.cos(a)*r,.212,y+Math.sin(a)*r)
            for(let i=0;i<16;i++){
              const a=pi*i/8,b=a+pi/8
              k.quad(p(a,.94),p(a,.849),p(b,.849),p(b,.94),0xc3cbef)
            }
          }
        }
      }else if(C&&i===3){
        e.panel(.03,e.w-.03,base,h,'porcelain',.052)
        e.panel(7.03,9.371,base,h,0x97ae50,.092)
        for(let j=0;j<8;j++)e.pane(7.332,8.181,base+1.147+j*3.19,base+2.259+j*3.19,0xbec9c7,.116)
        for(let j=0;j<2;j++)e.sign(.941+j*2.78,3.616+j*2.78,5.462,h-.217,j?'博文約禮':'思廷書院','',
          {vertical:true,bg:'#236450',fg:'#f2e9d3',serif:true},.164)
        e.sign(11.714,14.124,8.07,h-5.67,'思廷書院','',{vertical:true,fg:'#2e3333',serif:true},.136)
      }else if(C&&i===5){
        accessCore(e,16.119,4.39,base,h,8,0x999887)
        e.windows(base,h,8,{bay:3.54,margin:.947,dep:.13,openings:[[16.119,20.509,base,h]]})
      }else if(B&&i===2){
        e.panel(.063,e.w-.069,base,h,'terrazza',.051)
        for(let j=0;j<3;j++){
          const left=1.07+j*3.427
          e.panel(left,left+3.035,base,h,[0x76a240,0xabbc4b,0x3b87ac][j],.114)
          for(let n=0;n<8;n++){
            const y=base+(h-base)*n/8
            e.pane(left+.44,left+2.77,y+.27,y+2.77,0xcfcfdf,.151,2)
            e.panel(left+.08,left+3.14,y+.16,y+1.044,'screen',.768)
            e.bar(left,left+3.17,y-.169,y+.121,cream,.909)
          }
        }
        accessCore(e,e.w-4.234,3.648,base,h,8,0x657883)
      }else if(e.w>=12.05){
        const back=A&&i===2||B&&i===4||C&&i===4
        museBays(e,base,h,8,back)
      }else{
        e.panel(.03,e.w-.03,base,h,'zinc',.052)
        if(e.w>7)e.windows(base,h,8,{bay:3.7,width:.27,height:.47,dep:.17})
      }
    }
    parapet(s,P,h,0xbabbb9,.32,.54)
    museRoof(s,label,h)
    if(C){
      for(const y of [7.389,14.116,20.833]){
        const e=E[1]
        e.panel(26.552,34.728,y,y+6.18,0x383e40,1.08)
        e.panel(26.532,27.529,y,y+6.11,0x889f47,1.17)
        e.bar(26.501,34.74,y-.21,y+.19,0x91ae52,.65,1.04)
        e.pane(27.62,34.588,y+.181,y+5.349,0xc9d5cd,1.191,4,2)
        for(let j=0;j<4;j++)e.bar(28.707+1.336*j,28.761+1.336*j,y+.12,y+5.28,frame,.164,1.121)
        e.panel(26.571,34.733,y+.21,y+1.12,'screen',1.23)
      }
    }
    k.flush('Muse '+label+' · staggered vent strips and recessed windows')
  }
  for(const row of [[9,35.74,50.1,10.52,3], [32.1,-20.1,11.43,33.4,2]]){
    lobby(s,...row.slice(0,4),base,green,row[4])
  }
  const terrace=[[-35.846,-52.18],[-35.846,-29.1],[13.583,-29.1],[25.478,-35.572],[26.432,-49.89],[-13.08,-72.581],[-30.37,-52.18]]
  const deck=3.701
  s.base(terrace,3.365,deck,concrete,milk,true)
  s.fill(terrace,'terrazzo',deck+.017,0xddd1ba)
  const play=[[-15.463,-34.947],[-1.207,-34.947],[5.84,-41.416],[.292,-45.38],[4.737,-53.899],[-3.716,-58.481]]
  s.fill(play,'rubber',deck+.049,0xc68475)
  for(const x of [-32.09,-10.464,-2.58,9.241])s.post(x,-30.13,.41,.39,.171,3.461,concrete)
  for(const [x,z] of [[11.81,-31.44],[15.91,-35.98],[5.23,-53.67],[-2.68,-60.23],[-8.38,-62.59],[-14.1,-67.97]])s.post(x,z,.54,.523,-.104,deck,concrete)
  const frontage=edge(s,[-34.62,-29.07],[13.58,-29.07])
  frontage.panel(.15,frontage.w,3.725,4.621,'louver',.053,0x948f91)
  frontage.bar(.13,frontage.w,4.614,4.727,cream,.211)
  frontage.bar(.13,frontage.w,3.351,3.737,milk,.158)
  for(let j=0;j<18;j++)frontage.bar(.321+j*2.795,.397+j*2.795,3.709,4.698,concrete,.151)
  for(const a of [[13.528,-29.1,24.86,-35.63],[11.23,-58.194,-2.417,-66.15]]){
    const f=edge(s,a.slice(0,2),a.slice(2))
    f.panel(0,f.w,3.7,4.77,'screen',.089,0x858686)
    f.bar(0,f.w,4.723,4.816,concrete,.17)
  }
  for(const x of [-12.95,-7.47,1.426,7.19]){
    s.post(x,-31.819,4.726,1.474,deck,4.164,concrete)
    s.patch(x,-31.819,4.627,1.389,'hedge',4.318)
  }
  haiyueting(s)
  for(const [u,w] of [[-6.69,25.38],[23.63,23.17]]){
    s.post(u,28.57,w,1.29,.035,.97,0x52783b)
    s.patch(u,28.57,w,1.29,'hedge',.985)
  }
  k.flush('Muse · recessed green and glass ground floor')
}

export function pebble(s,x,z,y,rx,rz,ry,color,tilt=0,yaw=0,n=10){
  const {k}=s
  let a=null,h0=0
  for(let j=0;j<=6;j++){
    const ang=(j/6-.5)*pi,r=Math.max(.018,Math.cos(ang))
    const h=Math.sin(ang)*ry,ctr=k.point(...s.p(x,z),tilt*h,0,s.angle+yaw)
    const b=k.oval(...ctr,rx*r,rz*r,s.angle+yaw,n)
    if(a)k.sides(a,y+s.y(x,z)+h0,y+s.y(x,z)+h,color,b)
    h0=h;a=b
  }
}
function bunny(s,x,z,r,a,c){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+.14)
  pebble(g,0,0,r*.376,r*.427,r*.283,r*.355,c,.026)
  pebble(g,.33*r,0,r*.782,.244*r,.239*r,.27*r,c)
  pebble(g,-.41*r,0,r*.44,.147*r,.12*r,.119*r,c)
  for(const j of signs){
    pebble(g,.245*r,.127*r*j,1.141*r,.089*r,.076*r,.21*r,c,-.286,j*.14)
    pebble(g,.486*r,.178*r*j,.863*r,.029*r,.029*r,.037*r,0x39332e,0,0,6)
    pebble(g,.27*r,.167*r*j,.106*r,.181*r,.115*r,.076*r,c)
  }
}
function museGarden(k){
  const g=site(k,museFrame),s=site(k,museFrame,82.10)
  g.patch(-3.4,-4.7,91.82,77.94,'honey',.103)
  g.patch(-29,-17.33,37.21,36,'sand',.127)
  g.patch(-1.5,-1.2,47.36,42.79,'lawn',.138,0xedf4d7)
  g.patch(-34.24,12.55,23.61,21.8,'lawn',.139,0xe8f4d4)
  g.patch(-34.4,-4.33,18.92,15.52,'lawn',.147,0xe2edcb)
  g.patch(41.11,-3.42,20.82,97.92,'honey',.111)
  g.patch(11.19,49.36,83.72,11.04,'honey',.13)
  g.patch(-15,-62,95.22,60,'honey',.081)
  const r=[[-60,-86.14],[-25,-91.64],[6.51,-89.78],[23.26,-76.18],[39.81,-44.27],[50.49,-43.05],[49.91,-1.31],[35,-7.11],[-16,-40.6]]
  g.fill(r,'honey',.122)
  const wedge=[[-33.24,-103.2],[-.25,-104],[29.52,-112.51],[39.68,-81.67],[27.73,-81.17]]
  g.fill(wedge,'ash',.107)
  const w=[[1,-104],[27.14,-86],[36.42,-86.72]]
  for(let j=0;j<6;j++){
    const z=j*.52
    const p=w.map(([u,v])=>[u+j*.93,v-z])
    g.path(p,.72,0xcccac2,.16+j*.139)
    g.path(p,.134,0x8f8d87,.187+j*.139)
  }
  for(let i=0;i<13;i++){
    const a=-103+i*7.67
    g.patch(45.33,a,12.22,.418,'ash',.134)
  }
  for(let i=0;i<11;i++){
    const a=-27+i*6.13
    g.stripe([a,-74.1+i*2.07],[a+5.83,-103.49+i*1.72],.47,'ash',.145)
  }
  g.stripe([-27.36,-76.5],[36.79,-42.45],.31,'ash',.153)
  for(let i=0;i<9;i++){
    const u=-32.2+8.72*i,v=-89.01+4.77*i-(i>6?4.93:0)
    g.tree(u,v,2.68+.29*(i%3),.27+.074*i)
    if(i%2===1)g.light(u-.16,v+2.71,4.28)
  }
  for(const [u,v,r] of [[46.2,34.1,4.84],[45.93,40.4,4.13],[51.15,-40.59,2.67],[-37.87,-68.07,3.4],[-26,-83.71,2.87]])g.tree(u,v,r,.41)
  for(const [x,z] of [[9.83,-23.581],[-42.244,-7.234],
    [-11.5,24.08],[1.9,24.6],[15.78,23.87],[8.82,-6.33],[-31,13.8]]){
    g.tree(x,z,z>23?3.57:2.78,x<-7?.47:.63)
    for(let j=0;j<3;j++){
      const a=j*2*pi/3
      g.panel([x+1.44*Math.cos(a),z+1.44*Math.sin(a)],[x+1.39*Math.cos(a),z+1.39*Math.sin(a)],.1,1.44,metal)
      const p=g.q(x,z,2.17),m=g.q(x+1.3*Math.cos(a),z+1.3*Math.sin(a),.14)
      k.quad(p,[p[0]+.053,p[1],p[2]+.065],[m[0]+.056,m[1],m[2]+.066],m,frame)
    }
  }
  // Permeable canopy over the short car entry. The crosspiece over the drive
  // is higher than the two narrow wings and looks back towards the shuttle.
  for(const [u,v,w,d,h,col] of [[32,4.07,10.41,9,3.98,0x858381],[32,24.07,10.22,9.14,3.98,0x74726f],[31.8,14.17,14.6,12.4,5.18,0x383b42]]){
    s.post(u,v,w,d,h-.35,h,col,metal,0,true)
    for(const i of signs)for(const j of signs)s.post(u+i*(w*.5-1.46),v+j*(d*.5-.81),.465,.473,.02,h,0xa6a19c)
  }
  for(let i=0;i<18;i++)s.post(31.84,8.34+.683*i,14.96,.108,4.61,4.9,ink)
  const sign=edge(s,[38.91,19.17],[38.91,9.08])
  sign.sign(1.54,8.33,4.84,5.24,'思 廷 書 院　 M U S E','',{fg:'#f2efde',serif:true},.32)
  for(const v of [8.76,19.01]){
    s.post(37.82,v,.31,.423,.188,4.62,stone)
    pebble(s,37.85,v,3.97,.443,.437,.436,0xa22530)
    s.post(38.11,v,.115,.428,.82,3.55,0xb9332a)
  }
  const drive=[[55.41,14.67],[36.42,14.3],[20.09,14.5],[17.18,13.8],[15.65,10.82],[14.96,-5.151],[14.311,-11.393],[12.772,-14.78],[9.734,-17.383],[6.246,-18.278],[-34.86,-18.283]]
  g.path(drive,6.1,'granite',.169)
  g.path(drive,5.32,'asphalt',.19)
  g.patch(-37.91,-13.12,14.441,5.154,'asphalt',.193)
  g.patch(-19.63,-20.82,30.714,.064,0xe4bf57,.218)
  g.patch(-13.34,-15.762,33.731,.067,0xe4bf57,.217)
  g.patch(-25.706,-15.341,20.88,.464,'granite',.242)
  g.patch(-30.864,-12.96,.124,4.973,'grill',.243)
  for(const u of [-30.85,-33.503,-36.156])g.patch(u,-12.91,.09,4.751,0xe2d8cd,.231)
  g.patch(-19.46,-14.951,.156,.168,0x535453,.251)
  s.light(-24.612,-14.864,4.532)
  s.patch(-43.56,-15.99,17.56,10.41,'asphalt',.214)
  hatch(g,-43.074,-15.97,16.107,10.054,0xe9ca76)
  g.path([[-17.53,19.71],[6.3,-6.14],[10.825,-14.51]],3.45,'granite',.169)
  g.path([[-17.53,19.71],[6.3,-6.14],[10.825,-14.51]],2.94,'ashBrick',.18)
  g.patch(-15.65,21.94,55.4,3.42,'ashBrick',.167)
  for(const [x,z] of [[-9.57,8.22],[-2.51,6.96]]){
    s.post(x,z,5.16,.727,.09,.7,0xb5aea2,0xd4d2ca,-.815)
    s.patch(x,z,4.25,.674,'deck',.71,0xffffff,-.815)
  }
  s.light(-7,2.17,4.24)
  const marker=edge(s,[-9.64,18.42],[-9.64,10.97])
  marker.bar(.02,7.43,.092,.432,0x465054,.54,.12)
  word(marker.l,'MUSE',3.67,.39,.45,7.12,1.69,.204,0xf4f6eb,0xcacaca)
  for(const [x,z,sc,a] of [[-5.92,1.86,.491,-.51],[-5.4,1.21,.307,-1.7],[-5,.56,.316,.31],
    [2.56,7.6,.32,-2.9],[4.87,9.27,.29,.57],[4.26,9.62,.243,2.6]]){
    bunny(s,x,z,sc,a,sc>.42?0xb98b5c:0xf5f1ec)
  }
  for(const z of [-22,-16,-10,-4])s.bench(18.72,z,pi/2)
  for(const [u,v,w,d] of [[18.8,24.71,11,1.23],[51.6,-16,1.16,25.71],[41.64,-9.74,1.74,16.79],[-4.336,26.69,19.42,1.41]])s.planter(u,v,w,d,.239)
  g.patch(9,26.821,5.93,7.59,'sand',.195)
  g.patch(9,28.88,5.82,.211,'ash',.219)
  k.passage('Muse south block approach',s.q(9,29.51,.19),s.q(9,23.46,.19),s.q(9,18,.16))
  k.flush('Muse · angled brick garden path, MUSE and rabbit ornaments')
}

export function gardenColleges(k,items){
  k.art.area('Muse')
  museTowers(k,site(k,museFrame,82.1),items)
  museGarden(k)
  k.art.area('Harmonia')
  harmonia(k,items)
}

function harmonia(k,items){
  const g=site(k,harmoniaFrame),a=site(k,harmoniaFrame,79.2),c=site(k,harmoniaFrame,82.2)
  for(const p of items.filter(p=>p.kind==='building'&&p.name.startsWith('祥波'))){
    const label=p.name.at(-2),A=label==='A',B=label==='B',C=label==='C'
    if(C)continue
    const width=A||B?3.93:4.07,h=A?30.48:B?33.41:30.38
    const floors=Math.round((h-width)/3.26)
    const s=A||B?a:c
    const P=k.ring(p.pts.map(s.uv)),E=shell(s,P,width-.32,h,0xe2dfd9,'roof',0xffffff,true)
    for(let i=0;i<E.length;i++){
      const e=E[i],w=e.w
      const end=A&&[3,7].includes(i)||B&&[0,2].includes(i)||label==='D'&&[3,7].includes(i)
      if(w<7)continue
      if(B&&i===0||label==='D'&&i===2){
        const left=B?.31:3.1,right=B?e.w-3.22:e.w-.31
        cantilever(e,width,h,floors,{left,right,bays:6,barDepth:B?.186:.095,stock:B,
          rim:0xf2f1ed,accent:0xacaeb4,reach:.94})
        const a=B?right:0
        e.panel(a+.05,a+2.94,width,h,red,.158)
        for(let j=0;j<floors;j++){
          const y=width+(j+.32)*(h-width)/floors
          e.pane(a+.685,a+1.77,y,y+1.117,0xaabccd,.194)
          e.bar(a+.581,a+2.032,y+1.14,y+1.256,concrete,.451,.101)
        }
      }else if(end){
        const side=i%4===3
        e.panel(0,w,width-.1,h,'porcelain',.053)
        e.panel(w*.693,w-.02,width,h+.16,red,.138)
        e.panel(w*.616,w*.653,width,h,ink,.096)
        if(w>14)e.windows(width,h,floors,{dep:.11,margin:w*.351,relief:false,width:.41})
        if(side||B&&i===2)e.sign(.102*w,.233*w,14.83,h-2,'祥波書院','',{vertical:true,fg:'#242e3c',serif:true},.277)
      }else if(A&&i===1||B&&i===3){
        const z=A?20.77:w-19.29,b=A?27.17:w-12.86
        cantilever(e,width,h,floors,{right:z,bays:Math.round(z/1.98),accent:0xb1b0b0,rim:0xe6e0d8,reach:1.017})
        accessCore(e,z,b-z,width,h,floors,0x667079,1.047)
        if(A){
          cantilever(e,width,h,floors,{left:b+6.27,bays:3,reach:1.02})
          cantilever(e,width+(h-width)*3/floors,h,floors-3,{left:b,right:b+6.27,bays:3,reach:1.02})
          e.panel(b,b+6.27,width,width+(h-width)*3/floors,0x742e2d,.235)
          e.bar(b,b+.25,width,width+(h-width)*3/floors,0xad4331,.73,.23)
          e.panel(b,b+6.27,width,width+.85,'screen',.911)
          e.bar(b,b+6.27,width-.1,width+.13,red,1.12,.05)
        }else{
          cantilever(e,width,h,floors,{left:b,bays:5,reach:1.013})
          e.bar(b+.17,b+1.12,width,h,red,1.1,.024)
        }
      }else if(w>14){
        const front=A&&i===0
        cantilever(e,width,h,floors,{divider:true,accent:0x939391,rim:0xf1eee6,stock:front,reach:.71,
          bays:Math.round(w/2.79),barDepth:.098})
        if(!front&&i%3===0)e.bar(w-2.67,w,width-.16,h+.1,red,1.13,0,0x9a3633,true)
      }else{
        accessCore(e,.24,w-.48,width,h,floors,red)
        e.panel(w-3,w-.23,width,h,red,.332)
      }
    }
    parapet(s,P,h,0xc6c6c2,.25,.53)
    harmoniaRoof(s,label,h)
    k.flush('Harmonia '+label+' · brick-red stairs and horizontal shading')
  }
  // The recessed side portal is measured on a second, slightly angled plane.
  const door=edge(a,[-13.77,-34.81],[19.8,-34.86])
  const side=a.uv(door.l.p(9.89,.645))[0]-(4.78-34.8/2)
  lobby(a,4.78,-40.4,34.8,10.47,3.83,0x9c8b79,1,{1:[door.doorCut(side,5.077,2.88,.236)]})
  lobby(a,20.72,4.02,17.27,36.77,3.86,stone,0)
  harmoniaCourt(c)
  k.art.area('Harmonia forecourt')
  // The two upper lobby volumes face a narrow service joint, not a public window bay.
  lobby(c,30.65,74.47,7.66,28.294,3.97,stone,0,{0:[[0,8.34,0,4]]})
  lobby(c,18.926,64.533,14.701,8.245,3.97,stone,1,{2:[[0,8.245,0,4]]})
  lobby(c,13.31,86.23,19.11,8.84,3.97,red,3)
  door.door(9.89,5.077,2.88,.236,4,.645)
  door.sign(7.863,9.434,.446,1.076,'LOVE','',{fg:'#ece6e7'},.722)
  door.sign(9.978,12.182,.45,1.19,'WHERE','YOU LIVE',{fg:'#f3ece8'},.734)
  for(let j=0;j<8;j++){
    door.panel(6.13+j*.89,6.89+j*.89,2.56,3.18,[red,0xd78b40,0x394064][j%3],.84)
    door.panel(6.44+j*.89,6.56+j*.89,2.76,3.05,0xffe3aa,.91)
  }
  for(const x of [-9.43,-8.13,2.38,3.82]){
    a.post(x,-32.72,1.17,.65,.18,.754,0x975b40)
    a.patch(x,-32.72,1.17,.66,'pink',.757)
  }
  a.post(16.21,-24.64,6.29,17.36,3.02,3.48,0x555252,0x817b74,0,true)
  for(let i=0;i<6;i++)a.post(14,-32.33+3.11*i,.28,.34,-.12,3.22,metal)
  g.patch(0,-34,41.1,62.18,'honey',.107)
  g.patch(-10.38,-5.39,38.92,31.92,'honey',.125)
  g.patch(5.81,7.708,38.06,16.45,'honey',.141)
  g.patch(5.81,51.27,38.06,18.48,'terrazzo',.099)
  g.patch(-11.37,62.21,59.47,44.63,'sand',.12)
  // The paved terrace turns at the side entrance. Keep the full landing
  // on the same level as the lobby and connect to the path at the far end.
  c.post(22.643,77.892,8.504,7.598,-.076,.13,concrete)
  c.patch(22.643,77.892,8.482,7.587,'ash',.169,0xe7ecf2)
  c.patch(24.42,77.81,.13,7.497,'louver',.182)
  c.patch(18.418,78.636,1.861,2.786,'ash',.158)
  k.passage('Harmonia · upper terrace doorway',c.q(26.055,74.47,.169),c.q(23.43,74.47,.169),c.q(18.588,78.626,.158))
  g.patch(-34.02,32.953,14.17,14.582,'sand',.12)
  a.patch(-20.54,-24.85,15.22,12.64,'honey',.125)
  for(const z of [-30.67,-27.9,-21.93])g.patch(-1.55,z,33,.19,'louver',.153)
  a.stripe([-19.45,-25.18],[-27.55,-25.14],.191,'louver',.157)
  for(const [x,z] of [[-11.3,-25.6],[8.6,-25.6],[18.1,-27.16],[6.45,-3.43],[6.45,11.23],[-20.75,34]])g.light(x,z,4.51)
  wordmark(a)
  a.post(-15,-13,8.32,2.12,.02,.74,0x54723b)
  a.patch(-15,-13,8.32,2.12,'hedge',.75)
  g.patch(-11.32,-9.61,16,14,'lawn',.153)
  for(const [x,z,r] of [[-14.31,-5.31,3.55],[-5.76,-5.19,2.64],[-8.14,-13.64,2.9],[-20.3,-9.48,2.6],
    [-18.25,-17.84,2.47],[25.73,-25.44,3.94],[34.11,-21.44,3.9],[-2.93,-53.8,2.67],[5.88,-58.71,2.78]]){
    g.tree(x,z,r,x<0?.77:.19)
  }
  g.post(-14.22,-14.56,.14,.14,.07,3,metal)
  const way=edge(a,[-12,-14.72],[-16,-14.72])
  way.bar(.284,3.255,2.34,2.865,0x826534,.126,.063)
  way.sign(.31,3.23,2.38,2.83,'祥波書院　→','',{bg:'#b7a046'},.21)
  for(let j=0;j<10;j++)g.post(-1.91,-12.09+j*2.33,.71,.72,.116,.659,0x995b43)
  for(let j=0;j<10;j++)g.patch(-1.91,-12.09+j*2.33,.72,.73,j%3?'pink':'gold',.669)
  for(let i=0;i<5;i++){
    a.post(-2.88,-8.1+i*4.96,1.002,4.567,.117,.659,0x37482c)
    a.patch(-2.877,-8.1+i*4.96,.994,4.569,'hedge',.682)
  }
  g.patch(-12.71,7.78,11.25,18.66,0x4178a3,.155)
  g.patch(-12.71,7.78,9.93,16.42,0x366d99,.164)
  for(const i of signs){
    g.patch(-12.71+i*4.46,7.78,.091,15.88,milk,.195)
    g.patch(-12.71,7.78+i*7.94,8.92,.091,milk,.195)
    g.post(-12.71,7.78+i*7.35,.143,.146,.117,3.43,frame)
    g.post(-12.71,7.78+i*6.83,1.39,.091,2.72,3.71,milk)
    g.patch(-12.71,7.78+i*4.81,3.19,5.95,0x6086a7,.179)
  }
  g.path(arc(-12.71,7.78,1.34,1.34),.089,milk,.21,true)
  g.patch(-12.71,7.78,9.12,.091,milk,.197)
  g.rail([-19.9,-14.5],[-19.78,17.82],.073,1.36,0x436756)
  for(let i=-1;i<5;i++)g.tree(-27.48,-10.12+i*6.11,3.12,.61)
  for(const x of [-8.53,3.84])c.bench(x,21.8,pi)
  stair(a,7.643,9.52,.17,3,6.82,2.086,pi/2,0x8a8581)
  c.patch(7.643,19.36,3.38,6.01,'ash',.18)
  // Hard edges are built independently of the rolled bank beneath.
  stair(a,-27.63,-24.87,.158,2.054,5.12,10.68,pi,0x9c9996)
  a.post(-35.55,-24.87,5.68,11.14,-.2,2.21,0x847f75,0xc8beae)
  a.patch(-35.55,-24.87,5.6,11.08,'honey',2.23)
  a.rail([-38.31,-30.28],[-32.76,-30.28],2.22,1.081)
  a.rail([-38.31,-19.45],[-32.76,-19.45],2.22,1.081)
  // The restaurant opens at the lower plaza. Its flat roof is part of
  // the terrace, with an outside stair tucked against the B arcade.
  a.post(-2.22,22.12,61,11.8,2.936,3.13,0x928e84,0xc2b4a2,0,true)
  a.patch(-2.22,22.12,60.88,11.76,'sand',3.144)
  for(const [x,X] of [[-32.14,6.576],[8.718,27.21]])a.rail([x,16.48],[X,16.48],3.13,1.09)
  for(const [x,X] of [[-32.72,-17.843],[10.544,28.28]])a.post((x+X)/2,22.116,X-x,11.806,-.306,2.947,red,stone)
  a.post(7.643,9.319,2.628,.471,-.396,.159,0x8d887c)
  // A lightweight green shelter behind the freestanding wordmark.
  for(let j=0;j<8;j++){
    const z=-15+j*4.21
    for(const i of signs)a.post(-23.43+1.76*i,z,.092,.084,-.32,2.92,metal)
  }
  for(let j=0;j<6;j++){
    const x=-23.43+2.05*Math.cos(j*pi/6),y=2.79+Math.sin(j*pi/6)*.566
    const X=-23.43+2.05*Math.cos((j+1)*pi/6),Y=2.79+Math.sin((j+1)*pi/6)*.566
    const pts=[a.q(x,-15.5,y),a.q(x,14.82,y),a.q(X,14.82,Y),a.q(X,-15.5,Y)]
    k.art.put('hedge',pts,[[0,j/6],[10,j/6],[10,(j+1)/6],[0,(j+1)/6]],0xf6f3cb)
  }
  for(let j=0;j<6;j++)a.bench(-23.42,-12.81+j*4.53,-pi/2)
  for(const x of [-23.68,-21.92])a.post(x,-27.66,.35,.31,.09,3.11,0xa79982)
  k.flush('Harmonia · arcade, arrival, stepped walk and blue court')
  haroma(a)
}
