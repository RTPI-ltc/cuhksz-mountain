// Original Longxiang Avenue entrance. The four stone pylons mark the older
// route to the Clock Tower. University tour 290, checked against 26–31.
import {site,lowerGrid,arc,signs,pi} from './site.js'
import {edge,volume,frame,milk,metal,concrete} from './envelope.js'
import {column} from './spatial.js'
import {hatch} from './streetscape.js'
import {flowerTrough} from './horticulture.js'

export function oldGate(k){
  const s=site(k)
  const g=site(k,[...s.p(14.07,138.12),lowerGrid[2]+.061])
  const p=site(k,[...g.p(0,0),g.angle],52.73)
  const silver=0xd9d4d3,coal=0x34323b
  g.patch(0,5.31,58,18.92,'terrazzo',.11)
  g.patch(-.05,16.784,79.3,5.081,'asphalt',.135)
  g.patch(0,9.7,8.613,22.67,'asphalt',.172)
  g.fill([[-4.31,9.44],[-4.89,13.397],[-7.53,15.445],[7.49,15.445],[5.32,13.88],[4.28,10.23]],'asphalt',.178)
  hatch(g,.09,17.474,18.96,3.219,0xe8bc61)
  g.patch(.13,25.376,8.63,12.894,'asphalt',.169)
  for(const j of signs){
    for(let i=0;i<2;i++){
      const x=j*(4.893+i*4.197),h=9.557
      p.post(x,0,.795,1.131,-.693,h,0xb5b0ab,silver)
      p.panel([x-.389,.579],[x+.389,.579],.241,h-.04,'porcelain',0xf4eeee)
      for(let l=0;l<10;l++)p.post(x,0,.801,1.139,.262+l*.919,.282+l*.919,0x99979b)
      for(const m of signs){
        p.post(x+.269*m,.136,.041,1.119,.18,h,0xd6d4d8)
        p.post(x,.485*m,.917,.124,h-.093,h+.093,metal)
      }
      p.post(x,.02,.341,3.428,h-2.014,h-1.214,0xc3c0c1)
      p.post(x,.023,1.006,1.431,-.59,.284,0xbab8b4)
      p.post(x,.029,.859,1.307,.283,.455,silver)
      if(j===1&&i===1){
        p.post(x-.327,.387,.273,.831,6.815,7.104,metal)
        p.post(x-.327,.846,.326,.179,6.766,7.183,frame)
      }
    }
    // Square blocks in front of the columns, round bollards at the kerb.
    for(let i=0;i<3;i++){
      const x=j*(5.029+i*1.852)
      g.post(x,1.563,.44,.479,-.291,.981,0xc8c6c2,milk)
    }
    for(const z of [3.041,5.43,7.85]){
      column(g,j*4.77,z,.216,-.209,.671,0xaaa8aa,10)
      column(g,j*4.77,z,.217,.521,.573,0x858283,10)
    }
    const bent=[[4.381,1.1],[4.381,9.674],...arc(8.791,9.674,4.41,4.116,pi,.5*pi,9),[28,13.836]]
    g.path(bent.map(([x,z])=>[x*j,z]),.229,silver,.239)
    for(const z of [2.27,9.97])g.patch(8.537*j,z,6.35,.094,0x90908d,.16)
  }
  for(let j=-4;j<=4;j++)g.patch(j*.967,6.567,.51,6.367,0xf5f4eb,.226)

  // Bilingual school name recessed in stone, west of the vehicle opening.
  const m=site(k,[...g.p(-20.145,-1.92),g.angle-.09],52.67)
  m.post(0,.061,16.165,1.125,-.973,3.742,0xb4a6a2,0xeeeae7)
  m.panel([-7.874,.648],[7.87,.648],.702,3.628,'quartz',0xf6f2f2)
  const name=edge(m,[-7.874,.649],[7.87,.649])
  name.sign(.437,15.213,1.117,3.466,'香港中文大學（深圳）','The Chinese University of Hong Kong, Shenzhen',
     {fg:'#35323a',font:'700',serif:true},.028)
  m.post(0,1.11,17.602,2.921,.147,.757,concrete)
  m.patch(0,1.188,17.436,2.723,'hedge',.773)
  for(let i=-3;i<=3;i++)flowerTrough(m,2.51*i,2.707,2.26,.681,.064)
  for(let i=0;i<8;i++){
    const x=-16.79-i*5.414
    g.tree(x,-6.792+i*.453,3.38+i%3*.548,.187+i*.074)
    if(i>2)g.tree(x+.426,8.943+i*.241,4.663,.46)
  }
  g.light(-16.171,12.91,9.431)
  // Booth, shade tent, digital screen and retractable barrier. The central
  // gap stays open in the playable map.
  const G=volume(p,5.919,-12.53,3.691,4.742,-.713,3.487,'basalt','roof')
  for(const e of G)e.curtain(1.242,3.265,1,1.011,{trim:frame,fins:.113,d:.042})
  p.post(5.919,-12.53,4.591,5.234,3.429,3.761,coal,metal,0,true)
  const x=6.517,z=-7.645
  for(const i of signs)for(const j of signs)p.post(x+i*1.945,z+1.79*j,.061,.07,.081,2.971,metal)
  const cloth=[[x-2.101,z-1.94],[x-2.101,z+1.94],[x+2.102,z+1.94],[x+2.102,z-1.94]]
  for(let i=0;i<4;i++){
    const a=cloth[i],b=cloth[(i+1)%4]
    k.triangle(p.q(...a,2.97),p.q(...b,2.97),p.q(x,z,3.965),milk)
    p.panel(a,b,2.727,2.976,0xe5e6e7)
  }
  p.post(6.844,-7.72,3.714,.81,-.28,1.073,0x56626f,concrete)
  for(const i of signs){
    p.post(i*3.712,-11.632,.572,.516,-.64,1.42,0xb19a5d,coal)
    const count=k.ride?2:17
    for(let j=0;j<count;j++){
      const a=(3.531-j*.2)*i
      p.post(a,-11.653,.073,.156,.323,1.26,metal)
      p.post(a,-11.652,.086,.175,.939,1.079,j%2?0xa54438:milk)
    }
    p.post(-5.628+i*.61,-4.736,.115,.151,-.239,2.247,frame)
  }
  p.post(-5.628,-4.704,1.999,.135,1.485,2.731,0x3e5267)
  p.sign([-6.491,-4.623],[-4.776,-4.623],1.62,2.61,'入校指引','VISITORS',{bg:'#566783',fg:'#f1f3ed'})
  k.flush('Old Gate · pillars and security checkpoint')
}
