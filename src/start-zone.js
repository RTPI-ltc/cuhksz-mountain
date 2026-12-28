// Zhi Xin, Le Tian and the first shaded courts. The two ends of a wing
// do not share a façade. References: CUHK-Shenzhen panoramas 26–31 and
// the old/current photographs in the university's tenth anniversary album.
import {site,lowerGrid,pi,signs} from './site.js'
import {frame,metal,milk} from './envelope.js'
import {parkedBikes} from './bike-park.js'
import {shield} from './admin.js'
import {beam} from './spatial.js'
import {garden} from './start-garden.js'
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

// Blue paper wraps and strings of green and yellow pendants are visible
// in the view back from the timber deck. No legible event text survives.
export function arcade(s){
  const {k,q}=s
  for(let i=0;i<19;i++){
    const u=15.024+i*1.617
    beam(k,q(u,-.218,3.846),q(u,-6.51,3.836),.023,.021,frame)
    for(let j=0;j<14;j++){
      const z=-.658-j*.431,h=3.623-.163*Math.sin(i*14+j*3.96)
      const x=u+.051*Math.sin(17*j+i),w=.044+.031*((i+j)%3)
      const color=[0x4b8b42,0xa4b439,0xc8b95d,0x458232,0x6f9f42][(i+4*j)%5]
      beam(k,q(u,z,3.842),q(x,z,h),.012,.012,0x454739)
      for(const side of signs)
        k.triangle(q(x+w,z,h),q(x-w,z,h),q(x,z+.091*side,h-.18),color)
    }
  }
  parkedBikes(s,[33.047,-5.537],[40.448,-5.537],9,.179,97,[0,3,4,7])
}
function wrap(e,x){
  const {q,k}=e.l
  const paint=k.art.illustration('Zhi Ren · sky blue column wraps',135,268,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h)
    g.addColorStop(0,'#55bceb');g.addColorStop(1,'#d8edf9')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.fillStyle='#fafff6'
    for(let i=0;i<7;i++){
      c.beginPath()
      c.arc(21+i%3*42,26+Math.floor(i/3)*62+(i%2)*10,i<3?8:5,0,pi*2)
      c.fill()
      c.fillRect(16+i%3*42,36+Math.floor(i/3)*62+(i%2)*10,10,21)
    }
    c.fillStyle='#89b3c8'
    for(let i=0;i<14;i++)c.fillRect(i*10,h-17-(i*17)%36,10,61)
  })
  paint([q(x-.345,.067,1.234),q(x+.345,.067,1.234),q(x+.345,.067,2.931),q(x-.345,.067,2.931)])
}

// The former dining court is at the same level as Zhi Ren. Bright fritted
// glass, blue bands at the feet of the columns and projecting grilles are
// concentrated on the side facing the timber path.
export function zhiRenWing(e,height){
  const west=(e.a[0]+e.b[0])*.5<78,back=(e.a[1]+e.b[1])*.5<-77
  if(e.w<33&&back){
    // VR 27R looks along a largely blind gable. Its projecting name
    // panel is on the short return, above the edge of the car park.
    e.bar(0,e.w,-1.696,4.47,0xe5e3e3,.145,-.164)
    e.panel(.083,e.w-.045,-1.677,4.479,'porcelain',.018)
    for(let i=0;i<6;i++){
      const y=4.89+i*3.798
      e.reveal(5.794,6.853,y,y+2.024,.12,0xb7c2cd,metal,1,.128)
      e.panel(5.827,6.83,y+.913,y+.98,frame,.263)
    }
    for(const x of [8.209,15.688]){
      e.bar(x-.099,x+.097,3.43,3.542,metal,.319,.019)
      e.l.diffuser(x,.223,3.414,.157,.156,3.215,3.331,.17)
    }
    e.bar(0,.424,-.297,height+.491,milk,.227,-.023)
    return
  }
  if(e.w<33){
    const pitch=3.792
    for(let i=0;i<6;i++){
      const y=4.814+i*pitch
      e.panel(6.497,e.w-1.841,y,y+2.085,'porcelain',.082,0xc9c8cd)
      for(const x of [6.98,11.404,13.64,15.962]){
        e.reveal(x-.545,x+.545,y+.024,y+2.107,.131,i%3?0x8895a3:0x949fa3,frame,1,.096)
        e.panel(x-.534,x+.534,y+1.299,y+1.359,frame,.241)
      }
    }
    if(!back){
      const x=2.497
      e.bar(x,x+1.963,4.167,height+.515,0x341c58,.128,.286)
      shield(e,x+.985,height-.586,.444,.429)
      e.sign(x+.272,x+1.667,8.113,height-1.635,'融會中國與西方','',paper,.446)
      e.sign(x+.084,x+1.874,6.067,6.894,'Combine China','and the West',{fg:'#dfd1be'},.442)
    }
    return
  }
  const bays=10,dx=(e.w-1.36)/bays
  for(let r=0;r<6;r++){
    const y=4.746+r*3.793
    for(let m=west?1:0;m<bays;m++){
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
  if(west){
    e.bar(0,6.038,-.175,height-.012,0xf2f1ef,.527,-.209)
    e.panel(.014,6.021,.083,height-.024,'porcelain',.335)
    e.bar(.037,6.021,5.08,5.148,metal,.033,.328)
    e.sign(.228,3.311,3.641,4.953,'志仁楼','Zhi Ren Building',{fg:ink,serif:true},.389)
  }
  if(west)for(let i=1;i<=10;i++){
    const u=.69+dx*i
    e.bar(u-.352,u+.352,-.17,4.313,milk,.729,-.734)
    wrap(e,u)
    e.panel(u-.35,u+.35,.073,.433,0xa5a29e,.066)
  }
  e.bar(e.w-6.383,e.w-.511,4.437,6.357,0xe9e6da,.157,.105,milk,true)
  e.sign(e.w-6.218,e.w-.647,4.54,6.252,'志仁楼','Zhi Ren Building',{fg:ink,serif:true},.291)
}

// The university aerial (2b) shows the blue banner, five window rows
// and vertical services. The opposite face (24l) resolves the exposed
// metal risers on the first two bays. The base wraps in continuous glass.
export function chengDao(e,glass,j,height){
  const w=e.w
  if(j===0||j===2){
    const flip=j===0?1:-1
    const u=x=>flip===1?x:w-x
    const openings=[1.414,4.293,7.258,10.191,16.471,19.347]
    for(let r=0;r<5;r++){
      const low=5.461+r*4.593
      for(let m=0;m<openings.length;m++){
        const x=u(openings[m])
        if(m===3)e.panel(u(13.331)-3.931,u(13.331)+3.931,low,low+2.667,'porcelain',.056,0xb9b7b3)
        e.reveal(x-.694,x+.694,low,low+2.667,.143,0x9aadb9,frame,1,.094)
        e.panel(x-.694,x+.694,low+.89,low+.984,metal,.254)
      }
    }
    if(j===0){
      e.bar(20.652,23.021,4.316,height+.495,0x253871,.125,.226)
      shield(e,21.836,height-.759,.518,.49)
      e.sign(20.981,22.699,8.436,height-1.953,'結合傳統與現代','',paper,.412)
      e.sign(20.801,22.889,6.241,7.174,'To combine tradition','with modernity',{fg:'#fff2c9'},.417)
    }else e.sign(w-6.42,w-1.02,1.771,3.516,'诚道楼','Cheng Dao Building',{fg:ink,serif:true},.184)
  }else{
    const dx=(w-2.998)/9
    for(let r=0;r<5;r++)for(let i=0;i<9;i++){
      const x=1.499+(i+.5)*dx,lo=5.551+r*4.593
      e.panel(x-2.221,x+2.221,lo,lo+2.782,'porcelain',.055,0xd5d3d6)
      for(const side of signs){
        const t=x+side*1.61
        e.reveal(t-.621,t+.621,lo,lo+2.782,.164,0xa1b5bf,frame,1,.078)
        e.panel(t-.606,t+.606,lo+.726,lo+.804,frame,.269)
      }
    }
    if(j===1)for(const [x,b] of [[4.1,21.761],[5.72,19.972],[12.082,20.221],[13.688,19.453],[14.57,20.002]]){
      e.bar(x-.321,x+.321,b,height+1.388,0x899298,.734,.225)
      e.bar(x-.348,x+.348,b-.287,b+.425,0x9ea5ad,1.01,-.032)
      e.bar(x-.351,x+.351,height+.987,height+1.396,0xb3bdbe,1.475,-.516)
      for(let y=b+.998;y<height+.92;y+=1.653)e.bar(x-.351,x+.351,y,y+.072,metal,.784,.229)
      for(const side of signs)e.panel(x+.271*side-.025,x+.271*side+.025,b+.381,height+.979,0xc2ced2,.97)
    }
  }
  glass.pane(.003,glass.w-.003,.045,4.217,0xc3ffff,.095,Math.round(w/1.69))
  glass.bar(.005,glass.w-.005,4.203,4.302,metal,.128,.07)
  glass.panel(0,glass.w,2.892,2.963,frame,.146)
  for(let i=0,n=Math.ceil(w/1.717);i<=n;i++){
    const x=i*glass.w/n
    glass.bar(x-.038,x+.038,-.164,4.203,frame,.153,.032)
    if(j===0&&i>1&&i<n-1&&i%3===1){
      const a=i%2?0x5a557a:0x34849c
      glass.panel(x+.241,x+.997,1.237,2.128,a,.181)
      glass.panel(x+.32,x+.899,1.469,1.854,0xe6ebe2,.196)
    }
  }
}

export function startGardens(k){
  const g=site(k),s=site(k,lowerGrid,56.4)
  // The corner walk wraps Zhi Xin and stops just before the red forecourt.
  // Rows of planters below the blue university banners.
  for(const [origin,n] of [[[68.907,-22.306],11],[[102.418,-26.613],12]])for(let i=0;i<n;i++){
    const [x,z]=[origin[0]+i*1.734,origin[1]+i*.076]
    g.post(x,z,1.348,.659,.138,.518,0xa5704e)
    g.post(x,z,1.179,.618,.514,.836,i%4?0x4d763c:0x699244)
    g.patch(x,z,1.158,.607,'bouquet',.847)
  }
  g.patch(75.28,29.418,89.93,9.333,'buff',.224,0xf6e7df,.036)
  g.patch(75.21,42.201,26.756,20.941,'granite',.236,0xf0f4fa,.035)
  g.patch(96.091,33.7,23.473,4.307,'granite',.239,0xe9e9e7,.034)
  g.patch(46.57,31.702,27.32,4.106,'granite',.239,0xf2eded,.035)
  g.patch(41.81,94.777,17.411,2.44,'clay',.193)
  s.patch(42.322,105.559,11.33,.342,'tactile',-.586,0xf6efe4,pi/2+.011)
  for(const x of [38.13,45.63,49.76]){
    const z=96.86+(x-38.13)*.041
    s.post(x,z,.21,.21,-.88,.981,0xa9a6a3,0x8c8a89)
    s.post(x,z,.217,.211,.75,.87,0xe4cc85)
  }
  garden(k)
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
  for(const x of [-7.327,0,7.327])for(const j of signs)post(x,23.76*j,4.186,2.3,.11,.683,0x9d9891,milk)
}
