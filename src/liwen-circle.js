// Rear raked seating, side bank and the high gallery. Row counts are
// estimates from the longitudinal section, axonometric and VR 152.
import {signs,pi} from './site.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
import {edge,metal,milk} from './envelope.js'
import {hinge} from './passage-doors.js'
import {fittings} from './fittings-batch.js'

const level=5.504,stone=0xd7cdc3,soffit=0xc6b8a8,oak=0x915d3d,walnut=0x704537,brass=0xae8950,
  champagne=0xf4d598,red=0x913538,iron=0x504843,cream=0xefe6d6

function rail(f,panes,a,b,festoon=false){
  const {k}=f
  const s=edge(f,a,b),n=Math.round(s.w/(festoon?1.004:1.878))
  const local=s.l
  for(const [h,m] of [[level+.026,iron],[level+1.078,walnut]])s.bar(0,s.w,h,h+.086,m,.115,-.056)
  for(let j=0;j<=n;j++){
    const x=j*s.w/n
    local.post(x,0,.042,.059,level+.093,level+1.107,metal)
    if(j===n)break
    const X=(j+1)*s.w/n
    panes.push([local.q(x,0,level+.101),local.q(X,0,level+.101),
      local.q(X,0,level+1.041),local.q(x,0,level+1.041)])
    if(!festoon)continue
    // Red and champagne swags wrap around the balcony, with deeper tails
    // where the gaps interrupt the run of cloth on the side bank.
    if((j===4||j===5)&&s.w>34)continue
    for(let i=0;i<12;i++){
      const point=(t,h)=>local.q(x+(X-x)*t,.125+.017*Math.cos(t*pi*12),level+1.057-Math.sin(t*pi)*.46-h)
      for(const [h,H,c] of [[0,.089,champagne],[.081,.238,red],[.236,.329,0xcc9b47],[.322,.392,cream]]){
        const u=i/12,v=(i+1)/12
        k.quad(point(u,h),point(v,h),point(v,H),point(u,H),i%2?(c===red?0x621536:c===cream?0xcea674:0xae8340):c)
      }
    }
    if(j%4===0){
      local.post(x,.149,.081,.079,level+.517,level+1.079,red)
      local.post(x,.149,.094,.096,level+.496,level+.583,champagne)
    }
  }
}

function seatTrim(s){
  const {post,k,q}=s
  // Bent plywood back, arm ends and an under-seat hinge.
  post(0,.178,.496,.067,.307,.782,0xbc8250,0xd1a470)
  post(0,.177,.437,.091,.772,.841,0xd49e62)
  for(const m of signs){
    post(m*.253,-.009,.047,.107,0,.623,iron)
    post(m*.253,-.071,.064,.374,.578,.629,walnut,0xc79155)
    beam(k,q(m*.251,.002,.234),q(m*.228,.189,.543),.034,.043,iron)
  }
}

function bank(f,w,n,blocks,aisles,seats,rise=.356){
  const {q,post,k}=f,depth=.877
  let z=0
  const palette=[0x993444,0x2e6487,0xe3ab48,0xcd4c43,0xe2b557,0x477eaf,0xb72948]
  for(let j=0;j<n;j++){
    const y=level+rise*j
    if(j===8){
      post(w/2,z+.699,w,1.402,y-.584,y,soffit,0xc1a88a,0,true)
      z+=1.397
    }
    post(w/2,z+depth/2,w,depth+.005,y-.58,y,0xf1e5d9,0xd4b996,0,true)
    for(const [a,b] of blocks){
      const count=Math.floor((b-a)/.559)
      for(let i=0;i<count;i++){
        const x=a+(i+.5)*(b-a)/count,v=z+.441
        const c=palette[(Math.floor(x*7.5)+j*3+Math.floor(x*j*2.387))%palette.length]
        post(x,v-.067,.448,.411,y+.343,y+.452,0x91634a,c,0,true)
        post(x,v+.133,.461,.083,y+.414,y+.841,c,c,0,true)
        seats.push([f,x,v,y])
      }
    }
    for(const x of aisles){
      post(x,z+.253,1.203,.505,y-.039,y+.011,0xaa9474,0xa3978b)
      if(j<n-1){
        const split=rise>.45?3:2,d=depth/split
        for(let h=1;h<split;h++){
          const high=y+rise*h/split
          post(x,z+(h+.5)*d,1.203,d+.002,y-.044,high,0xc6b295,0xe7d8c8)
          post(x,z+d*h+.027,1.192,.039,high-.004,high+.005,0x926947)
        }
      }
    }
    z+=depth
  }
  for(const x of aisles){
    const p=j=>q(x,.211+depth*j+(j>=8?1.397:0),level+rise*j)
    k.passage('Li Wen · raked aisle',q(x,-.961,level),p(0),...(n>9?[p(7),p(8)]:n===9?[p(7)]:[]),p(n-1))
  }
  return z
}

function rear(f,panes,seats){
  const {post,k,q}=f
  // This deck leaves the load-bearing piers and entrance hall open below it.
  post(776.968,-73.514,42.509,2.601,4.108,level-.023,0xbdb1a2,stone,0,true)
  f.patch(776.978,-73.514,42.503,2.589,'oakDeck',level)
  // Short return from the east stair. Its landing is outside the rake.
  post(796.997,-76.422,2.524,3.345,4.115,level-.021,stone,stone,0,true)
  f.patch(796.997,-76.422,2.514,3.341,'oakDeck',level)
  rail(f,panes,[795.764,-74.777],[795.764,-78.038])
  rail(f,panes,[795.765,-78.057],[798.16,-78.057])
  const row=room(f,755.818,-72.337)
  const rise=.556
  const len=bank(row,42.316,13,[[.568,8.478],[16.052,23.017],[24.778,33.636],[35.141,41.687]],
    [9.248,23.901,34.368],seats,rise)
  const above=level+rise*12
  post(777.028,-59.173,42.353,.761,above-.578,above,soffit,stone,0,true)
  const low=(x,z)=>q(x,z,4.124+.462*(z+72.21))
  k.quad(low(755.782,-72.188),low(798.349,-72.188),low(798.349,-58.813),low(755.782,-58.813),soffit)
  for(let i=0;i<5;i++){
    const x=757.116+8.76*i
    beam(k,low(x,-72.216),low(x,-58.819),.563,.469,stone)
  }
  for(const x of [768.872,776.243,784.442,792.586]){
    for(const z of [-70.711,-68.447,-63.471,-60.912]){
      const h=low(x,z)[1]-f.y(x,z)-.061
      post(x,z,3.497,.224,h-.093,h+.057,metal,milk,0,true)
      f.diffuser(x,z,h-.108,3.169,.183,5.821,h,.914)
    }
  }
  const rear=edge(row,[0,len+.729],[42.277,len+.729])
  rear.bar(.031,42.269,above-.374,18.01,0x604632,.182,-.083)
  for(let i=0;i<118;i++){
    const x=4.96+i*.309
    if(i%29===0||i%29===1)continue
    row.post(x,len+.559+.043*Math.cos(i*2.3),.324,.166,above+.068,15.938,
      [0x813128,0x9c3c2f,0x702c24,red][i%4])
  }
  // Projection room above the west end. Set back from the front aisle.
  post(768.732,-65.078,5.298,12.32,level,16.301,0x9b3c2e)
  const cabin=edge(f,[771.427,-71.267],[766.064,-71.267])
  cabin.pane(.58,4.813,10.582,15.969,0x75a574,.052,3,3,'glass')
  cabin.bar(.033,5.272,5.913,8.927,0xeee2c4,.072,.036)
  cabin.l.diffuser(2.613,.388,8.912,4.685,.443,5.619,3.288,1.327)
  cabin.bar(-.181,5.437,8.984,9.354,0x85372d,.946,.312,oak,true)
  for(let i=0;i<=3;i++)cabin.bar(.551+i*1.421,.635+i*1.421,10.553,16.033,metal,.111)
  for(const y of [10.554,12.338,14.124,15.944])cabin.bar(.567,4.815,y,y+.074,metal,.114)
  for(let i=0;i<=6;i++)cabin.bar(.014+i*.87,.076+i*.87,5.899,8.962,iron,.142)
  rail(f,panes,[795.762,-74.762],[767.288,-74.762],true)
  k.passage('Li Wen · rear gallery',q(766.384,-73.509,level),q(797.303,-73.509,level))
}

function sideBank(f,panes,seats){
  const {post,q,k}=f
  post(761.498,-94.563,11.621,39.903,4.036,level-.021,0xc3b2a7,stone,0,true)
  f.patch(761.498,-94.563,11.613,39.838,'oakDeck',level)
  const r=room(f,765.534,-109.812,pi/2)
  bank(r,30.223,9,[[.291,6.539],[8.072,14.343],[15.982,22.481],[24.059,30.066]],
    [7.302,15.213,23.248],seats,.573)
  for(const z of [-112.791,-108.29,-103.789,-99.288,-94.787,-90.286,-85.785,-81.284,-76.784]){
    post(761.498,z,11.585,.568,3.737,4.081,stone,stone,0,true)
    for(const x of [757.966,762.815,766.041])
      f.diffuser(x,z+.714,4.024,2.391,.147,4.981,4.051,1.123)
    for(let i=-1;i<=1;i++){
      const u=z+i*.424
      post(767.324,u,.062,.217,4.679,4.89,0x856d5c)
      post(767.354,u,.034,.159,4.712,4.853,0x3c352c)
    }
    post(767.286,z, .081,.83,3.842,4.116,iron)
    for(let n=-1;n<=1;n++)post(767.343,z,.038,.818,3.961+n*.074,3.98+n*.074,metal)
  }
  rail(f,panes,[767.253,-74.789],[767.253,-113.283],true)
  rail(f,panes,[767.253,-113.209],[798.172,-113.209])
  k.passage('Li Wen · west gallery',q(766.384,-73.509,level),q(766.384,-115.578,level),q(767.869,-115.578,level))
}


function passage(f,panes){
  const {post,q,k}=f
  // The exact turning direction of the east stair is inferred. Keep its
  // lower end in the foyer and its upper end behind the gallery wall.
  const x=800.821,step=.302,n=32,landing=1.362,rise=level/n
  let z=-63.286
  post(801.168,-86.998,4.868,56.138,9.973,10.448,cream,stone,0,true)
  post(801.007,-59.071,5.171,.333,.002,10.186,stone)
  const p=[q(x,-61.49)]
  for(let i=0;i<n;i++){
    const y=rise*(i+1)
    const d=step+(i===15?landing:0)
    post(x,z-d/2,3.344,d+.009,y-rise-.331,y,0xab9785,0xd6cbbb,0,true)
    post(x,z-.024,3.337,.049,y-.015,y+.019,brass)
    if(i===0||i===16)p.push(q(x,z-.025,y))
    if(i===15||i===31)p.push(q(x,z-step+.021,y))
    for(const m of signs){
      const point=(u,h)=>q(x+m*1.62,u,h+1.025)
      if(i%3===0||i===31)post(x+m*1.62,z-.173,.047,.046,y,y+1.027,iron)
      beam(k,point(z,y-rise),point(z-step,y),.067,.056,oak)
      if(d>step)beam(k,point(z-step,y),point(z-d,y),.064,.054,oak)
    }
    z-=d
  }
  const start=z
  post(801.017,(start-115.699)/2,5.236,start+115.702,level-.42,level-.018,stone,stone,0,true)
  f.patch(801.013,(start-115.699)/2,5.179,start+115.702,'terrazzoPale',level)
  post(801.047,-115.24,5.014,.304,level,10.312,stone)
  // Timber double doors and the ventilation rosettes above them.
  const e=edge(f,[798.33,-114.977],[798.33,-62.694])
  for(let j=0;j<6;j++){
    const a=j*8.704
    e.bar(a,a+8.719,-.061,3.701,oak,.31,-.293)
    e.panel(a+.038,a+8.65,3.332,j===4?5.401:6.391,'maple',.081)
    if(j>0&&j<5){
      e.bar(a+.721,a+7.964,.011,3.259,0x482e24,.476,.051)
      e.bar(a+.591,a+8.094,3.206,3.416,0x54362a,.677,.051,oak,true)
      for(const v of [a+.536,a+8.049])e.bar(v-.089,v+.102,-.016,3.391,0x6c4630,.601,.043)
      for(let i=0;i<6;i++){
        const x=a+.752+i*1.197
        e.panel(x,x+1.154,.037,3.224,'timber',.555,0xc5baa2)
        e.bar(x+.017,x+.038,.885,1.442,brass,.063,.59)
      }
    }else e.panel(a+.032,a+8.661,.032,3.364,'maple',.039)
    for(let i=0;i<9;i++){
      const t=a+.764+i*.9
      const ring=r=>Array.from({length:12},(_,i)=>e.l.q(t+r*Math.cos(i*pi/6),.153,4.819+r*Math.sin(i*pi/6)))
      const A=ring(.18),B=ring(.103)
      for(let h=0;h<12;h++){
        const next=(h+1)%12
        k.quad(A[h],A[next],B[next],B[h],cream)
        k.triangle(B[h],B[next],e.l.q(t,.134,4.819),iron)
      }
    }
    if(j<=3){
      // Clerestory reveals above the folding panels.
      e.l.post(a+4.294,-.293,8.671,.612,5.081,6.267,oak)
      if(j===2||j===3){
        e.bar(a+.406,a+8.167,6.459,8.145,0xffedbe,.216,-.316)
        k.fixture(e.l.q(a+4.016,-.012,7.487),[e.l.q(a+.485,-.046,6.728),e.l.q(a+8.165,-.046,6.728),e.l.q(a+8.165,-.046,8.069),e.l.q(a+.485,-.046,8.069)],5.73,4.174,.895)
        k.art.batten(e.l.q(a+4.249,-.721,7.579),7.78,e.l.angle,1.237,1.049)
      }
      e.bar(a+.068,a+8.504,8.094,8.486,oak,.359,-.25)
      e.bar(a+.166,a+8.322,6.498,6.559,metal,.087,.05)
      for(let i=0;i<6;i++)e.l.post(a+.517+i*1.497,.077,.041,.033,6.282,6.506,metal)
    }else if(j===4){
      e.bar(a+.078,a+2.217,5.471,8.516,oak,.301,-.266)
      e.bar(a+5.226,a+8.662,5.471,8.516,oak,.301,-.266)
    }else e.bar(a,a+8.654,5.393,8.534,oak,.301,-.266)
  }
  post(798.312,-60.421,.244,3.772,3.428,9.223,oak)
  for(let j=0;j<6;j++){
    const z=-111.717+j*8.438
    const w=edge(f,[755.754,z+4.182],[755.754,z-4.182])
    w.bar(0,w.w,4.016,8.977,oak,.272,-.271)
    w.panel(.013,8.31,7.908,9.112,'maple',.036)
    if(j>0&&j<5){
      w.bar(.126,8.196,6.116,12.344,walnut,.124,.257)
      w.bar(.126,8.196,12.179,12.406,0x5c3322,1.188,.254,oak,true)
      for(let i=0;i<5;i++)w.l.post(.466+i*1.752,.438,.09,.083,6.258,12.291,0x623c2c)
      for(let i=0;i<3;i++)w.l.diffuser(1.603+i*2.374,.64,12.116,.233,.084,3.351,2.713,.454)
    }
  }
  // Finish the inside of the promenade wall independently of the pale
  // stone cladding outside. Leave the three real thresholds clear.
  const west=edge(f,[756.027,-65.402],[756.027,-114.862])
  for(const [a,b] of [[0,15.815],[32.345,west.w]]){
    west.panel(a,b,.037,3.991,'maple',.037,0xe2bfb2)
    west.bar(a,b,.025,.177,walnut,.109,.058)
    for(let u=a+1.232;u<b;u+=1.232)west.bar(u,u+.022,.186,3.986,0x926956,.035,.047)
  }
  for(const [x,w] of [[33.331,1.37],[39.37,1.178]]){
    west.bar(x-w/2-.061,x+w/2+.061,.018,2.578,iron,.141,.091)
    west.bar(x-w/2,x+w/2,.035,2.506,0x795a4b,.073,.222)
    west.bar(x+.394,x+.436,1.047,1.325,brass,.051,.301)
  }
  k.flush('Li Wen · east and west ranks, tiered stairs and door bays')
  for(const v of [-95.03,-89.48,-83.93]){
    const t=edge(f,[755.936,v+2.677],[755.936,v-2.677])
    t.bar(.063,5.29,3.275,3.813,walnut,.157,-.095,oak,true)
    for(const m of signs){
      const x=2.677+m*1.98
      t.panel(x-.673,x+.673,.052,3.278,'timber',.083,0xd9ab99)
      for(const i of signs)t.l.post(x+.183*i,.138,.032,.078,1.182,2.785,brass)
      t.l.post(x,.158,.021,.044,.042,3.24,walnut)
    }
    t.bar(2.362,2.992,3.313,3.557,0x326d54,.131,.057)
    t.sign(2.378,2.955,3.319,3.55,'出口','',{fg:'#f7ffff'},.204)
    // The inner leaves are closed in the panorama. Their pivots sit
    // opposite the fixed leaves on the outside of the short vestibule.
    const id='Li Wen · west pair '+v
    k.flush(id+' · fixed frame')
    for(const m of signs){
      const mid=2.677,x=mid+1.271*m,h=mid+.159*m
      t.l.post(mid+.636*m,.093,1.261,.083,.032,3.246,0x854227,oak,0,true)
      for(const i of signs){
        const z=.093+i*.115
        t.l.post(h,z,.029,.032,1.124,2.642,brass)
        for(const y of [1.256,2.498])t.l.post(h,.093+i*.073,.029,.114,y,y+.031,brass)
        t.l.post(x-.057*m,.093+i*.044,.031,.011,.054,3.234,0x744026)
      }
      t.l.post(x,.093,.047,.114,.011,3.256,walnut)
      const leaf=k.flush(id+' · brass pull',false)
      hinge(t.l,id+(m<0?' L':' R'),x,.093,mid-x,90*m,false,leaf,null,mid,null,null,3.075,2.417)
    }
  }
  for(const v of [-106.187,-99.014,-91.813,-84.597,-77.781,-71.02,-65.222]){
    const H=v> -75?9.24:9.138
    f.diffuser(801.084,v,H,2.294,.253,6.41,7.87,.994)
  }
  k.passage('Li Wen · foyer to gallery stair',q(789.071,-61.49),p[0])
  k.passage('Li Wen · east balcony stair',...p,q(x,-76.624,level))
  k.passage('Li Wen · upper landing',q(x,-76.624,level),q(797.303,-76.624,level),q(797.303,-73.509,level))
  k.passage('Li Wen · east gallery',q(x,-76.624,level),q(x,-113.275,level))
}

export function grandCircle(f,panes){
  const seats=[]
  rear(f,panes,seats)
  sideBank(f,panes,seats)
  passage(f,panes)
  f.k.flush('Li Wen · fixed seating, east aisle, west and rear balconies')
  fittings(f.k,'Li Wen · beech seat backs and armrests',seats,seatTrim)
}
