// Eight rows above the common podium, with the outer half of a wing
// cut away at mid-height. VR 22u / 24u pin the roof corners from the
// two ends of the path. See the architect's east section and aerial
// in docs/shaw.md for the parts which are hidden from those viewpoints.
import {edge,shell,volume,parapet,roofPlant,milk,concrete,metal,frame} from './envelope.js'
import {room} from './community-rooms.js'

const base=8.407,mid=22.972,top=37.928,deck=38.796,rim=40.35
const grey=0xdbdce5,trim=0xd7d9db,gold=0xe8b938,coal=0x444953
const colors=[0xbdc6db,0xecf0fa,0xdfe4ee,0xb4c5d5,0xe8e7ec,0xd1dbe0,0x9fadb7]
function cap(s,P){
  parapet(s,P,deck,0x858992,.229,rim-deck)
  for(let j=0;j<P.length;j++){
    const e=edge(s,P[j],P[(j+1)%P.length])
    e.panel(-.109,e.w+.109,deck-.574,rim-.084,'zinc',.121,grey)
    e.panel(-.111,e.w+.111,rim-.083,rim+.001,0x989ba1,.126)
  }
}

// The louvred hood projects over one half of a pair. The other light
// sits flush in the wall. Swap only the hood, leaving the wall grid
// continuous between floors.
function bays(e,x,X,a,b,n,rows=4,start=0,cut=null){
  const step=(X-x)/n,D=(b-a)/rows,{q,k}=e.l
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    const left=x+step*i,lo=a+D*j
    if(cut&&cut(left+step/2,lo+D/2))continue
    const flip=(start+j+i)%2===1
    const pos=v=>left+step*(flip?1-v:v)
    const tint=colors[(start+3*i+5*j+Math.floor((i+1)/3))%colors.length]
    const flat=pos(.244),z=step*.156
    const l=lo+D*.327,h=lo+D*.885
    e.panel(flat-z-.062,flat+z+.062,l-.076,h+.069,coal,.052)
    e.pane(flat-z,flat+z,l,h,tint,.077)
    const u=pos(.711),r=step*.209,t=u-r,T=u+r
    const y=lo+D*.118,v=lo+D*.935,d=.686
    e.panel(t-.124,T+.123,y-.123,v+.142,0x545660,.047)
    e.pane(t,T,y+.193,v-.624,tint,d-.093)
    e.panel(t,T,v-.618,v-.055,'louver',d-.068,0xa1a2aa)
    for(const [U,c] of [[t,metal],[T,0x9a9997]])
      k.quad(q(U,.064,y),q(U,d,y),q(U,d,v),q(U,.064,v),c)
    for(const [H,c] of [[y,0xa1a3a1],[v,concrete]])
      k.quad(q(t,.064,H),q(t,d,H),q(T,d,H),q(T,.064,H),c)
    for(const U of [t,T])e.panel(U-.069,U+.069,y,v,trim,d+.02)
    e.panel(t-.069,T+.069,v-.071,v+.077,trim,d+.022)
    e.panel(t-.069,T+.069,y-.078,y+.203,0xbebfc2,d+.021)
    e.panel(t+.064,T-.064,v-.665,v-.61,frame,d+.012)
  }
}
function slots(e,x,a,b,n=4,count=5,cols=1){
  const dy=(b-a)/n
  for(let i=0;i<n;i++){
    const y=a+(i+.235)*dy
    for(let j=0;j<count;j++)e.panel(x+j*.726,x+j*.726+.204,y,y+dy*.527,0x3e444c,.064)
    for(let j=0;j<cols;j++){
      const X=x+count*.726+.431+j*1.34
      e.panel(X-.067,X+.947,y-.042,y+dy*.512,0x4c515b,.052)
      e.pane(X,X+.881,y+.048,y+dy*.493,0xc1c3c9,.087)
    }
  }
}
// Narrow white balconies at the inner end of each blind return.
function landing(e,x,a=base,b=top,n=8){
  const dx=4.37,dy=(b-a)/n
  e.panel(x,x+dx,a,b,0x74777c,.132)
  for(let j=0;j<n;j++){
    const y=a+j*dy
    e.pane(x+.25,x+dx-.19,y+.18,y+dy-.162,0xd1dce6,.179,3)
    e.bar(x-.06,x+dx+.06,y-.099,y+.136,milk,.93,.018,milk,true)
    e.panel(x+.051,x+dx-.045,y+.138,y+1.034,0x65676d,.871)
    e.panel(x+.055,x+dx-.05,y+1.035,y+1.126,trim,.9)
    for(const u of [x+.058,x+dx*.583,x+dx-.104])
      e.bar(u-.106,u+.107,y+.135,y+dy-.104,milk,.62,.206)
  }
  e.bar(x-.06,x+dx+.06,b-.109,b+.167,milk,.938,.026,milk,true)
}

function panels(s,x,X,z,Z,n,h=deck){
  const {q,k}=s,l=(Z-z)/n
  for(let i=0;i<n;i++){
    const v=z+l*i+.069,V=z+l*(i+1)-.122
    const P=(u,w)=>q(u,w,h+(w===v?.227:.81))
    k.art.skin('solar',[P(x,V),P(X,V),P(X,v),P(x,v)],(X-x)/1.32,1)
    s.post((x+X)/2,V,X-x,.083,h+.691,h+.799,metal)
    for(let j=0,m=Math.ceil((X-x)/6.8);j<=m;j++){
      const u=x+.17+(X-x-.34)*j/m
      s.post(u,V,.08,.11,h-.054,h+.735,metal)
      k.quad(P(u,v),P(u,V),P(u+.065,V),P(u+.065,v),trim)
    }
  }
}

// Purple fabric and the seven gold marks are visible from the courts.
// The individual characters cannot be established from these views.
export function pennants(e,centres,d=.831,b=19.54,t=39.89){
  const {q,k}=e.l
  const art=k.art.illustration('Shaw · paired pennants',88,800,c=>{
    c.fillStyle='#511b55';c.fillRect(0,0,88,800)
    c.strokeStyle='#976097';c.lineWidth=2;c.strokeRect(3,3,82,794)
    c.fillStyle='#fff7d2'
    for(const y of [19,738]){
      c.beginPath();c.moveTo(22,y);c.lineTo(66,y);c.lineTo(63,y+33)
      c.lineTo(44,y+47);c.lineTo(24,y+34);c.fill()
      c.fillStyle='#682665';c.fillRect(29,y+8,30,24)
      c.fillStyle='#efcc80'
    }
    c.lineCap='round'
    for(let i=0;i<7;i++){
      c.save();c.translate(44,115+91*i)
      for(let j=0;j<8;j++){
        c.lineWidth=j%2?5:7;c.strokeStyle=j%3?'#dcad4b':'#f8d586'
        const a=17*Math.sin(i*13+j*8),b=17*Math.cos(23*i-j*5)
        c.beginPath();c.moveTo(a,b)
        c.quadraticCurveTo(a*.79,b*1.5,j%2?-a:b,j%2?b-4:-b);c.stroke()
      }
      c.restore()
    }
  })
  for(const x of centres){
    e.bar(x-.935,x+.935,b-.044,t+.067,0x552e45,.068,d-.096)
    art([q(x-.913,d,b),q(x+.913,d,b),q(x+.913,d,t),q(x-.913,d,t)])
  }
}

function splitWing(s,c,w,d){
  const x=-w*.5,X=-x,z=-d*.5,Z=-z
  const l=c?-15.004:-11.41,r=c?-.637:2.23,v=c?.394:1.05
  // The C portico cuts through the first two floors and reaches
  // above the shared podium. Never paint an opaque skin over its mouth.
  const lowerLo=c?10.863:base
  const lower=volume(s,0,0,w,d,lowerLo,mid,'zinc','roof',grey,true)
  if(c)for(const [u,U] of [[x,2.52],[11.566,X]])
    volume(s,(u+U)/2,0,U-u,d,base,lowerLo,'zinc','roof',grey,true)
  const P=[[x,z],[x,Z],[l,Z],[l,v],[r,v],[r,Z],[X,Z],[X,z]]
  const upper=shell(s,P,mid,deck,'zinc','roof',grey)
  cap(s,P)
  const [a,b,t]=c?[2,4,5]:[3,4,6]
  const start=c?7.12:.441
  for(const [i,u,U,n] of [[1,x+.429,l-.175,a],[5,r+.214,X-start,t]]){
    bays(upper[i],u-P[i][0],U-P[i][0],mid,top,n)
    bays(lower[1],u-x,U-x,base,mid,n,4,0,c?(u,y)=>y<11.62&&u+x>1.48:null)
  }
  bays(lower[1],l-x+.105,r-x-.088,base,mid,b)
  for(const [j,y,Y] of [[3,base,mid],[7,mid,top]])
    bays(j===3?lower[j]:upper[j],.58,w-.58,y,Y,13,4,0,c?(u,h)=>h<11.65&&X-u>1.17&&X-u<13.248:null)
  for(const j of [2,4])upper[j].panel(-.021,upper[j].w+.021,mid,rim-.047,gold,.152)
  const back=upper[3]
  back.curtain(mid+.046,top,4,1.633,{trim:concrete,band:.543})
  for(let j=0;j<4;j++){
    const y=mid+(top-mid)*j*.25
    back.bar(-.061,back.w+.061,y-.063,y+.199,concrete,.636,.009,milk,true)
    for(let i=1;i<=2;i++)back.panel(.03,back.w-.03,y+i*.416,y+i*.416+.114,0x99806a,.615)
  }
  s.rail([l,Z-.142],[r,Z-.142],mid+.063,1.21,frame,.27)
  for(const j of [0,2]){
    const outer=upper[j===0?0:6],inner=lower[j]
    const toward=j===2&&c||j===0&&!c
    for(const [e,y,Y] of [[outer,mid,top],[inner,base,mid]]){
      if(toward){
        slots(e,1.939,y,Y,4,5,1)
        landing(e,d-5.055,y,Y,4)
      }else{
        slots(e,2.86,y,Y,4,3,2)
        e.windows(y,Y,4,{margin:4.71,bay:3.7,width:.267,dep:.082,relief:false})
      }
    }
  }
  if(!c)pennants(upper[0],[1.473,4.016])
  if(c){
    slots(lower[1],w-6.1,11.52,mid,3,0,1)
    // Rows run parallel to campus east–west on C, across the tower.
    const f=room(s,0,0,-Math.PI/2)
    panels(f,-Z+.522,-v-.589,l+.235,r-.214,4,mid)
    panels(f,-Z+.604,Z-.669,x+.53,l-.554,2)
    panels(f,-v+.576,Z-.579,l-.582,r+.23,4)
    panels(f,-Z+.603,Z-.615,r+.453,X-7.64,4)
    panels(f,-Z+.571,Z-5.58,X-7.211,X-.654,2)
    roofPlant(f,Z-3.03,X-3.681,4.622,3.916,deck,2)
  }else{
    panels(s,x+4.156,X-7.122,z+.566,v-.497,3)
    panels(s,x+.492,l-.66,v+.33,Z-.504,2)
    panels(s,r+.594,X-7.15,v+.386,Z-.502,2)
    roofPlant(s,X-3.735,Z-5.936,5.734,4.17,deck,3)
  }
}

// Local to the A tower centre. The stair return has a roof of its own
// at the south-east corner. Seen from the court the upper block turns
// twice around a small pergola rather than filling in the entire podium.
function corner(s){
  const l=-10.128,r=12.034,X=18.74,x=2.331
  const z=-12.147,b=9.918,v=15.716,Z=23.972
  const P=[[x,z],[x,b],[l,b],[l,Z],[X,Z],[X,z]]
  const Q=[[x,z],[x,v],[l,v],[l,Z],[r,Z],[r,b],[X,b],[X,z]]
  const a=shell(s,P,base,mid,'zinc','roof',grey,true)
  const t=shell(s,Q,mid,deck,'zinc','roof',grey,true)
  cap(s,Q)
  for(const [j,e,lo,hi] of [[0,a,base,mid],[1,t,mid,top]]){
    bays(e[0],.483,b-z-.365,lo,hi,6)
    const u=e[3]
    slots(u,3.752,lo,hi,4,3,1)
    bays(u,8.745,r-l-.683,lo,hi,4,4,1)
    const E=j?e[7]:a[5]
    slots(E,3.33,lo,hi,4,4,1)
    landing(E,E.w-5.372,lo,hi,4)
    bays(e[j?6:4],j?.54:Z-b+.54,j?b-z-.71:Z-z-.71,lo,hi,6,4,1)
    e[2].curtain(lo+.12,hi-.035,4,1.821,{trim:milk,band:.363})
  }
  bays(a[3],r-l+.191,X-l-.533,base,mid,2,4,1)
  bays(a[4],6.351,Z-b-.39,base,mid,2)
  slots(a[4],5.303,base,mid,4,0,1)
  a[4].sign(2.604,4.237,10.316,18.415,'逸夫書院','',{fg:'#f9f7ef',vertical:true,serif:true},.174)
  a[1].curtain(base+.098,mid,4,1.62,{trim:milk,band:.511})
  t[5].panel(0,X-r,mid,rim-.094,0xe8ba45,.161)
  t[4].curtain(mid+.113,top+.136,4,1.467,{trim:concrete,band:.327})
  t[0].curtain(mid+.113,top+.127,4,1.517,{left:b-z,trim:concrete,band:.381})
  t[1].curtain(mid+.198,top+.133,4,2.216,{trim:metal,band:.37})
  // The two hanging banners flank the inside corner nearest the walk.
  pennants(t[2],[2.615,5.572])
  parapet(s,[[l,b],[l,v],[x,v],[x,b]],mid,metal,.16,.832)
  s.rail([r+.047,Z-.151],[X-.16,Z-.151],mid+.026,1.139,coal,.229)
  for(let i=0;i<=7;i++){
    const u=b+.385+i*(v-b-.771)/7
    s.post((l+x)/2,u,x-l,.203,deck-.377,deck-.09,concrete,milk,0,true)
  }
  s.post(l+.122,(b+v)*.5,.343,v-b,deck-.665,deck-.083,concrete,milk,0,true)
  s.post(l+.125,b+.149,.281,.31,mid-.062,deck-.588,trim)
  s.rail([X-.169,b+.11],[X-.169,Z-.114],mid+.026,1.14,metal,.23)
  panels(s,x+.497,X-.459,z+4.433,b-.614,5)
  panels(s,x+.476,r-.411,b+.155,v-.315,2)
  panels(s,l+6.275,r-3.731,v+.331,Z-.469,2)
  panels(s,r+.377,X-.615,b+.514,v+1.484,3,mid)
  panels(s,l+.579,x-.427,b+.612,v-.584,2,mid)
  roofPlant(s,x+3.59,z+2.28,5.37,2.978,deck,2)
  roofPlant(s,r-2.521,Z-3.204,3.544,4.04,deck,2)
  roofPlant(s,X-3.465,Z-3.411,4.125,4.14,mid,2)
  // The exterior arch and its horizontal transom continue down two
  // levels outside A201. The recessed opening stays clear at grade.
  volume(s,(x+X)/2,(Z+v)/2,X-x,Z-v,-.375,base,'zinc','roof',grey)
  volume(s,(l+x)/2,(Z+v)/2,x-l,Z-v,-.375,base,'zinc','roof',grey)
  const side=edge(s,[X,Z],[X,v])
  side.panel(.047,Z-v-.045,.216,base,'zinc',.077,grey)
  const front=edge(s,[l,Z],[X,Z])
  slots(front,3.752,.445,base,2,3,1)
  bays(front,8.745,X-l-.546,.376,base,6,2,1)
  for(const z of [b-.171,v+.076]){
    s.post(X-.031,z,.794,.614,-.333,base,0x83848a)
  }
  for(const h of [4.34,8.142])
    s.post(X-.034,(b+v)/2,.822,v-b,h-.26,h+.125,0x81848a,milk,0,true)
  s.post((x+X)/2,(b+v)/2,X-x,v-b,base-.29,base,concrete,milk,0,true)
}

export function eastTowers(s,name,w,d){
  if(name==='A')corner(s)
  else splitWing(s,name==='C',w,d)
  s.k.flush('Shaw '+name+' · recessed sky gardens and staggered bays')
}
