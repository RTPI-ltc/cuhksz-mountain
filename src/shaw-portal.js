// Fixtures on the western wall of the east court. The college photograph
// resolves the lettering above the partly cropped coat of arms in VR 24.
import {edge,milk,concrete,metal,frame} from './envelope.js'
import {signs} from './site.js'
import {beam,column} from './spatial.js'

const light=0xf3f0e5,grey=0xd9d8dd,shadow=0x565660,wood=0xae7241
function coat(c){
  const ink='#51234e',paper='#fff9ec'
  function plate(path,w=10,color=paper){
    const p=new Path2D(path)
    c.lineJoin='round'
    c.fillStyle=color;c.strokeStyle=ink;c.lineWidth=w
    c.fill(p);c.stroke(p)
  }
  c.shadowColor='#312233';c.shadowOffsetX=4;c.shadowOffsetY=7;c.shadowBlur=4
  plate('M 69 19 H 380 V 252 Q 381 408 225 483 Q 69 412 69 252 Z',21)
  c.shadowColor='transparent'
  plate('M 70 19 H 380 V99 H70Z',8,'#fff3cb')
  c.textAlign='center'
  c.font='bold 56px "Songti TC",serif'
  c.fillStyle=ink
  c.fillText('院 書 夫 逸',225,81,269)
  plate('M 105 130 Q 164 109 225 132 Q 267 103 343 130 V 321 Q 256 305 225 328 Q 194 304 105 321 Z',6)
  for(const m of signs){
    c.save();c.translate(225,0);c.scale(m,1)
    plate('M 0 136 Q 18 108 97 124 V 299 Q 20 282 0 311Z',6,'#ffefc7')
    c.restore()
    c.font='bold 66px "Songti TC",serif'
    for(const [j,ch] of [...(m===1?'修德':'臻善')].entries()){
      c.fillStyle='#62502d';c.fillText(ch,225+m*48,200+74*j)
      c.fillStyle='#bc913a';c.fillText(ch,222+m*48,196+74*j)
    }
  }
  plate('M 86 352 L 14 318 L 28 374 L 9 405 L 87 427Z M364 352 L436 318 L422 374 L441 405 L363 427Z',9)
  plate('M 42 338 Q 226 392 408 338 L 417 406 Q 225 466 33 406 Z',10,'#fff9e4')
  const title='SHAW COLLEGE'
  c.font='bold 44px Georgia,serif';c.fillStyle=ink
  for(let j=0;j<title.length;j++){
    const x=(j-(title.length-1)/2)*29
    c.save();c.translate(225+x,412-.000794*x*x);c.rotate(-.00159*x)
    c.fillText(title[j],0,0,27);c.restore()
  }
}

// A small collage of abstract notices. Legible type is restricted to
// the board header. The dated contents change throughout the semester.
function events(c,w,h){
  const rect=(x,y,W,H,col)=>{c.fillStyle=col;c.fillRect(x,y,W,H)}
  rect(0,0,w,h,'#064688')
  c.fillStyle='white';c.textAlign='center';c.font='bold 26px Arial'
  c.fillText('Shaw Activities & Events',w/2,36)
  rect(18,51,w-36,h-66,'#e3eef4')
  for(const [i,col] of ['#efad60','#3a6479','#a1cca6','#d9b5a1','#f4eecc','#bad6ec'].entries()){
    const x=33+i*119,y=70+(i%3)*6,H=i%2?151:120
    rect(x+3,y+4,107,H,'#b3c1d1')
    rect(x,y,106,H,col)
    rect(x+7,y+10,91,6,'#e7f0f4')
    rect(x+11,y+27,84,59,['#b54c38','#d4af72','#76b5cb'][i%3])
    for(let j=0;j<6;j++)rect(x+8,y+91+j*6,j===5?54:89,2,'#666d83')
    for(let j=0;j<9;j++){
      c.beginPath();c.arc(x+23+7*j,y+50+11*Math.cos(i*j),9,0,Math.PI*2)
      c.fillStyle=['#efeba8','#759f85','#7c4c7a'][j%3];c.fill()
    }
    if(!(i%2))rect(x,y+H+22,99,47,'#aec3d8')
  }
  rect(751,68,197,194,'#fffaf4')
  for(let j=0;j<12;j++)rect(764,84+j*13,j===11?119:169,3,'#6b869a')
}

// Events board has a separate steel plinth and two tall blue end panels.
function notice(s){
  const e=edge(s,[-9.656,21.54],[-9.656,28.909])
  const {q,k,post}=e.l
  const blue=0x0c4e9e,yellow=0xe9b538,sky=0x428cdf
  const art=(key,w,h,c,x,X,y,Y,d)=>
    k.art.illustration(key,w,h,c)([q(x,d,y),q(X,d,y),q(X,d,Y),q(x,d,Y)])
  const W=e.w
  e.bar(.42,W-.51,.968,2.933,0x254878,.154,-.208)
  art('Shaw · activities board',968,314,events,1.025,W-1.13,1.008,2.889,-.027)
  for(const m of signs){
    const x=m===1?W-.628:.538
    post(x,-.129,1.497,.819,.099,.429,blue,0x3154a9)
    post(x,-.156,1.201,.437,.386,3.056,yellow)
    e.panel(x-.318,x+.584,.426,2.595,sky,.076)
    const c=x+.146
    for(const [j,t] of [...'SHAW'].entries()){
      const y=2.527-j*.523
      if(m===1)e.sign(c-.349,c+.349,y-.406,y,t,'',{fg:'#f6f5e5'},.122)
      e.panel(x-.318,x+.584,y-.458,y-.441,0x6b9cd8,.083)
      const a=x-.444-m*.039
      for(let i=0;i<3;i++)
        beam(k,q(a+(.037*(i%2)),.096,y-.148*i),q(a+.037*(1-i%2),.096,y-.148*(i+1)),.074,.043,[0x316bb4,0xb94153,0x894f9f,0xc63d54][j])
    }
    // Two small decorative figures, one perched on each end of the display.
    const v=m===1?3.054:.422
    post(x,.151,.489,.389,v-.006,v+.364,0x2271c1)
    column(e.l,x,.13,.271,v+.304,v+.631,0xe8ba8b,9,.246,true)
    column(e.l,x,.126,.277,v+.594,v+.718,0xf2dfb9,9,.18,true)
    for(const side of signs){
      post(x+.117*side,.381,.117,.059,v+.423,v+.517,0x352632)
      post(x+.283*side,.163,.103,.154,v+.355,v+.554,0xa53746)
    }
  }
  const wall=edge(s,[-7.97,14.763],[-7.97,29.716])
  const u=26.031-14.763,y=12.686
  wall.bar(u-1.416,u+1.416,y-.632,y+1.879,0x54324a,.149,.033)
  const P=wall.l.q
  k.art.illustration('Shaw · east entrance blazon',450,512,coat)(
    [P(u-2.013,.2,y-2.173),P(u+2.013,.2,y-2.173),P(u+2.013,.2,y+2.127),P(u-2.013,.2,y+2.127)])
}

export function eastPortico(s){
  const {post,k}=s
  const H=10.863,T=14.63,b=29.716,a=14.763,x=-7.97,X=33.404
  // A long high wall at right angles to the gate. The crest faces
  // Chengdao across the street, not the row of basketball courts.
  post(x+.383,(a+b)/2,.766,b-a,-.458,T,metal,0x999aa0,0,true)
  s.panel([x-.026,a],[x-.026,b],-.046,T,'zinc',grey)
  s.panel([x+.793,b],[x+.793,a],-.046,T,'zinc',grey)
  post((x+X)/2,b-.473,X-x,.946,H,T,metal,0xa7a7aa,0,true)
  const front=edge(s,[x,b],[X,b])
  front.panel(0,X-x,H,T,'zinc',.036,grey)
  front.sign(3.648,14.571,12.372,13.947,'逸　夫　書　院　東　座','',{fg:'#fffced',serif:true},.141)
  front.sign(3.872,14.349,11.386,12.146,'SHAW COLLEGE  EAST BLOCK','',{fg:'#fffdf1'},.134)
  // Three tall timber screens with concrete piers and reflected glass behind.
  for(const u of [7.573,13.719,19.857,26.012,32.181]){
    post(u,b-.653,.497,.782,-.378,H,light)
    post(u,b-.623,.518,.817,.013,.693,shadow)
  }
  for(let j=0;j<3;j++){
    const u=7.573+j*6.144
    const e=edge(s,[u,b-1.04],[u+6.144,b-1.04])
    for(let i=0;i<13;i++){
      const t=.462+.431*i
      e.bar(t-.091,t+.091,.198,H,i%3?0xb78855:0xad7845,.759,.057)
    }
    for(const y of [.34,3.787,7.132,10.53])e.bar(.162,6.038,y,y+.093,wood,.089,-.084)
  }
  for(const u of [26.012,32.18])post(u,b-4.568,.503,7.97,4.07,4.551,metal,milk,0,true)
  const e=edge(s,[26.184,b-.89],[31.924,b-.89])
  e.curtain(.219,H-.014,2,1.37,{band:.819,trim:metal})
  for(const u of [7.573,13.719,19.857,26.012])
    post(u,b-3.978,.473,7.439,H-.36,H+.212,concrete,milk,0,true)
  // A tiled opening with the horizontal pipe, the two missing
  // window bays and the inset wood shutters from the panorama.
  const l=2.52,r=11.566
  const ends=[edge(s,[-x,r],[x,r]),edge(s,[x,l],[-x,l])]
  for(const side of ends){
    const slots=side===ends[0]?[[0,.562],[11.68,side.w]]:[[0,side.w]]
    for(const [a,b] of slots){
      side.panel(a,b,.137,4.177,0xe0ac35,.179)
      side.panel(a,b,.206,.541,shadow,.212)
    }
    side.panel(0,side.w,4.176,H,0xe0ac35,.175)
    side.bar(.026,side.w-.048,4.691,4.963,milk,.314,.027)
  }
  ends[1].sign(1.017,3.923,1.724,2.643,'逸夫書院　東座','SHAW COLLEGE',{bg:'#176397'},.247)
  for(const u of [x+.32,-x-.32]){
    post(u,l-.277,.832,.664,-.233,H,milk)
    post(u,r+.299,.781,.571,-.233,H,milk)
    post(u,(l+r)/2,.422,r-l,4.621,4.814,metal,milk,0,true)
  }
  s.patch(0,(l+r)/2,15.86,r-l,0xe2dacf,H-.036)
  for(const z of [4.235,9.858])for(let i=0;i<4;i++){
    const u=-5.94+i*3.936
    post(u,z,1.072,.198,H-.103,H-.053,0xfff4c1)
  }
  const grille=edge(s,[x,r],[x,a])
  grille.panel(0,grille.w,.238,H,frame,.066)
  for(let j=0;j<2;j++){
    const y=j?5.324:.457,h=j?H-.277:4.352
    for(let i=0;i<9;i++){
      const u=.176+i*.332
      grille.bar(u,u+.161,y,h,wood,.222,.076)
    }
  }
  grille.bar(0,grille.w,4.347,5.338,metal,.43,.006)
  grille.bar(0,grille.w,H-.282,H,metal,.361,.003)
  for(const [u,U,h] of [[11.65,28.941,.592],[14.727,28.632,2.206]]){
    post(-8.646,(u+U)/2,1.26,U-u,.121,h,0x395329,0x536f33)
    s.patch(-8.639,(u+U)/2,1.283,U-u,'hedge',h+.035)
    s.panel([-9.291,u],[-9.291,U],.246,h,'hedge',0xa5c486)
  }
  notice(s)
  k.passage('Shaw · C arch',s.q(-12.947,7.226,.18),s.q(0,7.226,.18),s.q(10.864,7.226,.18))
}
