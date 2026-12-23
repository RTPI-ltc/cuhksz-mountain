// Conference II: the heart of the plan is the U-shaped stair, behind
// a hanging timber wall. The photographer looks west from the glazed
// entrance. Level heights are from the two sections, treads estimated.
import {arc,pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {edge,metal,frame,milk} from './envelope.js'
import {white,room} from './community-rooms.js'
import {lights} from './sports-fixtures.js'

const brass=0xc89961,wood=0x925335,coal=0x504947,light=0xdad7d1,ivory=0xebe6d9
const left=699.694,right=704.26,x=(left+right)/2
const start=-131.571,stop=-127.195,r=(right-left)*.5
const low=4.8,N=15
const outward=x+1.117,back=x-1.117

function stair(s,base){
  const {k,q,post,patch}=s
  const d=(stop-start)/N,half=base+low/2
  // Rounded half landing and the shallow curved timber enclosure on
  // its exposed edge. The straight stair flights share this landing.
  const P=arc(x,stop,r,r,0,pi,22)
  s.base(P,half-.309,half-.012,light,ivory,true)
  s.fill(P,'porcelain',half+.004)
  for(let j=0;j+1<P.length;j++){
    const a=P[j],b=P[j+1]
    const w=edge(s,a,b)
    w.bar(-.018,w.w+.018,half-.287,half+1.105,wood,.152,-.015)
    w.panel(0,w.w,half-.266,half+1.102,'timber',.156,0xe3bcb5)
    w.bar(-.021,w.w+.021,half+1.1,half+1.149,brass,.188,-.041)
  }
  for(const [u,b,y,m] of [[outward,base,start,1],[back,half,stop,-1]]){
    for(let i=0;i<N;i++){
      const h=b+(i+1)*low/(2*N),v=y+m*(i+.5)*d
      post(u,v,2.171,d+.006,h-.422,h-.016,light,white,0,true)
      patch(u,v,2.164,d+.004,'porcelain',h)
      patch(u,v-.105*m,2.147,.019,metal,h+.004)
      for(const k of signs)post(u+k*1.013,v,.065,d+.014,h-.367,h+.108,wood)
    }
    for(const t of signs){
      const v=u+t*.977
      for(let i=0;i<=5;i++){
        const z=y+m*(.057+i*(N*d-.113)/5),h=b+i*.48
        post(v,z,.042,.057,h-.173,h+1.106,metal)
      }
      for(const [h,w,c] of [[1.114,.073,wood],[.192,.039,metal],[.613,.028,metal]])
        beam(k,q(v,y,b+h),q(v,y+m*N*d,b+2.4+h),w,w,c)
    }
  }
  post(x,(start+stop)/2,.129,stop-start+.037,base-.072,base+low,wood)
  k.passage('Conference II · stair to '+(2+Math.round(base/low))+'F',
    q(outward,start-1.503,base),q(outward,start-.157,base),q(outward,stop+.087,half),
    q(outward,stop+.786,half),q(back,stop+.786,half),q(back,stop+.087,half),
    q(back,start-.137,base+low),q(back,start-1.503,base+low))
}

function floor(s,X,Y,z,Z,h,finish='porcelain'){
  if(X>=Y||z>=Z)return
  s.post((X+Y)/2,(z+Z)/2,Y-X,Z-z,h-.379,h-.009,white,light,0,true)
  s.patch((X+Y)/2,(z+Z)/2,Y-X-.004,Z-z-.004,finish,h)
}

function galleries(s,panes){
  const {k,post,q}=s
  // A 4.8 m rhythm in the west wing. The banquet room on the east
  // side skips 2F. The lecture theatre begins at the 3F landing.
  for(let j=1;j<=3;j++){
    const h=low*j,L=682.216,R=704.598
    floor(s,L,left,-153.296,-120.781,h)
    if(j===1){
      floor(s,left,701.916,-153.296,-135.112,h)
      floor(s,left,R,-135.112,start,h)
    }else floor(s,left,R,-153.296,start,h)
    floor(s,left,R,-124.738,-120.781,h)
    if(j===1){
      floor(s,724.021,726.232,-153.296,-135.039,h)
      floor(s,716.22,726.233,-123.363,-120.791,h)
    }
    if(j===2){
      floor(s,704.594,726.231,-153.296,-135.051,h,'carpet')
      floor(s,704.594,726.231,-135.053,-131.909,h)
      s.rail([704.587,-131.967],[724.78,-131.967],h,1.056)
      post(724.017,-126.332,.193,11.228,h,h+4.614,white)
    }
    if(j===3){
      floor(s,704.593,726.23,-135.139,-131.909,h)
      floor(s,704.594,706.003,-153.296,-135.132,h)
      s.rail([704.587,-131.969],[726.121,-131.969],h,1.065)
    }
    for(let i=0;i<8;i++){
      const z=-151.148+i*3.913
      post(696.713,z,1.123,.203,h-.452,h-.363,milk,milk,0,true)
      s.diffuser(696.713,z,h-.497,1.078,.18,4.182,4.209,.896)
    }
    for(const m of signs){
      const u=x+m*(r+.051)
      post(u,-128.347,.196,6.439,h-.282,j===3?h+1.049:h+4.54,wood)
    }
    post(x,-124.793,r*2+.301,.181,h-.18,h+1.022,wood)
    if(j===3){
      post(outward,start+.049,2.286,.139,h-.192,h+1.068,wood)
      s.rail([704.544,-124.761],[704.544,-120.805],h,1.119)
    }
    k.passage('Conference II · '+(j+1)+'F stair landing',q(694.543,-133.074,h),q(outward,-133.074,h))
  }
  // The taller overhang interrupts the upper floor along the tall glass.
  floor(s,704.598,726.338,-124.731,-120.789,14.407)
  lights(s,panes,[704.693,-124.738],[725.99,-124.738],12,14.46,15.48,.043,metal,false)
  for(let i=0;i<=8;i++){
    const u=705.786+i*2.31
    post(u,-140.283,.076,8.648,18.853,19.286,ivory)
  }
  // Solid service and lift cores enclose the parts outside the public
  // route. The central concourse continues the full width of the wing.
  post(686.951,-142.341,9.697,21.771,-.043,14.571,light)
  post(687.369,-122.366,10.201,3.104,-.033,14.593,light)
  post(687.142,-128.162,9.553,8.733,9.587,14.553,white)
  post(696.802,-152.147,10.536,2.509,-.081,14.633,ivory)
  post(721.138,-122.115,9.908,2.872,-.047,4.678,white)
  for(const v of [-124.815,-142.881,-149.913]){
    column(s,696.289,v,.375,-.078,4.415,ivory,18)
  }
  for(const h of [0,4.8,9.6]){
    const f=room(s,0,0,0,h)
    for(const z of [-147.84,-144.711]){
      const E=edge(f,[691.914,z+1.39],[691.914,z-1.389])
      E.bar(0,E.w,-.019,3.969,0x646261,.1,-.098)
      for(const m of [0,1])E.bar(.568+.828*m,1.377+.828*m,.009,2.643,metal,.096,.013)
      E.sign(1.201,1.667,2.765,3.042,'↑ '+(1+Math.round(h/4.8)),'',{fg:'#e5deb8',bg:'#2c302e'},.113)
      E.bar(2.439,2.601,.974,1.419,frame,.068,.014)
    }
  }
  post(693.834,-150.689,3.882,.209,.051,4.421,0xe5b040)
  k.flush('Conference II · landings, back corridor and service cores')
}

function wallArt(s,panes){
  const {post}=s
  const rear=edge(s,[699.527,-121.84],[699.527,-132.072])
  rear.bar(0,rear.w,4.451,17.806,coal,.242,-.247)
  rear.panel(.054,rear.w,4.46,17.799,'basalt',.033,0xc0c2cc)
  // Round the landing at ground level. The first turn is visible from
  // the foyer beneath the cantilevered timber gallery.
  const h=4.448
  post(701.942,-124.837,4.87,.172,2.379,12.284,wood)
  const elevation=edge(s,[704.513,-124.829],[704.513,-135.276])
  for(const [a,b,t,H] of [[0,1.392,h,12.387],[1.37,2.027,h,4.693],
    [1.374,2.033,9.006,12.398],[2.033,7.479,h,12.386],[7.456,10.447,h,7.665],
    [7.473,10.447,8.837,12.39]]){
    elevation.bar(a,b,t,H,wood,.249,-.232,wood,true)
    elevation.panel(a,b,t,H,'timber',.041,0xd6b1ae)
  }
  lights(elevation.l,panes,[1.387,.021],[2.026,.021],1,4.684,9.077,.046,frame,false)
  lights(elevation.l,panes,[7.471,.006],[10.443,.006],3,7.658,8.875,.049,metal,false)
  post(704.479,-127.421,.224,5.2,-.056,4.533,wood)
  post(704.418,-130.978,.163,1.919,0,4.539,coal)
  const foot=edge(s,[704.622,-129.968],[704.622,-131.856])
  foot.panel(0,foot.w,.08,4.468,'basalt',.019,0xc2b4b1)
  const ceiling=edge(s,[704.632,-120.797],[704.632,-125.064])
  ceiling.panel(0,ceiling.w,4.436,17.474,'basalt',.03,0xc0c1c8)
  ceiling.bar(0,ceiling.w,4.414,17.514,coal,.13,-.103)
  const screen=edge(s,[704.698,-124.75],[704.698,-131.77])
  screen.bar(0,screen.w,12.237,16.889,coal,.171,-.161)
  screen.panel(0,screen.w,12.271,16.908,'basalt',.029)
  screen.bar(.024,screen.w,4.175,4.468,wood,.387,-.358,wood,true)
  const edgeTop=edge(s,[704.407,-120.816],[704.407,-124.834])
  edgeTop.bar(0,4.026,12.47,15.377,wood,1.376,-1.097,wood,true)
  edgeTop.panel(.008,4.026,12.487,15.366,'timber',.299,0xf2c3a2)
  lights(edgeTop.l,panes,[.077,.154],[3.996,.154],4,15.419,16.539,.037,metal,false)
  for(const y of [18.151,18.666]){
    const u=714.311
    post(u,-133.087,17.936,2.154,y,y+.055,white,white,0,true)
    s.diffuser(u,-133.084,y-.061,16.89,1.938,11.577,16.474,.851)
  }
  for(const x of [705.523,710.365,715.226,720.083,724.811])for(const z of [-122.712,-127.892,-132.518]){
    post(x,z,.281,.254,19.193,19.367,white,white,0,true)
    s.diffuser(x,z,19.15,.27,.239,6.1,17.549,.871)
  }
  // Seat elements are deliberately staggered, preserving the sightline
  // all the way from the middle door to the staircase beyond.
  for(const [x,z,w,d,col,back] of [[714.058,-124.361,1.989,.926,0x6ac2c1,true],
    [711.489,-126.02,2.043,.876,0xa4a59e,false],[709.446,-125.255,1.211,1.518,0xb69635,true],
    [710.922,-130.917,1.862,.947,0x485267,true],[708.15,-131.207,.865,1.309,0x85c2ba,true],
    [709.138,-131.133,.815,.782,0xdbd2c4,false],[711.514,-124.615,1.712,.969,0x425066,false]]){
    post(x,z,w-.1,d-.083,0,.079,frame)
    post(x,z,w,d,.065,.416,col)
    post(x,z,w+.015,d+.018,.428,.506,col)
    if(back)post(x-w*.33,z,w*.332,d,.464,.938,col)
  }
  for(const u of [706.233,709.575,712.917]){
    post(u,-134.807,.14,.146,2.351,2.52,white)
    s.diffuser(u,-134.676,2.415,.149,.142,1.746,2.256,.561)
  }
}

export function meetingFoyer(s,panes){
  const {k,q}=s
  s.patch(714.696,-128.011,22.92,13.659,'terrazza',.026,0xf3f6ff)
  s.patch(696.332,-137.585,8.942,26.473,'terrazza',.021,0xf3f6ff)
  for(let j=0;j<3;j++)stair(s,j*low)
  galleries(s,panes)
  wallArt(s,panes)
  k.passage('Conference II · from entrance to main stair',q(724.532,-128.191,.013),
    q(706.897,-128.191,.021),q(706.897,-133.071,.019),q(outward,-133.071,0))
  k.passage('Conference II · ground-floor cross passage',q(706.459,-133.071,.012),
    q(694.252,-133.071,.011),q(694.252,-128.773,.013))
  k.flush('Conference II · projected timber foyer wall, lounges and lights')
}
