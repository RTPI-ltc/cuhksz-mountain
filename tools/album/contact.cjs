// Render the printable index from the same offline camera data as the album.
const {chromium}=require('playwright')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const album=pathToFileURL(path.resolve(process.argv[2]||'campus-album.html')).href
const out=process.argv[3]||'campus-contact.jpg'
const spreads=[
  ['校园全貌','神仙岭、下园中轴和学勤书院入口',[
    ['home','山谷里的三片校园'],['axisplan','中央大道与行政楼'],['gate','学勤书院牌坊'],['signlondon','世界路牌 · 伦敦与巴黎']]],
  ['太清凉茶','从快递柜一侧走向来恩 C 栋一楼',[
    ['teastart','从柜机过街'],['tealane','沿停车位走到来恩'],['diligentiatea','店门朝向书院站一侧'],['teabar','绕过座位区到柜台']]],
  ['麦当劳与乐凯撒','从学勤 B 栋右侧乘同一部电梯下到 LG',[
    ['dilibdoor','B 栋右侧入口'],['diligentiafood','乘电梯到下首层'],['diliburger','麦当劳的取餐桌'],['dilipizza','共用餐区另一侧的乐凯撒']]],
  ['东南西北风','先到厚含 B3，再乘电梯上两层到 B1',[
    ['minervadoor','书院站接厚含 B3'],['minervalift','在电梯里选择 B1'],['minervawayout','出电梯后步行经过下沉广场'],['nanyang','进入餐厅找南洋小筑']]],
  ['学一与学二','学生中心一楼悠然居，二楼尚荷轩',[
    ['canteen','学一门口与黄砖连廊'],['studentsteps','广场旁的楼梯与入口'],['studentlanding','学二楼梯平台'],['shxrice','老长沙盖码饭取餐口']]]
]
;(async()=>{
  const b=await chromium.launch({channel:'chrome'})
  try{
    const p=await b.newPage({offline:true,viewport:{width:1700,height:900},deviceScaleFactor:1.25})
    await p.goto(album)
    await p.addStyleTag({content:`
      body{width:100%;margin:0;padding:44px 48px 29px}
      header,main,footer{display:block;width:100%;max-width:none}
      header{height:auto;display:flex;align-items:baseline;justify-content:space-between;border-bottom:2px solid var(--ink);padding:0 0 24px}
      header b{font:700 42px var(--serif);letter-spacing:1px}header span{font-size:21px;letter-spacing:1px;color:#486658}
      h2{margin:29px 0 16px;font-size:29px;display:flex;align-items:baseline;gap:18px}
      h2 em{font:18px Menlo,monospace;color:#a2552b}
      h2 span{font-size:20px;color:var(--quiet);font-weight:450}
      article{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
      figure{margin:0;min-width:0}figure img{aspect-ratio:1.6;width:100%;border-radius:6px;display:block;object-fit:cover}
      figcaption{font-size:19px;padding-top:9px}
      footer{margin-top:35px;padding:20px 0 0;font-size:16px;display:flex;justify-content:space-between}
    `})
    await p.evaluate(async spreads=>{
      const images=spreads.map(([title,subtitle,row])=>[title,subtitle,row.map(([key,label])=>[src(key),label])])
      const head=create('header'),content=create('main'),bottom=create('footer')
      head.append(create('b','神仙岭下　·　香港中文大学（深圳）'),create('span','校园三维模型　 /　 实机图集'))
      for(const [n,[title,subtitle,items]] of images.entries()){
        const h=create('h2'),row=create('article')
        h.append(create('em',pad(n+1)),title,create('span',subtitle))
        content.append(h,row)
        for(const [photo,label] of items){
          const figure=create('figure'),img=create('img')
          img.src=photo
          figure.append(img,create('figcaption',label))
          row.append(figure)
        }
      }
      bottom.append(create('div','非官方校园模型　·　依据公开全景与现场反馈近似重建　·　请勿用于实际导航'),create('div','RTPI-ltc　/　© OpenStreetMap contributors　·　Copernicus DEM'))
      document.body.replaceChildren(head,content,bottom)
      await Promise.all([...document.images].map(img=>img.decode()))
      await document.fonts.ready
    },spreads)
    await p.screenshot({path:out,type:'jpeg',quality:94,fullPage:true})
    console.log(out)
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
