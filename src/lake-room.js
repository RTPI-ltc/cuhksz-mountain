// Furniture measured from the floor and table planes of Lakeview 150.
// Local +x faces the glazed bays, -z faces the curved counter.
import {pi,signs,arc} from './site.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {chair,dinerSeat,mealTable,roundDining} from './hall-furniture.js'
import {pebble} from './residences.js'
import {register} from './retail-counter.js'

const ivory=0xfffbf2,bone=0xece5d7,oak=0xb88b5c,wood=0xcc9e68,cream=0xe4d1a5
const bronze=0x8d7348,black=0x272529,steel=0x716b64,white=0xf9f5ed

// Separate back rails and through-holes in the two types of chairs.
// The light moulded seats have a curved back and timber side rails.
// The plywood backs are square, with a hand hold and slim steel feet.
function shell(s,x,z,a,ply=false){
  const f=room(s,x,z,a),{post,k,q}=f
  const c=ply?cream:white
  k.art.contact(s,x,z,.562,.485,a,.474)
  for(const i of signs){
    for(const j of signs){
      const w=ply?.017:.036
      beam(k,q(.204*i,.204*j,.016),q(.166*i,.145*j,.45),w,w,ply?steel:oak)
    }
    if(!ply){
      beam(k,q(.206*i,.166,.246),q(.214*i,.208,.749),.038,.046,oak)
      column(f,.208*i,.203,.019,.735,.757,wood,6)
    }
  }
  f.base([[-.183,-.209],[-.204,-.18],[-.207,.167],[-.172,.202],[.169,.202],
    [.204,.173],[.204,-.172],[.17,-.209]],.42,.45,c,c,true)
  if(ply){
    const p=(u,h)=>q(u,.168+(h-.416)*.273,h)
    for(const [u,v,h,H] of [[-.205,.205,.42,.789],[-.205,-.078,.789,.838],[.078,.205,.789,.838],[-.205,.205,.838,.904]]){
      k.quad(p(u,h),p(v,h),p(v,H),p(u,H),c)
      const a=p(u,H),b=p(v,H)
      beam(k,a,b,.017,.008,wood)
    }
  }else{
    let prev
    for(let j=0;j<=8;j++){
      const u=(j-4)*.053,v=.253-u*u*1.348
      const t=.841-.031*(j===0||j===8?1:0),b=.592+.032*(j===0||j===8?1:0)
      const row=[q(u,v-.021,b),q(u,v,t),q(u,v+.022,t),q(u,v,b)]
      if(prev)for(let i=0;i<3;i++)k.quad(prev[i],row[i],row[i+1],prev[i+1],i===1?bone:c)
      if(!j||j===8)k.quad(...row,bone)
      prev=row
    }
  }
}
function tissue(f,x,z,y=.78){
  const {post,k,q}=f
  post(x,z,.202,.147,y,y+.117,ivory)
  post(x,z,.204,.149,y+.112,y+.124,0xc49459)
  post(x,z,.113,.026,y+.124,y+.126,0x71533c)
  k.quad(q(x-.051,z,y+.127),q(x+.051,z,y+.127),q(x+.034,z+.036,y+.177),q(x-.023,z+.017,y+.187),white)
  post(x,z+.075,.062,.006,y+.074,y+.091,0xdf9859)
}
function planter(s,x,z,w,d,h=.938){
  const {post,q,k}=s
  k.art.contact(s,x,z,w+.131,d+.131,0,.56)
  post(x,z,w,d,.033,h,0xe8e0cd,ivory)
  s.patch(x,z,w-.066,d-.06,0x314625,h+.006)
  const n=Math.round(w*d*53)
  for(let j=0;j<n;j++){
    const u=x+Math.sin(j*85.29+x)*w*.427,v=z+Math.sin(j*44.786+z)*d*.428
    const c=[0x2b521c,0x608433,0x294719,0x1d5626,0x869633][j%5]
    const a=2.39*j,A=Math.cos(a),B=Math.sin(a),H=h+.125+.063*Math.sin(a*13)
    k.quad(q(u,v,h),q(u+.072*A-.046*B,v+.072*B+.046*A,H),q(u+.17*A,v+.17*B,H-.028),
      q(u+.06*A+.05*B,v+.06*B-.05*A,H),c)
  }
}
function longTable(s,x,z,count,mode,angle=pi*.5){
  const f=room(s,x,z,angle),{post}=f
  const round=mode!=='square',pitch=round?.654:.779,w=count*pitch,r=mode==='wood'?.436:.407,ply=mode==='ply'
  const h=.777,T=w*.5
  s.k.span?.(s,'dining',x,z,w,1.732,angle)
  s.k.art.contact(s,x,z,w,1.071,angle,.51)
  if(round){
    const R=T-r,L=-R
    const P=[...arc(R,0,r,r,-pi*.5,pi*.5,12),...arc(L,0,r,r,pi*.5,pi*1.5,12)]
    f.base(P,.701,h-.004,bone,white,true)
    f.fill(P,'teaMarble',h,0xfffcf7)
    planter(f,0,0,.453,.838,.908)
    tissue(f,-1.161,-.091,.773)
    tissue(f,1.111,x>0?.166:-.064,.773)
    for(const j of signs){
      const u=j*(T-.347)
      for(const v of signs)post(u,.247*v,.044,.041,.016,.705,black)
      f.k.art.contact(f,u,0,.135,.65,0,.72)
      post(u,0,.079,.598,.006,.051,black)
    }
  }else{
    for(let j=0;j<count/2;j++){
      const u=-T+(2*j+1)*pitch
      post(u,0,pitch*2-.006,.592,.729,h,ivory,ivory,0,true)
      column(f,u,0,.042,.03,.734,black,8)
      column(f,u,0,.292,.009,.052,black,14)
      tissue(f,u+.212,.026)
    }
  }
  for(let j=0;j<count;j++){
    const u=(j-(count-1)*.5)*pitch
    for(const side of signs){
      const v=side*(.644+.042*Math.sin(j*3.29+side*2.15+x)),a=(side===1?0:pi)+.077*Math.cos(j+side+z*3)
      const usePly=ply||mode==='mixed'&&j<count*.5
      if(mode==='square'&&Math.abs(x)>2)chair(f,u,v,a,white,true)
      else shell(f,u,v,a,usePly)
      if(Math.abs(z+5.84)>3.7)dinerSeat(f,u,v,a,'rice',Math.abs(v)-.206,h,.449)
      if(!round||!j||j===count-1)post(u+.208,(round?.31:.241)*side,.096,.066,h+.002,h+.006,0x6c4477)
      if(!round||!j||j===count-1)post(u+.209,(round?.31:.241)*side,.041,.034,h+.006,h+.008,bone)
    }
  }
}
function bench(s,begin,end,count,ply){
  const x=-4.978,z=.5*(begin+end),len=end-begin
  const f=room(s,x,z,-pi*.5),{post}=f
  f.k.art.contact(f,0,.781,len+.29,1.333,0,.46)
  planter(f,0,0,len,.367,.984)
  post(0,.443,len,.527,.095,.458,bone,ivory)
  post(0,.442,len-.036,.518,.014,.104,0x584b42)
  post(0,.232,len,.157,.456,.926,bone)
  const w=len/count
  for(let i=0;i<count;i++){
    const u=w*(i-(count-1)*.5)
    post(u,1.006,w-.023,.719,.724,.777,ivory,white,0,true)
    column(f,u,1.006,.045,.042,.73,black,8)
    column(f,u,1.006,.281,.017,.055,black,10)
    tissue(f,u,.841)
    for(const j of signs){
      const X=u+j*.347,v=1.569+j*.021
      if(ply)shell(f,X,v,.052*j,true)
      else chair(f,X,v,.018-.086*j,ivory,true)
      dinerSeat(f,X,v,.016*j,'rice',.396,.777)
    }
  }
}
function waterIsland(s){
  const f=room(s,5.132,.133),{post}=f
  f.k.art.contact(f,0,0,4.85,4.557,0,.582)
  // Wrap a working counter around the trumpet column, with a real
  // opening through the top for its trunk.
  for(const i of signs){
    post(0,i*1.258,4.468,1.546,.022,.974,oak)
    post(i*1.361,0,1.744,.973,.022,.974,oak)
    post(0,i*1.334,4.681,1.695,.974,1.032,bone,white)
    post(i*1.418,0,1.862,.973,.974,1.032,bone,white)
    post(i*2.241,0,.036,4.039,.112,.77,0xaf7b4b)
    post(i*2.257,0,.059,4.054,.776,.944,0x9f988d)
    post(0,i*2.044,4.492,.059,.776,.944,0x9f988d)
    post(0,i*2.069,4.489,.016,.951,.99,bronze)
  }
  for(const x of [-1.737,-1.339,-.863,.174,.603]){
    column(f,x,1.507,.172,1.033,1.517,steel,9)
    column(f,x,1.507,.175,1.519,1.557,black,9,.144)
    post(x-.161,1.507,.082,.046,1.178,1.331,black)
  }
  for(let j=0;j<8;j++)column(f,-1.596+(j%4)*.209,-1.494-.226*(j%2),.092,1.039+j*.027,1.074+j*.027,ivory,10)
  for(const j of signs){
    post(j*1.121,-2.067,.943,.172,1.033,1.064,steel)
    for(let i=0;i<6;i++){
      const x=j*1.123+.144*(i-2.5)
      column(f,x,-2.064,.061,1.063,1.132,i%2?ivory:bone,8,.054)
      post(x,-2.062,.017,.027,1.102,1.213,0xd2ad80)
    }
    post(j*1.044,-1.831,.472,.043,1.06,1.405,ivory)
    post(j*1.044,-1.859,.386,.019,1.334,1.368,0xb77b43)
    for(let i=0;i<3;i++)post(j*1.044,-1.861,.332,.014,1.143+i*.062,1.154+i*.062,steel)
  }
  register(f,-.291,-1.473,1.033)
}

function bay(s,z,w,closed=false){
  const f=room(s,11.555,z,pi/2),{k,q,post}=f
  const R=w*.5-.039,h=2.061,H=2.681
  for(const j of signs){
    const u=R*j
    post(u,0,.078,1.306,.021,h,bone)
    for(const v of [-.586,.627]){
      beam(k,q(u,v,h),q(0,v,H),.078,.103,v>0?0x483d30:oak)
      beam(k,q(u,v,h-.064),q(0,v,H-.064),.027,.022,ivory)
    }
    post(u,.622,.06,.058,.033,h+.029,0x5b4b3c)
    k.quad(q(u,-.6,h-.064),q(0,-.6,H-.064),q(0,.614,H-.064),q(u,.614,h-.064),bone)
    if(closed)k.triangle(q(u,-.604,h),q(0,-.604,h),q(0,-.604,H),bone)
  }
  if(closed)post(0,-.604,2*R,.021,.029,h,bone)
  column(f,0,0,.011,2.156,H-.013,black,6)
  column(f,0,0,.146,2.099,2.199,0xce993d,10,.044)
  column(f,0,0,.101,2.083,2.102,0xfffcec,9)
  post(0,0,R*2,.794,.859,.929,oak,wood)
  for(const j of signs){
    post(.687*j,0,.063,.477,.036,.858,black)
    const x=w*.229*j
    const f1=room(f,x,.673,0,.173)
    chair(f1,0,0,0,bone,true)
    for(const a of signs)for(const b of signs)post(x+.176*a,.683+.176*b,.035,.034,.017,.212,oak)
    post(x,.832,.374,.032,.229,.261,black)
  }
  f.diffuser(0,0,2.074,.149,.142,2.772,2.063,.57)
}
function ballFlower(f,x,z,y,angle){
  const t=room(f,x,z,angle)
  for(const [i,[u,v,h,c,r]] of [[-.218,0,.022,0xc71519,.155],[.216,.021,.01,0xb9121c,.162],
    [0,.006,-.195,0x036539,.152],[0,0,.213,0x09763d,.151],[.011,.206,.011,0xf4ab0d,.135]].entries()){
    pebble(t,u,v,y+h,r,r,r,c,0,0,8)
    pebble(t,u-.024,v+r*.851,y+h+.061,.031,.016,.022,i===4?0xffee8b:0xffe7b5,0,0,5)
  }
}
function trumpet(s,x,z,r=.416){
  // The continuous neck and its rim form one thin swept surface.
  s.k.art.contact(s,x,z,1.54,1.54,0,.679)
  column(s,x,z,r,.001,2.601,bone,20)
  const P=[[r,2.133],[r+.021,2.425],[r+.111,2.765],[r+.289,3.064],
    [r+.608,3.357],[r+.957,3.516],[r+1.407,3.615],[r+1.803,3.671],
    [r+1.904,3.726],[r+1.931,3.789],[r+1.845,3.856],[r+.29,4.046]]
  for(let j=1;j<P.length;j++){
    const [a,h]=P[j-1],[b,H]=P[j]
    column(s,x,z,a,h,H,j===8?ivory:bone,28,b,false)
  }
  for(const j of signs)ballFlower(s,x+.437*j,z,2.013,-j*pi*.5)
  column(s,x,z,.477,3.655,4.317,white,14)
}
function pillars(s){
  for(const [x,z,w,d,H] of [[-3.763,-8.228,.706,.745,2.076],[3.354,-8.425,.872,.608,2.173]]){
    const f=room(s,x,z)
    f.k.art.contact(f,0,0,w+.39,d+.393,0,.842)
    f.post(0,0,w,d,.01,4.243,bone)
    for(const i of signs){
      f.post(i*w*.5,0,.019,d+.012,.041,4.167,0xd8d8d5)
      f.post(0,d*.5*i,w+.015,.018,.045,4.167,0xe6e2db)
      ballFlower(f,i*(w*.5+.018),-.016,H,-i*pi*.5)
    }
    if(x>0){
      const notice=room(f,-w*.5-.016,.013,pi*.5)
      notice.sign([-.236,.016],[.236,.016],1.676,1.818,'禁止吸烟','',{fg:'#9e3636',bg:'#fffaf5'})
    }
  }
  for(const z of [-24.244,-16.782,-8.533,.074]){
    s.post(11.304,z,1.261,1.129,.012,4.416,bone)
    const f=room(s,11.304,z,pi*.5)
    f.post(0,.637,.431,.021,1.208,1.908,0xb63626)
    f.post(0,.654,.386,.018,1.307,1.759,0xd7a347)
    f.sign([-.348,.659],[.348,.659],.642,.764,'灭火器','',{fg:'#b93930',bg:'#f8f3df'})
    ballFlower(f,.573,.031,2.049,-pi*.5)
  }
  trumpet(s,-2.717,.089)
  trumpet(s,-2.511,9.719)
  trumpet(s,5.132,.133)
  trumpet(s,5.689,8.228)
}
function seasonal(s){
  const f=room(s,1.396,.514),{post,k,q}=f
  k.art.contact(f,0,0,1.697,1.727,0,.548)
  column(f,0,0,.087,.09,.771,oak,8,.072)
  column(f,0,0,.338,.044,.28,0x3b3223,10,.28)
  for(let j=0;j<12;j++){
    const r=.764-j*.059,h=.64+.177*j
    column(f,0,0,r*.458,h-.12,h,0x153b22,13,r)
    column(f,0,0,r,h,h+.317,j%2?0x1e5531:0x305635,13,r*.514)
    for(let i=0;i<7;i++){
      const t=i*.89+j*1.641,a=Math.cos(t),b=Math.sin(t)
      k.triangle(q(a*r+b*.114,b*r-a*.114,h+.053),q(a*r-b*.125,b*r+a*.125,h+.052),
        q(a*r*1.13,b*r*1.13,h-.079),i%3?0x194224:0x385c30)
      if((i+j)%3!==0)pebble(f,a*r,b*r,h+.016,.052,.052,.059,(i+j)%4?0xb92116:0xedb936,0,0,6)
    }
  }
  for(let j=0;j<34;j++){
    const a=pi*j/17,c=Math.cos(a),d=Math.sin(a)
    post(.724*c,.724*d,.041,.076,.025,.294,ivory,ivory,a)
    beam(k,q(.708*c,.708*d,.199),q(.708*Math.cos(a+.19),.708*Math.sin(a+.19),.199),.023,.036,bone)
  }
  for(let j=0;j<27;j++){
    const a=j*2.39,r=.715-j*.023,x=r*Math.cos(a),z=r*Math.sin(a),h=.732+j*.071
    const t=room(f,x,z,-a+pi/2)
    for(const i of signs)beam(k,t.q(0,0,h),t.q(i*.112,.027,h+.059),.074,.028,0xce1821)
    pebble(t,0,.036,h,.046,.051,.044,0xeebe58,0,0,6)
  }
  const t=room(s,-.028,-.355,-.253)
  k.art.contact(t,0,0,1.156,1.197,0,.557)
  t.post(0,0,1.046,.833,.038,.819,white)
  for(const j of signs)t.post(.439*j,-.394,.055,.061,.091,.812,bone,ivory,.102*j)
  t.post(0,0,1.093,.908,.791,.837,ivory)

  t.post(-.08,.027,.438,.268,.835,1.002,0x46342b)
  for(const m of signs){
    for(const j of signs)t.post(.367*m,.24*j,.138,.171,.836,.964,0xbf2823,0xf2b96c)
    t.post(.367*m,0,.023,.703,.875,.973,0xf9d578)
  }
  for(let j=0;j<6;j++)column(t,-.219+j*.054,.031,.023,1.002,1.181,j%2?oak:0xb54422,6)
}
export function lakeFurnishings(s){
  pillars(s)
  // A 1.2 m cross aisle runs between the rounded ends and the next
  // set of stools. Only the stone tables have an inset planter.
  longTable(s,-1.158,-3.197,6,'wood')
  longTable(s,-1.261,-8.225,6,'ply')
  longTable(s,1.544,-8.491,6,'ply')
  longTable(s,1.432,-3.818,4,'square',pi*.5-.036)
  longTable(s,3.739,-3.828,4,'square')
  longTable(s,6.448,-3.828,4,'square')
  longTable(s,6.174,-8.21,6,'ply')
  bench(s,-4.672,-.454,3,false)
  bench(s,.851,6.744,4,false)
  bench(s,-13.093,-8.876,3,true)
  bench(s,-7.677,-6.225,1,true)
  waterIsland(s)
  seasonal(s)
  for(const z of [-22.811,-20.417,-18.097,-15.045,-12.91,-10.554])bay(s,z,2.113)
  for(const [i,z] of [-6.641,-4.194,-1.734,1.442,3.238].entries())bay(s,z,i>=3?1.733:2.348,i>=3)
  for(const x of [-3.585,-1.117,1.468,3.892,6.275]){
    for(const z of [-14.182,-11.738]){
      if(x< -3)continue
      mealTable(s,x,z,0xbe8147,white,pi*.5,2)
    }
  }
  for(const x of [-1.789,.626,3.051,6.014]){
    for(const z of [3.495,6.338]){
      if(z>6&&x>5)continue
      roundDining(s,x,z,white,.051,'rice')
    }
  }
  for(const x of [-31.72,-28.198,-24.827,-21.653,-18.437,-15.041]){
    for(const z of [-22.245,-19.162])mealTable(s,x,z,white,white,0,3)
  }
  for(const x of [-29.376,-26.818,-22.438,-19.697,-13.483,-10.744]){
    roundDining(s,x,30.228,white,.062,'rice')
  }
}
