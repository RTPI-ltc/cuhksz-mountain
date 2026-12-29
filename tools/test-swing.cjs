// Check room-to-room sight lines and the turn of each leaf in the
// full renderer. These are deterministic positions, not animation times.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage(),errors=[]
    p.on('pageerror',err=>errors.push(err.message))
    await require('./open-studio.cjs')(p)
    const result=await p.evaluate(async()=>{
      const {Vector3}=await import('three')
      const {places}=await import('./src/places.js')
      const {footing}=await import('./src/footing.js')
      const foot=footing(model,at)
      const current=id=>model.swingDoors.find(d=>d.id===id)
      const shots={}
      for(const name of ['dilib102','dilic214','dilic215','dilic202','dilic224','capsule','blackbox']){
        pose(places[name][3],320,200)
        shots[name]=model.swingDoors.filter(d=>Math.abs(d.leaf.rotation.y)>.02).map(d=>d.id)
      }
      const pairs=['Lofty entrance','Lai En terrace','Diligentia cafe','Diligentia lane','Wind dining','Wind queue','Q Hair','Q gallery','Q salon','Q styling','Harmonia D foyer','Harmonia C foyer','Muse A foyer','Muse B foyer','Muse B219 stage','Muse B219 veranda','Muse B terrace','Muse C foyer','Muse C terrace','Muse C loggia','P ATM','Minerva health terrace','Duan A104','Duan west lobby','Duan east lobby','Duan B lobby','Duan B211','Duan C101','Duan C102','Duan C103','Ling fitness · gallery','Shaw dining · gallery north','Shaw dining · gallery south','Shaw A foyer','Shaw A side','Shaw A101','Shaw A102','Shaw A103',
        'Shaw D entrance','Shaw D308','FamilyMart','Lower clinic side doors','Gift Shop','Campus card centre','The Place','Three Chairs','Uchiyama side','Uchiyama front','Uchiyama terrace','GBC front','GBC returns','Zero Focus','Shaw main','Shaw west 1','Shaw west 2',
        'Administration west lobby','Administration plaza entrance',
        'Conference II 101 0','Conference II 101 1','Conference II 101 2'].map(id=>[id+' L',id+' R'])
      const glazed=pairs.flat().concat(['A104','A105','A107','A110','B203','B204','B205','B206','B206 侧门','B207','B207 侧门','B208','B209','C203','C206','C207','C207 侧门','C208','C209','C212','D202','D206','D206 侧门','D207','D208','D209'].map(n=>'Harmonia '+n))
      glazed.push('Administration west sidelight','Duan A103','Duan A105','P sport entrance','P gym terrace','Muse C209 terrace','Muse B213','Muse B214','Muse B216',
        'Shaw D304','Shaw D305','Shaw D306','Shaw D307','Lower clinic main door')
      const wood=[-95.03,-89.48,-83.93].map(v=>['Li Wen · west pair '+v+' L','Li Wen · west pair '+v+' R'])
      for(const id of ['W201 left','W201 right','Conference II 401 stage',...Array.from({length:4},(_,i)=>'Conference II 401 upper '+i),
        'Conference II 102 north','Conference II 102 south','Conference II 203 north','Conference II 203 south',
        'Shaw music side','Shaw music lower','Shaw stage entrance','Shaw stalls entrance',
        'Shaw upper stair','Shaw stalls south','Shaw stalls north','Shaw balcony south','Shaw balcony north',
        'Shaw north middle','Shaw south middle','Shaw north front','Shaw south front','Shaw music upper',
        'Shaw concert stalls west','Shaw concert stalls east','Shaw concert balcony west','Shaw concert balcony east','Shaw music splay']){
        wood.push([id+' L',id+' R'])
      }
      const muse=[106,107,109,110,111,113,114].map(n=>'Muse A'+n).concat('P gym','Ling fitness · inner door','Muse B212','Muse B218','Muse 访客房 B','Muse 研讨室D','Muse C207','Muse C208','Muse C209','Muse C210','Muse C211')
      let samples=0
      for(const id of ['B102','C202','C214','C215','Harmonia C721','Harmonia C803','TSC L','TSC R',...muse,...glazed,...wood.flat()]){
        const {centre,hinge,limit,radius,update,leaf,glass,decal}=current(id)
        const [x,y,z]=centre,[a,,b]=hinge
        const width=Math.hypot(x-a,z-b)
        const u=(b-z)/width,v=(x-a)/width
        // The centre line stays clear on both sides of the moving leaf.
        for(let i=-24;i<=24;i++){
          const t=i*.04,X=x+t*u,Z=z+t*v
          update({x:X,y:y+1.5,z:Z})
          if(Math.abs(leaf.rotation.y-limit)>1e-6)throw Error('Not fully open at '+id+' '+t)
          if(glazed.includes(id)){
            if(!glass||glass.rotation.y!==leaf.rotation.y||!glass.position.equals(leaf.position))throw Error('Pane left behind at '+id)
          }
          if((id.startsWith('Q gallery ')||id.startsWith('Harmonia ')||/^Shaw D(30[4-7]| entrance)/.test(id))&&(!decal||decal.rotation.y!==leaf.rotation.y||!decal.position.equals(leaf.position)))
            throw Error('Warning stripe left behind at '+id)
          leaf.updateMatrixWorld(true)
          if(new Vector3(...hinge).applyMatrix4(leaf.matrixWorld).distanceTo(new Vector3(...hinge))>1e-6)
            throw Error('Moving pivot at '+id)
          if(foot.test(X,Z,y,.328,.384)==null)throw Error('Doorway blocked at '+id+' '+t)
          samples++
        }
        const positions=[]
        for(let j=0;j<2;j++){
          const reach=/^(Li Wen |TSC |FamilyMart |Lower clinic |Gift Shop |Campus card centre |Three Chairs |The Place |Uchiyama |GBC |Zero Focus |Shaw main |Administration west lobby )/.test(id)?radius-.414:1.628
          const t=(j?1:-1)*reach
          update({x:x+t*u,y:y+1.53,z:z+t*v})
          positions.push(leaf.rotation.y/limit)
        }
        if(id==='Muse A109'||id==='Muse A113'||id==='Muse C207'){
          const opposite=current(id==='Muse C207'?'Muse C211':id==='Muse A109'?'Muse A113':'Muse A109')
          const [X,Y,Z]=opposite.centre
          update({x:X,y:Y+1.544,z:Z})
          if(Math.abs(leaf.rotation.y-limit)>1e-6||positions.some(v=>v<.999))
            throw Error('Lost the cross-corridor view through '+id)
          update({x:x+u*9,y:y+1.53,z:z+v*9})
          if(leaf.rotation.y!==0)throw Error('Paired leaf stays open at '+id)
        }else if(!positions.some(v=>v>.1&&v<.9))throw Error('Door jumps at '+id)
        update({x,y:y+4.72,z})
        if(leaf.rotation.y!==0)throw Error('Wrong floor at '+id)
      }
      for(const ids of [...pairs,...wood]){
        const [left,right]=ids.map(current)
        // The inner leaf opens toward the store at the angled eyewear entrance.
        const opposite=ids[0]==='Zero Focus L'?right.limit:-right.limit
        if(left.centre.some((v,i)=>v!==right.centre[i])||left.limit!==opposite)throw Error('Unpaired leaves '+ids.join(', '))
      }
      return {shots,samples,doors:glazed.length+muse.length+8+wood.flat().length}
    })
    assert.deepEqual(errors,[])
    assert.deepEqual(result.shots,{dilib102:[],dilic214:['C214'],dilic215:['C215'],dilic202:['C202'],dilic224:[],capsule:['TSC L','TSC R'],blackbox:['TSC R']})
    console.log(result.doors+' swinging leaves, 7 room views, '+result.samples+' threshold samples')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
