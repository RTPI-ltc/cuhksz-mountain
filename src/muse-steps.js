// University panoramas 33712848 (door), 69984403 (lawn) and 69984549
// (court). The three flights and the planting sit on the same fill as
// the high court. Dimensions, riser count and the far approach are estimates.
import {site,signs,pi} from './site.js'
import {beam} from './spatial.js'
import {spray} from './horticulture.js'
import {museFrame} from './streetscape.js'
import {museCrest} from './muse-crest.js'

export const courtDatum=87.011
const toe=-52.314,centre=-15.998,low=82.294,high=courtDatum+.251
const rise=(high-low)/29,going=.327,landing=1.565,width=9.788
const end=toe-going*29-landing*2
const tread=i=>toe-i*going-(i>=9?landing:0)-(i>=19?landing:0)
const stone=0xb6ada0,cap=0xd7d1bb,grey=0x626465
function plantain(s,x,z,y,phase){
  const {k,q}=s
  for(let i=0;i<9;i++){
    const a=i*2.39+phase,b=.33+.378*(1+.833*Math.sin(a*3.6))
    const h=1.794+.765*Math.sin(a*3.6+phase)-.638*b
    const p=(r,u,v)=>q(x+r*Math.cos(a)-u*Math.sin(a),z+r*Math.sin(a)+u*Math.cos(a),y+v)
    const A=p(.041,0,0),B=p(.33*b,0,h*.467),M=p(.761*b,0,h*.839),C=p(b,0,h)
    beam(k,A,B,.031,.036,0x526a37,.025,.026)
    const tone=[0x486b32,0x3a7436,0x417447,0x709249,0x315b2a][i%5]
    for(const j of signs){
      const U=p(.62*b,j*.156,h*.657),V=p(.873*b,j*.135,h*.871)
      k.triangle(B,M,U,tone)
      k.triangle(M,V,U,tone)
      k.triangle(M,C,V,tone)
    }
  }
}
function nameplate(c,w,h){
  c.fillStyle='#886039';c.textAlign='center';c.font='bold 175px "STKaiti","Songti SC",serif'
  c.fillText('思廷書院',w/2,h*.69,w*.91)
  c.font='bold 62px Georgia,serif'
  c.fillText('M U S E   C O L L E G E',w/2,h*.95,w*.977)
}
function stairs(k){
  const s=site(k,museFrame,low),{q,post,patch}=s
  const crest=museCrest(k),name=k.art.illustration('Muse College · stair lettering',768,320,nameplate)
  // All art is carried by vertical risers. No floating panel bridges the
  // horizontal treads or obstructs people going through the middle.
  for(let i=0;i<29;i++){
    const x=tread(i),y=i*rise,d=going+((i===8||i===18)?landing:0)
    post(x-d/2,centre,d+.003,width,-.224,y+rise,stone,cap)
    patch(x-.046,centre,.033,width-.141,0xbab5a7,y+rise+.004)
    if(i===8||i===18)patch(x-d/2-.157,centre,landing-.032,width-.091,'granite',y+rise+.005,0xe7e1d9)
    if(i===8)continue
    const lo=i<8?i/8:(i-9)/20,hi=lo+1/(i<8?8:20)
    const p=(j,h)=>q(x+.011,centre+j*(i<8?1.592:1.349),y+h)
    const art=i<8?name:crest
    art([p(1,.002),p(-1,.002),p(-1,rise-.001),p(1,rise-.001)],0xebdcc2,[[0,lo],[1,lo],[1,hi],[0,hi]])
  }
  for(const j of signs){
    const z=centre+j*(width*.5+.047)
    for(const [a,b] of [[0,9],[9,19],[19,29]]){
      const x=tread(a),y=a*rise,t=tread(b-1)-going,H=b*rise
      const side=(d,h,v=0)=>q(d,z+j*v,h)
      k.quad(side(x,-.187),side(t,-.187),side(t,H+.183),side(x,y+.181),grey)
      beam(k,side(x,y+.187),side(t,H+.184),.216,.162,0xacaba5)
      if(b<29){
        post(t-landing/2,z,landing+.022,.248,-.274,H+.186,grey,0xd7d5ca)
      }
    }
    const z0=z+j*1.434
    post(toe-1.071,z0,2.287,2.697,-.311,.462,grey,0x8a8781)
    post(toe-1.111,z0,2.147,2.44,.452,.479,0x504736)
    if(j>0)s.bench(toe+.547,z0+.246,pi*.5,false)
    for(let i=0;i<11;i++){
      const x=toe-.744-i*1.15,v=z+j*(.869+.368*Math.sin(i*3.17+j))
      const y=.4+Math.max(0,i*.436-.133)
      plantain(s,x,v,y,i+j)
      if(i>1)post(x,z+j*.996,1.166,1.889,-.374,y,0x686055,0x64603d)
      for(let n=0;n<3;n++)spray(s,x+.106*n,v+.216*n*j,y+.432,1.719,1.443,0x688942,i+j+n*.91,.27)
    }
    // Low planting above the stone bed fills the seam along the slope.
    for(let i=0;i<11;i++){
      const x=toe-i*1.179,z=centre+j*7.47
      const h=.435+Math.max(0,i*.431-.13)
      post(x,z,1.189,1.197,-.303,h-.075,0x736747,0x53713b)
      for(let a=0;a<3;a++)spray(s,x+(a-1)*.473,z-.139*j,h+.406,1.613,1.675,0x508037,a*.912+i,.32)
    }
    for(const [x,v,r] of [[-52.96,8.063,3.073],[-56.68,9.284,3.733],[-60.39,8.768,3.518],[-64.131,8.633,3.02]]){
      const zz=centre+j*v,b=site(k,museFrame)
      b.tree(x,zz,r,.437+.091*j,2)
      for(let n=0;n<4;n++)spray(b,x+n*.641-1.132,zz+j*.79,1.169,2.441,2.406,0x498650,n*1.074,.26)
    }
  }
  for(const u of [-2.235,.002,2.237]){
    const walk=[q(toe+2.37,centre+u),q(toe+.34,centre+u)]
    for(let i=0;i<29;i++)walk.push(q(tread(i)-going*.5,centre+u,(i+1)*rise))
    walk.push(q(end-.643,centre+u,high-low),q(-67.11,centre+u,high-low))
    k.passage('Muse · crest stair '+(u<0?'north':u>1?'south':'centre'),...walk)
  }
  k.flush('Muse · stair to the net court and broad-leaf borders')
}


export function museTerrace(k){
  stairs(k)
  const s=site(k,museFrame,courtDatum),g=site(k,museFrame)
  const {post,patch,q}=s
  // The lawn above the last step, level with the green outside the lines.
  // The retaining wall is stepped around the lower landing.
  post(-80.559,centre,30.418,44.681,-3.891,.179,0x91877a,0xa5ad68)
  post((end-65.353)/2,centre,Math.abs(end+65.353)+.012,10.172,-2.837,.178,grey)
  patch(-80.56,centre,30.431,44.693,'lawn',.185,0xddedc4)
  patch(-67.937,centre,5.26,42.113,'lawn',.198,0xecf9db)
  patch((end-70.696)/2,centre,Math.abs(end+70.696),width,'ash',.246,0xebe5dc)
  patch(-68.82,centre,2.317,43.57,'paving',.253,0xc7c1b8)
  for(const j of signs){
    const z=centre+j*4.86
    post(-65.853,z,2.44,.264,-1.254,.532,0x9e998c,0xcdc5ae)
    s.light(-67.887,centre+j*6.73,4.745)
    s.bench(-65.947,centre+j*6.847,pi*.5,false)
    for(const x of [-65.583,-69.478,-73.063,-76.943,-80.814,-84.569,-88.622,-92.53]){
      post(x,centre+j*22.168,.076,.076,.198,1.254,0x575f60)
    }
    const t=centre+j*22.168
    for(const h of [.42,.846,1.226])s.kerb([-95.297,t],[-65.579,t],.045,h,h+.042,0x576462)
  }
  for(const x of [-69.742,-76.839,-84.237,-90.962]){
    s.tree(x,5.111,2.652,.46,4,.181)
  }
  for(const v of [-30.326,-24.931,-8.61,-2.799,1.325])s.tree(-66.22,v,2.491,.551,4,.193)
  for(const v of [-33,-28,-23,-11,-6,-1,4])s.tree(-94.693,v,2.932,.441,4,.177)
  // Preserve the gap beside the net at both ends. The fence has its own
  // opening. A path on the far face descends with the contours.
  patch(-93.17,centre,3.876,42.418,'ash',.224)
  patch(-92.813,centre,5.871,3.1,'paving',.248)
  patch(-80.641,-36.847,29.975,2.402,'ash',.225)
  // Keep the far path at grade to its last bend. Use a short upper
  // flight at the retaining edge, clear of the public road below it.
  g.path([[-104.48,centre],[-100.571,centre]],2.716,'granite',.204)
  const bottom=g.y(-100.58,centre)+.202,level=high-.003
  const n=12,run=(100.58-95.717)/n
  const points=[g.q(-104.43,centre,.2),g.q(-100.71,centre,.2)]
  for(let i=0;i<n;i++){
    const x=-100.58+(i+.5)*run,y=bottom+(i+1)*(level-bottom)/n-courtDatum
    post(x,centre,run+.002,2.723,-2.321,y,grey,cap)
    patch(x-run*.5+.037,centre,.061,2.688,0x9d9c8f,y+.005)
    points.push(q(x,centre,y))
  }
  k.passage('Muse · western walk to gate',...points,q(-94.32,centre,.239),q(-92.281,centre,.249))
  k.passage('Muse · net court from upper landing',q(-66.79,centre,.243),q(-68.834,centre,.25),q(-72.018,centre,.256),q(-72.102,-11.931,.256),q(-80.392,-11.924,.263))
  k.passage('Muse · traverse to opposite gate',q(-80.392,-11.924,.26),q(-87.8,-11.931,.257),q(-87.752,centre,.258),q(-93.294,centre,.242))
  k.flush('Muse · tennis terrace, rim and upper landing')
}
