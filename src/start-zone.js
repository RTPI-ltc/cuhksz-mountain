// Zhi Xin, Le Tian and the first shaded courts. The two ends of a wing
// do not share a façade. References: CUHK-Shenzhen panoramas 26–31 and
// the old/current photographs in the university's tenth anniversary album.
import {site,lowerGrid,pi,signs} from './site.js'
import {frame,metal,milk} from './envelope.js'
import {shield} from './admin.js'
import {beam} from './spatial.js'
import {featherPalm} from './palms.js'
import {pebble} from './residences.js'
import {clippedTree,flowers} from './horticulture.js'
const shadow=0x313943,stone=0xc6c6c4,ink='#292937',purple=0x432457
const paper={fg:'#f5da80',serif:true,vertical:true,font:'600'}

// Flush ground-floor glazing with recessed blue-green doors, a zinc frame
// above the transom and a segmented glass hood.
export function lobby(e,x,length=5.6,h=3.71,lo=.17){
  const {k,q}=e.l
  e.door(x,length-1.18,h-.48,lo,4,.327,false)
  const left=x-length/2,right=x+length/2,n=Math.ceil(length/1.316)
  for(let j=0;j<=n;j++){
    const a=left+length*j/n
    e.l.post(a,1.24,.074,2.39,h+.01,h+.133,frame)
    if(j<n)k.quad(q(a,.21,h+.042),q(a,2.366,h+.042),q(a+length/n,2.366,h+.042),q(a+length/n,.21,h+.042),0x8296a4)
    if(j===1||j===n-1)beam(k,q(a,.247,h+.442),q(a,2.239,h+.115),.046,.046,metal)
  }
  e.bar(left-.04,right+.04,h-.034,h+.122,shadow,.071,2.35)
  e.bar(left+.276,right-.276,h-.642,h-.292,frame,.102,.268)
}

function motto(e,x,y=5.24){
  e.bar(x,x+3.26,y,21.02,purple,.117,.286)
  e.panel(x,x+3.26,y,y+3.21,0x593574,.41)
  e.sign(x+.215,x+1.529,y+1.644,18.96,'融會中國與西方','',paper,.424)
  e.sign(x+1.72,x+3.037,y+1.644,18.96,'結合傳統與現代','',paper,.424)
  shield(e,x+1.63,19.996,.474,.417)
}

export function ribbonWindows(e,left,right,n,y=4.86,rows=4,pitch=3.91,panels=[]){
  const step=(right-left)/n
  for(let j=0;j<rows;j++){
    const lo=y+j*pitch,h=pitch*.534
    e.panel(left-.193,right+.193,lo,lo+h,'porcelain',.071,0xc8c6c9)
    for(let i=0;i<n;i++){
      const x=left+(i+.5)*step
      if(panels.some(([a,b])=>x>a&&x<b))continue
      const w=Math.min(1.121,step*.351)
      e.reveal(x-w/2,x+w/2,lo+.045,lo+h-.043,.136,(i+j*2)%5?0xb8c7d7:0xdfdbd3,frame,1,.108)
      e.panel(x-w/2,x+w/2,lo+.69,lo+.752,frame,.253)
      if((i*11+j*3)%7===2){
        const {q,k}=e.l
        for(const m of signs)beam(k,q(x+m*w*.481,.26,lo+.69),q(x+m*w*.481,.575,lo+.03),.056,.067,frame)
        k.quad(q(x-w*.48,.261,lo+.694),q(x+w*.48,.261,lo+.694),q(x+w*.48,.586,lo+.042),
          q(x-w*.48,.586,lo+.042),0x506168)
        e.bar(x-w*.49,x+w*.49,lo-.039,lo+.042,shadow,.068,.545)
      }
    }
  }
}

function endWall(e,library){
  const w=e.w
  e.curtain(-.51,4.016,1,1.354,{fins:.074,trim:0x405458,band:.125,light:2,d:.119})
  e.bar(0,w,3.815,4.067,0x665951,.291)
  const far=library?0:w,sign=library?1:-1
  const gap=library?6.795:5.915
  const base=far+gap*sign
  const center=base+7.07*sign
  for(let j=0;j<4;j++){
    const h=4.91+3.92*j
    for(const x of [base,base+5.26*sign,base+13.943*sign]){
      e.reveal(x-.609,x+.609,h,h+2.117,.125,j%2?0x95b1aa:0xb4c3cc,shadow,1,.115)
      e.panel(x-.595,x+.589,h+.893,h+.956,frame,.254)
    }
    const x1=base-.661*sign,x2=base+5.912*sign
    e.panel(Math.min(x1,x2),Math.max(x1,x2),h,h+2.129,'porcelain',.066,0xbabbbf)
  }
  const a=center+1.64*sign
  for(const side of signs){
    const x=a+side*1.74
    e.bar(x-1.079,x+1.079,4.643,21.099,side<0?0x413260:0x4b3463,.082,.354)
    e.sign(x-.86,x+.86,5.218,20.77,side===1?'結合傳統與現代':'融會中國與西方','',paper,.459)
  }
  if(library){
    const x=w-4.368
    e.sign(x-.79,x+.79,8.984,20.483,'黃宜弘梁鳳儀伉儷圖書館','',{fg:ink,vertical:true,serif:true,font:'700'},.145)
    for(const [i,line] of ['PHILIP YU HONG WONG','ANITA FUNG YEE LEUNG','LIBRARY'].entries()){
      const h=6.35-i*.624,w=i===2?2.945:6.334
      e.sign(x-w*.5,x+w*.5,h,h+.734,line,'',{fg:ink,font:'700'},.15)
    }
    lobby(e,w-3.82,4.286)
  }else e.sign(.616,5.052,5.141,7.089,'知新楼','Zhi Xin Building',{fg:ink,serif:true},.165)
}

export function zhiXinFacade(e,i){
  const {w}=e
  if(i===0||i===5)return endWall(e,i===5)
  const court=i>=6
  e.curtain(-.76,4.011,1,1.441,{fins:.084,trim:0x3d5157,band:.112,light:2,d:.12})
  e.bar(0,w,3.847,4.11,0x776f69,.326)
  if(court){
    const n=i===7?3:4
    for(let j=0;j<4;j++){
      const h=4.86+3.944*j
      for(let t=0;t<n;t++){
        const a=t*w/n+.333,b=(t+1)*w/n-.333
        e.curtain(h,h+2.671,1,1.281,{left:a,right:b,light:2,d:.155,fins:.071,trim:0x3c464e,band:.104})
        e.panel(a,b,h+1.992,h+2.045,0x44484c,.244)
      }
    }
    lobby(e,i===7?w/2:w*.66,i===7?6.68:4.62)
    return
  }
  const south=i===2,west=i===1
  const start=south?5.24:1.93
  ribbonWindows(e,start,w-1.08,Math.round((w-1.08-start)/3.876))
  if(south){
    motto(e,1.92,5.58)
    lobby(e,8.08,5.898,3.71,-.624)
    for(const u of [4.983,10.935,31.63,45.23])e.bar(u,u+.308,-.52,4.034,milk,.306,.238)
    for(const x of [1.06,2.84,3.71]){
      e.l.post(x,-1.23,.074,.074,20.68,23.629+x*.427,metal)
      e.l.post(x,-1.23,.238,.328,21.75,22.862,0xe1e0dd)
    }
  }else if(west)lobby(e,w*.79)
  else if(i===4){
    e.sign(w-8.55,w-2.35,4.42,6.35,'知新楼','Zhi Xin Building',{fg:ink,serif:true},.26)
    lobby(e,12.17)
    const lane=site(e.l.k,[...e.l.p(12.17,0),e.l.angle])
    lane.patch(0,1.62,6.124,3.271,'ash',.159)
    lane.path([[0,2.918],[.19,8.688],[.623,15.64]],3.493,'granite',.142)
    lane.patch(0,2.921,5.841,.151,'louver',.172)
    lane.k.passage('Zhi Xin · tree line',lane.q(0,1.017,.159),lane.q(0,3.168,.159),lane.q(.19,8.688,.142),lane.q(.623,15.64,.142))
  }
}

export function leTian(s,P,upper,ground){
  const {k}=s
  for(let j=0;j<upper.length;j++){
    const e=upper[j],f=ground[j]
    const front=(e.a[1]+e.b[1])*.5>-106,long=e.w>34
    // Pairs of narrow casements set in bands of grey ceramic.
    ribbonWindows(e,long?1.98:1.15,e.w-1.31,long?17:8,4.753,4,3.687,front?[[1.76,3.96],[4.37,6.57]]:[])
    f.curtain(.08,4.081,1,1.41,{fins:.072,trim:0x3a494f,band:.097,light:2,d:.085,
      openings:front?[e.w*.281,e.w*.652].map(x=>f.doorCut(x,4.94,3.23,.414)):[]})
    if(front){
      for(const x of [e.w*.281,e.w*.652])lobby(f,x,6.12,3.71,.414)
      for(const m of [0,1]){
        const x=1.76+m*2.61
        e.bar(x,x+2.2,5.918,19.911,0x412552,.085,.359)
        e.sign(x+.238,x+1.948,6.713,19.237,m?'天下英才':'博文約禮','',paper,.458)
      }
      e.sign(1.27,7.16,4.132,5.836,'樂天樓','Le Tian Building',{fg:ink,serif:true},.509)
      for(const x of [8.01,10.17,21.3,23.56,26.111,29,30.93,41.08,44.03,47.3]){
        const v=1.18
        f.l.post(x,v,.668,.668,.143,.681,0x8a5243,0x514239)
        f.l.post(x,v,.132,.119,.656,1.396,0x5b4337)
        f.l.post(x,v,.626,.647,1.133,1.685,0x336340,0x5f804e)
        f.l.patch(x,v,.646,.646,'pink',1.696)
      }
      const g=site(k)
      g.patch(77.47,-99.306,54.647,7.405,'clay',.204,0xf0cecb,.064)
      g.patch(77.14,-97.81,53.82,.391,'honey',.219,0xf8f5e5,.064)
      g.patch(84.72,-95.81,.403,9.37,'honey',.225,0xf8f5e5,.064)
    }else if(e.w>30){
      // Service canopy and cycle stands along the uphill rear wall.
      const X=e.w*.6
      f.l.post(X,1.27,18.54,3.412,6.58,6.781,metal,0x8ca6ad,0,true)
      for(let i=-3;i<=3;i++)f.l.post(X+3*i,2.39,.107,.106,-.29,6.59,frame)
      for(let i=0;i<12;i++){
        const x=X-8.08+i*1.478
        f.l.post(x,1.795,.078,1.26,4.289,4.891,0x5b6461)
      }
    }
  }
  k.flush('Le Tian · canopies, vertical casements and brick courtyard')
}

// The former dining court is at the same level as Zhi Ren. Bright fritted
// glass, blue bands at the feet of the columns and projecting grilles are
// concentrated on the side facing the timber path.
export function earlyWing(e,j,zhiren,height){
  const west=(e.a[0]+e.b[0])*.5<78,back=(e.a[1]+e.b[1])*.5<-77
  if(e.w<33){
    ribbonWindows(e,6.852,e.w-1.756,4,4.912,5,3.537)
    if(!back){
      const x=1.245
      e.bar(x,x+2.659,5.128,height+.286,0x264786,.128,.287)
      shield(e,x+1.33,height-.918,.416,.424)
      e.sign(x+.3,x+2.36,5.831,height-2.149,zhiren?'融會中國與西方':'結合傳統與現代','',paper,.44)
    }else e.sign(.73,6.01,1.881,3.38,zhiren?'志仁楼':'诚道楼',zhiren?'Zhi Ren Building':'Cheng Dao Building',{fg:ink,serif:true},.175)
    if(back){
      e.bar(0,e.w,-1.69,4.47,0xe6e4e2,.129,-.15)
      e.panel(.08,e.w-.09,-1.68,4.47,'porcelain',.006)
    }
    return
  }
  if(!zhiren){
    e.windows(4.41,height-.27,5,{bay:3.418,width:.41,height:.569,dep:.139,blinds:true})
    return
  }
  const bays=10,dx=(e.w-1.36)/bays
  for(let r=0;r<5;r++){
    const y=4.746+r*3.501
    for(let m=0;m<bays;m++){
      const x=.68+(m+.5)*dx
      e.panel(x-dx*.347,x+dx*.347,y+.086,y+2.674,'porcelain',.058,0xd5d2d3)
      for(const sign of signs){
        const u=x+sign*1.154
        e.reveal(u-.557,u+.557,y+.061,y+2.702,.107,(m+r)%4?0xabc1c3:0x88959d,frame,1,.095)
        e.panel(u-.541,u+.543,y+1.882,y+1.953,metal,.224)
      }
      if(r>0){
        e.bar(x-1.911,x+1.911,y+.094,y+.329,0x939393,.868,.234,milk,true)
        e.panel(x-1.872,x+1.872,y+.319,y+1.274,'grill',1.093,0x929498)
        e.bar(x-1.896,x+1.896,y+1.264,y+1.334,frame,.114,1.026)
        for(const side of signs)e.l.panel([x+side*1.856,.19],[x+side*1.856,1.1],y+.332,y+1.254,'grill')
      }
    }
  }
  if(west)for(let i=0;i<=10;i++){
    const u=.69+dx*i
    e.bar(u-.352,u+.352,-.17,4.313,milk,.729,-.734)
    e.panel(u-.35,u+.35,1.366,1.96,0x5a9fd0,.061)
    e.panel(u-.35,u+.35,.073,.433,0xa5a29e,.066)
  }
  e.bar(e.w-6.383,e.w-.511,4.437,6.357,0xe9e6da,.157,.105,milk,true)
  e.sign(e.w-6.218,e.w-.647,4.54,6.252,'志仁楼','Zhi Ren Building',{fg:ink,serif:true},.291)
}

export function startGardens(k){
  const g=site(k),s=site(k,lowerGrid,56.4)
  // The corner walk wraps Zhi Xin and stops just before the red forecourt.
  // Rows of planters below the blue university banners.
  for(const [origin,n] of [[[71.843,-26.04],11],[[107.412,-24.389],12]])for(let i=0;i<n;i++){
    const [x,z]=[origin[0]+i*1.734,origin[1]+i*.076]
    g.post(x,z,1.348,.659,.138,.518,0xa5704e)
    g.post(x,z,1.179,.618,.514,.836,i%4?0x4d763c:0x699244)
    g.patch(x,z,1.158,.607,'bouquet',.847)
  }
  g.patch(75.28,32.084,89.93,7.73,'buff',.162,0xf1e0b4,.036)
  g.patch(96.091,33.7,23.473,4.307,'granite',.186,0xe9e9e7,.034)
  g.patch(46.57,31.702,27.32,4.106,'granite',.199,0xf2eded,.035)
  g.patch(41.81,94.777,17.411,2.44,'clay',.193)
  s.patch(42.322,105.559,.342,11.33,'honey',-.586,0xf6efe4,.011)
  for(const x of [38.13,45.63,49.76]){
    const z=96.86+(x-38.13)*.041
    s.post(x,z,.21,.21,-.88,.981,0xa9a6a3,0x8c8a89)
    s.post(x,z,.217,.211,.75,.87,0xe4cc85)
  }
  // The return of the palm row faces Le Tian's red square (26 through
  // 28). Ground positions differ from crown positions in the two aerials.
  g.patch(51.923,-85.938,25.405,7.318,'clay',.144,0xecd6d2,.041)
  for(let j=0;j<10;j++){
    const x=42.484+2.694*j,z=-86.23+(x-44)*.038
    g.stripe([x+.106,z-2.59],[x-.098,z+2.53],.052,0xf6ebd3,.167)
  }
  g.patch(51.59,-81.886,24.18,1.921,'lawn',.205,0xdce1b4,.048)
  for(let j=0;j<7;j++){
    const x=41.31+j*3.569,z=-82.553+j*.187
    featherPalm(g,x,z,8.6+Math.sin(j)*.56,307+j,1.05)
    if(j%2===1)g.post(x+1.54,z,.197,.161,-.31,3.174,milk)
  }
  for(let j=0;j<6;j++){
    featherPalm(g,42.21+j*.678,-76.617+j*6.831,8.26+.49*Math.sin(j),526+j,1.02)
  }
  g.stripe([63.415,-29.23],[65.079,-81.37],.373,'honey',.247)
  g.stripe([95.07,-28.83],[97.421,-83.123],.055,0xffebcb,.181)
  g.stripe([65.58,-83.621],[65.933,-90.476],.351,'honey',.182)
  // The rear garden is a timber cross-walk, a seating island, a hedge,
  // tree beds, and the low flower boxes edging the parking area.
  g.patch(53.137,-54.77,14.19,23.746,'lawn',.183,0xcbdaac)
  g.patch(52.19,-53.67,17.812,6.325,'deck',.241,0xd9c8b7)
  g.patch(58.521,-52.221,4.61,62.625,'deck',.236,0xd9cbb4,.03)
  for(const side of signs)for(const z of [-42.31,-63.47,-78.6]){
    g.post(58.54+side*2.29,z,.027,2.11,.151,.265,metal)
  }
  for(const x of [46.17,48.87,51.57]){
    for(const z of [-60.91,-46.63]){
      g.planter(x,z,2.18,1.917,.411)
      if(x>50)g.tree(x,z,2.786,.14,3)
    }
  }
  for(let i=0;i<13;i++){
    if(i===6||i===7)continue
    const x=61.581+.036*(i-6)*4.33,z=-31.82-i*4.074
    g.post(x,z,1.286,2.47,.107,.483,0xa87c63,0x675037)
    g.patch(x,z,1.15,2.38,'hedge',.518)
    flowers(g,x,z,1.047,2.25,.707,19)
  }
  for(let i=0;i<=12;i++){
    const z=-34.91-3.207*i
    g.stripe([63.81,z],[69.74,z-.58],.062,0xeee8c8,.191)
  }
  for(const side of signs){
    const x=58.54+side*2.443
    for(const z of [-44.75,-61.29,-75.61]){
      g.post(x,z,.185,.186,.119,3.59,0xe5e3db)
      g.post(x,z,.196,.193,.075,.349,0xa39987)
    }
  }
  for(let j=0;j<8;j++){
    const x=50.18+Math.sin(j*2.37)*3.6,z=-32.14-j*1.286
    pebble(g,x,z,.07,.77,.629,.539,0x7f7770,.21,j*2.3,10)
    if(j%2)flowers(g,x+2.081,z,2.284,2.14,.647,18,[0xe9ba46,0xe8c2cc,0xda8362])
  }
  for(let j=0;j<4;j++){
    const x=47.13+j*2.72,z=-38.464+j*.391
    g.post(x,z,.137,.131,-.123,.914,metal)
    g.post(x,z,.245,.245,.837,.913,frame)
    g.post(x,z,.205,.207,.765,.859,0xecdebd)
  }
  for(const x of [71.74,90.37])clippedTree(s,x,-87.376,.831,.132)
  k.flush('Start-up gardens · decking, flower boxes and buff paving')
}

// Paired rows of condenser cabinets and cable trays are clearly visible
// behind the two blue banners in the oblique photograph (VR 2).
export function services(s,P,h){
  const cx=P.reduce((a,p)=>a+p[0]/4,0),cz=P.reduce((a,p)=>a+p[1]/4,0)
  const d=Math.max(...P.map(p=>p[1]))-Math.min(...P.map(p=>p[1]))
  const r=site(s.k,[...s.p(cx,cz),s.angle+.043],s.y(cx,cz)+h)
  const {q,post}=r
  for(const sign of signs){
    const x=sign*5.291
    post(x,0,.501,d-6.21,.154,.293,0x9a9187,0xbbbab7)
    for(const u of [-.16,0,.16])post(x+u,0,.09,d-6.27,.281,.386,0xe8e5e0)
    for(let j=0;j<7;j++){
      const z=-23.731+7.768*j
      if(j===3&&sign===1)continue
      post(x+sign*.42,z,7.37,.399,.103,.311,0x969496,0xcecbc6)
      const n=(j*5+7)%3+2
      for(let i=0;i<n;i++){
        const a=x+(i-(n-1)*.5)*1.612,b=z+1.034
        post(a,b,1.323,.646,.14,1.267,0xb0b1af,0xdddcd7)
        for(const v of signs){
          const V=b+.333*v
          s.k.art.skin('acPlant',[q(a-.636*v,V,.165),q(a+.636*v,V,.165),
            q(a+.636*v,V,1.25),q(a-.636*v,V,1.25)],1,1)
        }
      }
    }
  }
  for(const x of [-8,0,8])for(const j of signs)post(x,23.76*j,4.186,2.3,.11,.683,0x9d9891,milk)
}
