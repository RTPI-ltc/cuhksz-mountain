// The silhouettes do most of the work up close. Shelf edges, end panels
// and dividers have depth. Spines and call-number strips share one tile.
import {site,between,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {chair} from './hall-furniture.js'
import {inside} from './library-plan.js'
import {pot} from './sports-fixtures.js'
export const oak=0xb77d47,honey=0xd5a66d,ivory=0xf4f1e8,iron=0x303336,burgundy=0x992839

function canvasBooks(f,span,tall,cols,rows,depth,dark){
  const {k,q}=f
  const row=tall/rows,len=span/cols
  const t=k.art
  const u=span/2
  const tone=dark?0x966039:oak
  for(const j of signs){
    const z=(depth*.5-.044)*j
    const pts=[q(-u*j,z,.079),q(u*j,z,.079),q(u*j,z,tall+.079),q(-u*j,z,tall+.079)]
    t.put('stacks',pts,[[0,0],[cols*.5,0],[cols*.5,rows*.2],[0,rows*.2]],dark?0xcfc4bb:0xfffbf2)
    if(rows>9){
      for(let r=2;r<rows;r+=3){
        const h=.079+r*row-.019
        f.panel([-u,z+j*.036],[u,z+j*.036],h,h+.034,tone)
      }
    }
  }
  for(let i=0;i<=cols;i++){
    const x=i*len-u
    if(i===0||i===cols||i%3===0)f.post(x,0,.058,depth,.04,tall+.132,tone)
    else for(const j of signs)f.panel([x-.022,depth*.5*j],[x+.02,depth*.5*j],.074,tall+.102,tone)
  }
  f.post(0,0,span+.07,depth,.003,.1,0x845636)
  f.post(0,0,span+.122,depth+.062,tall+.079,tall+.172,tone,honey,0,true)
}
export function shelf(s,a,b,rows=7,d=.684,label='',dark=false){
  const f=edge(s,a,b),w=f.w
  const g=inside(f.l,w/2,0)
  const h=rows*.311,cols=Math.max(1,Math.round(w/.898))
  s.k.span?.(g,'case',0,0,w-.03,d-.019)
  canvasBooks(g,w,h,cols,rows,d,dark)
  if(label)for(const j of signs){
    const e=edge(g,[j*(w/2+.042),j*.235],[j*(w/2+.042),-j*.235])
    e.bar(0,.47,1.446,1.762,0x6a563e,.024,.015)
    e.sign(.009,.461,1.457,1.746,label,'',{bg:'#f2eddb',fg:'#4a3833',font:'700'},.055)
  }
}
export function stacks(s,x,z,len,n,space,a=0,letters='',rows=7){
  const P=inside(s,x,z,0,a)
  for(let j=0;j<n;j++){
    shelf(P,[space*j,-len/2],[space*j,len/2],rows,.668,letters[j]||'')
  }
}
export function pad(s,x,z,y=.788,hue=0x773638,yaw=0){
  const p=inside(s,x,z,y,yaw)
  p.post(0,0,.26,.317,0,.028,0xf6f0d4,hue)
  p.patch(0,-.033,.14,.017,ivory,.032)
  p.patch(-.106,0,.015,.312,0x353738,.033)
}
export function screen(s,x,z,y=.789,yaw=0){
  const p=inside(s,x,z,y,yaw)
  p.post(0,0,.261,.169,0,.02,iron)
  p.post(0,0,.061,.074,.018,.211,iron)
  p.post(0,0,.519,.047,.151,.476,iron)
  p.panel([-.24,.027],[.24,.027],.181,.456,0x335575)
  p.panel([-.239,.028],[.24,.028],.193,.206,0x77b0c4)
  p.post(0,.222,.346,.129,0,.025,0x565759)
}
export function readingTable(s,x,z,pairs=5,a=0,mode='oak'){
  const g=inside(s,x,z,0,a)
  const pitch=1.114,L=pitch*pairs-.073,l=L/2,pc=mode==='media',d=pc?.774:.681
  s.k.span?.(g,pc?'computer':'table',0,0,L,2*d+1.05)
  g.post(0,0,L,2*d,.72,.793,oak,pc?0xe7bb85:0xc9915b,0,true)
  if(pc)g.post(0,0,L,.065,.791,1.194,0x9b7043)
  for(const side of signs){
    for(const j of signs){
      g.post((l-.092)*j,(d-.091)*side,.094,.093,.009,.724,pc?iron:oak)
      g.post((l-.092)*j,(d-.091)*side,.101,.104,0,.042,iron)
    }
    g.post(0,side*(d-.061),L-.147,.064,.613,.735,pc?iron:oak)
    for(let j=0;j<pairs;j++){
      const u=(j-(pairs-1)*.5)*pitch
      const r=u*z+side*x*1.07
      const offset=.137*Math.sin(r+j)
      chair(g,u,(d+.229+offset)*side,(side<0?pi:0)+.129*Math.cos(r),pc?ivory:0xd5ae76,!pc)
      if(pc)screen(g,u,.213*side,.793,side<0?pi:0)
      else if(Math.cos(r*3.81)>.643)pad(g,u-.117,.37*side,.793,Math.sin(r)>0?burgundy:0x48657c,.238*Math.sin(r))
    }
  }
  if(!pc){
    for(let j=0;j<pairs;j+=2){
      const u=Math.min(l-.323,(j+.5-(pairs-1)*.5)*pitch)
      g.post(u,0,.042,.041,.776,1.238,metal)
      g.post(u,0,1.417,.093,1.214,1.275,metal,ivory)
      g.patch(u,0,.274,.123,0x4e453a,.8)
      g.diffuser(u,0,1.2,1.32,.063,1.512,.645,.218)
    }
  }else{
    for(let j=1;j<pairs;j+=2){
      g.post(j*pitch-(L+.073)/2,0,.039,d*2,.793,1.157,0xa97f53)
    }
  }
}
export function lounge(s,x,z,length,a=0,c=0x9ca343){
  const f=inside(s,x,z,0,a)
  s.k.span?.(f,'bench',0,0,length,.841)
  for(const t of signs)for(const i of signs)f.post((length/2-.146)*t,.281*i,.044,.044,0,.171,metal)
  f.post(0,0,length,.841,.124,.447,c)
  f.post(0,.332,length,.179,.407,.889,c)
  for(const j of signs)f.post((length/2-.069)*j,0,.142,.837,.443,.721,c)
  const n=Math.round(length/.831)
  for(let j=1;j<n;j++)f.patch((j/n-.5)*length,-.08,.023,.644,0x716749,.451)
}

export function teaTable(s,x,z,a=0,c=ivory){
  const g=inside(s,x,z,0,a)
  s.k.span?.(g,'cafe',0,0,1.839,1.839)
  g.base(arc(0,0,.471,.471,0,pi*2,12),.709,.751,c,ivory,true)
  g.base(arc(0,0,.284,.284,0,2*pi,10),.002,.031,metal)
  column(g,0,0,.043,.023,.732,metal,7)
  for(let i=0;i<3;i++){
    const theta=i*pi*2/3
    chair(g,-.743*Math.sin(theta),.743*Math.cos(theta),theta,c)
  }
}

export function referenceDesk(s,x,z,w,a=0){
  const f=inside(s,x,z,0,a)
  s.k.span?.(f,'desk',0,0,w,.721)
  f.post(0,0,w,.721,.019,1.003,ivory,honey)
  f.post(0,0,w+.054,.796,1.001,1.051,oak,ivory)
  f.post(0,.398,w,.036,.021,.109,frame)
  for(const j of signs){
    screen(f,w*.27*j,0,1.057,pi)
    chair(f,.268*w*j,-.951,pi,iron)
  }
  f.post(w*.387,0,.273,.061,1.052,1.311,burgundy)
}
export function access(s,x,z,n=2){
  for(let j=0;j<=n;j++){
    const X=x+(j-.5)*1.389
    s.post(X,z,.276,1.262,.009,.92,metal,0xbdbebd)
    s.post(X,z,.239,1.208,.917,.983,0x6a7174,0x3f4545)
    s.post(X,z+.281,.147,.212,.981,1.002,0x457766,0x59da96)
    s.post(X,z-.351,.044,.053,.977,1.374,iron)
    s.post(X,z-.351,.184,.084,1.301,1.548,iron)
    s.panel([X-.073,z-.306],[X+.074,z-.306],1.331,1.52,0x7c9daa)
  }
  for(const j of [-1,n])pot(s,x+(j-.015)*1.389,z+.114,.972)
}

// Doors and indicators are drawn at the plan's vertical circulation core.
// The visible door returns are fixed. The open route is the adjacent stair.
export function liftBank(s,i,hi){
  s.k.span?.(s,'lift',411.911,-58.645,3.835,6.671)
  const e=edge(s,[409.994,-61.98],[413.829,-61.98])
  e.bar(0,e.w,-.03,hi,0xbcae9f,6.671,.001)
  const back=edge(s,[413.829,-61.98],[409.994,-61.98])
  back.panel(.01,e.w-.01,.009,hi,'limestone',.037)
  for(const u of [.932,2.863]){
    back.bar(u-.717,u+.717,.01,2.478,metal,.084,.043)
    for(const j of signs){
      const x=u+.287*j
      back.panel(x-.273,x+.273,.013,2.302,0xbdbebd,.132)
    }
    back.panel(u-.148,u+.148,2.356,2.564,iron,.144)
    back.sign(u-.089,u+.089,2.373,2.531,String(i+1),'',{fg:'#fdad5c',bg:'#212124'},.156)
  }
  back.bar(1.813,2.005,.817,1.204,iron,.08,.051)
  back.panel(1.838,1.98,.996,1.099,0xf7d38f,.144)
  const side=edge(s,[409.994,-61.98],[409.994,-55.309])
  side.sign(.246,1.87,1.187,2.809,(i+1)+'F','',{fg:'#fdf7e7',bg:'#8e2a36',font:'800'},.037)
}
