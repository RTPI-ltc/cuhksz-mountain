// AB W201, SIN Wai Kin International Conference Centre, panorama 154.
// The lateral placement and the connection beyond the doors are inferred.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,frame,metal} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {analogClock} from './sports-fixtures.js'
import {pair,deck,exitLight} from './shaw-room.js'
import {plaque,ring} from './meeting-boards.js'
import {forum,contour,x,z} from './admin-tables.js'

const left=-9.949,right=9.251,front=-10.31,back=3.852,cap=4.25,wallTop=4.584
const tan=0xdb9042,honey=0xe6ac63,dark=0x4e2f1e,oak=0x9d552b,black=0x241d1c,cream=0xf5e8d1

function panel(e,a,b,h,H,first=false){
  if(b-a<.01||H<=h)return
  e.bar(a,b,h,H,oak,.151,-.139)
  e.panel(a,b,h,H,'forumWalnut',.019,first?0xdfbab1:0xfff1e3)
  const n=Math.ceil((b-a)/1.152)
  for(let i=1;i<n;i++){
    const t=a+(b-a)*i/n
    e.bar(t-.006,t+.006,h,H,0x753f21,.008,.021)
  }
  for(const y of [.114,2.132,3.871])if(y>h&&y<H)e.bar(a,b,y-.004,y+.005,0x784425,.018,.023)
}

function frontWall(s){
  const e=edge(s,[0,front],[right,front])
  let a=left
  for(const [x,w,id] of [[-8.837,1.607,'W201 left'],[3.504,1.584,'W201 right']]){
    panel(e,a,x-w/2,0,wallTop,true)
    panel(e,x-w/2,x+w/2,2.096,wallTop,true)
    a=x+w/2
    pair(s,id,x,front,0,w,2.114,0,{colour:0xb98350,trim:0x723814,lit:true,into:-1})
    const f=edge(s,[x+1.207,front-.174],[x-1.207,front-.174])
    f.bar(.037,2.377,2.144,2.671,0x683e25,.063,.017)
    f.sign(.066,2.342,2.178,2.638,'W201  冼為堅國際會議中心','SIN WAI KIN INTERNATIONAL CONFERENCE CENTRE',
      {fg:'#fff1d6',bg:'#5b351f'},.091)
    for(const side of signs)e.bar(x+side*(w/2+.137)-.041,x+side*(w/2+.137)+.041,1.066,1.227,dark,.062,.038)
  }
  panel(e,a,right,0,wallTop,true)
  e.bar(-2.286,1.722,.021,2.841,honey,.101,.031)
  e.panel(-2.288,1.727,.028,2.841,'boardMaple',.151,0xfff9ed)
  for(let i=1;i<3;i++){
    const u=-2.286+i*1.336
    e.bar(u-.004,u+.004,.051,2.841,0xb37838,.017,.154)
  }
  for(const h of [.184,1.854])e.bar(-2.271,1.734,h,h+.008,0xa76d33,.013,.153)
  plaque(edge(s,[0,front+.135],[1,front+.135]),-.251,2.289,.875)
  e.sign(-2.995,2.412,2.987,3.552,'冼為堅國際會議中心','SIN WAI KIN INTERNATIONAL CONFERENCE CENTRE',
    {fg:'#381f16',serif:true},.068)
  for(const u of [-4.816,-4.583,4.462,4.733,4.936]){
    e.bar(u-.076,u+.067,1.326,1.473,cream,.029,.048)
    e.bar(u-.044,u+.044,1.361,1.456,0x98684a,.013,.081)
  }
  for(const u of [-9.546,8.935])e.bar(u-.141,u+.141,2.411,2.872,black,.28,.042)
  s.k.flush('W201 · front wall, inscription and crest')
}

function rear(s,p){
  const e=edge(s,[0,back],[-9,back]),{post,k,q}=s
  let a=-4.851
  for(const [u,head] of [[-3.042,4.393],[-1.043,3.414],[2.291,4.326]]){
    const b=u-.355,c=u+.355
    panel(e,a,b,.111,wallTop)
    panel(e,b,c,.088,1.439)
    panel(e,b,c,head,wallTop)
    for(const v of [b,c])e.bar(v-.047,v+.047,1.411,head+.041,dark,.619,-.584)
    for(const y of [1.39,head])e.bar(b-.039,c+.039,y-.053,y+.047,dark,.579,-.534)
    const pin=e.l.q
    p.push([pin(b,-.256,1.427),pin(c,-.256,1.427),pin(c,-.256,head),pin(b,-.256,head)])
    e.bar(b-.031,c+.032,3.009,head-.053,0xdfc8a6,.038,-.021)
    e.bar(b-.02,c+.02,3.021,3.046,metal,.059,-.028)
    e.bar(b+.067,b+.08,1.845,head-.01,0x645740,.018,.068)
    e.bar(b+.334,b+.429,1.469,1.509,metal,.101,-.241)
    a=c
  }
  panel(e,a,5.127,.023,wallTop)
  const f=room(s,.266,3.452,pi)
  for(const m of signs)f.post(m*.351,0,.038,.53,3.459,4.051,black)
  for(const y of [3.459,3.75,4.035]){
    f.post(0,0,.781,.743,y,y+.053,black)
    if(y>4)continue
    f.post(0,0,.669,.633,y+.046,y+.254,0x39353a)
    const lens=(r,d,t,c)=>beam(k,f.q(.063,.314+d,y+.163),f.q(.063,.314+d+t,y+.163),r,r,c)
    lens(.191,0,.124,black)
    lens(.12,.125,.022,0x719194)
    lens(.073,.147,.013,0x1b1924)
  }
  f.post(0,0,.114,.119,4.035,4.511,black)
  e.bar(-.254,-.172,2.759,3.499,metal,.079,.031)
  e.bar(-.345,-.104,2.523,2.802,0xc8c2b0,.289,.069)
  e.bar(-.302,-.162,2.578,2.717,black,.117,.358)
  e.bar(.93,1.408,3.674,3.958,black,.218,.043)
  k.flush('W201 · three recessed windows, blinds and stacked projectors')
}

function sides(s){
  for(const j of signs){
    const p=j<0?-1:1,side=j<0?left:right
    const f=edge(s,[side,front],[side,contour[j<0?1:6][1]])
    const a=j<0?edge(s,f.b,f.a):f
    panel(a,0,a.w,0,wallTop)
    const x=j<0?a.w-2.214:2.214
    a.bar(x-.503,x+.5,2.373,3.076,black,.224,.028)
    a.panel(x-.478,x+.481,2.411,3.052,0x181317,.256)
    if(j<0)analogClock(a,x+.982,3.342,.289)
    const section=j<0?contour.slice(1,4).reverse():contour.slice(4,7).reverse()
    const e=edge(s,section[0],section[1])
    if(j===1)panel(e,0,e.w,.58,wallTop)
    const booth=j<0?e:edge(s,section[1],section[2])
    const short=j<0?edge(s,section[1],section[2]):e
    if(j<0)panel(short,0,short.w,.56,wallTop)
    const L=booth.w,lo=1.491,hi=4.409
    panel(booth,0,L,.074,lo)
    panel(booth,0,L,hi,wallTop)
    const u=j<0?2.883:1.07,v=j<0?L-1.03:L-2.839
    for(const [a,b] of [[0,u],[v,L]])panel(booth,a,b,lo,hi)
    panel(booth,u,v,lo,2.239)
    panel(booth,u,v,3.353,hi)
    booth.bar(u,v,2.239,3.354,0x493125,.24,-.206)
    booth.pane(u+.028,v-.028,2.283,3.302,0xcaa07b,.049,3,1)
    for(const x of [u,u+(v-u)/3,u+2*(v-u)/3,v])booth.bar(x-.019,x+.019,2.241,3.356,0x624126,.074,.063)
    const door=j<0?.614:L-.617,vent=j<0?1.672:L-1.681
    booth.bar(vent-.462,vent+.462,1.201,3.096,0xb19b78,.061,.044)
    for(let i=0;i<32;i++)booth.bar(vent-.433,vent+.435,1.237+i*.056,1.252+i*.056,0x645344,.06,.086)
    booth.bar(door-.429,door+.429,.839,3.038,black,.086,.047)
    booth.bar(door-.378,door+.378,.857,2.991,0x2e2321,.073,.137)
    booth.bar(door+p*.238,door+p*.238+.053,1.683,1.983,metal,.073,.226)
    booth.bar(door-.557*p-.042,door-.557*p+.042,2.15,2.323,ink,.09,.049)
  }
  s.k.flush('W201 · observation booths, return grilles and monitors')
}

function ceiling(s){
  const {post,q,k}=s
  post(-.347,-3.221,19.284,14.297,4.47,4.659,0xf7e1c8,white,0,true)
  post(-.347,-7.037,19.271,6.637,4.033,4.518,0xffefd5,white,0,true)
  for(const u of [-7.328,7.413])post(u,-.797,4.418,5.864,4.044,4.607,cream,white,0,true)
  const centre=-5.833
  const cone=(r,R,y,Y,colour,n=88)=>{
    for(let j=0;j<n;j++){
      const v=(i,r,y)=>q(x+r*Math.cos(i*2*pi/n),centre+r*Math.sin(i*2*pi/n),y)
      const a=v(j,r,y),b=v(j+1,r,y),A=v(j,R,Y),B=v(j+1,R,Y)
      if(colour)k.quad(a,b,B,A,colour)
      else k.fixture(a,[a,b,B,A],0,0,0)
    }
  }
  cone(.001,2.658,3.987,3.985,0xffe9c7)
  cone(2.658,2.86,3.985,3.973,0xffdfaa)
  for(let i=0;i<6;i++)cone(2.856+.069*i,2.926+.069*i,3.974,3.976,i%2?0x633112:0x96532c)
  cone(3.264,3.304,3.977,4.018,tan)
  for(let i=0;i<8;i++){
    const a=i*pi/4,u=x+3.033*Math.cos(a),v=centre+3.033*Math.sin(a)
    s.diffuser(u,v,3.952,.153,.153,4.257,3.661,1.45)
    k.art.batten(q(u,v,3.927),.175,s.angle+a,1.71,1.733)
  }
  for(const m of signs){
    const u=x+m*.933
    post(u,.106,.239,7.544,4.274,4.521,cream,white,0,true)
    for(const a of [-2.886,-1.493,1.538,2.996])s.diffuser(u,a,4.264,.113,1.341,3.625,3.664,1.102)
    for(const a of [-.325,.314])post(u,a,.14,.519,4.252,4.283,0x755948,metal,0,true)
    for(const h of [1.522,2.522,3.555,4.581,5.592,6.65]){
      const f=room(s,x,centre,m*h*.219)
      f.post(0,6.011,.218,5.382,4.017,4.492,cream,white,0,true)
      for(const d of [4.221,6.016,7.811]){
        f.diffuser(0,d,4.007,.114,1.798,2.688,2.949,.862)
        downlight(f,.472*m,d,4.026,.086,3.116,3.642,.84)
      }
    }
    for(const v of [4.228,6.601,8.792])downlight(s,x+.48*m,centre+v,4.411,.091)
    for(const d of [-6.718,-3.816])for(const u of [x+m*1.321,x+m*4.132,x+m*6.482]){
      column(s,u,d,.159,3.938,3.988,0xc5a88a,14)
      column(s,u,d,.086,3.932,3.968,0x68513f,12)
    }
  }
  for(let j=0;j<11;j++){
    const u=-9.11+j*1.728
    downlight(s,u,-9.704,4.014,.083,3.213,3.704,1.341)
    if(j%2===0)downlight(s,u,-9.009,4.013,.084)
  }
  k.flush('W201 · concentric timber ceiling and radial lighting')
}
export function sinCentre(s,p){
  s.k.art.sheen('forumWool',4.156,0xffdeaa,0)
  deck(s,left-.124,right+.126,front-.094,back+.143,0,dark,.258,'forumWool',0xe7dbba)
  frontWall(s)
  rear(s,p)
  sides(s)
  ceiling(s)
  forum(s)
  s.k.passage('W201 · from landing along the front row',
    s.q(3.927,-14.1335,.009),s.q(3.504,front-1.23,.009),s.q(3.504,front+.676,.012),
    s.q(-.063,front+.697,.012),s.q(-8.713,front+.697,.012),s.q(-8.741,front-1.477,.012))
  const sweep=Array.from({length:19},(_,i)=>{
    const a=-.889+(pi*.5+.889)*i/18
    return s.q(x+3.933*Math.cos(a),z+3.933*Math.sin(a),.008)
  })
  s.k.passage('W201 · arc between the table and seats',s.q(3.504,front+.676,.012),
    s.q(2.473,-9.174,.011),...sweep,s.q(.004,-1.88,.008))
}
