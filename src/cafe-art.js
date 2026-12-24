// Original lettering and illustrations for the wooden serving counters.
// Panels share one texture. There are no prices or photographs in the atlas.
import {FrontSide} from 'three'
const key='Campus cafés · chalk menus, tea posters and takeaway cards'
const styles=[
 ['香草拿铁','手冲单品','美式咖啡','燕麦拿铁','澳白','冰滴咖啡','摩卡','桂花咖啡'],
 ['柠檬红茶','红茶拿铁','茉莉奶茶','芝士乌龙','桂花茶','蜂蜜柚子','水蜜桃茶','抹茶拿铁'],
 ['草莓果昔','鲜橙汁','牛角包','芝士蛋糕','布朗尼','抹茶卷','可可松饼','核桃司康']
]
function art(g,prints){
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const disc=(x,y,w,h,c,a=0)=>{
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,Math.PI*2);g.fill()
  }
  const text=(value,x,y,size,c,style='600',face='sans-serif')=>{
    g.font=style+' '+size+'px '+face
    g.fillStyle=c;g.fillText(value,x,y)
  }
  function cup(x,y,h,tea,ice){
    g.save()
    g.translate(x,y);g.scale(h/120,h/120)
    disc(3,5,38,8,'#301b1655')
    g.beginPath();g.moveTo(-35,-109);g.lineTo(35,-109);g.lineTo(26,-1);g.lineTo(-26,-1);g.closePath()
    g.clip()
    box(-35,-112,70,112,'#faf2de')
    box(-35,-91,70,93,tea)
    box(-36,-35,73,46,'#4e1d2333')
    for(let n=0;n<7;n++)disc((n*11)%56-25,-11+n%3*2,4,4,ice?'#a43142':'#573326')
    if(ice)for(let k=0;k<9;k++)box(-32+k*13%49,-83+9*(k%4),14,13,'#fff3db88')
    disc(0,-58,16,15,'#fff3e0')
    disc(0,-59,9,6,'#367366',-.6)
    box(-24,-93,6,91,'#ffffff42');g.restore()
    disc(x,y-h*.92,h*.311,h*.047,'#fff7e4')
    disc(x,y-h*.951,h*.268,h*.031,'#d9cbb8')
  }
  for(let n=0;n<16;n++){
    g.save();g.translate((n%4)*256,Math.floor(n/4)*256)
    if(n===6||n===7){
      if(n===6){
        // Mango drink on a pale background, with a vertical caption.
        const sky=g.createLinearGradient(0,0,0,256)
        sky.addColorStop(0,'#38758f');sky.addColorStop(.79,'#fff5d8')
        sky.addColorStop(1,'#d4d38d');box(0,0,256,256,sky)
        for(let j=0;j<4;j++)disc(34+j*21,180+j*8,38,22,j%2?'#bfd262':'#f7b527',j*.7-.6)
        box(15,84,211,29,'#eed794a6')
        cup(108,237,205,'#fab820',true)
        disc(161,228,38,18,'#e79019',.3)
        disc(144,207,24,7,'#507954',-.7)
        box(170,20,28,130,'#1b3439')
        for(const [i,c] of Array.from('芒果鲜饮').entries())text(c,173,46+i*31,22,'#ffefcc','500','serif')
        text('A CUP OF TEA',15,25,10,'#f9fcf9')
      }else{
        // Keep the shapes and hierarchy of the three columns. Prices
        // and small print cannot be verified from the panorama.
        box(0,0,256,256,'#9db8e3')
        const items=[['MILK TEA','奶茶',...styles[1]],['PURE TEA','原茶','茉莉花茶','金萱乌龙','四季春茶','高山红茶','白桃乌龙','桂花绿茶','红玉红茶','玫瑰乌龙'],
          ['FRUIT TEA','水果茶','凤梨百香','鲜橙茉莉','柠檬绿茶','芒果鲜饮','西柚冰茶','白桃果茶','荔枝乌龙','香柠气泡']]
        for(let j=0;j<3;j++){
          const x=8+j*82
          for(let b=0;b<2;b++){
            const y=17+b*122,[name,zh,...list]=items[(j+b)%3]
            text(name,x,y,7.7,'#172f4c','bold')
            text(zh,x+54,y,6.4,'#1f3550','bold')
            box(x,y+5,74,1,'#4b6b88')
            for(const [i,drink] of list.entries()){
              const row=y+16+i*12
              text(drink,x,row,6.25,'#11273e')
              box(x+33,row-3,15+(i*7)%12,.69,'#485e82')
              text(i%3?'ICE':'HOT',x+63,row,5.25,'#1c3154')
            }
          }
        }
      }
      if(prints?.height>=660){
        g.save()
        g.globalAlpha=n===6?.381:.312
        g.drawImage(prints,n===6?0:447.5,412,398.5,248,0,0,256,256)
        g.restore()
      }
    }else if(n<3){
      const j=n
      box(0,0,256,256,'#2b1d1b')
      for(let i=0;i<572;i++)
        box(12+i*73%236,9+i*199%239,1+i%6,.6,'#ece1c61e')
      const gold='#ffd08a',ivory='#fff0dd'
      text(['COFFEE','TEA','BAKERY'][j],18,33,23,gold,'italic 700','Georgia')
      text(['咖啡','茶饮','甜点'][j],186,32,18,ivory)
      box(15,42,226,1,gold);box(15,46,226,.68,gold)
      for(let i=0;i<8;i++){
        const y=66+i*22.7
        text(styles[j][i],19,y,14,ivory,'400')
        const start=42+14*styles[j][i].length
        for(let k=start;k<158;k+=7)box(k,y-2,2,1.2,gold)
        text(['HOT','ICE','HOT / ICE'][(n+i)%3],172,y,12,gold,'italic')
      }
      const glow=g.createRadialGradient(128,10,2,128,13,117)
      glow.addColorStop(0,'#ffe6a78a');glow.addColorStop(.58,'#e78b4632')
      glow.addColorStop(1,'#e26b3200');box(0,0,256,149,glow)
    }else if(n===3){
      for(let i=0;i<4;i++){
        const x=128*(i%2),y=i>1?128:0
        box(x,y,128,128,['#d0b598','#fff5eb','#f6eee3','#f3aa86'][i])
        cup(x+64,y+121,i%3?87:124,['#9c342f','#bd4529','#d39747','#693329'][i],i!==2)
      }
    }else if(n===4){
      box(0,0,256,256,'#fbefd9')
      text('會 飲 咖 啡',22,43,29,'#432f22','bold','serif')
      text('Symposium',21,69,21,'#5d4337','italic 500','Georgia')
      for(let i=0;i<10;i++){
        box(23+i*2,119+i*6,187+i*2,2,'#5c4332')
        box(40+i*2,122+i*6,3,20,'#66523a')
      }
      text('COFFEE    /    TEA    /    BREAD',20,229,13,'#4c342b')
    }else if(n===5){
      box(0,0,256,256,'#faf1e3')
      text('读书会',21,49,34,'#262628','900','serif')
      text('BOOK CLUB',20,69,13,'#b15434')
      for(let i=0;i<6;i++){
        const y=181-i*16
        box(52+i%3*12,y,140-i%3*4,14,['#80503a','#789489','#292723'][i%3])
        box(64+i%3*12,y+3,123-i%3*4,8,'#f1d4b1')
      }
      box(22,218,217,2,'#49403d')
    }else if(n<11){
      const i=n-8
      box(0,0,256,256,['#fbedce','#f9c6c9','#c6dae6'][i])
      box(0,0,256,38,['#d45b46','#649b5f','#378378'][i])
      text(['一瓯茶   ·   果茶','夏日特调','茗茶与奶盖'][i],22,29,20,'#fff')
      cup(89,206,130,['#ce7335','#f3b5aa','#e0bc78'][i],true)
      cup(159,221,160,['#ffcb65','#ea7864','#b5924f'][i],i!==2)
      text('A CUP OF TEA',18,244,14,'#35261b','700')
    }else if(n===12){
      disc(128,128,127.8,127.8,'#fff9eb')
      const label='A CUP OF TEA'
      for(const [i,c] of Array.from(label).entries()){
        g.save();g.translate(128,128);g.rotate((i-5.5)*.193)
        text(c,-6,-89,18,'#322e30','500');g.restore()
      }
      g.strokeStyle='#362f2b';g.lineWidth=4
      g.beginPath();g.ellipse(126,98,39,11,0,0,2*Math.PI);g.stroke()
      g.beginPath();g.moveTo(86,98);g.lineTo(97,178);g.lineTo(154,178)
      g.lineTo(166,98);g.stroke()
      disc(125,98,9,6,'#372e26')
      g.save();g.translate(146,61);g.rotate(.49);box(-2,0,4,44,'#322e30');g.restore()
      text('一 瓯 茶',88,209,21,'#37292b','500')
    }else if(n===13){
      box(0,0,256,256,'#fffaef')
      box(10,18,227,42,'#b3e1bb')
      text('6TH  ANNIVERSARY',16,48,22,'#425945')
      for(let i=0;i<3;i++){
        const x=56+i*73,dx=i===1?12:0
        disc(x,147-dx,38,53,'#38302d',i*.15)
        disc(x,157-dx,33,45,'#f8e0c7')
        for(const j of [-1,1])disc(x+10*j,154-dx,2,4,'#302e27')
        box(x-7,171-dx,15,2,'#994d43')
        disc(x,231-dx,43,42,['#d46752','#6dbf9e','#b69351'][i])
        cup(x+21,239-dx,55,'#a96b36',false)
      }
    }else if(n===14){
      box(0,0,256,256,'#fff7e8')
      text('一瓯茶',19,38,27,'#3c322c')
      text('A CUP OF TEA',19,59,13,'#6b574c')
      box(12,76,233,167,'#ef9298')
      text('饮品新上架',31,118,26,'#fff8d8')
      for(let i=0;i<4;i++)box(29,141+20*i,142-(i%2)*20,4,'#ffe1d6')
      cup(198,227,109,'#b35d46',true)
    }else if(n===15){
      // Faint strip lights on the black noticeboard. The writing belongs
      // to the separate reading-club sheet pinned to its front face.
      box(0,0,256,256,'#211f20')
      if(prints?.height>=412){
        g.save()
        g.filter='blur(.91px) saturate(140%) contrast(158%)'
        g.globalAlpha=.284
        g.drawImage(prints,0,224,1936,188,0,0,256,256)
        g.restore()
      }
      for(let i=0;i<2704;i++)box(i*93.314%256,i*171.021%256,1,.159+i%4,i%3?'#100d131c':'#ffffff09')
    }else{
      box(0,0,256,256,'#b75028')
      text('ESPRESSO',14,38,22,'#fff2ce');text('咖啡',190,36,17,'#fff2ce')
      for(let i=0;i<7;i++)text(styles[0][i],16,66+24*i,14,'#fff0da')
      cup(176,219,136,'#be8652',true)
    }
    g.restore()
  }
}
export function cafePanel(s,x,z,w,h,n,reverse=false){
  const {q,k}=s,d=reverse?-w/2:w/2
  const u=(n%4)*256,v=Math.floor(n/4)*256
  const uv=(a,b)=>[(u+3+a*250)/1024,1-(v+3+b*250)/1024]
  const pts=[q(x-d,z,h[0]),q(x+d,z,h[0]),q(x+d,z,h[1]),q(x-d,z,h[1])]
  const coords=[uv(0,1),uv(1,1),uv(1,0),uv(0,0)]
  const sheet=k.art.illustration(key,1024,1024,g=>art(g,k.art.prints))
  sheet(pts,0xffffff,coords)
}

// The anniversary posters are visible from the arcade in panorama 54.
// View 55 looks out through this same row of windows. Model perforated
// window film, with two different sides sharing the original atlas.
export function windowFilm(s,x,z,w,h,n){
  const {q,k:{art:a}}=s,d=w/2
  const front='A Cup of Tea · street posters',back='A Cup of Tea · see-through backing'
  if(!a.mats.has(front)){
    a.illustration(key,1024,1024,g=>art(g,a.prints))
    const m=a.mats.get(key).clone()
    m.side=FrontSide;m.name=front
    a.mats.set(front,m)
    const r=m.clone()
    Object.assign(r,{name:back,transparent:true,opacity:.132,depthWrite:false,alphaTest:0})
    a.mats.set(back,r)
  }
  const pts=[q(x-d,z,h[0]),q(x+d,z,h[0]),q(x+d,z,h[1]),q(x-d,z,h[1])]
  const u=(n%4)*256,v=Math.floor(n/4)*256
  const uv=(a,b)=>[(u+3+a*250)/1024,1-(v+3+b*250)/1024]
  const coords=[uv(0,1),uv(1,1),uv(1,0),uv(0,0)]
  a.illustration(front,1024,1024,art)(pts,0xffffff,coords)
  a.put(back,pts,coords,0xffffff,[[0,2,1],[0,3,2]],false)
}

// An albedo variation for the short rear wall. A few sharp patches of
// warm light sit inside one cell of the much coarser campus light field.
export function menuWall(s){
  const {k,q}=s
  const l=-3.616,r=.2,z=-2.024
  const m='Symposium · brickwork under menu spots'
  function draw(g){
    const W=1024,H=288
    g.fillStyle='#dac1a5';g.fillRect(0,0,W,H)
    for(let i=0;i<13;i++){
      for(let j=-1;j<15;j++){
        const x=(j+.5*(i%2))*76,y=i*22.5
        g.fillStyle=['#904229','#8d3823','#af5033','#702c19','#9e3c25','#8f4024'][Math.abs(i*47+j*23+i*j*17)%6]
        g.fillRect(x,y,74,20)
        g.fillStyle='#4c0d0c44';g.fillRect(x,y,74,2)
      }
    }
    for(let i=0;i<8;i++){
      const x=174+i*126.9
      g.save();g.translate(x,64);g.scale(1,1.3)
      const a=g.createRadialGradient(0,0,1,0,0,87)
      for(const [u,t] of [[0,'#fffde4'],[.18,'#ffeaafec'],[.54,'#ffb66776'],[1,'#ee863000']])a.addColorStop(u,t)
      g.fillStyle=a;g.fillRect(-88,-88,176,176)
      g.restore()
    }
  }
  k.art.illustration(m,1024,288,draw)([q(l,z,1.883),q(r,z,1.883),q(r,z,2.91),q(l,z,2.91)])
}
