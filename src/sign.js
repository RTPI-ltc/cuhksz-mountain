import * as T from 'three'
import {streetPanels} from './sign-panels.js'

// VR 186 and 187 put the sign between two timber troughs on the road side
// of the C wing. The oblique close-up on the college site is used for lettering.
export const postUV=[-8.586,11.64]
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
  const navy=0x17448c,edge=0x182f53
  const post=(r,b,t,c)=>block(oval(x,z,r,r,0,20),y+b,y+t,c)
  post(.19,0,.056,0x636976)
  post(.126,.056,.136,edge)
  post(.052,.136,3.862,navy)
  for(let j=0;j<11;j++){
    const h=3.55-j*.246
    post(.068,h-.135,h+.104,navy)
    for(const d of [-.136,.096])post(.069,h+d,h+d+.008,edge)
  }
  // Split collars and clamp screws on the two exposed sides of the mast.
  for(let j=0;j<11;j++)for(const i of [-1,1]){
    const h=3.55-j*.246
    const u=x-i*Math.sin(yaw)*.068,v=z+i*Math.cos(yaw)*.068
    kit.box(u,v,.022,.014,yaw,y+h-.064,y+h+.03,0x21487a,0x254b89,true)
    for(const b of [-.05,.017])kit.box(u,v,.012,.021,yaw,y+h+b,y+h+b+.011,0x8c9baf,0xe7edf1,true)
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

  const {panel,finish}=streetPanels(signs,11,edge,surface)
  panel('Diligentia College',1,0,4.05,.619,.595,({rect,text,poly,dot})=>{
    const wood='#67574b',white='#dcebf9',blue='#174679'
    rect(62,1,324,58,ink)
    rect(92,49,264,59,ink)
    text('DILIGENTIA',224,35,58,315,white)
    text('COLLEGE',224,80,56,258,white)
    rect(99,103,250,286,white);rect(102,106,244,279,wood)
    rect(110,118,228,254,ink);rect(114,123,221,244,'#1969a3')
    for(const s of [-1,1]){
      const u=224+119*s,v=224+214*s
      poly(white,u,102,v,57,v,441,u,388)
      poly(wood,u-3*s,108,v-4*s,63,v-4*s,432,u-3*s,382)
      for(const j of [0,1]){
        const a=129+j*128,b=100+j*155
        poly(ink,u+10*s,a-3,v-19*s,b-7,v-19*s,b+135,u+10*s,a+105)
        poly('#4c9ad3',u+12*s,a,v-23*s,b,v-23*s,b+135,u+12*s,a+105)
      }
    }
    text('22°41′36″N',224,151,34,196)
    text('114°11′54″E',224,186,34,196)
    dot(224,282,65,white)
    text('学',224,282,108,113,blue,'"Kaiti SC","STKaiti","KaiTi",serif')
    rect(220,335,8,16,blue)
  },true)

  const estimate=(lat,lon)=>{
    const r=Math.PI/180
    const a=Math.sin((lat-22.6932)*r/2)**2+Math.cos(22.6932*r)*Math.cos(lat*r)*Math.sin((lon-114.1982)*r/2)**2
    return '≈'+Math.round(12742*Math.asin(Math.sqrt(a)))
  }
  // Order and artwork: the college close-up and VR 187f show complementary
  // sides of the same mast. In particular, the UK, France and Russia face
  // down the street, and the green panel below Tokyo carries a Brazilian flag.
  // The oblique angles and unreadable distances are approximations.
  const cities=[
    ['北京','Beijing',2158,-1,-.081,'#531c1f'],
    ['纽约','New York',13090.3,-1,.268,'#e7edf2'],
    ['香港','Hong Kong',67.32,1,.026,'#204e93'],
    ['伦敦','London',estimate(51.5074,-.1278),1,1.209,'#f5ece0'],
    // Two images agree to the kilometre. The decimal digits are indistinct.
    ['巴黎','Paris','≈9495',1,.993,'#142c61'],
    ['莫斯科','Moscow',7100,1,1.522,'#491e31'],
    ['东京','Tokyo',2472.98,-1,.762,'#cc99b5'],
    ['圣保罗','São Paulo',estimate(-23.55,-46.6333),1,-1.39,'#30b592'],
    ['堪培拉','Canberra',estimate(-35.2809,149.13),1,-.762,'#acd4ef'],
    ['罗马','Rome',9267,1,.96,'#945943'],
    ['约翰内斯堡','Johannesburg','≈11000',1,.584,'#143a36']
  ]

  cities.forEach(([cn,en,km,s,angle,color],j)=>{
    panel(cn+' · '+en+' · '+km+' km',s,angle,3.55-j*.246,1.009,.299,(tools,d)=>{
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
        poly(stripe,8,197,709,197,668,243,8,243)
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
        rect(300,153,291,39,'#293b65')
      }else if(j===2){
        poly('#3970a6',8,103,261,48,327,75,12,175)
      }else if(j===3){
        const red='#b2213b'
        poly(red,7,58,664,56,707,101,408,82,259,129,7,102)
        poly(red,8,240,670,241,706,206,261,234,212,162,8,183)
        for(const s of [1,-1])poly('#203867',8,160,8,160+s*89,141,160)
        rect(7,128,253,48,red)
        // The Union Jack breaks the top edge. A short navy wave continues
        // along the lower edge behind the lettering.
        poly(paper,39,221,146,54,289,23,428,48,521,56,508,107,297,111,182,231)
        poly(red,92,201,175,64,287,37,411,52,266,64,201,127)
        poly('#1c326a',65,238,143,179,275,173,437,225,502,241)
      }else if(j===4){
        poly('#111930',7,121,75,68,141,27,218,86,403,250,7,250)
        dot(143,122,111,'#26152d');dot(141,124,97,'#640f2b')
        poly('#e52e59',7,200,118,40,93,125,232,224,115,207)
        for(const x of [66,598]){
          dot(x,54,15,paper);dot(x,54,9,'#467094')
          dot(x,243,13,paper);dot(x,243,8,'#467094')
        }
      }else if(j===5){
        poly(paper,11,54,674,54,715,106,288,106)
        poly('#193d81',236,116,715,107,762,155,717,190,232,183)
        poly('#a72231',265,178,719,188,671,246,142,246)
        poly('#3b1727',122,78,304,151,429,246,176,245)
      }else if(j===7){
        poly('#f5d550',0,161,164,40,322,156,168,245)
        rect(239,66,447,9,'#e3efcf')
        for(let i=0;i<8;i++){
          const x=213+i*18,y=128+Math.floor((37*i)%91)
          rect(x,y,18,241-y,i%2?'#b9d085':'#f5eed2')
        }
      }else if(j===6){
        c.save();c.translate(492,0)
        for(const s of [-1,1])rect(s*67-7,39,14,113,'#965d75')
        poly('#784961',-108,13,0,21,108,13,93,35,-93,35)
        rect(-90,52,180,11,'#814762');c.restore()
      }else if(j===8){
        for(let i=0;i<22;i++){
          const y=236-(i*23)%47
          rect(11+i*26.8,y,27,9+(i*23)%47,i%2?'#314b6a':'#20527a')
        }
      }else if(j===10){
        poly('#171924',491,59,666,59,760,155,666,244,501,244,591,155)
        poly('#cd932e',541,59,610,59,520,155,610,244,541,244,443,155)
        poly('#cce2ef',9,204,382,204,480,246,9,246)
      }
      c.restore()
      const icon=d>0?126:642
      const xx=x=>d>0?x:768-x
      if(j===0){
        text(cn,xx(542),135,114,205,paper)
        text(en,xx(303),108,47,170,paper,'Georgia,serif')
        text(km+'KM',xx(312),170,48,190,paper)
      }else if(j===1){
        text(cn,xx(462),119,75,206,'#773247')
        text(en,xx(450),170,38,165,paper,'Georgia,serif')
        text(km+'KM',xx(449),220,40,256,paper)
      }else if(j===2){
        text(cn,xx(533),140,97,217)
        text(km+'KM',xx(504),214,44,208)
        c.save();c.translate(xx(189),67);c.rotate(-d*.275)
        rect(-152,-32,304,64,'#325894')
        text(en,0,0,55,285,paper,'Georgia,serif')
        c.restore()
      }else if(j===3){
        text(cn,xx(517),128,102,207,'#491726','"Songti SC","Noto Serif CJK SC",serif')
        text(en,xx(300),120,56,189,'#203360','Georgia,serif')
        rect(xx(404)-99,174,198,46,'#fff8ee')
        text(km+'KM',xx(404),199,42,190,'#45101a')
        dot(xx(316),229,15,paper);dot(xx(316),229,9,'#467094')
      }else if(j===4){
        // Tall A and dotted lower-case i on the original panel.
        let px=xx(287)-151
        for(const [i,ch] of Array.from('PARiS').entries()){
          text(ch,px+29,169-(i===1?17:0),i===1?159:109,55,paper,'Futura,Arial,sans-serif')
          px+=i===2?70:60
        }
        text(cn,xx(554),119,75,175)
        text(km+'KM',xx(552),196,46,197)
      }else if(j===5){
        text(en.toUpperCase(),xx(507),91,36,238,ink,'Georgia,serif')
        text(cn,xx(512),150,67,241)
        text(km+' KM',xx(527),216,45,216)
      }else if(j===6){
        text(cn,xx(514),152,76,210)
        text(km+'KM',xx(502),216,40,203)
        const latin=xx(318)
        text('T',latin-58,215,50,31)
        dot(latin-29,214,15,'#a01d32')
        text('KYO',latin+32,215,50,79)
      }else if(j===7){
        text(cn,xx(465),115,75,286,'#1b493e')
        text(en,xx(486),175,53,282,paper,'Georgia,serif')
        text(km+' KM',xx(496),226,38,203)
      }else if(j===8){
        text(cn,xx(472),102,69,260,ink)
        text(en,xx(351),161,50,191,'#852337','Georgia,serif')
        text(km+' KM',xx(555),167,33,165,ink)
      }else if(j===9){
        text(cn,xx(348),128,87,177)
        text(en,xx(545),154,56,179,paper,'Georgia,serif')
        text(km+' KM',xx(426),211,44,219)
      }else if(j===10){
        text(cn,xx(321),118,61,253,'#f2c25b')
        text(en,xx(326),170,42,212,'#f2c25b')
        text(km+'KM',xx(312),225,36,165,ink)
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
            c.save();c.translate(d*76,168);c.scale(.85,.81);c.rotate(i*2*Math.PI/5)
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
          c.translate(-d*62,12);c.scale(.58,.91)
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
          c.scale(d,1)
          // Snow line and the branch next to Fuji.
          for(const [a,b] of [[91,76],[132,85],[151,107],[159,54],[177,89]]){
            poly('#60394a',92,198,100,205,a+3,b,a-2,b)
            for(let r=0;r<5;r++){
              const angle=2*r*Math.PI/5
              dot(a+11*Math.cos(angle),b+11*Math.sin(angle),7,'#9c3252')
            }
            dot(a,b,5,'#ffd89b')
          }
          dot(-16,61,39,'#b52d3b')
          poly(ink,-109,236,-32,77,-7,77,100,236)
          poly(paper,-57,130,-32,77,-7,77,34,139,6,128,-2,145,-30,117)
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
          c.translate(0,-12);c.scale(d,.87)
          poly('#bc624a',-72,143,-109,112,-57,121,-33,98,20,98,48,37,85,50,60,71,58,121,33,151,52,183,42,211,33,190,4,158,-10,195,-35,212,-30,166)
          c.translate(14,29);c.scale(.82,.87)
          rect(-3,15,6,112,paper);poly('#ea8260',0,19,51,38,0,58)
          poly(paper,-91,206,0,83,91,206,75,206,0,109,-75,206)
          rect(-93,187,186,40,paper)
          for(let i=-4;i<=4;i++)rect(i*19-5,197,10,30,color)
          break
        case 9:
          c.scale(d,1)
          // Laurel and the arches of the amphitheatre.
          for(let i=0;i<10;i++){
            c.save();c.translate(-12,132);c.rotate((i-4)*.34)
            poly('#eadcb2',-26,-77,-17,-118,4,-137,1,-100)
            c.restore()
          }
          dot(0,142,103,'#592e22')
          poly(paper,-94,220,-94,89,20,54,20,111,91,128,91,220)
          for(let i=-3;i<=3;i++)for(let k=0;k<2;k++){
            const b=i*25,v=150+k*42
            dot(b,v,9,color);rect(b-9,v,18,22,color)
          }
          break
        default:
          c.scale(d*.84,1);c.translate(-23,0)
          rect(-112,62,193,183,'#673429')
          for(const s of [-1,1]){
            poly(paper,s*8,171,s*93,80,s*64,117,s*55,162)
            rect(s*42-3,50,5,91,gold)
          }
          dot(0,167,49,paper);dot(0,167,42,ink);rect(-41,162,82,9,paper)
      }
      c.restore()
    })
  })
  finish()
}
