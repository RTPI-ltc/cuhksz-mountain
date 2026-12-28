// Dining-hall fittings. Local z is the queue side of the counter.
// Counters keep their service openings and stainless worktops under
// the gantry. Menus use short, indicative names where labels vary.
import {pass,attendant,tallWindow} from './handoff.js'
import {room,white,ink} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {signs,between} from './site.js'
import {edge,metal,frame} from './envelope.js'
const brass=0xb88d42,oak=0xc2985c,glow=0xffedb7
export function queue(s,P,colour=0xb8b5a9){
  const {k,q}=s
  for(const [i,[x,z]] of P.entries()){
    column(s,x,z,.192,.017,.045,colour===ink?ink:0x7f7664)
    column(s,x,z,.185,.044,.093,colour===ink?ink:0xcab796,9,.079)
    column(s,x,z,.032,.057,.909,colour,7)
    column(s,x,z,.05,.886,.981,0x323238,7)
    if(!i)continue
    const a=P[i-1],b=P[i],m=between(a,b,.5)
    for(const v of [b,a])beam(k,q(...v,.928),q(...m,.896),.014,.081,0xbd2b29)
  }
}
export function aircon(s,x,z,h){
  const {post}=s
  post(x,z,1.04,.989,h-.049,h+.092,0xe6e2d8,white,0,true)
  for(const j of signs){
    post(x+j*.434,z,.065,.681,h-.067,h-.041,0x554e47)
    post(x,z+j*.403,.707,.064,h-.067,h-.042,0x4e4a46)
  }
  post(x,z,.644,.619,h-.064,h-.031,0xa29b8d)
  for(let i=-4;i<=4;i++)post(x,z+i*.069,.641,.02,h-.072,h-.061,0xebe8de)
}
// Pierced fret on the straight bays and round lattice above the end
// counter. Reuse the same hand-drawn cutouts for every bay.
function lattice(c,w,h){
  c.save()
  c.beginPath();c.arc(w/2,h,h,Math.PI,2*Math.PI);c.clip()
  c.fillStyle='#f8efd7';c.fillRect(0,0,w,h)
  c.lineWidth=4;c.strokeStyle='#b58945';c.beginPath()
  for(let j=-h;j<w+h;j+=23){
    c.moveTo(j,0);c.lineTo(j+h,h)
    c.moveTo(j,h);c.lineTo(j+h,0)
  }
  c.stroke()
  c.fillRect(w/2-48,0,96,138)
  for(let j=0;j<6;j++){
    c.strokeRect(w/2-48+j*7,j*7,96-j*14,138-14*j)
  }
  c.restore()
}
function fret(c,w,h){
  c.strokeStyle='#bd984f';c.lineWidth=5
  c.strokeRect(3,3,w-6,h-6)
  for(let v=0;v<3;v++){
    const u=v*w/3
    c.strokeRect(u+6,4,w/3-12,h-8)
    for(let j=0;j<4;j++){
      const y=h*(.2+j*.2)
      c.fillStyle='#c6a360'
      c.fillRect(u+13,y,w/6-37,5)
      c.fillRect(u+w/6+24,y,w/6-37,5)
    }
    c.save();c.translate(u+w/6,h/2)
    c.strokeRect(-22,-h*.45,44,h*.9)
    c.rotate(Math.PI*.25);c.strokeRect(-16,-16,32,32)
    c.restore()
  }
}
const translations={
  '手工早点':'BREAKFAST','小谷自选':'SELF SELECTION','香脆锅盔':'FLATBREAD','港岛记':'HONG KONG STYLE ROAST','东方宫牛肉拉面':'BEEF NOODLES',
  '杨国福麻辣烫':'MALATANG','小谷同学':'SPECIALTY STEAMED BUNS','江浙菜系':'JIANGSU & ZHEJIANG','山东菜系':'SHANDONG CUISINE',
  '老长沙盖码饭':'CHANGSHA RICE','黄焖水煮系列':'BRAISED CHICKEN','牛肉饭':'BEEF RICE','三及第':'SAN JI DI SOUP',
  '哥们铁板饭串烧':'IRON PLATE GOURMET CORNER','粉面担当':'RICE NOODLES'
}
function dots(c,w,h){
  c.fillStyle='#ad946f';c.fillRect(0,0,w,h)
  const px=9.2,py=8.56
  // The small punched triangles thin out at the bottom of the strip.
  for(let j=-1;j<h/py;j++)for(let i=0;i<w/px;i++){
    const u=i*px+j%2*4.6+3.28,v=j*py
    const t=((i*7122+j*2833+i*j*101)%3299)/3299
    if(t<Math.max(0,v/h-.33)*1.337)continue
    const d=(i+Math.floor(j/2))%2?1:-1
    c.fillStyle=t>.49?'#fffdf0':'#f1faff'
    c.beginPath();c.moveTo(u+3.57*d,v+4);c.lineTo(u-3.154*d,v+.399)
    c.lineTo(u-3.154*d,v+7.582);c.fill()
  }
}
function flutes(c,w,h){
  c.fillStyle='#bdc5c0';c.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=4){
    c.fillStyle='#9fa9a5';c.fillRect(x,0,.934,h)
    c.fillStyle='#e7ebe6';c.fillRect(x+1,0,.934,h)
  }
}
function receipt(c,w,h){
  c.fillStyle='#e6f2f3';c.fillRect(0,0,w,h)
  c.fillStyle='#527871';c.fillRect(0,0,w,21)
  for(let j=0;j<2;j++)for(let i=0;i<2;i++){
    const x=i*100,y=j*46+26
    c.fillStyle='#f2ecd6';c.fillRect(x+9,y,85,38)
    for(let m=0;m<3;m++){
      c.fillStyle=['#b87530','#854925','#68823e'][(i+j+m)%3]
      c.beginPath();c.ellipse(x+37+4*m,y+17+m*2,21-m*5,13-m*3,.044,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#53383b';c.fillRect(x+66,y+7,23,5);c.fillRect(x+66,y+17,17,3)
  }
}
function menu(c,w,h){
  c.fillStyle='#e8efea';c.fillRect(0,0,w,h)
  for(let i=0;i<7;i++){
    c.fillStyle=i?'#555657':'#b94939'
    for(let x of [12,92,166])c.fillRect(x,11+15*i,x===166?28:(3+(i*113+x*41)%6)*8,6)
  }
}
export function heartbeat(f,w,z){
  const pts=[[-.5,.483],[-.217,.483],[-.182,.404],[-.142,.559],[-.108,.483],[.213,.483],[.236,.526],[.5,.526]]
  for(let i=1;i<pts.length;i++){
    const p=([x,y])=>f.q(x*w,z,y)
    beam(f.k,p(pts[i-1]),p(pts[i]),.026,.026,0xffffe9)
  }
}
export function hotLine(s,x,z,yaw,label,w,H,style='wood',panes,display,order){
  const f=room(s,x,z,yaw),{post,k,q}=f,e=edge(f,[-w/2,0],[w/2,0])
  const warm=style==='wood',arched=style==='round'
  const student=style==='jade'||style==='gold',jade=style==='jade'
  const top=student?(jade?0xf0f2eb:0xb18d5e):arched?0xbb8144:warm?0xf3edcf:style==='wind'?0xd39766:0xdbbb85
  const side=student?(jade?0xd9f1ce:0xc7a474):warm?0xe0d7c3:0xc5885d
  // A recessed service aisle behind the till, with a glazed kitchen
  // door, extraction hood, warmers, taps and inset upper lights.
  const v=-2.13
  post(0,v,w-.004,.061,0,H,0xe0d2b9)
  f.panel([-w/2,v+.037],[w/2,v+.037],.798,2.62,'vitreous',0xe9e3d3)
  const a=-w*.248,b=w*.193
  post(a,v+.055,.974,.041,.012,2.58,frame)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const u=a+(i-.5)*.455,h=.977*j+.64
    f.panel([u-.208,v+.082],[u+.208,v+.082],h,h+.908,'glass',0xc9c8ad)
  }
  post(b,v+.339,w*.433,.526,0,.901,0xa9a6a0,0xc1bfb5)
  post(b,v+.384,w*.454,.612,1.896,2.411,metal,metal,0,true)
  for(let j=0;j<4;j++)post(b,v+.7,w*.398,.018,1.98+j*.085,2+j*.085,ink)
  for(const j of signs){
    const u=b+j*.39
    column(f,u,v+.382,.213,.909,1.211,0x737777,10)
    column(f,u,v+.382,.227,1.21,1.276,0xbfbfbb,9,.11)
    post(u,v+.382,.057,.068,1.273,1.301,frame)
    post(j*(w*.5-.035),v*.5,.066,-v,.01,2.672,0xe5d6bc)
  }
  post(0,-1.048,w,.983,2.528,2.749,white,white,0,true)
  post(0,-1.081,w*.599,.199,2.501,2.531,0xfff7d6,white,0,true)
  f.diffuser(0,-1.081,2.49,w*.6,.21,3.043,2.35,1.19)
  post(0,-.276,w-.024,.874,.006,.966,side)
  if(!student)e.panel(.006,w-.005,.111,.879,warm?'quartz':'ribbonStone',.166,warm?0xf9fcff:0xad9b87)
  post(0,.172,w-.028,.033,.093,.169,brass)
  post(0,-.235,w-.003,.969,.934,1.003,0xa99677,white,0,true)
  const bar=student&&!jade?0xf4f0de:oak,lintel=student&&!jade?2.177:style==='lake'?2.347:2.041
  post(0,-.072,w-.018,.172,lintel-.102,lintel-.024,student?bar:brass)
  post(0,-.122,w-.013,.714,lintel,H,top)
  post(0,.239,w,.033,lintel-.011,lintel+.068,student?bar:brass)
  post(0,.211,w-.072,.151,lintel-.034,lintel-.011,glow,glow,0,true)
  for(const j of signs){
    const u=j*(w/2-.033)
    post(u,-.037,.059,.461,.006,H,bar)
    post(u,-.108,.066,.074,.951,2.121,brass)
  }
  const w2=Math.min(w*.77,2.427)
  if(style==='wind'){
    post(0,-.028,w-.16,.695,2.029,2.393,0x4f8044)
    post(0,.318,w-.16,.053,2.038,2.108,0xbce299)
    for(let j=0;j<63;j++)post((j-31)*(w-.211)/63,.326,.018,.024,2.087,2.385,0x88a76c)
    post(0,.215,w-.043,.101,.105,.961,0xd7a577)
    post(0,.281,w-.05,.046,.552,.921,0x5ba862)
    post(0,.289,w-.05,.062,.839,.88,0xabdb86)
    post(0,.284,w-.05,.081,.065,.149,0x4f3722)
    post(0,.274,w,.058,2.746,2.789,0xffeec2)
    f.diffuser(0,.322,2.386,w-.211,.034,3.06,2.159,.486)
  }
  if(student){
    const x=w/2
    post(0,.219,w-.041,.142,.129,.925,side)
    post(0,.283,w-.042,.042,.873,.905,0xfff6d2)
    post(0,.216,w-.019,.186,.013,.091,ink)
    post(0,.223,w-.018,.187,.952,1.015,white)
    const y=jade?2.407:2.724,Y=jade?2.935:3.424
    post(0,.212,w-.003,.22,y-.042,y+.01,brass)
    post(0,.221,w-.003,.231,Y-.014,Y+.031,brass)
    if(jade){
      heartbeat(f,w,.306)
      for(let j=-1;j<=1;j++)post(w*j*.278,.305,w*.217,.038,.359,.383,0xfffbe4)
      post(0,.233,w-.012,.087,y,Y,0xd4dcd2)
    }else{
      post(0,.269,w-.029,.128,.318,.735,0xe7bb7b)
      post(0,.293,w-.112,.122,.344,.706,0xffe6b1)
      post(0,.302,w-.052,.161,.677,.711,0xffffd9,glow,0,true)
    }
    k.art.illustration('Student Centre · '+(jade?'flutes':'pierced fascia'),512,96,jade?flutes:dots)(
      [q(-x,.29,y),q(x,.29,y),q(x,.29,Y-.009),q(-x,.29,Y-.009)])
    const description={'港岛记':'粤式烧腊','小谷自选':'大众自选','小谷同学':'特色包点'}[label]
    const heading=description?label+'  '+description:label
    const r=Math.min(w*.444,(jade?.185:.254)+(description?.117:.174)*heading.length)
    e.sign(x-r,x+r,y+.024,Y-.028,heading,translations[label]||'',
      {fg:jade?'#fcfff2':'#172039',halo:jade?'#709b7c':'#f9fcff',font:'800'},.315)
    // Picture menus on twin hangers downstairs, one large menu above
    // each till in the timber dining room upstairs.
    for(const i of (jade?signs:[0])){
      const u=i*w*.146,v=jade?2.108:2.231,A=jade?.67:.838,B=jade?.382:.473
      post(u,.243,A,.125,v,v+B,ink)
      for(const d of signs)post(u+d*.139,.232,.024,.044,v+B-.01,Math.max(y+.079,v+B+.065),ink)
      const h=jade?receipt:menu
      k.art.illustration('Student Centre · '+(jade?'pictures':'order board'),208,124,h)(
        [q(u-A/2+.034,.317,v+.024),q(u+A/2-.034,.317,v+.024),q(u+A/2-.034,.317,v+B-.026),q(u-A/2+.034,.317,v+B-.026)])
    }
    f.diffuser(0,.343,y+.067,w-.081,.041,3.136,2.351,.868)
    f.diffuser(0,.293,.919,w-.164,.063,2.238,1.222,.536)
  }else if(label){
    const y=arched?2.128:2.178
    e.bar(w*.5-w2/2,w*.5+w2/2,y-.023,y+.437,0x79512d,.114,.249)
    e.sign((w-w2)/2+.036,(w+w2)/2-.036,y,y+.413,label,label==='原味食坊'?"NATURE'S BOUNTY TREAT":'',
      {bg:'#633117',serif:true,fg:'#ffe6a5',border:true},.377)
  }
  for(const j of signs){
    if(!student)post(j*w*.219,.212,.044,.041,.181,.941,brass)
    if(style!=='lake')post(j*w*.246,.086,student&&!jade?.096:.042,.059,1.001,lintel,bar)
  }
  if(style!=='lake')post(0,.085,w-.033,.051,student&&!jade?1.494:1.427,student&&!jade?1.563:1.483,bar)
  if(panes&&style!=='lake')panes.push([q(-w/2,.082,1.453),q(w/2,.082,1.453),q(w/2,.082,lintel-.002),q(-w/2,.082,lintel-.002)])
  if(warm||arched){
    const key=arched?'Pass · round screen':'Pass · honey lattice'
    const W=arched?Math.min(2.746,w*.948):w-.083
    const y=arched?2.105:2.68,Y=arched?H-.064:H-.314
    k.art.illustration(key,512,arched?256:80,arched?lattice:fret)(
      [q(-W/2,.248,y),q(W/2,.248,y),q(W/2,.248,Y),q(-W/2,.248,Y)])
    if(warm)for(const y of [2.665,H-.307])post(0,.25,w,.036,y,y+.04,brass)
  }
  const n=display?0:Math.max(2,Math.round((w-1.1)/.486))
  if(display)display(f,w,1.003)
  if(order){
    // At the upper windows, monitors project from the intervening piers.
    const view=student&&!jade?{spread:.818,back:1.687,rise:.932,zoom:-2}
      :student||style==='lake'?tallWindow:undefined
    pass(f,order,0,0,1.003,{view})
  }
  if(order||student)attendant(f,.114,-1.096,jade?6:3+((label.length+Math.round(w))%3),.093,style==='mus'?.012:style==='lake'?.018:0)
  const dishes=[0xa95a24,0x779642,0xdeb57a,0xb3482d,0x9d6434,0xf3d390,0xc58b42]
  for(let i=0;i<n;i++){
    const u=(i-(n-1)*.5)*.477-.215
    post(u,-.221,.471,.493,1.008,1.09,0x989690,0xd0cfc8)
    post(u,-.22,.418,.441,1.097,1.126,dishes[(i+label.length)%7])
    for(let j=0;j<4;j++){
      const tone=dishes[(i+label.length+Math.floor(j/3))%7]
      post(u+.11*Math.sin(j*3.8),-.371+j*.098,.191,.083,1.123,1.157+j*.003,tone,tone,j*2.473)
    }
  }
  const t=w*.5-.391
  post(t,.069,.066,.05,1.003,1.315,metal)
  post(t,.074,.348,.092,1.142,1.426,ink)
  f.panel([t-.147,.137],[t+.147,.137],1.194,1.394,0x56929c)
  for(let j=0;j<3;j++)post(t-.059,.145,.137,.014,1.216+.068*j,1.23+.068*j,white)
  // A shelf, stainless pots, ladles, and the service-side supports.
  post(-w*.301,-.557,w*.311,.251,1.471,1.529,metal)
  for(const j of signs){
    const u=j*.163-w*.287
    column(f,u,-.511,.141,1.528,1.712,0x969392,9)
    column(f,u,-.511,.153,1.71,1.748,0xbfbfbb,9,.142)
    post(u,-.511,.057,.068,1.742,1.786,frame)
  }
  beam(k,q(w*.262,-.42,1.084),q(w*.221,-.41,1.468),.025,.025,metal)
}
export function returnTrolley(s,x,z,a=0){
  const t=room(s,x,z,a),{post}=t
  for(const i of signs)for(const j of signs){
    post(i*.534,j*.241,.058,.035,.096,.971,metal)
    post(i*.534,j*.241,.106,.082,.006,.137,frame)
  }
  for(let i=0;i<3;i++){
    const y=.157+i*.337
    post(0,0,1.109,.521,y,y+.038,metal,0xc7c9c9)
    for(const j of signs)post(0,.253*j,1.139,.043,y+.036,y+.118,metal)
    if(i===2)continue
    for(let j=0;j<4;j++)post(.111,.014,.49,.372,y+.039+.026*j,y+.064+.026*j,0xcfdfda)
  }
}
