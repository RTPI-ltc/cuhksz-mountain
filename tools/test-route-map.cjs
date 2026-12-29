// Exercise the real cut planes and links in the shipping Chrome renderer.
// No real-world imagery is requested while inspecting a virtual route.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const out=process.env.ROUTE_SHEETS
if(out)fs.mkdirSync(out,{recursive:true})
const {chromium}=require('playwright')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const url=root+(root.includes('?')?'&':'?')+'benchmark'
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage({viewport:{width:1360,height:900},reducedMotion:'reduce',hasTouch:true})
    const errors=[],photos=[],clips=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',r=>{
      if(r.url().includes('campusvr.cuhk.edu.cn'))photos.push(r.url())
      if(r.url().includes('upper-walk.mp4'))clips.push(r.url())
    })
    await p.goto(url+'#stationwind/walk/wind/map/3',{waitUntil:'commit'})
    const ready=()=>p.waitForSelector('#routeMap[open]',{timeout:90000})
    const tab=()=>p.locator('#mapPages button[aria-pressed=true]').textContent()
    const sheet=()=>p.locator('#mapPicture').evaluate(c=>{
      const g=c.getContext('2d')
      const {data}=g.getImageData(0,0,c.width,c.height)
      let gold=0,blue=0,dark=0,bright=0
      for(let i=0;i<data.length;i+=16){
        const r=data[i],g=data[i+1],b=data[i+2]
        if(r>250&&g>195&&g<216&&b>92&&b<112)gold++
        if(r<12&&g>115&&g<127&&b>213)blue++
        if(g<103)dark++
        if(g>193)bright++
      }
      return {gold,blue,dark,bright,w:c.width,hash:location.hash,
        summary:document.getElementById('floorSummary').textContent}
    })
    await ready()
    assert.equal(await tab(),'广场 B1')
    assert.equal(await p.locator('#mapSource').getAttribute('href'),'#winddoors/compare/0')
    const stop=await sheet()
    assert.equal(stop.blue,0,'Position on B3 must not appear on B1')
    assert.deepEqual(clips,[],'Opening a map should not request video')
    await p.click('#mapClip')
    async function atCue(cue,i){
      await p.waitForFunction(t=>{
        const v=document.querySelector('#walkFilm video')
        return !v.paused&&!v.seeking&&v.readyState>=2&&v.currentTime>t+.01&&v.currentTime<t+3
      },cue,{timeout:90000})
      assert.equal(await p.getAttribute('#walkChapters button:nth-child('+i+')','aria-pressed'),'true')
    }
    await atCue(100.04,3)
    await p.keyboard.press('m')
    await p.keyboard.press('ArrowLeft')
    assert.equal(await p.isVisible('#walkFilm'),true)
    await p.tap('#walkChapters button:nth-child(2)')
    await atCue(23.31,2)
    await p.click('#walkChapters button:first-child')
    await atCue(0,1)
    await p.keyboard.press('Escape')
    await p.waitForSelector('#walkFilm',{state:'hidden'})
    assert.ok(await p.locator('#walkFilm video').evaluate(v=>v.paused))
    assert.equal(await tab(),'广场 B1')
    assert.equal(p.url().split('#')[1],'stationwind/walk/wind/map/3')
    await p.keyboard.press('ArrowLeft')
    assert.equal(await tab(),'厚含 B3')
    await p.click('#mapLocation')
    assert.equal(await tab(),'全程')
    assert.equal(await p.getAttribute('#mapSource','href'),'#stationair/compare/4')
    assert.ok((await sheet()).blue>25)
    const snapshot=()=>p.evaluate(()=>[walking.position.x,walking.position.y,walking.position.z,walking.position.yaw,walking.route.at,window.drawCount])
    await p.keyboard.press('Escape')
    assert.equal(await p.isVisible('#routeMap'),false)
    assert.ok(p.url().endsWith('#stationwind/walk/wind'))
    await p.keyboard.press('g')
    await p.waitForFunction(()=>walking.route.at>1)
    await p.keyboard.press('m')
    const pos=await snapshot()
    await p.keyboard.down('w')
    await p.waitForTimeout(460)
    await p.keyboard.up('w')
    assert.deepEqual(await snapshot(),pos,'Opening a sheet should freeze the scene')
    await p.keyboard.press('m')
    await p.waitForFunction(at=>walking.route.at>at+.4,pos[4])
    await p.keyboard.press('g')
    await p.tap('#mapTrail')
    await ready()
    assert.equal(await tab(),'过街')
    const idle=await snapshot()
    await p.tap('#resumeWalk')
    await p.waitForTimeout(210)
    assert.deepEqual((await snapshot()).slice(0,-1),idle.slice(0,-1))
    const routes=await p.evaluate(async()=>{
      const {routes}=await import('./src/walk-routes.js')
      return routes.map(r=>[r.view,r.key])
    })
    const saved=[]
    let checks=0,links=0,clipsShown=0,records=0
    const floors={}
    for(const [view,key] of routes){
      const hash='#'+view+'/walk/'+key+'/map/0'
      await p.evaluate(hash=>location.hash=hash,hash)
      await p.waitForFunction(key=>window.walking.plan?.spec.key===key&&document.getElementById('routeMap').open,key)
      const count=await p.locator('#mapPages button').count()
      floors[key]=await p.evaluate(()=>{
        const {branch,counter}=walking.plan
        return {codes:branch.stages.map(s=>s.code),stops:branch.stages.map(s=>s.points),counter}
      })
      const source=await p.evaluate(async()=>{
        const {mapSheets}=await import('./src/map-sheets.js')
        const {cards}=await import('./src/reference-cards.js')
        const pages=mapSheets(walking.plan)
        let previous=0
        for(const page of pages.slice(1)){
          if(!Number.isFinite(page.distance)||page.distance<=0||page.a-previous>.02)throw Error('Gap at '+page.name)
          for(const [stop,point] of [[page.begin,page.paths[0][0]],[page.end,page.paths[0].at(-1)]]){
            if(Number.isInteger(stop))continue
            const hitsDoor=walking.plan.thresholds.some(({p,angle,width})=>{
              const [x,y,z]=point.map((v,i)=>v-p[i]),c=Math.cos(angle),s=Math.sin(angle)
              return Math.abs(y)<.35&&Math.abs(x*c+z*s)<=width/2&&Math.abs(z*c-x*s)<.001
            })
            if(!hitsDoor)throw Error('Marker off the door on '+page.name)
          }
          previous=page.b
        }
        if(previous!==pages[0].distance)throw Error('Shortened route')
        const {counter,spec}=walking.plan
        if(counter&&spec.key!=='cup'&&(pages[0].target!==counter||pages.at(-1).target!==counter))
          throw Error('A counter label moved away from the counter')
        for(const page of pages){
          if(page.source&&!cards.has(page.source))throw Error('Missing reference '+page.source)
        }
        return pages.map(page=>page.source||null)
      })
      assert.equal(source.length,count)
      for(let i=0;i<count;i++){
        await p.locator('#mapPages button').nth(i).click()
        const info=await sheet()
        assert.ok(info.hash===hash.slice(0,-1)+i&&info.w>=800,info.hash)
        assert.ok(info.gold>150&&info.dark>110&&info.bright>200,key+' '+JSON.stringify(info))
        const show=['parceltea','burger','pizza','wind'].includes(key)||(key==='tea'&&i>=2)
        assert.equal(await p.isVisible('#mapClip'),show,key+' '+i)
        if(show)clipsShown++
        const record=await p.getAttribute('#mapRecord','href')
        if(!['lockers','pavilion','portrait','pond','librarylawn','shawpromenade'].includes(key)){
          assert.ok(record,key+' sheet '+i+' has no source')
          const link=new URL(record)
          if(key.startsWith('ad')&&link.hostname==='med.cuhk.edu.cn'){
            assert.equal(await p.textContent('#mapRecord span'),'校方会场信息')
            assert.equal(link.pathname,'/en/joint-med-symposium/register')
            assert.match(decodeURIComponent(link.hash),/西翼201冼为坚/)
          }else if(key.startsWith('cx2')&&link.hostname==='www.gooood.cn'){
            assert.equal(await p.textContent('#mapRecord span'),'建筑平面图')
            assert.ok(decodeURIComponent(link.hash).includes('礼堂与会议中心1F平面'))
            assert.equal(link.origin+link.pathname,'https://www.gooood.cn/the-chinese-university-of-hong-kong-shenzhen-phase-ii-by-wang-weijen-architecture.htm')
          }else assert.ok(['www.cuhk.edu.cn','itso.cuhk.edu.cn','minerva.cuhk.edu.cn','career.cuhk.edu.cn','osa.cuhk.edu.cn','diligentia.cuhk.edu.cn','ling.cuhk.edu.cn','harmonia.cuhk.edu.cn','muse.cuhk.edu.cn','duanfamily.cuhk.edu.cn','peu.cuhk.edu.cn','shaw.cuhk.edu.cn','uac.cuhk.edu.cn'].includes(link.hostname))
          if(key==='atm'){
            assert.equal(link.hostname,'osa.cuhk.edu.cn')
            assert.match(decodeURIComponent(link.pathname),/2023新生手册.*\.pdf$/)
            assert.equal(link.hash,'#page=28')
          }else if(/^hc2/.test(key)&&key!=='hc207'){
            assert.equal(link.hostname,'harmonia.cuhk.edu.cn')
            assert.match(decodeURIComponent(link.pathname),/祥波书院入住手册.*\.pdf$/)
            assert.equal(link.hash,'#page=15')
          }else assert.match(link.hash,/^#:~:text=./)
          if(['hallniche','hallpair','hallfood','halldim'].includes(key)){
            const food=['hallfood','halldim'].includes(key)
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/'+(food?'page/181':'article/9569'))
            assert.deepEqual(floors[key].codes,[food?'2F–1F':'礼堂层'])
          }
          if(['cx2arch','cx2door','swanroof','swancourt','cx2lane','cx2ramp','cx2tree','cx2boom','cx2bars'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/event/20361')
            assert.deepEqual(floors[key].codes,[['cx2ramp','cx2tree','cx2boom','cx2bars'].includes(key)?'后街':key==='cx2arch'?'礼堂层':'平台'])
          }
          if(['lemenu','lebronze','lestair','lestelle','leinner','lewine'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/181')
            assert.ok(decodeURIComponent(link.hash).includes('星想'))
            assert.deepEqual(floors[key].codes,[['lemenu','lebronze','lestair'].includes(key)?'临街–下首层':'下首层'])
          }
          if(['liwenexam','liwenfold','liwenrow','liweneast','liwencircle','liwenbooth','liwenrail','liwenbridge'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/article/9569')
            assert.ok(decodeURIComponent(link.hash).includes('礼文堂'))
            assert.deepEqual(floors[key].codes,[['liwencircle','liwenbooth','liwenrail','liwenbridge'].includes(key)?'礼堂–看台':'礼堂'])
          }
          if(['lakeview','dumpling','hongli','shunde','huainan','braised','yogurt','wharch','whhouses','wheast','lakeglass'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/181')
            assert.ok(decodeURIComponent(link.hash).includes('望湖楼'))
            assert.deepEqual(floors[key].codes,[['wharch','whhouses','wheast','lakeglass'].includes(key)?'1F':'2F–1F'])
          }
          if(['loftybar','lofty','lxwater','loftysuite'].includes(key)){
            const suite=key==='loftysuite'
            assert.equal(link.origin+link.pathname,suite?'https://shaw.cuhk.edu.cn/event/1500':'https://www.cuhk.edu.cn/zh-hans/page/181')
            assert.ok(decodeURIComponent(link.hash).includes('骊轩'))
            assert.deepEqual(floors[key].codes,[key==='loftybar'?'2F–1F':'1F'])
          }
          if(['capsule','tslift','tsdiner','tsreturn','blackbox','tscontrol','tswall'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://uac.cuhk.edu.cn/page/349')
            assert.ok(decodeURIComponent(link.hash).includes('时空胶囊黑匣子剧场'))
            assert.deepEqual(floors[key].codes,['1F'])
          }
          const retail={salonseat:'三把椅子理发店',placelounge:'三把椅子理发店',bookring:'内山书店',bookside:'内山书店',
            bookcoffee:'内山书店',bookrow:'内山书店',printshop:'文印店',gbcdesk:'文印店',gbcphoto:'文印店',gbcreturn:'文印店',
            focustill:'中兴眼镜',fmway:'全家便利店',familymart:'全家便利店'}
          if(key in retail){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/14377')
            assert.ok(decodeURIComponent(link.hash).includes(retail[key]))
            assert.deepEqual(floors[key].codes,['下首层'])
          }
          if(['giftback','giftshelf','cardroom','cardself','citic'].includes(key)){
            const shop=key.startsWith('gift')
            assert.equal(link.origin+link.pathname,shop?'https://www.cuhk.edu.cn/zh-hans/page/4989':'https://itso.cuhk.edu.cn/article/339')
            assert.deepEqual(floors[key].codes,['下首层'])
            if(!shop)assert.deepEqual(floors[key].stops[0].slice(0,5),floors.cardroom.stops[0].slice(0,5))
          }
          const shawA={shawband:19,shawkeys:17,shawmusic:15,shawgame:16,shawdance:21,shawstudy:15}
          if(key in shawA){
            assert.equal(link.origin+link.pathname,'https://shaw.cuhk.edu.cn/page/36')
            assert.match(decodeURIComponent(link.hash),/A10[1-3]|A201/)
            assert.deepEqual(floors[key].codes,[key==='shawstudy'?'1F–2F':'1F'])
            const [stops]=floors[key].stops
            assert.equal(stops.length,shawA[key])
            assert.equal(stops.at(-1)[1]-stops[0][1]>4.25,key==='shawstudy')
          }
          if(['shawjiao','shawhall','shawarch'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/181')
            assert.ok(decodeURIComponent(link.hash).includes('逸夫书院B座二楼'))
            assert.deepEqual(floors[key].codes,['1F–2F'])
            const [stops]=floors[key].stops
            assert.equal(stops.length,key==='shawjiao'?17:key==='shawhall'?18:22)
            assert.ok(stops[10][1]-stops[0][1]>4.25)
          }
          if(['lingfit','lingcardio'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://peu.cuhk.edu.cn/page/103')
            assert.deepEqual(floors[key].codes,['B1'])
          }
          if(key==='mmdesk'||key==='mmgreen'){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/486')
            assert.deepEqual(floors[key].codes,['B3','B2'])
            assert.ok(decodeURIComponent(link.hash).includes('厚含书院负二层'))
          }
          if(['duana105','duana104','duana103','duanadesk','dfwest','dfeast'].includes(key)){
            const page=['duana104','duana103'].includes(key)?'127':'130'
            assert.equal(link.origin+link.pathname,'https://duanfamily.cuhk.edu.cn/page/'+page)
            assert.deepEqual(floors[key].codes,['1F'])
          }
          if(['duanb211','duanc101','duanc102','duanc103','duanc104','duanai'].includes(key)){
            const kitchen=key==='duanb211'
            assert.equal(link.origin+link.pathname,'https://duanfamily.cuhk.edu.cn/page/'+(kitchen?'130':'127'))
            assert.deepEqual(floors[key].codes,[kitchen?'1F–2F':'1F'])
            if(kitchen)assert.ok(floors[key].stops[0].at(-1)[1]-floors[key].stops[0][0][1]>4.5)
          }
          const rooms={mmartcase:'277',minervac105:'277',minervac104:'240',minervaretreat:'268'}
          if(key in rooms)assert.equal(link.origin+link.pathname,'https://minerva.cuhk.edu.cn/page/'+rooms[key])
          if(['pgym','prun','basketball'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://www.cuhk.edu.cn/zh-hans/page/183')
            assert.ok(decodeURIComponent(link.hash).includes(key==='basketball'?'3片位于上园':'P栋服务中心健身房'))
          }
          if(key==='lawfood')assert.ok(decodeURIComponent(link.hash).includes('罗森便利店位于上园服务中心首层'))
          if(key==='hc207')assert.equal(link.origin+link.pathname,'https://harmonia.cuhk.edu.cn/article/264')
          if(key==='hc721'||key==='hc803')assert.equal(link.origin+link.pathname,'https://harmonia.cuhk.edu.cn/page/38')
          if(['a101','a106','a109','b105','b203','b226','c203','c206','c215'].includes(key))assert.equal(link.origin+link.pathname,'https://diligentia.cuhk.edu.cn/page/28')
          if(['workshop','pitchroom'].includes(key)){
            assert.equal(link.origin+link.pathname,'https://career.cuhk.edu.cn/en/lecture/view/id/1150')
            assert.ok(decodeURIComponent(link.hash).includes('乐天楼三楼CIDE'))
          }
          if(/^h[bd]2/.test(key))assert.equal(link.origin+link.pathname,'https://harmonia.cuhk.edu.cn/page/27')
          if(/^mc(?:2|study)/.test(key)){
            assert.equal(link.origin+link.pathname,'https://muse.cuhk.edu.cn/page/76')
            assert.equal(count,5)
            assert.deepEqual(floors[key].codes,['1F–2F'])
            const stops=floors[key].stops[0]
            assert.deepEqual(stops.slice(0,15),floors.mc207.stops[0].slice(0,15))
            assert.ok(stops[12][1]-stops[2][1]>4.26)
          }
          if(/^mb(?:2|guest)/.test(key)){
            assert.equal(link.origin+link.pathname,'https://muse.cuhk.edu.cn/page/76')
            assert.equal(count,['mb216','mb218','mb219'].includes(key)?6:5)
            assert.deepEqual(floors[key].codes,['1F–2F'])
            const stops=floors[key].stops[0]
            assert.deepEqual(stops.slice(0,13),floors.mb212.stops[0].slice(0,13))
            assert.ok(stops[12][1]-stops[2][1]>4.26)
          }
          if(/^ma1/.test(key)){
            assert.equal(link.origin+link.pathname,'https://muse.cuhk.edu.cn/page/76')
            assert.ok(decodeURIComponent(link.hash).includes('每栋一层有24小时物业值班前台'))
            assert.equal(count,4)
            assert.deepEqual(floors[key].codes,['1F'])
            assert.deepEqual(floors[key].stops[0].slice(0,5),floors.ma106.stops[0].slice(0,5))
          }
          if(/^ha1/.test(key))assert.equal(link.origin+link.pathname,'https://harmonia.cuhk.edu.cn/'+(key==='ha110'?'event/1262':'page/27'))
          if(key==='haroma'||key==='harmoniarise')assert.equal(link.origin+link.pathname,'https://harmonia.cuhk.edu.cn/'+(key==='haroma'?'event/1371':'page/795'))
          if(key==='lingup'||key==='lingcycle')assert.equal(link.origin+link.pathname,'https://ling.cuhk.edu.cn/page/175')
          if(key==='qsalon'||key==='cleaners')assert.ok(decodeURIComponent(link.hash).includes(key==='qsalon'?'Q发屋位于':'美家洁洗衣位于'))
          if(key==='duanwind')assert.ok(decodeURIComponent(link.hash).includes('上园教职员宿舍站'))
          if(key==='wind')assert.ok(decodeURIComponent(link.hash).includes(i===1||i===2?'B3':'B1'))
          records++
        }else assert.equal(record,null)
        const src=await p.getAttribute('#mapSource','href')
        if(source[i]){
          assert.ok(src?.startsWith('#'+source[i]+'/compare/'),key+' '+i+' '+src)
          links++
        }else assert.equal(src,null)
        if(out){
          const data=await p.evaluate(()=>{
            const map=document.getElementById('mapPicture')
            const name=document.querySelector('#mapPages button[aria-pressed=true]').textContent
            const [title,caption,note]=['floorSummary','floorHint','floorCaveat'].map(id=>document.getElementById(id).textContent)
            const image=document.createElement('canvas')
            image.width=image.height=840
            const c=image.getContext('2d')
            c.imageSmoothingQuality='high'
            c.drawImage(map,0,0,image.width,image.height)
            return {name,title,caption,note,image:image.toDataURL('image/webp',.925)}
          })
          const {image,...description}=data
          const file=key+'-'+i+'.webp'
          fs.writeFileSync(path.join(out,file),Buffer.from(image.split(',')[1],'base64'))
          saved.push({key,file,hash:info.hash,ref:src,...description})
        }
        checks++
      }
    }
    assert.deepEqual(floors.tea.codes,['1F'])
    assert.deepEqual(floors.parceltea.codes,['1F'])
    assert.deepEqual(floors.parceltea.counter,floors.tea.counter)
    assert.deepEqual(floors.parceltea.stops[0].slice(6),floors.tea.stops[0].slice(11))
    assert.notDeepEqual(floors.parceltea.stops[0][0],floors.tea.stops[0][0])
    for(const key of ['a101','a106','a109']){
      assert.deepEqual(floors[key].codes,['1F'])
      assert.deepEqual(floors[key].stops[0].slice(0,10),floors.a101.stops[0].slice(0,10))
    }
    for(const key of ['b105','b203','b226']){
      assert.deepEqual(floors[key].codes,[key==='b105'?'1F':'1F–2F'])
      assert.deepEqual(floors[key].stops[0].slice(0,7),floors.b105.stops[0].slice(0,7))
    }
    for(const key of ['c203','c206','c215']){
      assert.deepEqual(floors[key].codes,['1F–2F'])
      const path=floors[key].stops[0]
      assert.deepEqual(path.slice(0,11),floors.c203.stops[0].slice(0,11))
      assert.ok(path[9][1]-path[6][1]>3)
    }
    assert.deepEqual(floors.b203.stops[0].slice(0,12),floors.b226.stops[0].slice(0,12))
    assert.ok(floors.b203.stops[0][10][1]-floors.b203.stops[0][7][1]>3.3)
    assert.deepEqual(floors.workshop.codes,['1F','3F'])
    assert.deepEqual(floors.workshop.stops[0].slice(0,6),floors.pitchroom.stops[0].slice(0,6))
    assert.deepEqual(floors.qsalon.codes,['B1'])
    assert.deepEqual(floors.cleaners.codes,['B1'])
    assert.deepEqual(floors.qsalon.stops[0].slice(0,10),floors.cleaners.stops[0].slice(0,10))
    assert.deepEqual(floors.duanwind.codes,['1F–B1'])
    const duan=floors.duanwind.stops[0]
    assert.ok(duan[21][1]-duan[31][1]>5.6)
    assert.deepEqual(duan.slice(-5),floors.wind.stops[1].slice(-5))
    assert.deepEqual(floors.duanwind.counter,floors.wind.counter)
    assert.deepEqual(floors.wind.codes,['B3','B1'])
    assert.deepEqual(floors.burger.codes,['1F','LG'])
    assert.deepEqual(floors.pizza.codes,['1F','LG'])
    assert.deepEqual(floors.burger.stops[0],floors.pizza.stops[0])
    assert.deepEqual(floors.burger.stops[1].slice(0,7),floors.pizza.stops[1].slice(0,7))
    assert.notDeepEqual(floors.burger.counter,floors.pizza.counter)
    if(out)fs.writeFileSync(path.join(out,'sheets.json'),JSON.stringify(saved,null,2))
    for(const [width,height] of [[320,568],[375,667],[390,844],[768,1024],[844,390],[667,375],[1366,768]]){
      await p.setViewportSize({width,height})
      await p.evaluate(()=>location.hash='stationwind/walk/wind/map/3')
      await p.waitForFunction(()=>walking.plan.spec.key==='wind')
      const metrics=await p.locator('#routeMap').evaluate(el=>{
        const bottom=document.querySelector('#resumeWalk').getBoundingClientRect().bottom
        const tabs=[...el.querySelectorAll('#mapPages button')].map(b=>b.getBoundingClientRect().right)
        return [el.scrollWidth-el.clientWidth,Math.max(...tabs)-innerWidth,bottom-innerHeight]
      })
      assert.ok(metrics.every(n=>n<=1),width+'x'+height+' '+metrics)
      await p.tap('#mapClip')
      await atCue(100.04,3)
      const overflow=await p.locator('#walkFilm').evaluate(el=>[el,...el.querySelectorAll('button, a, video')].some(node=>{
        const r=node.getBoundingClientRect()
        return r.width<=0||r.right>innerWidth+1||r.bottom>innerHeight+1||r.x<0||r.y<0||
          node.scrollWidth>node.clientWidth+1||node.scrollHeight>node.clientHeight+1
      }))
      assert.equal(overflow,false,'Player overflow at '+width+'x'+height)
      await p.tap('#walkFilm .close')
      await p.keyboard.press('Escape')
      await p.waitForSelector('#routeMap',{state:'hidden'})
    }
    await p.setViewportSize({width:390,height:844})
    await p.evaluate(()=>location.hash='studentsteps/walk/lift')
    await p.waitForFunction(()=>walking.plan.spec.key==='lift')
    await p.tap('#follow')
    await p.waitForFunction(()=>walking.route.waiting)
    assert.equal(await p.locator('#liftPanel .suggested').count(),1,'Slow walk should also highlight the correct floor')
    assert.equal(await p.isVisible('#follow'),false)
    await p.tap('#mapTrail')
    assert.equal(await tab(),'电梯 1F')
    await p.tap('#resumeWalk')
    await p.tap('#liftPanel button.suggested')
    await p.waitForFunction(()=>walking.route.level===1&&!walking.lifts.flight&&walking.route.at>walking.route.stage.lengths[0]+.4)
    await p.keyboard.press('m')
    assert.equal(await tab(),'露台 2F')
    assert.ok((await sheet()).blue>25)
    await p.tap('#resumeWalk')
    await p.waitForFunction(()=>walking.route.arrived)
    await p.tap('#mapTrail')
    assert.equal(await tab(),'学二 2F')
    await p.keyboard.press('Escape')
    assert.equal(await p.isVisible('#trail'),true)
    await p.tap('#follow')
    await p.waitForFunction(()=>walking.route.back&&!walking.route.arrived)
    await p.tap('#mapTrail')
    await p.locator('#mapPages button').nth(2).click()
    assert.equal(await p.locator('#floorSummary').innerText(),'学二入口 → 电梯')
    assert.match(await p.locator('#floorHint').innerText(),/1F/)
    await p.tap('#resumeWalk')
    await p.click('#walkguide')
    await p.click('#routeChoice')
    assert.equal(await p.locator('#routeList [data-route]').count(),routes.length)
    await p.click('#walkPreview')
    await atCue(0,1)
    await p.keyboard.press('Escape')
    assert.equal(await p.isVisible('#routeList'),true)
    await p.keyboard.press('Escape')
    assert.deepEqual(photos,[])
    assert.deepEqual(errors,[])
    console.log(routes.length+' routes, '+checks+' maps, '+links+' source links, '+records+' official listings, '+clipsShown+' clip links, 7 layouts, floor change and pause/resume passed')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
