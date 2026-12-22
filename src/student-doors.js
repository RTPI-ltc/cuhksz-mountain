import * as T from 'three'
import {studentDoors,RISE,furniture} from './walk.js'

// Observed at the CUHK-Shenzhen panorama nodes 70008552 and 70011957.
// The doorways use the same lateral coordinates as the collision model.
export function studentFront({root,level,door,box,lit,pane,sign}){
  const y=level*RISE,D=door
  const black=0x352f31,grey=0x48474b,silver=0xc4c6ca,white=0xf4eee0,
    wine=0x883448,honey=0xe8b448,oak=0xaa693c
  const openings=studentDoors[level]
  function tile(screen){
    const cv=document.createElement('canvas')
    cv.width=cv.height=256
    const g=cv.getContext('2d')
    g.fillStyle=screen?'#762938':'#d19a36';g.fillRect(0,0,256,256)
    for(let j=0;j<16;j++)for(let i=0;i<16;i++){
      const a=(i*3+j*31+i*j)%7
      if(screen){
        g.fillStyle='#9a4052';g.fillRect(i*16,j*16,16,16)
        g.fillStyle='#54212d';g.beginPath();g.arc(i*16+8,j*16+8,3.6,0,Math.PI*2);g.fill()
      }else{
        g.fillStyle=['#efb946','#f2bd53','#eab74d','#f6c15a'][a%4]
        g.fillRect(16*i+.45,16*j+.45,15,15)
      }
    }
    const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
    map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
    const mat=new T.MeshLambertMaterial({map})
    return mat
  }
  const gold=tile(false),perforated=tile(true)
  function wall(a,b,s=false,h=5.13,up=0){
    const w=b-a,x=(a+b)/2,c=s?wine:honey
    box(x,y+up+h/2,D,w,h,.254,c)
    const geometry=new T.PlaneGeometry(w,h)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w*1.54,uv.getY(i)*h*1.54)
    const panel=new T.Mesh(geometry,s?perforated:gold)
    panel.position.set(x,y+up+h/2,-D+.129)
    root.add(panel)
    if(s){
      for(let u=a;u<b;u+=.81)box(u,y+up+h/2,D-.145,.025,h,.033,0x652538)
      for(let k=1.4;k<h;k+=1.4)box(x,y+up+k,D-.143,w,.022,.028,0x612736)
    }
  }
  function window(a,b){
    const x=(a+b)/2,w=b-a
    box(x,y+4.32,D,w,1.61,.25,grey)
    for(const p of [a,x,b])box(p,y+1.76,D,.061,3.52,.144,black)
    for(const h of [.07,.54,2.56,3.5])box(x,y+h,D,w,.066,.147,black)
    pane(x,y+1.76,D,w,3.44,.041,0x48626c)
  }
  const half=x=>level&&!x?1.18:1.32
  for(const x of openings){
    const r=half(x),curtain=!!level&&!x
    const h=curtain?2.64:3.35
    wall(x-r,x+r,curtain,5.13-h,h)
    for(const s of [-1,1]){
      const a=x+s*r
      box(a,y+h/2,D,.084,h,.151,black)
      // Open door leaves with a pair of brushed steel pull handles.
      const len=r*.89
      pane(a,y+1.214,D-len/2,.029,2.39,len,0x739dad)
      for(const t of [0,len])box(a,y+1.22,D-t,.066,2.44,.058,grey)
      for(const z of [.07,2.4])box(a,y+z,D-len/2,.077,.082,len,grey)
      box(a,y+1.09,D-len/2,.04,.139,len,0xbac2c1)
      for(const k of [-1,1]){
        box(a+k*.083,y+1.267,D-len+.156,.031,1.2,.033,silver)
        for(const z of [.79,1.74])box(a+k*.052,y+z,D-len+.156,.079,.037,.033,silver)
      }
    }
    for(const h0 of [h,2.47])box(x,y+h0,D,r*2,.084,.131,black)
    box(x,y+(2.47+h)/2,D,.041,h-2.47,.119,grey)
    pane(x,y+(2.47+h)/2,D,r*2,h-2.47,.031,0x53626f)
    box(x,y+.012,D,2*r,.02,.156,silver)
    if(curtain){
      // Thin flexible strips. Slightly staggered depths catch the light.
      for(let i=-7;i<=7;i++){
        const t=x+i*.149
        pane(t,y+1.27,D+.024*(i%3),.152,2.35,.014,i%2?0x99b1c4:0xe3efef)
        pane(t+.073,y+1.27,D-.027,.008,2.37,.017,0xf1f6fb)
      }
    }
  }
  function notice(x,h,w,clr,title){
    box(x,y+h,D-.164,w,w*1.41,.043,0xfff9e9)
    sign(title,x,y+h+w*.507,D-.19,w*.98,w*.286,clr,'#fffdfa')
    for(let i=0;i<5;i++)
      box(x,y+h+w*(.21-.113*i),D-.189,w*(i%2?.58:.79),.02,.012,grey)
    box(x,y+h-w*.534,D-.19,w*.98,w*.216,.013,0x649aae)
  }
  if(!level){
    wall(-22,-7.65,true)
    wall(-7.65,-6.77);wall(-4.13,-1.32);wall(1.32,4.13)
    wall(6.77,8.14)
    for(let i=0;i<4;i++){
      const x=8.14+i*3.465
      window(x,x+1.75);wall(x+1.75,x+3.465)
      notice(x+2.188,1.54,.64,['#2468a2','#644376','#cc6754','#364b96'][i],['校园生活','书院活动','校园公告','招募'][i])
      notice(x+2.986,1.8,.69,'#3382aa','CUHK-SZ')
    }
    // The orange square on this wall reads 快乐食间, in two lines.
    box(-2.72,y+2.9,D-.234,1.11,1.11,.206,white)
    for(let i=0;i<2;i++)sign(i?'食 间':'快 乐',-2.72,y+3.156-i*.512,D-.343,1.03,.516,'#df572f','#fffaf3')
    notice(2.43,1.446,1.18,'#e27728','餐 厅 公 告')
    notice(3.558,1.7,.67,'#167890','就餐指引')
    notice(-2.72,1.58,.94,'#285478','悠 然 居')
    const menu=['烧腊饭','汤粉面','麻辣烫','牛肉面','水吧']
    for(let i=0;i<5;i++){
      const x=2.98+i*.764,q=6.67
      box(x,y+.84,q,.747,1.581,.062,grey)
      box(x,y+.85,q-.048,.692,1.519,.041,i===1?0xe8b54a:0x7da443)
      sign(menu[i],x,y+1.398,q-.073,.668,.217,i===1?'#a33223':'#4d7535')
      for(const z of [.553,.999]){
        box(x,y+z,q-.087,.519,.372,.031,white)
        for(let j=0;j<5;j++)box(x+.082*(j-2),y+z+.054*Math.sin(j*2),q-.108,.099,.19,.02,[0xcf732c,0xaf3929,0x7c9928][(j+i)%3])
      }
      box(x,y+.053,q,.753,.091,.448,grey)
    }
  }else{
    wall(-22,-12.52);wall(-9.88,-9.47);wall(-6.83,-5.91)
    window(-5.91,-4.34);wall(-4.34,-3.36);window(-3.36,-2.15);wall(-2.15,-1.18,true)
    wall(1.18,22,true)
    notice(1.64,1.437,.51,'#78424d','尚 荷 轩')
    // Timber cubbies in a steel mesh rack on the upper landing.
    for(let j=0;j<=5;j++)box(-5.08,y+.075+j*.374,18.11,3.56,.032,.529,black)
    for(let i=0;i<=9;i++){
      const x=-6.83+i*.39
      box(x,y+1.01,18.11,.03,1.9,.535,black)
      if(i===9)break
      for(let j=0;j<5;j++)if((i+3*j)%5<3){
        const h=y+.26+j*.374
        box(x+.195,h,18.344,.366,.35,.048,0x64422d)
        for(const s of [-1,1]){
          box(x+.195+s*.164,h,18.104,.031,.353,.501,oak)
          box(x+.195,h+s*.159,18.104,.348,.028,.501,0xc48551)
        }
      }
    }
    const x=-1.86,q=17.97
    const pot=new T.Mesh(new T.CylinderGeometry(.283,.191,.63,12),new T.MeshLambertMaterial({color:white}))
    pot.position.set(x,y+.315,-q);root.add(pot)
    for(let i=0;i<31;i++){
      const a=i*2.4,r=.136+.08*Math.sin(i)
      box(x+r*Math.cos(a),y+.84+.094*Math.cos(i*6),q+r*Math.sin(a),.092,.48+.14*Math.cos(i),.045,
        [0x568743,0x285e33,0x5e9033][i%3],.53*Math.sin(a),-a)
    }
    for(let j=0;j<=1;j++){
      const q=14.36+j*.16
      box(-5.25,y+.008,q,4.68,.012,.106,j?0xffd452:grey)
      for(let i=0;!j&&i<87;i++)box(-7.57+i*.054,y+.015,q,.029,.006,.102,black)
    }
  }
  for(const [x,q] of furniture(level).slice(0,3)){
    const tone=level?0xaa2436:0x382d29
    box(x,y+.776,q,2.106,.078,.862,tone)
    for(let i=-6;i<=6;i++)box(x+i*.158,y+.817,q,.013,.004,.86,black)
    for(const s of [-1,1]){
      for(const k of [-1,1])box(x+k*.885,y+.385,q+s*.34,.059,.77,.05,grey)
      if(level){
        box(x,y+.452,q+s*.898,2.2,.089,.375,tone)
        for(const k of [-1,1])box(x+k*.742,y+.204,q+s*.898,.061,.41,.088,black)
      }else for(const k of [-1,1]){
        const a=x+k*.52,b=q+s*.82
        box(a,y+.45,b,.53,.061,.46,tone)
        for(const t of [-1,1])for(const u of [-1,1])
          box(a+t*.219,y+.216,b+u*.192,.039,.434,.044,grey)
        for(let i=-3;i<=3;i++)box(a+i*.071,y+.675,b+s*.206,.051,.51,.036,tone)
        box(a,y+.92,b+s*.206,.51,.059,.041,tone)
      }
    }
    if(level){
      box(x,y+1.66,q,.043,1.741,.043,wine)
      const canopy=new T.Mesh(new T.ConeGeometry(1.774,.543,8,1,true),
        new T.MeshLambertMaterial({color:0xc92741,side:T.DoubleSide}))
      canopy.position.set(x,y+2.497,-q);canopy.rotation.y=Math.PI/8;root.add(canopy)
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,dx=Math.sin(a)*1.633,dq=-Math.cos(a)*1.633
        box(x+dx,y+2.21,q+dq,1.35,.112,.033,0xbe203b,0,a)
        box(x+dx,y+2.156,q+dq,1.35,.021,.037,white,0,a)
      }
    }
  }
}
