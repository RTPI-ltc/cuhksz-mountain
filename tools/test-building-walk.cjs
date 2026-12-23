// Walk continuous multi-floor routes in the public app. Move only by
// keyboard and by dragging the canvas. Page state is read for wayfinding,
// never assigned to. Local coordinates in each route are in metres.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const output=process.env.WALK_SHOTS
const lower=[293.5,287.5,-.8468]
const base=61.376
const stair=[0,1,2].flatMap(j=>{
  const y=base+4.8*j
  return [[703.094,-133.069,y],[703.094,-126.349,y+2.4],
    [700.861,-126.349,y+2.4],[700.861,-133.073,y+4.8,(2+j)+'F']]
})
const main=60.492,balcony=main+8.948,foyer=main+5.972
const courtFrame=[-282.399,371.891,.291],lawnFrame=[-303.494,408.179,.009]
const toWorld=([x,z,a])=>([u,v,h,title])=>[x+u*Math.cos(a)-v*Math.sin(a),z+v*Math.cos(a)+u*Math.sin(a),h,title]
const diligence=[-485.8,-184.34,1.13]
const db1=82.666,db2=86.034,dc1=82.404,dc2=85.42
const paths={
  dilicentry:{frame:diligence,nodes:[
    [-44.401,-2.282,dc1,'desk'],[-44.416,-5.903,dc1],[-44.776,-6.675,dc1],
    [-44.776,-8.984,dc1],[-44.776,-13.944,dc2],[-44.776,-15.192,dc2,'2F'],
    [-50.507,-15.192,dc2],[-50.507,-18.44,dc2],
    [-54.466,-18.44,dc2,'C203'],[-50.507,-18.44,dc2],[-47.731,-18.44,dc2,'C222'],
    [-50.507,-18.44,dc2],[-50.507,-22.406,dc2],[-54.71,-22.406,dc2,'C202'],
    [-50.507,-22.406,dc2],[-47.956,-22.406,dc2,'C224'],[-50.507,-22.406,dc2],
    [-50.507,-25.168,dc2],[-49,-25.168,dc2],[-49,-28.912,dc2,'lane'],[-49,-44.953,dc2],
    [-49,-25.168,dc2],[-50.507,-25.168,dc2],[-50.507,-7.669,dc2],
    [-56.869,-7.669,dc2],[-56.824,-1.98,dc2,'C206'],[-56.869,-7.669,dc2],
    [-35.715,-7.669,dc2,'street'],[-25.174,-7.669,dc2],[-25.174,-4.875,dc2,'C214'],
    [-25.174,-7.669,dc2],[-25.174,-10.219,dc2,'C215'],[-25.174,-7.669,dc2],
    [-50.507,-7.669,dc2],[-50.507,-15.192,dc2],[-44.776,-15.192,dc2],[-44.776,-13.945,dc2],
    [-44.776,-8.984,dc1],[-44.776,-6.675,dc1],[-44.416,-5.903,dc1],
    [-44.401,-2.282,dc1],[-34.033,-2.28,82.374,'outside']
  ]},
  dilibentrance:{frame:diligence,nodes:[
    [-10.218,-44.552,82.54],[-10.218,-46.918,db1],[-10.218,-49.543,db1,'desk'],
    [-17.17,-49.543,db1],[-17.17,-58.995,db1,'west'],
    [-12.815,-58.995,db1],[-12.815,-62.275,db1],[-8.753,-62.275,db1,'B107'],
    [-8.753,-64.222,db1],[-8.753,-62.275,db1],[-12.815,-62.275,db1],
    [-12.815,-75.326,db1],[-8.382,-75.326,db1],[-8.382,-77.095,db1,'B105'],
    [-8.382,-75.326,db1],[-12.815,-75.326,db1],[-12.815,-59.088,db1],[-16.911,-59.088,db1],
    [-16.911,-60.571,db1],[-16.911,-66.383,db2],[-16.911,-67.392,db2,'2F'],
    [-12.815,-67.392,db2],[-12.815,-46.551,db2],[-15.337,-46.551,db2],
    [-18.393,-46.696,db2,'B203'],[-15.337,-46.551,db2],[-12.815,-46.551,db2],
    [-12.815,-72,db2],[-10.679,-72,db2],[-10.679,-76.688,db2],
    [-17.062,-76.688,db2,'B216'],[-10.679,-76.688,db2],[-10.679,-72,db2],
    [8.544,-72,db2,'bridge'],[19.388,-72,db2],[19.388,-74.548,db2],
    [19.88,-75.032,db2],[19.91,-79.014,db2,'B226'],[19.88,-75.032,db2],
    [19.388,-74.548,db2],[19.388,-72,db2],[-12.815,-72,db2],
    [-12.815,-67.392,db2],[-16.911,-67.392,db2],[-16.911,-66.382,db2],
    [-16.911,-60.568,db1],[-17.17,-58.995,db1],[-17.17,-49.543,db1],
    [-10.218,-49.543,db1],[-10.218,-39.107,82.42,'outside']
  ]},
  eighth:{frame:[0,0,0],nodes:[
    ...[[16.148,11.764,56.6],[16.148,6.883,56.61,'SF'],[16.148,4.426,56.61],
      [16.148,11.78,56.6],[12.63,11.78,56.6,'A'],[7.842,11.772,56.604],
      [7.842,4.65,56.61],[7.842,-4.41,61.571],[7.842,-5.584,61.571,'top'],
      [4.097,-5.084,61.571],[-.384,-5.084,61.59,'A202'],[-2.79,-5.701,61.59],
      [-9.58,-5.707,61.59],[-15.942,-5.711,61.59,'books'],
      [-9.581,-5.707,61.59],[-2.79,-5.701,61.59],[-.382,-5.084,61.59],
      [3.91,-5.084,61.571],[3.925,8.337,61.571],[3.851,9.393,61.571,'bridge']].map(toWorld(courtFrame)),
    ...[[25.342,-9.561,61.571],[25.342,-5.394,61.571],[15.531,-5.644,61.571],
      [11.418,-5.61,61.571],[8.116,-3.119,61.571],[-4.075,-3.113,61.571],
      [-4.075,1.841,61.591,'B202'],[-4.075,4.284,61.61],[-5.381,4.612,61.61,'piano'],
      [-4.075,4.284,61.61],[-4.075,-3.113,61.571],[8.116,-3.119,61.571],
      [11.418,-5.61,61.571],[15.531,-5.644,61.571],[15.531,-4.409,61.571],
      [15.531,4.65,56.608],[15.531,5.733,56.607,'lobby'],[13.671,5.636,56.606],
      [11.388,4.549,56.606],[5.517,4.278,56.607],[5.517,8.833,56.593,'B']].map(toWorld(lawnFrame)),
    [-298.06,420.32,56.573],[-281.41,420.073,56.57],[-271.509,420.067,56.57],
    ...[[25.38,37.413,56.58],[26.241,32.295,56.58],[26.439,26.553,56.58,'garden'],
      [23.756,22.678,56.61],[21.781,18.639,56.593],[18.266,16.554,56.611],[17.726,13.685,56.615]].map(toWorld(courtFrame))
  ]},
  musbank:{frame:[0,0,0],nodes:[
    [-397.274,436.131,56.469,'bank'],[-389.23,436.131,54.203,'lower'],
    [-383.113,439.068,54.203],[-377.884,440.336,54.203],
    [-366.029,439.202,54.203,'seats'],[-361.131,439.583,54.203],
    [-352.991,441.013,54.203],[-347.123,441.023,54.203],
    [-343.834,441.023,55.37,'landing'],[-341.137,441.023,55.37],
    [-337.812,441.023,56.469],[-333.864,441.023,56.563,'stair'],
    [-333.864,439.38,56.564],[-333.864,421.93,61.63,'bridge'],
    [-329.246,421.703,61.63],[-324.94,420.094,61.63],
    [-299,420.175,61.63,'B']
  ],reverse:true},
  muswest:{frame:[0,0,0],nodes:[
    [-333.864,439.38,56.563],[-333.864,421.93,61.63,'top'],
    [-329.246,421.703,61.63],[-324.94,420.094,61.63],[-299,420.175,61.63],
    [-272.629,420.191,61.63],[-265.009,421.654,61.63],[-256.446,422.729,61.63,'Yuren'],
    [-247.809,424.967,61.63],[-238.476,427.644,61.63],[-231.457,429.754,61.63],
    [-222.346,431.019,61.63],[-214.676,433.292,61.63],[-205.394,435.874,61.63],
    [-201.765,439.753,61.63],[-200.125,444.432,61.63,'pool'],
    [-200.965,470.266,61.63],[-201.593,482.572,61.63],
    [-202.904,488.069,61.63,'canopy'],[-209.728,493.753,61.63],[-217.438,495.558,61.63],
    [-246.731,493.394,61.63,'hall'],[-254.491,493.671,61.63],[-273.719,493.691,61.63],
    [-300.375,492.904,61.63,'link'],[-317.869,491.431,61.63],[-325.652,488.147,61.63],
    [-326.816,481.488,61.63],[-327.333,464.774,61.63,'channel'],[-328.973,430.597,61.63],
    [-329.246,421.703,61.63],[-333.864,421.93,61.63],
    [-333.864,439.38,56.563],[-333.864,444.987,56.508]
  ]},
  substeps:{frame:lower,nodes:[
    [344.021,-10.38,59.562],[344.021,-15.97,56.997,'landing'],[344.021,-22.57,54.432,'lower'],
    [347.62,-22.57,54.552],[347.62,-34.43,54.552,'deck'],[347.62,-36.954,54.432],
    [345.597,-36.954,54.432],[345.597,-42.66,54.456,'inside'],
    [349.401,-42.66,54.456,'counter']
  ],reverse:true},
  giftroom:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [359.328,-8.16,54.432],[359.328,9.613,54.33,'arcade'],[353.909,9.613,54.374,'lounge'],
    [367.799,9.613,54.374,'salon'],[359.328,9.613,54.33],[359.328,21.206,54.33,'sky'],
    [355.626,21.206,54.33],[355.626,30.845,54.362,'books'],[355.626,36.51,54.362,'coffee'],
    [355.626,30.845,54.362],[364.352,30.845,54.33,'side'],[364.352,41.548,54.33],
    [364.352,51.248,54.33],[364.352,52.911,54.348],[365.234,52.911,54.348],
    [365.234,54.294,54.348],[361.59,54.294,54.348],[361.59,57.864,54.348],
    [364.012,60.112,54.348,'stairs'],[368.82,62.61,54.35],[366.789,61.329,54.359],
    [370.832,59.202,54.363,'shop'],[379.612,54.58,54.361,'meals']
  ],reverse:true},
  giftshop:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[339.998,-4.523,54.459],[339.998,-1.412,54.459],
    [339.331,.057,54.459],[335.573,.057,54.459,'display'],
    [335.004,-.982,54.459],[335.004,-4.523,54.459],[337.601,-4.523,54.459],
    [337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [349.047,-3.177,54.459],[345.72,-3.177,54.459,'lobby']
  ],reverse:true},
  sustairs:{frame:lower,nodes:[
    [384.112,-37.50,59.562,'top'],[384.112,-15.077,59.562],
    [347.884,-15.078,59.562,'bridge'],[347.884,-8.296,59.562],
    [344.021,-8.296,59.562],[344.021,-22.64,54.432,'lower'],
    [347.62,-22.64,54.552],[347.62,-36.904,54.432],[370.123,-37.508,54.432]
  ]},
  suway:{frame:lower,nodes:[
    [329.991,-12.861,54.432],[319.237,-12.925,54.796,'canopy'],
    [289.489,-13.294,56.276],[246.321,-13.833,58.427,'ramp']
  ],reverse:true},
  sisteps:{frame:lower,nodes:[
    [711.409,-14.311,main-.016,'bridge'],[711.409,-41.682,main-.016],
    [704.571,-41.682,main-.016],[704.574,-56.691,main,'lobby'],
    [712.19,-56.69,main],[712.19,-61.718,main],[713.498,-61.718,main],
    [713.498,-68.23,main+1.656,'stalls'],[716.883,-68.23,main+1.656],
    [716.883,-94.092,main+.022,'first-row'],[725.601,-94.092,main+.022],
    [725.601,-96.81,main+1.047],[711.476,-96.811,main+1.047,'stage'],
    [711.476,-101.971,main+1.047]
  ],reverse:true},
  siweststeps:{frame:lower,nodes:[
    [695.705,-61.821,foyer,'return'],[695.818,-65.082,foyer],
    [702.629,-65.088,balcony,'upper-door'],[702.629,-68.214,balcony],
    [704.462,-68.214,balcony],[704.462,-78.157,main+5.553,'balcony'],
    [704.462,-68.214,balcony],[711.185,-68.214,balcony],
    [711.185,-65.118,balcony],[717.515,-65.115,foyer,'east'],
    [717.515,-48.43,foyer],[714.735,-48.431,foyer],
    [714.735,-61.417,main,'floor'],[712.21,-61.417,main],[712.21,-56.268,main],
    [704.582,-56.271,main],[704.578,-48.243,main],[695.693,-48.243,main]
  ]},
  siwest:{frame:lower,nodes:[
    [706.984,-56.693,main],[689.913,-56.691,main-.027,'side'],
    [689.91,-75.236,main-.027],[690.299,-80.022,main-.027],
    [690.299,-86.135,main+1.24,'landing'],[681.095,-86.135,main+1.24],
    [680.822,-87.942,main+1.24],[680.822,-95.863,main+.021,'front'],
    [678.088,-95.861,main+.024],[678.088,-98.874,main+.812],
    [684.117,-99.411,main+.812,'concert-stage'],[684.117,-102.917,main+.812]
  ],reverse:true},
  simdoor:{frame:lower,nodes:[
    [690.3,-82.995,main],[689.346,-82.995,main],[688.888,-83.303,main],
    [677.276,-83.302,main+6.278,'upper'],[677.276,-85.93,main+6.278],
    [687.087,-85.93,main+6.278],[687.405,-87.933,main+6.278],
    [687.405,-92.514,main+4.675,'railing']
  ],reverse:true},
  cx2steps:{frame:lower,nodes:[
    [736.238,-128.191,base,'landing'],[706.885,-128.191,base,'foyer'],
    [706.87,-133.06,base],...stair,
    [710.39,-133.33,base+14.4,'gallery'],[710.39,-136.036,base+14.4,'rear'],
    [723.018,-136.036,base+14.4,'aisle'],[723.018,-150.231,base+9.6,'stage'],
    [716.521,-150.241,base+9.6],[711.981,-151.214,base+9.6],
    [703.161,-151.214,base+9.6,'return'],[703.161,-133.094,base+9.6],
    ...stair.slice(0,8).reverse(),
    [706.867,-133.071,base],[706.874,-128.191,base],
    [736.238,-128.191,base],[736.238,-113.452,59.903,'street']
  ]},
  cx2101door:{frame:lower,nodes:[
    [720.554,-137.058,base],[721.957,-137.189,base],
    [721.974,-144.061,base,'hall'],[706.229,-144.063,base,'screen']
  ],reverse:true}
}
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a))
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...process.platform==='darwin'?['--use-angle=metal']:[]]})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
    const state=()=>page.evaluate(()=>window.walking.position)
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    const ids=process.argv.slice(3).length?process.argv.slice(3):Object.keys(paths)
    await page.goto(root+'?benchmark#'+ids[0])
    await page.waitForSelector('.ready',{timeout:65000})
    for(const id of ids){
      const {frame:[x,z,a],nodes,reverse}=paths[id],c=Math.cos(a),s=Math.sin(a)
      const route=nodes.map(([u,v,y,label])=>({x:x+c*u-s*v,z:z+s*u+c*v,y,label}))
      await page.evaluate(id=>location.hash=id,id)
      await page.waitForTimeout(540)
      await page.keyboard.press('v')
      await page.waitForFunction(()=>window.walking.active)
      const first=await state()
      assert.equal(first.id,id)
      if(reverse)route.push(...route.slice(0,-1).reverse(),first)
      let total=0
      for(const [i,target] of route.entries()){
        let here=await state(),len=distance(here,target)
        const yaw=Math.atan2(here.x-target.x,here.z-target.z)
        const dx=norm(here.yaw-yaw)/.00395
        await page.mouse.move(640-dx/2,389)
        await page.mouse.down()
        await page.mouse.move(640+dx/2,389+(here.pitch+.029)/.00395,{steps:Math.max(1,Math.ceil(Math.abs(dx)/243))})
        await page.mouse.up()
        assert.ok(Math.abs(norm((await state()).yaw-yaw))<.014,id+' turn '+i)
        const run=len>3
        if(run)await page.keyboard.down('Shift')
        await page.keyboard.down('w')
        try{
          await page.waitForFunction(({x,z})=>{
            const q=window.walking.position
            return Math.hypot(x-q.x,z-q.z)<.128
          },target,{timeout:Math.ceil(3100+len*198)})
        }catch(err){
          console.error('Blocked',id,i,await state(),target)
          if(output)await page.screenshot({path:output+'/'+id+'-blocked.jpg'})
          throw err
        }finally{
          await page.keyboard.up('w')
          if(run)await page.keyboard.up('Shift')
        }
        const q=await state()
        assert.ok(Math.abs(q.y-target.y)<.268,id+' unexpected floor on leg '+i+' at '+q.y)
        total+=distance(q,here)
        if(target.label){
          console.log(id,i,target.label,q.y.toFixed(3),'m')
          if(output){
            await page.waitForTimeout(305)
            await page.screenshot({path:output+'/'+id+'-'+i+'-'+target.label+'.jpg',quality:88})
          }
        }
      }
      const end=await state()
      assert.ok(distance(first,end)<.32 && Math.abs(first.y-end.y)<.13)
      console.log(id,'returned to start',total.toFixed(2),'m',route.length,'legs')
      await page.keyboard.press('Escape')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
