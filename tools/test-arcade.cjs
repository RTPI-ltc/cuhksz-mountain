// Long views in panoramas 135 and 156 tie two separate corridors
// to the same stair and other independently modelled structures. Check the *nearest* surface to
// catch obstructions as well as a reversed corridor or a moved camera.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    await require('./open-studio.cjs')(page)
    // Coordinates on a 406 px square preview of the two side faces.
    const salon=[
      ['l',140,206,'Teaching D · quarter-turn stair',26,33],
      ['l',145,212,'Teaching D · quarter-turn stair',26,33],
      ['l',154,207,'FamilyMart · transom',39,45],
      ['l',180,229,'honedTile · ground',10,15],
      ['r',175,196,'Shopping walk · 24',14,21],
      ['r',211,201,'Sunken plaza · moon and blue sky',61,70],
      ['r',224,198,'Sunken plaza · moon and blue sky',61,70]
    ]
    const print=[
      ['r',179,188,'Lower arcade · open transoms',13,17],
      ['r',185,189,'Teaching D · quarter-turn stair',17,21],
      ['r',198,194,'Teaching D · quarter-turn stair',17,21],
      ['r',199,211,'Teaching D · quarter-turn stair',17,21],
      ['r',204,213,'Laboratory retail court · granite',27,33],
      ['l',159,186,'Lower arcade · print and optics · airScreen',16,21],
      ['l',201,196,'GBC · grille and recessed service bay',17,22]
    ]
    const checks=[...salon.map(r=>['salon',...r]),...print.map(r=>['printshop',...r])]
    const hits=await page.evaluate(async rays=>{
      const T=await import('three')
      const {cards}=await import('./src/reference-cards.js')
      const rad=Math.PI/180
      const {scene}=studio,targets=[]
      scene.updateMatrixWorld()
      scene.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh)targets.push(o)})
      const ray=new T.Raycaster()
      ray.far=75
      return rays.map(([id,face,i,j])=>{
        const [x,y,z,yaw,pitch,roll]=cards.get(id).eye
        const rotation=new T.Euler(pitch*rad,-yaw*rad,roll*rad,'YXZ')
        const side=face==='l'?-1:1
        const d=new T.Vector3(side,1-j/203,side*(i/203-1)).normalize().applyEuler(rotation)
        ray.set(new T.Vector3(x,y,z),d)
        const hit=ray.intersectObjects(targets,false)[0]
        return [hit?.object.name||'',hit?.distance||0]
      })
    },checks)
    for(const [n,[id,face,i,j,expected,lo,hi]] of checks.entries()){
      const [name,distance]=hits[n]
      assert(name.includes(expected)&&distance>lo&&distance<hi,
        id+' '+face+' ('+i+', '+j+') expected '+expected+' at '+lo+'–'+hi+' m, got '+name+' at '+distance+' m')
    }
    console.log(hits.length+' sightlines from print shop and salon to external stairs, FamilyMart, bank and lower garden passed')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
