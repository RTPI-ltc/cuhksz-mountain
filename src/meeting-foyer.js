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
      floor(s,714.384,726.231,-135.053,-131.909,h)
      floor(s,704.594,714.384,-135.053,-134.992,h)
      s.rail([714.384,-131.967],[724.78,-131.967],h,1.056)
      post(724.017,-126.332,.193,11.228,h,h+4.614,white)
    }
    if(j===3){
      // Short, broad stair inside the 401 door recess. Do not run a
      // second floor through its lower treads or the low landing.
      floor(s,704.593,707.718,-135.139,-131.909,h)
      floor(s,707.715,714.112,-133.094,-131.909,h)
      floor(s,714.108,726.23,-135.139,-131.909,h)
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
  floor(s,704.598,726.338,-121.245,-120.789,14.407)
  lights(s,panes,[704.693,-121.25],[725.99,-121.25],12,14.46,15.48,.043,metal,false)
  for(let i=0;i<=8;i++){
    const u=705.786+i*2.31
    post(u,-140.283,.076,8.648,18.853,19.286,ivory)
  }
  // Solid service and lift cores enclose the parts outside the public
  // route. The central concourse continues the full width of the wing.
  // The wider round room on 2F occupies the first bay beyond the
  // two doors of 102. Keep the service block out of that room.
  post(686.951,-142.494,9.697,21.464,-.043,4.694,light)
  post(686.951,-144.566,9.697,17.321,4.694,9.486,light)
  post(686.951,-142.34,9.697,21.763,9.486,14.571,light)
  post(687.369,-122.314,10.201,3.034,-.033,14.593,light)
  post(687.142,-128.162,9.553,8.733,9.587,14.553,white)
  post(696.802,-152.147,10.536,2.509,-.081,14.633,ivory)
  post(721.138,-122.115,9.908,2.872,-.047,4.678,0x968774)
  const side=edge(s,[716.196,-123.598],[726.091,-123.598])
  side.panel(.016,side.w,.02,4.576,'meetingBasalt',.018,0xefede2)
  side.bar(0,side.w,4.569,13.679,0x97826c,.094,-.057)
  side.panel(0,side.w,4.569,13.67,'meetingTimber',.051)
  side.bar(.062,.107,4.498,13.72,0xf3e9d6,.252,-.117)
  side.bar(0,side.w,.013,.142,0x322a27,.068,.028)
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
  // The return stair is visible through dark glass below the timber
  // screen. The vertical slot and the horizontal recess are asymmetrical.
  const soffit=2.611,top=10.249
  const elevation=edge(s,[704.715,-124.719],[704.715,-135.276])
  const screen=edge(s,[704.806,-120.937],[704.806,-132.102])
  const stone=(a,b,lo,hi)=>{
    screen.bar(a,b,lo,hi,0x35343a,.217,-.212,0x343239,true)
    screen.panel(a,b,lo,hi,'meetingBasalt',.031)
  }
  stone(.012,3.761,soffit+.013,13.479)
  stone(3.752,screen.w,top-.017,13.479)
  // The side window crosses the first floor edge. The window lining also
  // runs along the jambs, to keep the inside of the slot dark at an angle.
  for(const [a,b,t,H] of [[0,1.598,soffit,top],[1.591,2.152,soffit,2.845],
    [1.59,2.157,7.031,top],[2.15,7.303,soffit,top],[7.291,10.557,soffit,5.673],
    [7.289,10.557,6.917,top]]){
    elevation.bar(a,b,t,H,wood,.232,-.192,0x683420,true)
    elevation.panel(a,b,t,H,'meetingTimber',.065)
  }
  for(const x of [1.596,2.154])elevation.bar(x-.018,x+.018,2.841,7.058,0x251a17,.225,-.166)
  elevation.panel(1.59,2.16,2.837,7.041,0x170e0f,.031)
  elevation.panel(1.683,1.896,2.946,6.774,0x30201d,.046)
  lights(elevation.l,panes,[1.606,.049],[2.139,.049],1,2.863,7.054,.027,frame,false)
  elevation.bar(7.3,elevation.w,5.623,5.706,0xc4bcae,.77,-.709,white,true)
  elevation.bar(7.3,elevation.w,6.838,6.934,0x402319,.792,-.746,wood,true)
  lights(elevation.l,panes,[7.307,.028],[10.537,.028],3,5.711,6.862,.037,metal,false)
  post(704.538,-127.428,.207,3.711,-.056,soffit,wood)
  const lower=edge(s,[704.663,-125.533],[704.663,-129.308])
  lower.panel(0,3.767,.018,soffit-.005,'timber',.022,0xc4a696)
  post(703.167,-125.534,2.822,.142,-.013,soffit+.03,wood)
  const foot=edge(s,[704.622,-129.306],[704.622,-131.817])
  lights(foot.l,panes,[0,0],[foot.w,0],3,.04,2.568,.046,0x211d1d,false)
  foot.bar(0,foot.w,1.248,1.273,0x3a3432,.07,-.039)
  foot.bar(0,foot.w,2.417,2.592,0x281e1b,.092,-.051)
  // Painted yellow wall at the end of the lower passage, beyond the
  // curved landing. The flanking full-height slit admits light in tiers.
  post(697.037,-123.015,.18,4.136,.016,2.749,0xf2be12)
  post(697.41,-122.941,.031,4.042,.031,.097,0x765218)
  for(const x of [709.489]){
    const side=edge(s,[x,-120.921],[x,-121.721])
    for(let j=0;j<3;j++){
      const y=.093+4.124*j
      side.panel(.073,.557,y,y+3.627,0x96b7c6,.064)
      side.bar(.042,.621,y+1.767,y+1.809,metal,.087,.038)
      for(const a of [.039,.577])side.bar(a,a+.049,y,y+3.644,metal,.113,.043)
      side.bar(.009,side.w,y+3.635,y+4.128,white,.223,-.111)
    }
  }
  post(709.044,-121.868,.712,.639,.002,13.738,ivory)
  // The top of the stone lift wall steps out over the side window.
  post(706.045,-122.021,3.017,2.244,11.337,13.046,wood,wood,0,true)
  const high=edge(s,[707.594,-120.902],[707.594,-123.304])
  high.panel(0,high.w,11.338,13.052,'meetingTimber',.015)
  high.bar(high.w-.306,high.w,13.049,14.212,wood,2.921,-2.903)
  lights(high.l,panes,[.019,.018],[2.102,.018],3,13.055,14.054,.042,metal,false)
  post(704.105,-126.494,.427,10.783,13.464,14.513,0xdeddd8)
  post(704.483,-128.68,.192,6.252,14.509,17.098,0xd6cfc4)
  post(708.127,-127.634,6.482,13.387,13.882,14.077,0xd9d5cf,white,0,true)
  post(711.828,-129.673,.933,11.698,13.336,13.54,0xc9c9c9,white,0,true)
  // Conceal the deep service band behind flush, lightly jointed walls.
  const tall=edge(s,[716.942,-135.014],[702.166,-135.014])
  tall.bar(0,tall.w,2.534,9.33,0xf1efeb,.113,-.071)
  // Timber return and the flush panels on the banquet side.
  tall.bar(.076,1.238,.011,3.223,0x59321a,.182,-.082)
  tall.panel(.102,1.147,.044,3.127,'timber',.111,0xae7d63)
  tall.bar(.068,.115,.014,3.212,0x381f16,.177,.008)
  tall.bar(1.106,1.245,.014,3.219,0x47250f,.184,.021)
  tall.bar(.072,1.245,3.121,3.219,0x4e2b19,.192,.014)
  post(720.21,-133.486,11.764,3.252,3.096,3.247,ivory,ivory,0,true)
  post(714.681,-133.37,.687,3.041,2.998,4.861,white,ivory,0,true)
  for(const h of [4.126,8.25])tall.bar(0,tall.w,h,h+.012,0xd1ccc9,.009,.046)
  for(const x of [1.833,4.326,7.699,11.912]){
    tall.bar(x-.091,x+.09,2.061,2.238,metal,.056,.063)
    tall.panel(x-.061,x+.061,2.082,2.217,0xfffcf2,.127)
  }
  const gallery=edge(s,[725.994,-131.887],[714.384,-131.887])
  gallery.bar(.005,gallery.w,3.118,4.773,0xe9e8e5,.189,-.142,white,true)
  gallery.bar(.011,gallery.w-2.434,4.737,5.581,0xe9e8e5,.131,-.019)
  gallery.bar(.005,gallery.w,5.512,9.264,0xe8e7e7,.189,-.142,white,true)
  lights(gallery.l,panes,[.003,.009],[gallery.w,.009],10,4.758,5.567,.043,0x583c21,false)
  gallery.bar(.005,gallery.w,9.241,9.728,white,.177,-.111)
  gallery.bar(.005,gallery.w,11.318,14.298,white,.177,-.111)
  // This end stops short of the staircase; run the balustrade around
  // the end of the high gallery as well as along the atrium.
  s.rail([714.407,-134.979],[714.407,-132.016],9.603,1.122)
  post(714.407,-133.492,.122,3.025,3.17,9.245,white)
  post(718.455,-127.58,1.844,11.171,14.258,14.512,white,white,0,true)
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
  for(const [x,z,w,d,col,back] of [[713.879,-124.674,.824,1.781,0x61b0af,1],
    [713.329,-127.005,.714,1.313,0x9f9687,0],[711.348,-127.159,.838,1.156,0xb79029,1],
    [709.446,-128.981,1.049,.778,0x354367,0],[709.247,-127.412,.916,.672,0xad812c,1],
    [708.278,-130.105,1.367,.904,0x7abcb4,1],[708.991,-131.133,.819,.69,0xc6c3b8,0],
    [712.214,-126.062,1.484,.892,0x3a4460,0]]){
    post(x,z,w-.082,d-.083,.019,.112,frame)
    post(x,z,w,d,.067,.414,col)
    post(x,z,w+.012,d+.014,.427,.487,col)
    if(back)post(x,z+d*.316,w,d*.371,.472,.778,col)
    s.k.art.contact(s,x,z,w+.17,d+.16,0,.464)
  }
  for(const u of [706.233,709.575,712.917]){
    post(u,-134.807,.14,.146,2.351,2.52,white)
    s.diffuser(u,-134.676,2.415,.149,.142,1.746,2.256,.561)
  }
}

export function meetingFoyer(s,panes){
  const {k,q}=s
  k.art.area('Conference II · granite foyer',.527)
  k.art.sheen('meetingGranite',3.32,0xe7e0d4,.17,1.774)
  s.patch(714.696,-128.011,22.92,13.659,'meetingGranite',.026,0xf9f0ed)
  s.patch(696.332,-137.585,8.942,26.473,'meetingGranite',.021,0xf3f6ff)
  for(let j=0;j<3;j++)stair(s,j*low)
  galleries(s,panes)
  wallArt(s,panes)
  k.passage('Conference II · from entrance to main stair',q(722.544,-128.191,.002),
    q(706.897,-128.191,.021),q(706.897,-133.071,.019),q(outward,-133.071,0))
  k.passage('Conference II · ground-floor cross passage',q(706.459,-133.071,.012),
    q(694.252,-133.071,.011),q(694.252,-128.773,.013))
  // Stitch all four floors to the two ends of the U-shaped stair.
  k.passage('Conference II · to banquet',q(722.544,-128.191,.002),
    q(720.554,-128.191,.018),q(720.554,-132.192,.019),
    q(720.554,-135.163,.041),q(720.554,-137.177,.043))
  k.passage('Conference II · west to 102',q(outward,-133.074,0),
    q(697.169,-133.074,.022),q(694.543,-133.074,.016))
  k.passage('Conference II · west to 203',q(back,-133.074,low),
    q(697.169,-133.074,low),q(694.543,-133.074,low+.016))
  for(const n of [1,2,3])k.passage('Conference II · around landing '+n,
    q(back,-133.074,n*low),q(x,-133.074,n*low),q(outward,-133.074,n*low))
  k.passage('Conference II · turn onto upper gallery',q(outward,-133.074,14.4),q(outward,-132.676,14.4))
  k.flush('Conference II · projected timber foyer wall, lounges and lights')
}
