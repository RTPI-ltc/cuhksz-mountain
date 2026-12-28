// A105 is seen twice. A shared book wall, sofa and narrow side door
// tie the two calibrated eyes together. The better stocked state follows
// the later visit, including plants along the tops of the cases.
import {edge,metal} from './envelope.js'
import {pi,signs,arc} from './site.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {pot} from './sports-fixtures.js'
import {flowers} from './horticulture.js'
import {bolster,couch,greenCorner,soft} from './harmonia-rooms.js'

const birch=0xe4d8ba,fern=0x76b487,carmine=0xb9333d
const tones=[0x5d6677,0xdec690,0x77363b,0x3e7180,0x26455c,0xf6e5cd,0xd3a92b,0x8a684b,0x588a64]

function stacks(s,a,b,n,start,early){
  const e=edge(s,a,b),{l,w}=e,dx=w/n
  const pitch=.365
  e.bar(0,w,.028,1.948,0xc4b899,.033,.007)
  for(let i=0;i<=n;i++)e.bar(i*dx-.014,i*dx+.014,.029,1.962,birch,.357,.025)
  for(let j=0;j<=5;j++){
    const y=.095+j*pitch
    e.bar(0,w,y-.005,y+.027,birch,.361,.018)
  }
  for(let i=0;i<n;i++){
    const m=(i+.5)*dx
    if(!early&&(i+start)%2===1){
      const g=room(l,m,.213,0,1.953)
      pot(g,0,0,.252)
      for(let j=0;j<6;j++){
        const a=2.399*j
        bolster(g,.114*Math.cos(a),.113*Math.sin(a),.172,.151,.126+.047*Math.sin(2*a),.113,j%2?0x416937:0x57804b)
      }
    }
    for(let j=0;j<5;j++){
      const y=.122+j*pitch
      const id=start+i*19+j*17
      if(early&&(j<2||id%4>1))continue
      if(id%13===0||j===0&&i%3===0)continue
      if(id%11===0){
        for(let t=0;t<4;t++)e.bar(m-.132,m+.132,y+t*.036,y+.035+t*.036,tones[(t+i)%8],.222,.103)
        continue
      }
      const count=6+id%7,span=Math.min(dx*.911,count*.044)
      for(let t=0;t<count;t++){
        const u=m-span/2+span*t/count
        const h=.204+.067*(1+Math.cos(id+1.683*t))*.826
        const depth=.053+.029*Math.sin(t*15.17)
        e.panel(u,u+span/count-.002,y+.002,y+h,tones[(id+7*t)%tones.length],.246+depth)
        e.panel(u+.003,u+span/count-.005,y+.051,y+.064,0xe7dfc7,.249+depth)
      }
      // A single timber backing keeps the spines legible at grazing angles.
      e.bar(m-span/2,m+span/2,y,y+.181,0xaea58e,.162,.089)
    }
  }
}

export function studyChair(s,x,z,a,c=carmine){
  const g=room(s,x,z,a),{post,k,q}=g
  for(const t of signs){
    const u=.216*t
    post(u,0,.023,.481,.023,.045,metal)
    for(const j of signs)beam(k,q(u,j*.218,.042),q(u*.94,j*.136,.437),.021,.022,metal)
  }
  bolster(g,0,.011,.481,.462,.447,.066,c)
  for(let j=0;j<5;j++){
    const x=(j-2)*.096,z=.187-.452*x*x
    beam(k,q(x,z,.459),q(x*1.061,z+.082,.838),.096,.044,c,.101,.053)
  }
  for(let j=-2;j<=2;j++)post(j*.038,.279,.011,.006,.716,.767,0x833132)
}

export function bistro(s,x,z,r=.342,h=.637,color=soft){
  column(s,x,z,.183,.021,.04,metal,12,.179)
  column(s,x,z,.024,.017,h,metal,8,.025)
  s.base(arc(x,z,r,r,0,2*pi,24),h-.031,h,0xbfbab1,color,true)
}

function peanut(s,early){
  const m=early?room(s,-2.61,-2.088):room(s,-3.486,-1.067)
  const l=early?1.228:.987
  const P=[]
  for(let i=0;i<32;i++){
    const a=i*2*pi/32,t=Math.cos(a)
    P.push([.552*t*(1.326-.497*t**10),l*Math.sin(a)])
  }
  m.base(P,.715,.771,0xb2ada2,soft,true)
  for(const i of signs)for(const j of signs)m.post(i*.361,j*l*.582,.068,.065,.014,.738,metal)
  for(const i of signs)for(let j=0;j<3;j++)studyChair(m,i*.757,(j-1)*l*.588,-i*pi/2,(!j&&i<0)?0xf5a340:carmine)
  for(const i of signs)studyChair(m,0,(l+.163)*i,i<0?pi:0)
}

function readingChairs(s){
  for(const t of signs){
    const g=room(s,.564,-2.117+t*.924,t===1?.37:pi-.318)
    for(const i of signs)for(const j of signs)
      beam(g.k,g.q(i*.302,j*.245,.019),g.q(i*.204,j*.169,.371),.023,.022,metal)
    const c=t>0?0xcbd1b9:0xb8bd9e
    bolster(g,0,-.006,.733,.639,.414,.144,c)
    for(let i=0;i<10;i++){
      const u=pi*(.5-i/9),x=.344*Math.sin(u),z=.271*Math.cos(u)
      beam(g.k,g.q(x*.929,z,.403),g.q(x*1.111,z*1.331,.682+.212*Math.cos(u)),.225,.081,c,.243,.085)
    }
  }
  bistro(s,.592,-2.132,.377,.556)
}

function magazineStand(s){
  const f=room(s,-.426,-2.098),{post,q,k}=f
  post(0,0,.538,2.413,.017,.884,0xd3c8a8,0xe5dbc2)
  post(0,1.138,.571,.131,.845,.951,birch,0xeee5d5)
  post(-.076,-.984,.299,.054,.889,1.147,0xe5e5d2)
  post(-.083,-1.017,.252,.028,.924,1.112,0x6299c9)
  for(const i of signs){
    post(i*.245,0,.137,2.402,.085,.752,birch)
    for(let j=0;j<2;j++){
      const y=.224+j*.337
      post(.288*i,0,.112,2.353,y-.026,y+.025,0xe9ddbc)
      for(let n=0;n<8;n++){
        const v=-1.169+n*.294,u=.309*i
        const pts=[q(u,v,y+.026),q(u,v+.279,y+.026),q(u-i*.036,v+.279,y+.281),q(u-i*.036,v,y+.281)]
        k.quad(...(i>0?pts.reverse():pts),tones[(j+n)%9])
      }
    }
  }
  column(f,0,.249,.098,.88,1.053,0xe9e1cf,9,.125)
  flowers(f,0,.254,.283,.39,1.032,18,[0xba5d35,0xa34540,0xd9bf7d])
}

export function reading(s){
  const {k}=s
  k.flush('Harmonia A105 · reading room services')
  function storage(early){
    stacks(s,[1.427,1.391],[-4.566,1.391],11,1,early)
    stacks(s,[-4.935,early?.109:.647],[-4.935,-3.574],early?6:7,13,early)
    peanut(s,early)
    return k.flush(early?'Harmonia A105 · early reading tables':'Harmonia A105 · bookcases and red chairs')
  }
  const old=storage(true)
  old.removeFromParent()
  storage(false).periodGeometry=old.geometry
  greenCorner(s,-4.434,.792,.927)
  greenCorner(s,-4.379,-4.317,1.025)
  greenCorner(s,2.727,-3.837,1.149)
  couch(s,2.727,-1.923,1.758,-pi/2,fern)
  magazineStand(s)
  readingChairs(s)
  const {post}=s
  post(-.173,-4.586,6.329,.552,1.01,1.054,birch,soft,0,true)
  for(const x of [-3.301,-1.319,.855,2.928])post(x,-4.586,.051,.536,.019,1.036,birch)
  for(let j=0;j<6;j++){
    const x=-2.824+j*1.003
    for(const i of signs)for(const t of signs)post(x+i*.154,-4.074+t*.128,.031,.033,.014,.747,0xac8452)
    column(s,x,-4.079,.207,.716,.766,j===1?carmine:0xc39766,12)
    post(x,-3.907,.318,.049,.757,.893,j===1?carmine:0xc39766)
  }
  pot(room(s,-2.921,-4.562,0,1.054),0,0,.223)
  s.post(-.064,-1.062,.482,.481,2.503,2.692,0x4e555a,0x899498,0,true)
  s.post(-.061,-1.067,.049,.049,2.674,3.206,frameColor)
  s.post(-.07,-.821,.409,.021,2.542,2.643,0x242431)
  s.post(-.193,-.804,.092,.07,2.551,2.635,0xe8bb58)
  for(let i=0;i<6;i++)s.post(.179,-1.228+i*.055,.018,.027,2.531,2.647,0x9d9e9f)
  column(s,1.361,1.057,.117,.003,.279,0x4c6763,9,.153)
  const note=edge(s,[3.149,-2.338],[3.149,-.301])
  note.panel(.762,1.314,1.352,1.723,0xd39e4d,.014)
  for(let j=0;j<4;j++)note.panel(.807,1.242,1.431+.064*j,1.45+.064*j,0xf7e3b0,.028)
}
const frameColor=0x646963
