// Open a calibrated view, switch directions, and compare a local image.
// The only network requests should be for our map. Test input is an
// existing render of the campus. Do not send a user's photos anywhere.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage({viewport:{width:1376,height:836},reducedMotion:'reduce'})
    const errors=[],external=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',req=>{
      const url=new URL(req.url())
      if(url.protocol.startsWith('http')&&url.origin!==new URL(root).origin)external.push(req.url())
    })
    await p.goto(root+'#nanyang/compare/2',{waitUntil:'commit',timeout:55000})
    await p.waitForSelector('#comparison[open]',{timeout:90000})
    assert.match(await p.getAttribute('#sourcePhoto','href'),/86404086\/imgs\/mobile_b.jpg$/)
    const count=await p.evaluate(async()=>{
      const {cards}=await import('./src/reference-cards.js')
      const {readView}=await import('./src/reference-panel.js')
      const {views}=await import('./src/views.js')
      for(const [id,card] of cards){
        const {tab}=readView('#'+id+'/compare')
        if(!Object.hasOwn(views,id)||tab!==card.side)throw Error('Bad link '+id)
        const faces=card.shots.filter(s=>!s.photo)
        if(card.eye&&(!card.eye.every(Number.isFinite)||faces.length<4||faces.length>6))throw Error('Bad photo pose '+id)
        for(const {photo} of card.shots)if(photo&&(!(photo.aspect>0&&photo.fov>0&&photo.fov<155)||
          photo.eye.length!==6||!photo.eye.every(Number.isFinite)))throw Error('Bad lens '+id)
        for(const [j,{url}] of card.shots.entries()){
          if(!url.startsWith('https://')||readView('#'+id+'/compare/'+j).tab!==j)throw Error('Bad photo '+url)
        }
      }
      return cards.size
    })
    const selected=()=>p.locator('#referenceTabs button[aria-pressed=true]').textContent()
    // A shifted view of the atrium must keep vertical lines straight,
    // and must not change the source label on the next cube reference.
    await p.evaluate(()=>location.hash='cx2lobby/compare/0')
    await p.waitForFunction(()=>document.querySelector('#sourcePhoto').href.startsWith('https://oss.gooood.cn/'))
    assert.equal(await selected(),'挑空门厅')
    assert.equal((await p.textContent('#sourcePhoto')).trim(),'查看建筑实拍')
    assert.ok(Math.abs(await p.locator('#referenceCanvas').evaluate(c=>c.width/c.height)-1.5)<.004)
    const scenes=[
      ['adexit',40416495,6],['ad201',82486935,6],
      ['cx2102',81098640,6],['cx2203',81098623,6],['cx2101',81098621,6],['cx2401',81098622,6],
      ['siback',25301777,6],['siauditorium',81098624,6],['siconcert',81098625,6],
      ['agdrive',69983774,6],['eastgate',70040611,6],
      ['egcourt',70040618,6],['conference',70040621,6],
      ['halldoor',70040623,6],['cx2arch',70040622,6],['cx2corner',70040612,6],
      ['lestelle',82486934,6],
      ['liwenexam',82486932,6],
      ['lakeview',81098626,6],
      ['lofty',86404083,6],
      ['capsule',82486957,6],['blackbox',82486956,6],
      ['salon',82486940,6],['bookring',82703767,6],['printshop',82486952,6],
      ['giftshop',25308214,6],['giftshirts',25308216,6],['citic',25181826,6],
      ['lgdesk',82486943,6],['lcpatio',82486944,6],['familymart',82486942,6],
      ['shawbooks',25310387,6],['shawgroup',25310394,6],['shawfit',25310386,6],['shawpool',25310389,6],['shawdeskbed',25310383,6],
      ['shawletter',70011958,6],['shawwest',70008343,6],['shawstacks',25310398,6],
      ['shawclock',70040609,6],['lowercircle',70009398,6],['shaweast',70040608,6],['ra',70215343,6],
      ['lawnpier',70007953,6],
      ['shawfront',25310393,6],['shawdance',25181844,6],['shawband',25310400,6],
      ['shawseats',82486953,6],['shslot',82486954,6],
      ['lingfit',82486947,6],
      ['duanb211',86404081,6],['duanc101',86404079,6],['duanc102',86404077,6],['duanc103',92721288,6],
      ['duanagates',86404082,6],['duanccooler',86404080,6],['duanvisitor',92721581,6],['duana103',92721619,6],
      ['minervac105',81098632,6],['minervac104',81098633,6],['minervaretreat',81098634,6],['mmclinic',92540952,6],
      ['basketball',69984547,5,'frbld'],['courtacross',69984548,5,'frbld'],['pgym',25425763,6],['lawcold',92540951,6],['atm',25428991,6],
      ['mcstudy',25412232,6],['mc207',25412236,6],['mc208',25412234,7,'frbludp'],['mc211',25188717,6],['mc209',25188719,6],['mc210',25188725,6],
      ['mb212',25412245,6],['mb213',25412243,6],['mb214',25412237,6],['mb216',25412238,6],['mb218window',25412250,6],['mbguest',25412248,6],['mb219',25412241,6],
      ['ma106desk',25412244,7,'frbludp'],['ma107',25412246,7,'frbludp'],['ma109case',25412233,6],['ma113',25412249,6],['ma114steps',25412240,6],['ma110',25412239,6],['ma111',25412247,6],
      ['hc207',25434147,6],['hc721',25434148,6],['hc803',25434149,6],
      ['hd206',25434152,7,'frbludp'],['hd207',25434151,7,'frbludp'],['hd208',25434150,7,'frbludp'],
      ['hb203',25433005,7,'frbludp'],['hb204',25433009,7,'frbludp'],['hb205',33712847,7,'frbludp'],['hb206',25434146,6],['hb207',25433007,7,'frbludp'],
      ['ha105',25193744,6],['ha105red',33712846,7,'frbludp'],['ha107',25433006,8,'frbludpp'],['ha110',25433010,7,'frbludp'],
      ['harmonia',69984513,10,'frbludpppp'],['harmoniac',25193762,6],
      ['lingwalls',69984768,9,'frbludppp'],['lingroad',69984776,10,'frbludpppp'],
      ['qinside',82486946,6],['laundry',82486948,7,'frbludp'],
      ['duanwest',92721018,5],['staffroad',69984681],['duanball',92721431,6],
      ['minervasouth',69984772,8,'frbludpp'],['fifthdoor',69984773,6],['northstair',69984774,6],['northmarket',82486945,6],
      ['dilic206',25428992],['dilic222',25428997],['dilic203',25428999],['dilic202',25428990],['dilic224',25428996],['dilic214',25429003],['dilic215',25428993],
      ['dilib221',25426759],['dilib223',25426765],['dilib203',25426763],['dilib226',25428998],['dilib225',25429004],['dilib216',25429000],['dilib207',25429002],['dilib211',25428989],['dilibseminar',25428995],['dilib213',25429001],
      ['b108score',25426758],['dilib107',25426760],['dilib102',25426756],['dilib106',25426757],['dilib105',25426766],
      ['dilia101',25426762,6],['dilia103',25426764],['dilia105',25426754],['dilia106',25426753],['dilia109',25426755],['dilia110',25426761],
      ['collegering',69984769,5,'frbld'],
      ['cide',25310401],['cidesteps',25310680],
      ['startairclock',92540876,5,'frbld'],['towert',70040607,6],['zhixin',70003414,6],['timber',70357705,6],['leTian',70357704,6],['gym',70011956,6],
      ['oldgate',69983125,6],['daoyuan',70003500,6],
      ['stationair',92540879,5,'frbld'],['collegeair',92540878,5,'frbld'],
      ['axiscross',92540875,5,'frbld'],['basket',70008852,6],['admintea',70040625,5,'frbld'],
      ['adminmosaic',70040613,6],['libraryroad',70040614],['libcorner',70010815],['lawnwest',70010816],
      ['muralsteps',70009400],['moonwalk',70009401],['lotus',70009397,5,'frbld'],['columnverse',70040610],
      ['coffee',82486955,6],['tea',70006043,6],['acregister',33712839,6],['rawalk',70006042,6],['espresso',33712834,6],['starbucks',70009399,6],
      ['libone',25181873],['libforumhall',25181872],['libstair',25322348],['libref',25322342],
      ['sunroom',25181865],['libthree',25322347],['libbridge',25322351],['giftbooks',25181868],
      ['libstacks',25406300],['libfive',25322350],['libcomputer',25322340],
      ['canteen',70008552,5],['scdrinks',86404084,6],['youranjulin',86404085,6],['studentlanding',70011957,5],['shxstalls',82486939,6],['uppergate',69983711],['minervaroad',69984771],['diliblue',69984401,11,'frbludppppp'],['musecourt',69984403,6],['bluetennis',69984549],['musefood',33712848,6],['muserice',82486950,6],['gate',69984247],['gateinside',69984246],['nanyang',86404086,7,'frbludp'],['diliburger',82486949,6],['diligentiatea',92540950,5]]
    // Require every calibrated scene to be driven below. A new camera
    // may have multiple shortcuts, but only one set of photo directions.
    const configured=await p.evaluate(async()=>{
      const {cards}=await import('./src/reference-cards.js')
      const ids=new Set()
      for(const card of cards.values())if(card.eye){
        const ref=Number(card.shots[0].url.match(/\/(\d+)\/imgs\/mobile_/)[1])
        ids.add(ref)
      }
      return [...ids]
    })
    assert.deepEqual(scenes.map(([,scene])=>scene).sort(),configured.sort())
    const angles=scenes.reduce((total,[,,length=4])=>total+length,1)
    for(const [name,scene,length=4,faces='frblud'] of scenes){
      await p.evaluate(id=>location.hash=id+'/compare/0',name)
      await p.waitForFunction(n=>document.querySelector('#sourcePhoto').href.includes('/'+n+'/imgs/mobile_f.'),scene)
      assert.equal((await p.textContent('#sourcePhoto')).trim(),'查看校方原图')
      const frames=new Set()
      assert.equal(await p.locator('#referenceTabs button').count(),length)
      for(let j=0;j<length;j++){
        await p.locator('#referenceTabs button').nth(j).click()
        const src=await p.getAttribute('#sourcePhoto','href')
        if(faces[j]==='p'){
          const aspect=await p.locator('#referenceCanvas').evaluate(c=>c.width/c.height)
          if(scene===25412234){
            assert.ok(src.startsWith('https://muse.cuhk.edu.cn/sites/'))
            assert.ok(src.split('?')[0].endsWith('/2020-04/image064.jpg'))
            assert.ok(Math.abs(aspect-653/436)<.004)
            assert.equal(await selected(),'钢琴房旧照')
          }else if([25412244,25412246].includes(scene)){
            const painting=scene===25412244
            assert.ok(src.startsWith('https://muse.cuhk.edu.cn/sites/'))
            assert.ok(src.split('?')[0].endsWith(painting?'image058.jpg':'image046.jpg'))
            assert.ok(Math.abs(aspect-(painting?703/527:773/580))<.004)
            assert.equal(await selected(),painting?'绘画室旧照':'书法室旧照')
          }else if(scene===82486948){
            assert.ok(decodeURIComponent(src).endsWith('/inline-images/美家洁洗衣.jpg'))
            assert.ok(Math.abs(aspect-1269/714)<.004)
            assert.equal(await selected(),'门外斜拍')
          }else if([25434152,25434151,25434150].includes(scene)){
            const [slug,label,ratio]={
              25434152:['4.02鐓х墖锛堝凡鍘嬬缉锛_LEE_1967.jpg','地面机位',5568/3070],
              25434151:['4.02鐓х墖锛堝凡鍘嬬缉锛_LEE_1971.jpg','排练布置',5465/3643],
              25434150:['4.02鐓х墖锛堝凡鍘嬬缉锛_LEE_2026.jpg','露出琴键',5568/3712]
            }[scene]
            assert.ok(src.startsWith('https://harmonia.cuhk.edu.cn/sites/'))
            assert.ok(decodeURIComponent(src).split('?')[0].endsWith(slug))
            assert.equal(await selected(),label)
            assert.ok(Math.abs(aspect-ratio)<.004)
          }else if([25433005,25433009,33712847,25433007].includes(scene)){
            const [slug,label,ratio]={
              25433009:['_KIT9003-HDR.jpg','海景与钟',3987/2521],
              33712847:['4.02鐓х墖锛堝凡鍘嬬缉锛_LEE_1867.jpg','藤桌',5500/3643],
              25433005:['_KIT8955-HDRcai.jpg','杆架与墙画',7984/4197],
              25433007:['_KIT8991-HDR_0.jpg','窗边球桌',7098/3943]
            }[scene]
            assert.ok(src.startsWith('https://harmonia.cuhk.edu.cn/sites/'))
            assert.ok(decodeURIComponent(src).split('?')[0].endsWith(slug))
            assert.equal(await selected(),label)
            assert.ok(Math.abs(aspect-ratio)<.004)
          }else if([33712846,25433006,25433010].includes(scene)){
            const [slug,label,ratio]=[
              ['4.02鐓х墖锛堝凡鍘嬬缉锛_LEE_1748.jpg','杂志柜',5254/3503],
              ['_KIT8925-HDR.jpg','窗角沙发',7857/3496],
              ['_KIT8940-HDR_3.jpg','电视方向',7518/3669],
              ['_KIT9021-HDR_1.jpg','画室长桌',8047/3991]
            ][scene===33712846?0:scene===25433010?3:j-5]
            assert.ok(src.startsWith('https://harmonia.cuhk.edu.cn/sites/'))
            assert.ok(decodeURIComponent(src).split('?')[0].endsWith(slug))
            assert.equal(await selected(),label)
            assert.ok(Math.abs(aspect-ratio)<.004)
          }else if(scene===69984401){
            const [slug,tab,ratio]=[
              ['dsc01672.jpg','门楼近景',4000/2667],
              ['ds103591.jpg','立字旁',2667/4000],
              ['ds103565.jpg','盾徽特写',2667/4000],
              ['dsc01671.jpg','仰看门廊',4000/2667],['image038.jpg','北广场',3793/2896]
            ][j-6]
            assert.ok(src.startsWith('https://muse.cuhk.edu.cn/sites/default/files/'))
            assert.ok(decodeURIComponent(src).split('?')[0].endsWith(slug))
            assert.equal(await selected(),tab)
            assert.ok(Math.abs(aspect-ratio)<.004)
          }else if(scene===69984513){
            const [slug,tab,ratio]=[['68bb982161bbf.png','迎新指引',770/552],['IMG_5549.jpg','蓝黄立字',4879/3253],['运动角3.jpg','运动角',4/3],
              ['公告栏.jpg','鸥鸥公告栏',3696/2448]][j-6]
            assert.ok(src.startsWith('https://harmonia.cuhk.edu.cn/sites/default/files/'))
            assert.ok(decodeURIComponent(src).split('?')[0].endsWith(slug))
            assert.equal(await selected(),tab)
            assert.ok(Math.abs(aspect-ratio)<.004)
            // Sample just the lettering or the sports floor. A nonempty
            // frame alone cannot detect a period prop merged into a batch.
            if(j===7||j===8){
              const fraction=await p.locator('#referenceCanvas').evaluate((c,j)=>{
                const [x,y,w,h]=j===7?[.065,.58,.795,.24]:[.25,.737,.469,.151]
                const d=c.getContext('2d').getImageData(x*c.width,y*c.height,w*c.width,h*c.height).data
                let blue=0,yellow=0,green=0
                for(let i=0;i<d.length;i+=4){
                  const r=d[i],g=d[i+1],b=d[i+2]
                  if(b>g+27&&b>r+39)blue++
                  if(r>b+61&&g>b+28)yellow++
                  if(g>r+15&&b<g+10)green++
                }
                return [blue,yellow,green].map(x=>x*4/d.length)
              },j)
              const [blue,yellow,green]=fraction
              assert.ok(j===7?blue>.136&&yellow>.112:green>.097&&blue<.04,'Earlier Harmonia finishes '+fraction)
            }
          }else if(scene===69984768||scene===69984776){
            assert.ok(src.startsWith('https://ling.cuhk.edu.cn/sites/default/files/inline-images/'))
            const pic=scene===69984776?[
              ['6_2.jpg','C 栋停车区'],['DSC04786.jpg','彩色立字'],['DSC04881.JPG','镜面水池'],
              ['DJI_20241218104947_0120_D.JPG','外墙装饰']][j-6]:[
              ['DSC00352-已增强-NR.jpg','道扬门'],['DSC00344-已增强-NR.jpg','回看草坪'],
              ['DSC00360-已增强-NR.jpg','林意廊']][j-6]
            assert.ok(decodeURIComponent(src).endsWith(pic[0]))
            assert.equal(await selected(),pic[1])
            assert.ok(Math.abs(aspect-(scene===69984768||j===6?4240/2832:j===9?4/3:1.5))<.004)
          }else if(scene===69984772){
            assert.match(src,/^https:\/\/minerva\.cuhk\.edu\.cn\/sites\/default\/files\/inline-images\//)
            assert.ok(src.endsWith(j===6?'DSC00499.jpg':'DSC00533.jpg'))
            assert.ok(Math.abs(aspect-(j===6?1.5:2048/1365))<.004)
            assert.equal(await selected(),j===6?'雕塑侧面':'拼色院名')
          }else{
            assert.match(src,/www\.cuhk\.edu\.cn\/sites\/default\/files\/.+2026-08\//)
            assert.ok(Math.abs(aspect-3887/2812)<.004)
            assert.equal(await selected(),'后排实拍')
          }
        }else assert.ok(src.endsWith('/'+scene+'/imgs/mobile_'+faces[j]+'.jpg'))
        assert.ok(p.url().endsWith('#'+name+'/compare/'+j))
        const sample=await p.evaluate(()=>{
          const c=document.createElement('canvas'),g=c.getContext('2d')
          c.width=c.height=32
          g.drawImage(document.getElementById('referenceCanvas'),0,0,32,32)
          const data=g.getImageData(0,0,32,32).data
          if(new Set(data).size<30)throw Error('Empty model projection at '+location.hash)
          return c.toDataURL()
        })
        frames.add(sample)
      }
      assert.equal(frames.size,length)
    }
    await p.setInputFiles('#photoFile',path.resolve(__dirname,'../media/wind-photo.jpg'))
    await p.waitForSelector('#comparisonOverlay:visible')
    await p.locator('#division').focus()
    await p.keyboard.press('ArrowRight')
    assert.equal(await p.inputValue('#division'),'51')
    await p.keyboard.press('Escape')
    await p.waitForFunction(()=>!document.querySelector('dialog[open]')&&!location.hash.includes('/compare'))
    assert.equal(await p.getAttribute('#localPhoto','src'),null)
    assert.equal(await p.inputValue('#photoFile'),'')
    await p.keyboard.press('r')
    await p.waitForSelector('#comparison[open]')
    assert.equal(await selected(),'玻璃门')
    for(const [width,height] of [[1440,900],[850,622],[720,380],[390,844],[320,600]]){
      await p.setViewportSize({width,height})
      const spill=await p.evaluate(()=>{
        const box=id=>document.getElementById(id).getBoundingClientRect()
        const modal=document.querySelector('dialog[open]'),r=box('reference'),d=box('destinations')
        if(d.width&&r.right>d.x&&r.bottom>d.y-1)return 'Thumbnails overlap controls'
        if(r.right>innerWidth||modal.scrollWidth>modal.clientWidth+1)return 'Overflow'
        return null
      })
      assert.equal(spill,null,width+' × '+height+' '+spill)
    }
    await p.locator('#comparison .close').click()
    await p.evaluate(()=>location.hash='minervalift/compare')
    await p.waitForFunction(()=>document.querySelector('#comparison[open]:not(.square)'))
    assert.match(await p.getAttribute('#sourcePhoto','href'),/69984774/)
    await p.evaluate(()=>location.hash='home')
    await p.waitForSelector('body[data-view="home"]:not(:has(dialog[open]))')
    assert.deepEqual(errors,[])
    assert.deepEqual(external,[])
    console.log(count+' linked views, '+angles+' calibrated angles, local comparison, keyboard, sharing and layout passed')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
