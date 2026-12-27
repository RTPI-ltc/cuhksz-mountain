// End panels of the shelving on 4F are visible at very short range.
// The two legible class ranges are typeset here. The carved mark and
// rows of small print are schematic and contain no copied artwork.
import {pi,signs} from './site.js'
import {inside} from './library-plan.js'
import {beam,column} from './spatial.js'
import {oakDesk} from './library-seats.js'
import {shelf,lounge} from './library-fixtures.js'
import {pot,lights} from './sports-fixtures.js'
const oak=0xb57c42,rim=0xe0ad71,shadow=0x734024,white=0xf3f1ec
const ceiling=3.077

function rangeTag(a,side){
  const title=side>0?'VM-TL':'TJ-TK'
  const labels=side>0?['TS-VM','TL-TS']:['TJ-TK','TK']
  const tag=a.k.art.illustration('Library · '+title,448,304,(c,W,H)=>{
    c.fillStyle='#f3f0e9';c.fillRect(0,0,W,H)
    c.lineWidth=1.7;c.strokeStyle='#433a32'
    c.strokeRect(12,13,424,258)
    c.fillStyle='#292524';c.textAlign='center'
    c.font='bold 49px Georgia,serif';c.fillText(title,224,74)
    c.fillRect(12,88,424,2);c.fillRect(12,126,424,1.5)
    c.fillRect(223,88,1.8,182)
    for(let j=0;j<2;j++){
      c.fillStyle='#2e2d29';c.font='bold 30px Georgia,serif'
      c.fillText(labels[j],117+212*j,118)
      c.font='bold 18px Georgia,serif'
      const rows=side>0?(j?['TL','TR','TS']:['TS','UA','V','VM']):(j?['TK']:['TJ','TK'])
      for(let i=0;i<rows.length;i++){
        c.fillStyle='#302b29';c.fillText(rows[i],39+212*j,155+i*31)
        c.fillStyle='#989189'
        c.fillRect(69+212*j,146+i*31,93+37*Math.sin(i+2*j),2.3)
        c.fillRect(69+212*j,155+i*31,37+28*Math.sin(i*4-2*j),2.3)
      }
    }
    c.fillStyle='#411435';c.fillRect(12,280,424,5)
  })
  const p=(x,y)=>a.q(x,.053,y)
  tag([p(-.253,1.584),p(.253,1.584),p(.253,1.927),p(-.253,1.927)])
}

function moulding(s,u,v,t,hero){
  const a=inside(s,u,v,0,t<0?0:pi)
  const {k,q}=a
  a.post(0,0,.667,.085,.013,2.301,oak)
  const wall=(x,y,w,h,col,d=.044)=>{
    const p=(i,j)=>q(x+w*i,d,y+h*j)
    k.art.put('blondeOak',[p(0,0),p(1,0),p(1,1),p(0,1)],[[0,0],[w*.52,0],[w*.52,h*.58],[0,h*.58]],col)
  }
  wall(-.321,.023,.642,2.249,0xe8b684)
  for(const [y,h,w,c] of [[.08,.113,.701,shadow],[1.083,.061,.652,rim],[2.29,.059,.727,shadow],
    [2.342,.036,.771,rim],[2.374,.025,.817,oak]])a.post(0,.036,w,.095,y-h/2,y+h/2,c)
  for(const j of signs)a.post(j*.304,.043,.052,.051,.126,2.273,oak,rim)
  if(!hero)return
  const path=[[-.274,2.147]]
  for(let j=0;j<=12;j++){
    const r=(j/12-.5)*pi*.751
    path.push([.202*Math.sin(r),2.097+.143*Math.cos(r)])
  }
  path.push([.274,2.147])
  for(let i=1;i<path.length;i++){
    const at=(j,d=0)=>q(path[j][0],.058,path[j][1]+d)
    beam(k,at(i-1),at(i),.014,.013,shadow)
    beam(k,at(i-1,-.013),at(i,-.013),.013,.009,rim)
  }
  // Small relief carved into the top rail.
  for(const j of signs){
    const at=(x,y)=>q(j*x,.054,y)
    const L=[at(0,1.974),at(.045,2.012),at(.055,2.096),at(0,2.081)]
    for(let i=1;i<L.length;i++)beam(k,L[i-1],L[i],.007,.006,shadow)
    for(let i=0;i<3;i++)beam(k,at(.006,2.012+i*.024),at(.034,2.021+i*.024),.004,.005,rim)
    beam(k,at(.005,1.956),at(.081,1.98),.006,.008,shadow)
  }
  rangeTag(a,t)
}

function cases(g){
  for(let j=0;j<9;j++){
    const x=-1.142-2.433*j
    for(const t of signs){
      // Pull one row back from the reading table in the left-hand bay.
      const z=j===1&&t>0?4.891:.994
      const end=t>0?6.746:6.938
      shelf(g,[x,z*t],[x,end*t],7,.673)
      moulding(g,x,(z-.036)*t,t,j===0)
      for(const m of signs){
        for(let p=1;p<7;p++){
          g.post(x+.334*m,(end+z)*t/2,.041,end-z,.044+.311*p,.071+.311*p,0xcbc5b7,white)
        }
      }
      g.post(x,(end+z)*t/2,.795,end-z+.213,2.347,2.388,oak,rim,0,true)
    }
  }
  oakDesk(g,-3.658,2.768,2.722,pi/2,2,1.224)
  g.patch(-1.489,.137,.136,.129,white,.031)
  g.patch(-1.489,.154,.056,.039,0x6c635b,.032)
}

function returning(g){
  // White three-level return shelf, then three burgundy leather sections.
  g.k.span?.(g,'case',1.064,-3.602,.585,4.193)
  for(let j=0;j<=3;j++)g.post(1.064,-3.602,.592,4.193,.073+j*.335,.104+j*.335,white)
  for(let j=0;j<=4;j++)g.post(1.064,-5.678+1.038*j,.579,.031,.039,1.111,0xe1e1dc,white)
  g.post(1.064,-3.602,.073,4.161,.052,1.112,white)
  for(let j=0;j<3;j++){
    const z=-.049+2.174*j
    lounge(g,1.128,z,2.158,pi/2,0x582730)
    g.post(.785,z,.164,2.022,.853,.909,0x6e393c)
  }
  column(g,2.789,-2.622,.463,.018,4.235,0xd4cfc4,18)
  column(g,2.789,-2.622,.474,.014,.082,0xe7e4df,18)
  // The shelves face long worktables with their short ends to the glass.
  for(const z of [-5.272,-1.853,1.261,4.612,7.941]){
    for(const x of [5.935,10.315])oakDesk(g,x,z,3.831,0,3,1.449)
  }
  for(let i=0;i<6;i++)pot(g,14.187,-5.27+i*2.534,1.252)
}


function lamps(g){
  const h=ceiling
  g.post(-9.863,.08,25.393,17.796,h,h+.127,white,white,0,true)
  g.post(3.018,.08,.262,17.804,h,4.232,white,white,0,true)
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){
    const x=-2.968-2.439*i,z=-6.376+j*3.161
    g.post(x,z,.765,.617,h-.057,h+.026,0xafa496,white,0,true)
    g.diffuser(x,z,h-.069,.738,.583,3.23,h+.273,1.087)
    if(j===2)for(let t=0;t<6;t++)g.post(x+.031,z-.367-t*.071,.652,.032,h-.013,h+.015,0x685c56,white,0,true)
  }
  for(let j=0;j<6;j++){
    const z=-6.28+j*2.646
    g.post(.128,z,.204,2.471,h-.045,h+.023,0x5a5147,white,0,true)
    g.diffuser(.128,z,h-.052,.154,1.692,2.936,3.652,.949)
    for(let i=0;i<4;i++){
      const x=3.282+3.177*i
      g.post(x,z,.149,.149,4.161,4.227,0xe3dfd5,white,0,true)
      g.diffuser(x,z,4.15,.123,.128,3.711,4.366,1.417)
    }
  }
}

export function openStacks(g,panes){
  cases(g)
  returning(g)
  lamps(g)
  g.patch(-4.097,.342,36.914,18.332,'studyCarpet',.023,0xfff9ee)
  // Preserve a corridor behind the two pairs of windows and the stack
  // rows so the room can also be entered without crossing the desks.
  for(const [a,b] of [[-22.535,-16.088],[-13.835,-.277],[1.223,6.558]]){
    g.post((a+b)/2,-8.463,b-a,.161,.008,ceiling,white)
  }
  for(const [a,b] of [[-22.535,-1.878],[.778,11.097]]){
    g.post((a+b)/2,9.552,b-a,.167,.017,ceiling,white)
  }
  for(const x of [-1.588,-.057]){
    g.post(x,9.552,.105,.141,.008,ceiling,0x423c32)
    g.post(x+.651,9.552,.108,.145,.008,ceiling,0x423c32)
    g.post(x+.349,9.552,.655,.141,1.883,1.951,0x423c32)
    lights(g,panes,[x,9.552],[x+.646,9.552],1,.933,3,.049)
  }
  g.post(-.558,9.552,2.747,.167,.004,.958,white)
  g.post(-.491,9.552,.871,.143,.004,ceiling,white)
  g.post(.733,9.552,.193,.173,.004,ceiling,white)
  g.post(.334,8.782,.862,.627,.742,.782,rim)
  for(const side of signs)g.post(.334+side*.348,8.782,.053,.481,.003,.761,0x87807a)
  const q=g.q
  g.k.passage('Library · 4F stack aisle',q(-23.287,0),q(-11.396,0),q(-1.023,0),q(0,0))
  g.k.passage('Library · 4F stack ends',q(.064,-7.746),q(.046,0),q(.027,6.971),q(2.865,6.881))
  g.k.passage('Library · 4F window tables',q(2.865,6.881),q(2.964,2.838),q(12.701,2.833),q(12.683,-4.224))
  g.k.flush('University Library · 4F technology stacks and tall window')
}
