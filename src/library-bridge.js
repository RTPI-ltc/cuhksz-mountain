// The first bridge sees through a wall of display shelves to the window
// desks. The shelf openings, solid spandrels and rails are separate.
import {pi,arc} from './site.js'
import {milk,edge} from './envelope.js'
import {column} from './spatial.js'
import {floor,levels,eastArc,arcBand,inside} from './library-plan.js'
import {shelf} from './library-fixtures.js'
import {oakDesk} from './library-seats.js'
import {pot} from './sports-fixtures.js'

const oak=0xa16a3a,honey=0xc29156,white=0xf6f2e9

export function bridgeStacks(g,i,H){
  if(i>3){
    if(i===4)rareStacks(g)
    return
  }
  const front=-52.959
  const first=i===2
  const top=first?3.043:Math.min(3.312,H-.289)
  const bays=(a,b,pass=false)=>{
    const f=edge(g,a,b)
    if(pass){
      f.bar(-.022,f.w+.024,top-.074,top+.056,honey,.553,-.279,honey,true)
      for(const u of [.027,f.w-.027])f.bar(u-.048,u+.048,0,top-.035,oak,.508,-.252)
      if(first){
        for(const m of [.237,.782])f.l.diffuser(f.w*m,.033,top-.103,.09,.101,1.713,2.894,.89)
      }
    }else{
      const rows=Math.max(4,Math.floor((top-.077)/.311))
      shelf(g,a,b,rows,.435)
    }
    f.bar(-.013,f.w+.014,top+.009,H+.353,white,.557,-.284,white,true)
    f.bar(-.021,f.w+.016,top-.084,top+.055,oak,.492,-.249)
  }
  for(const [a,b,p] of [[415.301,419.727,i!==2],[419.727,422.702,true],[422.702,425.397],
    [425.397,428.074,true],[428.074,429.175]]){
    bays([a,front],[b,front],p)
  }
  const P=arcBand(-8.913,6)
  for(let j=1;j<P.length;j++){
    if(i===3&&j===3){bays(P[2],P[4],true);j++}
    else bays(P[j-1],P[j],i!==3&&(j===2||j===3))
  }
  // Cap the open side of the lift shaft with high shelving. Keep the
  // landing and the through route beside it free on each storey.
  if(i===3){
    shelf(g,[414.003,-59.197],[414.003,-61.894],12,.279)
    const a=[415.24,-59.303],b=[415.24,-53.464]
    shelf(g,b,a,Math.round((H-.28)/.311),.433)
    const e=edge(g,b,a)
    e.bar(0,e.w,-.431,.037,oak,.438,-.219)
  }
}

function rareStacks(g){
  // The 5F bridge runs diagonally to a door instead of landing on the
  // shelf opening directly below. Books continue past the 6F spandrel.
  const front=-53.153,h=levels[6]-levels[4]-.412
  const rows=Math.floor((h-.321)/.311)
  const stack=(a,b)=>shelf(g,a,b,rows,.426)
  stack([415.214,front],[421.665,front])
  stack([423.902,front],[429.24,front])
  const P=arcBand(-8.808,9)
  for(let j=1;j<P.length;j++)stack(P[j-1],P[j])
  stack([415.239,-53.527],[415.239,-61.69])
  const f=edge(g,[421.665,front],[423.902,front])
  const a=f.l
  for(const x of [.067,f.w-.067])a.post(x,0,.134,.479,0,2.499,oak)
  a.post(f.w/2,0,f.w,.496,2.371,2.493,honey)
  const span=f.w-.269
  a.post(f.w-.137-span*.201,-.061,span*.402,.107,.007,2.408,0x69401e)
  a.post(f.w-.76,-.124,.139,.015,1.157,1.83,0x98aeb0)
  a.post(f.w-.824,-.176,.044,.056,.949,1.335,0xc4c4c1)
  const leaf=inside(a,.142,-.019,0,-1.446)
  leaf.post(.564,0,1.125,.087,0,2.373,oak)
  leaf.post(.947,-.066,.041,.065,.93,1.354,white)
  shelf(inside(a,0,0,2.472),[0,0],[f.w,0],rows-8,.434)
}

function bamboo(g){
  // Vertical poem at the far end of the stair. This is a typeset
  // transcription of Zheng Banqiao's verse, not the autograph.
  const e=edge(g,eastArc(1,-2.627),eastArc(1,-8.451))
  const w=e.w
  e.bar(-.01,w+.014,-4.561,12.931,white,.211,-.221)
  const print=g.k.art.illustration('Library · New Bamboo',448,1280,(c,W,H)=>{
    c.fillStyle='#bb9661';c.fillRect(0,0,W,H)
    c.fillStyle='#f7f2e9';c.fillRect(7,7,W-14,H-14)
    c.font='100px "Kaiti SC",STKaiti,KaiTi,"Songti SC",serif'
    c.textBaseline='middle';c.textAlign='center'
    const lines=['新竹高於舊竹枝全','憑老幹為扶持明年','再有新生者十丈龍','孫繞鳳池']
    c.fillStyle='#221f20'
    lines.forEach((line,j)=>{
      for(let i=0;i<line.length;i++){
        c.save()
        c.translate(366-j*96+Math.cos(i*7+j)*5,116+i*141)
        c.scale(1,1.28);c.rotate(.051*Math.cos(i*1.934+j))
        c.fillText(line[i],0,0,102);c.restore()
      }
    })
    c.font='36px "Kaiti SC",STKaiti,KaiTi,serif'
    Array.from('鄭板橋').forEach((v,j)=>c.fillText(v,74,864+47*j))
    c.fillStyle='#903d2c';c.fillRect(57,1016,36,36)
  })
  const q=e.l.q,u=.476
  print([q(u,.019,-2.713),q(w-u,.019,-2.713),q(w-u,.019,10.317),q(u,.019,10.317)])
  for(const y of [5.791,10.431])e.bar(-.016,w+.013,y-.303,y+.067,white,.688,-.036)
}

function walnutSeat(s){
  const a=inside(s,430.67,-66.779)
  // Crescent bench with a small concentric work ledge.
  const fan=(r,w,lo,hi,c)=>{
    a.base([...arc(0,0,r,r,-pi*.32,pi*.83,18),...arc(0,0,r-w,r-w,-pi*.32,pi*.83,18).reverse()],lo,hi,c,c,true)
  }
  fan(1.708,.743,.026,.487,0x914225)
  fan(1.681,.194,.483,.805,0x703827)
  fan(1.984,.351,.784,.837,honey)
  for(let i=0;i<6;i++){
    const t=-.86+i*.643
    a.post(1.823*Math.cos(t),1.823*Math.sin(t),.063,.063,.021,.79,0xa96b35)
  }
  pot(s,432.935,-68.221,1.031)
  pot(s,428.482,-68.28,.971)
}

export function firstBridge(s){
  const g=floor(s,2),h=levels[3]-levels[2]-.376
  bridgeStacks(g,2,h)
  // Through the three openings the front row of desks sits against
  // the folded curtain wall. Leave a crossing behind their chairs.
  for(const x of [411.325,415.861,420.112,424.208,428.953]){
    oakDesk(g,x,-49.678,3.198,0,3,1.29)
    g.diffuser(x,-49.674,2.97,1.234,.171,3.457,3.235,1.548)
  }
  for(const x of [418.011,423.562,430.138])pot(g,x,-47.932,.966)
  g.post(420.604,-50.714,25.146,4.76,3.035,3.455,white,white,0,true)
  g.k.passage('Library · 3F window seats',g.q(426.773,-51.543),g.q(422.63,-51.593),
    g.q(421.167,-51.614),g.q(417.959,-51.629))
  // A darker strip makes the narrowing bridge read as one continuous
  // carpeted path rather than a patch of the adjoining entrance tiles.
  g.fill([[426.369,-61.955],[426.004,-53.472],[427.977,-53.472],[429.151,-59.482],[429.151,-61.955]],
    'studyCarpet',.022,0xe4efff)
  walnutSeat(g)
  bamboo(g)
  const back=inside(g,424.827,-62.616,0,-pi/2)
  back.post(0,0,.986,.437,.01,.108,0x3e3933)
  back.post(0,0,.874,.139,.103,1.947,white)
  back.sign([-.421,.081],[.421,.081],1.52,1.91,'3F','大学图书馆',{fg:'#852d37',bg:'#f3eddd'})
  for(let i=0;i<9;i++)back.panel([-.339,.081],[.264+.032*(i%3),.081],1.427-i*.105,1.445-i*.105,0x787477)
  column(g,420.661,-62.914,.414,0,h,milk,16)
  column(g,431.846,-63.028,.411,.015,3.079,0xc6bfb3,16)
  column(g,439.914,-60.251,.381,.013,3.11,0xc6bfb3,16)
  // Follow the curve above the lower flight. A rectangular soffit
  // would stick out into the stairwell and cover the poem.
  g.base([...arcBand(.193),...arcBand(2.11).reverse()],3.022,3.32,white,white,true)
  for(let j=0;j<6;j++)g.diffuser(...eastArc(.071+.162*j,.755),3.01,.132,.13,2.702,3.522,1.123)
  // Lighting follows the hallway behind the staircase, stopping at the void.
  g.post(421.942,-65.62,14.883,7.012,3.021,3.289,white,white,0,true)
  g.post(434.345,-66.547,9.972,5.224,3.021,3.289,white,white,0,true)
  for(let j=0;j<10;j++)for(let i=0;i<3;i++){
    const x=415.621+2.386*j,v=-62.924-2.227*i
    if(j>5&&i===0)continue
    g.diffuser(x,v,3.001,.112,.112,2.775,3.676,.978)
    g.post(x,v,.138,.131,2.999,3.026,white,white,0,true)
  }
  s.k.flush('University Library · 3F bridge, lower stacks and new bamboo')
}
