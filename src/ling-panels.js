// Original landscape studies in the red, turquoise and gold palette of
// the College's outdoor album. No source image is loaded into the atlas.
import {edge} from './envelope.js'
import {randomStream} from './random.js'
const tau=2*Math.PI
function landscape(c,w,h,short){
  const rand=randomStream(short?5266:66712)
  c.save()
  c.scale(w/1000,h/700)
  function stroke(points,col,t,fill){
    c.beginPath()
    for(let j=0;j<points.length;j++){
      if(!j)c.moveTo(...points[j])
      else if(points[j].length===6)c.bezierCurveTo(...points[j])
      else c.lineTo(...points[j])
    }
    if(fill){c.fillStyle=fill;c.fill()}
    if(t){c.lineWidth=t;c.strokeStyle=col;c.stroke()}
  }
  function circle(x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  const hue=c.createLinearGradient(0,0,0,680)
  for(const [x,v] of [[0,'#923328'],[.43,'#be6231'],[.75,'#e6bb7d'],[1,'#77adac']])hue.addColorStop(x,v)
  c.fillStyle=hue
  c.fillRect(0,0,1000,700)
  const X=short?611:524,Y=short?176:225,R=short?97:191
  const glow=c.createRadialGradient(X,Y,0,X,Y,260)
  glow.addColorStop(0,'#ffe599');glow.addColorStop(1,'#fca53500')
  c.fillStyle=glow;c.fillRect(0,0,1000,610)
  circle(X,Y,R,'#f8df9a')
  for(let i=1;i<=5;i++){
    c.beginPath();c.arc(X,Y,R+i*i*1.316,0,tau)
    c.lineWidth=.41+i*.27;c.strokeStyle='#ffdc7d';c.stroke()
  }
  // Wind lines pass in front of the disk and reappear over the cliffs.
  for(const [x,y,r] of [[-113,94,1.1],[98,16,.67],[731,89,1.24],[865,157,.674],[316,444,.8]]){
    c.save();c.translate(x,y);c.scale(r,r)
    for(let j=0;j<4;j++){
      const d=j*9
      stroke([[0,8+d],[130,51+d,116,-36+d,237,-11+d],[261,-2+d,307,15+d,325,-23+d]],
        ['#edb762','#3ca2a3','#226769','#fed48a'][j],j===0?7:4)
    }
    c.restore()
  }
  const colors=['#918159','#578995','#266b7f','#173f54','#112e41']
  for(let i=0;i<5;i++){
    const skyline=[]
    for(let j=0;j<=65;j++){
      const x=j*15.625
      const y=373+49*i-76*Math.sin(.015*x+i*2.34)-rand()*45
      skyline.push([x,y])
    }
    stroke([...skyline,[1000,700],[0,700]],'#dfb76d',1.8,colors[i])
    for(let j=0;j<65;j++){
      const [x,y]=skyline[j]
      if(rand()>.28)continue
      stroke([[x,y],[x+6,y+16],[x-7,y+33],[x-9,y+67]],'#deb774',1.39)
    }
  }
  for(const [x,y,f] of [[781,short?107:204,1.1],[141,236,.97],[252,316,.774],[911,249,1.22]]){
    c.save();c.translate(x,y);c.scale(f,f)
    const col=rand()<.5?'#236f75':'#17698a'
    stroke([[-133,456],[-100,308],[-72,166],[-61,115],[-24,38],[0,0],[19,59],
      [31,109],[64,151],[52,224],[89,256],[151,529]],'#f7cb74',4.2,col)
    for(let i=0;i<63;i++){
      const u=rand()*130-64,v=rand()*261+Math.abs(u)*2.4+14
      stroke([[u,v],[u-8,v+26],[u+3,v+74]],rand()<.52?'#0e3d55':'#b3a060',rand()*3.6)
    }
    c.restore()
  }
  for(let i=0;i<8;i++){
    const x=rand()*1000,y=487+rand()*93
    for(let j=0;j<6;j++)circle(x+j*37,y+8*Math.sin(j),14+rand()*27,i%2?'#f1dbb1':'#dedac0')
  }
  for(let i=0;i<24;i++){
    const x=-65+rand()*926,y=600+rand()*149
    stroke([[x,y],[x+52,y-21,x+88,y+24,x+177,y-22],[x+224,y-49,x+230,y-61,x+261,y-58]],
      ['#244f74','#f6e7ce','#58a7b1','#ffda93'][i%4],5+rand()*6)
  }
  // A sapling on a ridge, with a fan of gilt leaves.
  const tree=(x,y,a,L,n)=>{
    const u=x+L*Math.cos(a),v=y-L*Math.sin(a)
    stroke([[x,y],[u,v]],n<2?'#eec471':'#604630',1+n*1.43)
    if(n>0)for(const j of [-1,1])tree(u,v,a+j*(.28+rand()*.62),L*(.665+rand()*.116),n-1)
    else for(let j=0;j<9;j++)circle(u+rand()*22-11,v+rand()*19-9,2+rand()*6,j%2?'#ffe5a0':'#ecd06c')
  }
  tree(X-11,short?552:498,1.59,short?70:93,6)
  for(let j=0;j<7;j++){
    const x=275+42*j,y=236+22*Math.cos(j*.76)
    stroke([[x-14,y-5],[x-8,y-6,x-4,y-4,x,y],[x+6,y-8,x+12,y-10,x+19,y-10]],'#f6ebce',2.54)
  }
  if(short){
    c.textAlign='center';c.textBaseline='middle'
    c.font='700 44px "Songti SC","Noto Serif CJK SC",serif'
    c.fillStyle='#ffedc6'
    for(const [j,line] of ['修己自強','利他先行'].entries()){
      for(const [i,a] of Array.from(line).entries())c.fillText(a,390-j*74,112+i*56+j*17)
    }
  }
  for(let i=0;i<11709;i++)circle(rand()*1000,rand()*700,rand()*1.392,i%2?'#fff4b520':'#522d201c')
  c.restore()
}
export function lingPanels(s){
  const {k}=s
  // These works were installed after the street panoramas. Retain the
  // original opening locations and hang the panels above the brick podium.
  function panel(a,b,z,Z,y,h,tall){
    const e=edge(s,[a,z],[a,Z]),{q}=e.l
    e.bar(0,e.w,y-.18,h+.16,0xdedcd4,b+.091,-.035)
    const print=k.art.illustration('Ling · '+(tall?'garden and motto':'moon and mountain'),1280,tall?1216:704,
      (c,w,H)=>landscape(c,w,H,tall))
    print([q(.098,b+.096,y),q(e.w-.098,b+.096,y),q(e.w-.098,b+.096,h),q(.098,b+.096,h)])
  }
  panel(24.28,.476,88.158,74.592,4.867,12.014,false)
  panel(37.917,.113,111.051,106.208,4.031,8.708,true)
  k.flush('Ling · two seasonal landscape panels')
}
