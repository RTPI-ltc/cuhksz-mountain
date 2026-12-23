import * as T from 'three'

// VR 186 and 187 put the sign between two timber troughs on the road side
// of the C wing. The oblique close-up on the college site is used for lettering.
export const postUV=[-7.64,8.72]
export const postYaw=1.13+.674

// City illustrations are drawn here at build time. No photograph or college seal.
export function signpost(group,kit,gatePoint) {
  const {block,oval,flush}=kit
  const [x,y,z]=gatePoint(...postUV,0),yaw=postYaw
  const signs=new T.Group()
  signs.name='學勤書院 · 通往世界的窗'
  signs.position.set(x,y,z)
  signs.rotation.y=-yaw
  group.add(signs)
  const navy=0x2455a4,edge=0x20365c
  const post=(r,b,t,c)=>block(oval(x,z,r,r,0,20),y+b,y+t,c)
  post(.19,0,.056,0x636976)
  post(.126,.056,.136,edge)
  post(.058,.136,4.12,navy)
  for(let j=0;j<11;j++){
    const h=3.55-j*.246
    post(.075,h-.118,h+.122,navy)
    for(const d of [-.118,.111])post(.077,h+d,h+d+.008,edge)
  }
  flush('Diligentia · blue steel mast')

  const paper='#fff9e7',ink='#162a43',gold='#f8c971'
  const chinese='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  function surface(width,height){
    const cv=document.createElement('canvas')
    cv.width=width;cv.height=height
    const c=cv.getContext('2d')
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
    const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    const poly=(color,...p)=>{
      c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1])
      for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
      c.closePath();c.fill()
    }
    const text=(str,x,y,size,max,color=paper,face=chinese)=>{
      c.font='bold '+size+'px '+face
      c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
      c.fillText(str,x,y,max)
    }
    return {cv,c,rect,dot,poly,text}
  }

  // Physical rim, then readable faces on both sides, each with its own handedness.
  function panel(name,direction,offset,h,w,H,draw,header=false){
    const node=new T.Group()
    node.name=name
    node.position.y=h
    node.rotation.y=-offset
    signs.add(node)
    const center=header?0:direction*(.064+w/2)
    if(!header){
      const shape=new T.Shape()
      const corners=[[.009,.284],[.875,.284],[.996,-.089],[.875,-.465],[.009,-.465]]
      corners.forEach(([u,v],i)=>shape[i?'lineTo':'moveTo'](direction*(.064+u*w),v*H))
      shape.closePath()
      const body=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.033,bevelEnabled:false}),
        new T.MeshLambertMaterial({color:edge}))
      body.position.z=-.0165
      body.castShadow=true
      node.add(body)
    }
    for(const side of [1,-1]){
      const s=surface(header?448:768,header?448:256)
      draw(s,side*direction)
      const map=new T.CanvasTexture(s.cv)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=8
      const material=new T.MeshBasicMaterial({map,alphaTest:.35,transparent:false})
      const mesh=new T.Mesh(new T.PlaneGeometry(w,H),material)
      mesh.name=name+(side>0?' · front':' · reverse')
      mesh.position.set(center,0,side*(header?.068:.018))
      if(side<0)mesh.rotation.y=Math.PI
      node.add(mesh)
    }
  }
  panel('Diligentia College',1,0,4.05,.63,.63,({rect,text,poly,dot})=>{
    rect(62,1,324,104,ink)
    text('DILIGENTIA',224,31,55,309)
    text('C O L L E G E',224,82,45,292,'#c8e7fb')
    rect(88,102,272,288,paper);rect(96,110,256,272,ink)
    rect(108,122,232,248,'#1366ab')
    for(const s of [-1,1]){
      const u=224+122*s,v=224+214*s
      poly(paper,u,107,v,62,v,441,u,384)
      poly(ink,u+3*s,113,v-6*s,74,v-6*s,428,u+3*s,379)
      for(const j of [0,1]){
        const a=126+j*128,b=102+j*162
        poly('#72c2e7',u+15*s,a,v-18*s,b,v-18*s,b+143,u+15*s,a+114)
      }
    }
    text('22°41′36″N',224,157,35,211)
    text('114°11′54″E',224,196,35,211)
    dot(224,288,68,paper)
    poly('#176aa4',220,302,182,284,182,255,220,275)
    poly('#176aa4',228,302,266,284,266,255,228,275)
    poly('#176aa4',176,294,224,315,272,294,272,304,224,327,176,304)
  },true)

  const estimate=(lat,lon)=>{
    const r=Math.PI/180
    const a=Math.sin((lat-22.6932)*r/2)**2+Math.cos(22.6932*r)*Math.cos(lat*r)*Math.sin((lon-114.1982)*r/2)**2
    return Math.round(12742*Math.asin(Math.sqrt(a)))
  }
  // Order and artwork: the college close-up and VR 187f show complementary
  // sides of the same mast. In particular, the UK, France and Russia face
  // down the street, and the green panel below Tokyo carries a Brazilian flag.
  // The oblique angles and unreadable distances are approximations.
  const cities=[
    ['北京','Beijing',2158,-1,.086,'#551e23'],
    ['纽约','New York',13090.3,-1,.381,'#eef1eb'],
    ['香港','Hong Kong',67.32,1,.119,'#1b569d'],
    ['伦敦','London',estimate(51.5074,-.1278),1,1.209,'#f5ece0'],
    ['巴黎','Paris',estimate(48.8566,2.3522),1,.965,'#202e59'],
    ['莫斯科','Moscow',7100,1,1.581,'#491e31'],
    ['东京','Tokyo',2472.98,-1,.753,'#bb849f'],
    ['圣保罗','São Paulo',estimate(-23.55,-46.6333),1,-1.183,'#3eaf89'],
    ['堪培拉','Canberra',estimate(-35.2809,149.13),1,-.593,'#aecee2'],
    ['罗马','Rome',9267,1,.968,'#754a33'],
    ['约翰内斯堡','Johannesburg',estimate(-26.2041,28.0473),1,.616,'#123c35']
  ]

  cities.forEach(([cn,en,km,s,angle,color],j)=>{
    panel(cn+' · '+en+' · '+km+' km',s,angle,3.55-j*.246,1.052,.284,(tools,d)=>{
      const {c,poly,rect,text,dot}=tools
      c.save()
      if(d<0){c.translate(768,0);c.scale(-1,1)}
      poly(paper,0,54,672,54,767,155,672,251,0,251)
      poly(color,6,60,669,60,759,155,669,245,6,245)
      // The designs differ on the original mast. Keep backgrounds and
      // destination art separate from the copy so the reverse reads too.
      if(j===0){
        for(let i=0;i<23;i++)rect(13+i*27,213,14,17,paper)
        rect(9,228,628,14,paper)
      }else if(j===1){
        const canton='#1e355e',stripe='#9b3343'
        poly(stripe,8,62,668,62,696,91,8,91)
        poly(stripe,8,215,699,215,668,243,8,243)
        rect(9,57,248,91,canton)
        for(let i=0;i<6;i++)for(let k=0;k<2;k++){
          const cx=26+41*i+k*11,cy=78+k*38
          c.fillStyle=paper;c.beginPath()
          for(let a=0;a<10;a++){
            const theta=a*Math.PI/5,r=a%2?5:12
            c.lineTo(cx+r*Math.sin(theta),cy-r*Math.cos(theta))
          }
          c.fill()
        }
        rect(9,150,252,36,stripe)
        rect(299,153,297,39,'#293b65')
      }else if(j===2){
        poly('#3970a6',8,103,261,48,327,75,12,175)
      }else if(j===3){
        const red='#ac2735'
        poly(red,8,62,665,62,704,102,287,86,244,129,8,102)
        poly(red,8,243,670,243,690,221,264,233,204,167,8,183)
        for(const s of [1,-1])poly('#203867',0,157,0,157+s*83,166,157)
        rect(8,139,260,38,red)
      }else if(j===4){
        poly('#35172b',11,55,136,14,258,127,274,214,12,236)
        poly('#d63655',23,141,151,53,97,143,303,234,144,238)
        for(const x of [101,572]){
          dot(x,52,17,paper);dot(x,52,10,'#70a0c2')
          dot(x,249,16,paper);dot(x,249,9,'#70a0c2')
        }
      }else if(j===5){
        poly(paper,11,54,674,54,715,106,288,106)
        poly('#193d81',236,116,715,107,762,155,717,190,232,183)
        poly('#a72231',265,178,719,188,671,246,142,246)
        poly('#3b1727',122,78,304,151,429,246,176,245)
      }else if(j===7){
        poly('#f5d550',0,161,164,40,322,156,168,245)
        rect(239,66,447,12,'#e3efcf')
      }else if(j===6){
        c.save();c.translate(492,0)
        for(const s of [-1,1])rect(s*67-7,39,14,113,'#965d75')
        poly('#784961',-108,13,0,21,108,13,93,35,-93,35)
        rect(-90,52,180,11,'#814762');c.restore()
      }else if(j===8){
        for(let i=0;i<22;i++)rect(11+i*26.8,241-(i*23)%47,26.9,4+(i*23)%47,'#32455e')
      }else if(j===10){
        poly('#171924',491,59,666,59,760,155,666,244,501,244,591,155)
        poly('#cd932e',541,59,593,59,514,155,593,244,535,244,451,155)
      }
      c.restore()
      const icon=d>0?126:642
      const xx=x=>d>0?x:768-x
      if(j===0){
        text(cn,xx(530),142,109,198,paper)
        text(en,xx(305),111,50,202,paper,'Georgia,serif')
        text(km+' KM',xx(305),171,48,204,paper)
      }else if(j===1){
        text(cn,xx(455),122,76,225,'#793045')
        text(en,xx(450),170,37,165,paper,'Georgia,serif')
        text(km+' KM',xx(470),221,41,284,'#6b1420')
      }else if(j===2){
        text(cn,xx(502),148,94,243)
        text(km+' KM',xx(503),212,43,219)
        c.save();c.translate(xx(235),74);c.rotate(-d*.27)
        rect(-124,-34,248,69,'#335688')
        text(en,0,-3,51,226,paper,'Georgia,serif')
        c.restore()
      }else if(j===3){
        text(cn,xx(542),147,91,212,'#4a2125')
        text(en,xx(327),128,58,193,'#1d3357','Georgia,serif')
        text(km+' KM',xx(352),194,44,210,'#68222a')
      }else if(j===4){
        text('P A R I S',xx(295),171,88,238,paper,'Georgia,serif')
        text(cn,xx(559),120,76,194)
        text(km+' KM',xx(553),190,47,220)
      }else if(j===5){
        text(en.toUpperCase(),xx(486),84,42,278,ink,'Georgia,serif')
        text(cn,xx(512),150,67,241)
        text(km+' KM',xx(527),216,45,216)
      }else if(j===6){
        text(cn,xx(514),144,76,210)
        text(km+' KM',xx(484),216,42,212)
        text('TOKYO',xx(287),214,51,165,paper)
      }else if(j===7){
        text(cn,xx(465),115,75,286,'#1b493e')
        text(en,xx(486),175,53,282,paper,'Georgia,serif')
        text(km+' KM',xx(496),226,38,203)
      }else if(j===8){
        text(cn,xx(472),102,69,260,ink)
        text(en,xx(371),168,54,211,'#852337','Georgia,serif')
        text(km+' KM',xx(548),180,31,143,ink)
      }else if(j===9){
        text(cn,xx(332),128,89,194)
        text(en,xx(545),154,56,179,paper,'Georgia,serif')
        text(km+' KM',xx(426),211,44,219)
      }else if(j===10){
        text(cn,xx(343),109,62,287,'#f2c25b')
        text(en,xx(342),172,45,218,'#f2c25b')
        text(km+' KM',xx(337),225,38,196,paper)
      }else{
        const copy=xx(447)
        text(cn,copy-88*d,117,cn.length>3?53:77,191)
        text(en,copy+115*d,119,56,190,gold,'Georgia,serif')
        rect(copy-193,158,386,3,'#ffffff99')
        text(km+' km',copy,205,57,379,paper,'Arial,sans-serif')
      }
      c.save()
      c.translate(icon,0)
      dot(0,136,83,'#ffffff18')
      // A small, hand-drawn silhouette for each destination.
      const building=(u,w,h)=>{
        rect(u,233-h,w,h,ink)
        for(let i=0;i+9<w;i+=13)for(let v=226-h;v<217;v+=20)rect(u+i+5,v+13,6,8,gold)
      }
      switch(j){
        case 0:
          rect(-3,11,6,87,gold)
          for(let k=0;k<3;k++){
            const v=68+k*48,b=43+k*18
            rect(-b,v,2*b,43,paper)
            for(let i=-b+9;i<b;i+=21)rect(i,v,9,44,ink)
            poly(ink,-b-20,v,0,v-41,b+20,v,b,v+10,-b,v+10)
          }
          rect(-95,207,190,21,paper)
          break
        case 1:
          c.translate(0,-31);c.scale(.98,.95)
          for(const [u,w,h] of [[-89,34,106],[-54,38,132],[-15,38,184],[24,27,113],[52,35,87]])building(u,w,h)
          rect(1,8,6,56,ink)
          for(let i=-3;i<4;i++)dot(i*25,231,4,paper)
          break
        case 2:
          for(let i=0;i<5;i++){
            c.save();c.translate(0,145);c.rotate(i*2*Math.PI/5)
            c.fillStyle=paper;c.beginPath();c.moveTo(0,0)
            c.bezierCurveTo(-13,-56,10,-72,57,-68)
            c.bezierCurveTo(28,-54,56,-6,0,0);c.fill()
            dot(19,-34,5,color);c.restore()
          }
          break
        case 3:
          building(-89,47,66);building(-42,79,84);building(38,50,65)
          rect(-34,82,68,148,gold)
          poly(ink,-45,85,0,7,45,85)
          rect(-42,82,84,10,paper)
          dot(0,126,31,ink);dot(0,126,25,paper)
          rect(-2,105,5,23,ink);rect(0,124,17,5,ink)
          for(let i=-2;i<3;i++)rect(i*12-3,164,6,61,ink)
          break
        case 4:
          c.translate(-d*41,12);c.scale(.62,.91)
          poly(paper,-76,231,-35,155,-6,64,-3,16,3,16,6,64,35,155,76,231,51,231,0,168,-51,231)
          poly(color,-18,165,0,105,18,165)
          rect(-48,158,96,12,gold);rect(-28,101,56,9,gold)
          for(const s of [-1,1])dot(65*s,111,6,paper)
          break
        case 5:
          for(const [x,y,r,colour] of [[-72,110,28,'#a42a35'],[66,89,27,'#1e3d64'],[0,49,42,'#a7293c']]){
            rect(x-r+6,y+28,r*2-12,220-y,'#831e35')
            rect(x-r+3,y+39,2*r-6,9,paper)
            poly(paper,x-r,y+36,x-r,y+1,x,y-28,x+r,y+1,x+r,y+36)
            dot(x,y+12,r-3,colour)
            poly(colour,x,y-27,x-r+5,y+14,x+r-5,y+14)
            rect(x-2,y-44,4,22,paper);rect(x-9,y-40,18,4,paper)
            for(let i=-1;i<=1;i++)rect(x-4+i*r*.46,y+60,8,73,paper)
          }
          break
        case 6:
          dot(40,106,55,'#e78068')
          poly(ink,-103,224,-14,100,4,100,99,224)
          poly(paper,-50,150,-14,99,4,99,44,151,10,142,0,157,-28,133)
          break
        case 7:
          dot(5,139,116,paper);dot(5,139,110,'#192d5a')
          c.save();c.scale(d,1)
          c.beginPath();c.moveTo(-102,124);c.quadraticCurveTo(1,88,102,148)
          c.lineWidth=16;c.strokeStyle=paper;c.stroke();c.restore()
          for(const [x,y] of [[-69,148],[-22,191],[11,157],[69,167],[46,203],[-32,137],[-65,182],[19,84]])dot(x,y,5,paper)
          dot(10,151,11,paper)
          poly(paper,-3,162,23,162,75,154,74,164,24,177,31,235,-14,235,-4,179,-56,164,-54,157)
          break
        case 8:
          c.translate(0,-4);c.scale(1,.94)
          poly('#bc624a',-72,143,-109,112,-57,121,-33,98,20,98,48,37,85,50,60,71,58,121,33,151,52,183,42,211,33,190,4,158,-10,195,-35,212,-30,166)
          c.translate(14,29);c.scale(.82,.87)
          rect(-3,15,6,112,paper);poly('#ea8260',0,19,51,38,0,58)
          poly(paper,-91,206,0,83,91,206,75,206,0,109,-75,206)
          rect(-93,187,186,40,paper)
          for(let i=-4;i<=4;i++)rect(i*19-5,197,10,30,color)
          break
        case 9:
          poly(paper,-94,220,-94,89,20,54,20,111,91,128,91,220)
          for(let i=-3;i<=3;i++)for(let k=0;k<2;k++){
            const b=i*25,v=150+k*42
            dot(b,v,9,color);rect(b-9,v,18,22,color)
          }
          break
        default:
          rect(-104,62,206,183,'#673429')
          for(const s of [-1,1]){
            poly(paper,s*8,171,s*93,80,s*64,117,s*55,162)
            rect(s*42-3,50,5,91,gold)
          }
          dot(0,167,49,paper);dot(0,167,42,ink);rect(-41,162,82,9,paper)
      }
      c.restore()
    })
  })
}
