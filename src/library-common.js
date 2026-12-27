// Shared details seen on 1F and 2F. Dimensions in metres. Locker totals
// follow the library equipment guide. Row spacing is a visual estimate.
import {arc,pi,signs} from './site.js'
import {metal,frame} from './envelope.js'
import {inside} from './library-plan.js'
import {beam} from './spatial.js'
import {lights} from './sports-fixtures.js'

const silver=0xb1ae9f,ivory=0xf9f4e7,dark=0x262524,alloy=0x989995
export function phoneRest(g,x,z,angle,n=168,shade=0x176443){
  const a=inside(g,x,z,0,angle),{q,k}=a
  const rows=8,cols=n/rows,w=cols*.129,L=w/2,h=1.367
  k.span?.(a,'locker',0,.135,w+.078,.27)
  a.post(0,0,w+.697,.167,0,2.976,shade)
  a.post(0,.156,w+.078,.239,.011,h+.219,0x86877e,ivory)
  for(let r=0;r<rows;r++){
    const h=.069+.171*r
    a.post(0,.276,w,.035,h,h+.017,silver,ivory)
  }
  const draw=k.art.illustration('Library · phone lockers '+n,cols*46,rows*58,(c,w,h)=>{
    c.fillStyle='#746f63';c.fillRect(0,0,w,h)
    c.font='14px Helvetica';c.textAlign='center'
    for(let i=0;i<n;i++){
      const x=i%cols*46,y=Math.floor(i/cols)*58
      c.fillStyle=i%5?'#e3e0d7':'#d9d8cc';c.fillRect(x+1,y+1,44,56)
      c.fillStyle='#5a5350';c.fillText(String(i+1),x+23,y+21)
      c.fillStyle='#84847a';c.fillRect(x+9,y+28,28,11)
      c.fillStyle='#272929';c.fillRect(x+11,y+29,22,9)
      c.fillStyle=i%3?'#79a043':'#c6352a';c.fillRect(x+14,y+31,4,4)
      c.fillStyle='#a18d76';c.fillRect(x+17,y+43,13,4)
    }
  })
  draw([q(-L,.284,.074),q(L,.284,.074),q(L,.284,h+.074),q(-L,.284,h+.074)])
  a.sign([-L,.288],[L,.288],h+.084,h+.204,'手 机 休 息 处','',{bg:'#e9e4d7',fg:'#51452c'})
  a.sign([-L+.071,.093],[L-.071,.093],1.889,2.431,'手机休息处','Cellphone Rest Area',
    {fg:'#fff8d5',serif:true})
}

export function reader(s,x,z,n=2){
  // Narrow stainless body, clear swinging leaf, card reader and status light.
  for(let i=0;i<=n;i++){
    const u=x+i*1.163
    s.post(u,z,.196,1.042,0,.071,dark)
    s.post(u,z,.201,1.047,.063,.962,alloy,silver)
    s.post(u,z,.193,.934,.961,1.003,metal,silver)
    s.post(u,z+.172,.138,.261,1,1.032,dark)
    s.post(u,z+.203,.107,.139,1.031,1.045,0x8fade0)
    s.post(u,z+.226,.058,.034,1.042,1.386,frame)
    s.post(u,z+.244,.169,.069,1.302,1.561,dark)
    for(const j of signs){
      const t=z+.528*j
      s.post(u,t,.17,.018,.071,.901,silver)
      s.post(u,t+.014*j,.128,.013,.629,.771,dark)
      const p=(i,h)=>s.q(u+i,t+j*.025,h)
      for(const m of signs)beam(s.k,p(m*.029,.672),p(-m*.029,.73),.012,.014,i?0xbf2d29:0x69b347)
    }
    s.post(u,z-.283,.205,.129,.989,1.016,0x749b7f)
    if(i<n){
      s.post(u+.122,z-.091,.047,.607,.181,.879,0xb3baa9)
      s.post(u+.129,z-.091,.042,.644,.858,.891,silver)
    }
  }
}

export function cafeSet(s,x,z,az=0,count=3){
  const g=inside(s,x,z,0,az)
  s.k.span?.(g,'cafe',0,0,1.968,1.913)
  g.base(arc(0,0,.434,.434,0,2*pi,12),.576,.617,0xdac093,ivory,true)
  for(let i=0;i<3;i++)beam(s.k,g.q(...s.k.point(0,0,.31,0,i*pi*2/3),.02),g.q(0,0,.601),.029,.037,ivory)
  // A coloured shell on a splayed wire sled.
  for(let j=0;j<count;j++){
    const t=j*2*pi/count+.29
    const a=inside(g,-.776*Math.sin(t),.776*Math.cos(t),0,t)
    const c=[0xac3021,0xe8bc33,0x8fb338,0xc35e26][(j+Math.round(az*7+12))%4]
    for(const m of signs){
      beam(s.k,a.q(.19*m,-.221,.02),a.q(.19*m,.221,.02),.017,.016,ivory)
      for(const l of signs)beam(s.k,a.q(.19*m,.22*l,.026),a.q(.152*m,.092*l,.41),.016,.017,ivory)
    }
    const b=(t,r=1)=>a.q(r*.335*Math.sin(t),r*.286*Math.cos(t),.419+r*(.163+.145*Math.cos(t)))
    for(let i=0;i<12;i++){
      s.k.quad(b(i*pi/6,.58),b((i+1)*pi/6,.58),b((i+1)*pi/6),b(i*pi/6),c)
    }
    a.base(arc(0,0,.262,.229,0,pi*2,8),.39,.548,c,c,true)
  }
}

export function courtDoors(s,panes){
  const g=inside(s,420.95,-55.055,-2.181,.294)
  const {k,q}=g,h=3.493
  // The glazed entry turns away from the main grid. Tie the two ends
  // back to the straight court facade with short runs of glass.
  const ends=[[-3.824,407.68,5],[3.824,426.32,1]]
  for(const [u,x,count] of ends){
    const b=g.uv(s.p(x,-53.963))
    lights(g,panes,[u,0],b,count,.027,h,.084,silver,false)
    g.post(u,0,.395,.412,-.02,h+.08,ivory)
    g.post(u,0,.476,.43,0,.133,alloy)
    const j=Math.sign(u)
    lights(g,panes,[j*.731,0],[j*3.334,0],2,.044,3.082,.083,silver,false)
    g.post(j*3.492,0,.352,.182,.01,3.137,ivory)
    for(const y of [.161,2.948])g.post(j*2.042,.021,2.649,.143,y,y+.075,silver)
    g.post(j*.739,-.491,.072,.941,.011,.109,silver)
    g.post(j*.739,-.491,.072,.941,2.94,3.013,silver)
    g.post(j*.739,-.926,.087,.081,.084,2.966,silver)
    panes.push([q(.739*j,-.93,.113),q(.739*j,-.05,.113),q(.739*j,-.05,2.969),q(.739*j,-.93,2.969)])
    g.post(j*.661,-.793,.027,.035,.744,1.912,metal)
  }
  g.post(0,0,7.652,.317,3.039,4.691,ivory)
  g.post(0,.032,1.559,.181,2.982,3.081,silver)
  for(const v of [-1,0,1]){
    const u=v*1.736
    g.post(u,-.181,.437,.084,3.142,3.321,0x26322f)
    g.sign([u+.188,-.232],[u-.188,-.232],3.153,3.312,'出口','EXIT',{bg:'#164e35',fg:'#e3f8df'})
  }
  g.post(0,0,7.662,.243,-.037,.014,alloy)
  k.threshold(q(0,0,.014),g.angle,1.341)
  k.passage('Library · court gate',q(0,1.409),q(0,0,.014),q(0,-1.352))
}
