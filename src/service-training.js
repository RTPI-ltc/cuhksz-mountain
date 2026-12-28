// Weights and cardio occupy the same space as the reflected image in
// 268b. Keep the centre cross aisle and the door landings walkable.
import {room} from './community-rooms.js'
import {pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {treadmill} from './fitness.js'
import {metal,frame} from './envelope.js'

const tire=0x26282b,navy=0x2a3b4b,pad=0x22384d,silver=0x9ca7a4,steel=0xb0b4ae
const rubber=0x14181e,yellow=0xeba349,red=0x663534

// Short cylinders along the local x axis. Visible hubs on the plates
// give the short dumbbells a different profile from the stored bars.
export function disc(s,x,z,y,r,w,c,n=10){
  const {k,q}=s
  let a,b
  for(let i=0;i<=n;i++){
    const t=2*pi*i/n,u=z+r*Math.cos(t),v=y+r*Math.sin(t)
    const f=q(x-w*.5,u,v),g=q(x+w*.5,u,v)
    if(i){
      k.quad(a,b,g,f,c)
      k.triangle(a,f,q(x-w*.5,z,y),c)
      k.triangle(g,b,q(x+w*.5,z,y),c)
    }
    a=f;b=g
  }
}

export function framework(s){
  return (x,z,y,u,v,h,w=.06,t=.06,c=silver)=>beam(s.k,s.q(x,z,y),s.q(u,v,h),w,t,c)
}
export function barbell(s,x,z,h,bar,reach,r,n=1){
  s.post(x,z,bar,.037,h-.019,h+.019,steel)
  for(const i of signs){
    s.post(x+(reach+.096)*i,z,.247,.058,h-.03,h+.031,silver)
    for(let j=0;j<n;j++)
      disc(s,x+(reach+j*.066)*i,z,h,r*(j===0?1:.894),.058,j?tire:rubber,12)
    if(r>.148)disc(s,x+(reach+n*.066-.014)*i,z,h,r*.33,.021,frame)
  }
}

export function elliptical(s,x){
  const strut=framework(s)
  s.post(x,0,.105,1.624,.081,.192,steel)
  s.post(x,-.652,.751,.178,.026,.133,tire)
  s.post(x,.781,.547,.183,.024,.148,rubber)
  disc(s,x,.533,.323,.285,.231,tire)
  strut(x,-.69,.171,x,-.356,1.403,.077,.095,steel)
  s.post(x,-.357,.384,.178,1.34,1.633,frame)
  s.post(x,-.25,.313,.041,1.401,1.578,0x364251)
  for(const i of signs){
    const a=x+.214*i,b=x+.305*i,h=.296+i*.111
    strut(a,.546,.288,a,-.501,h,.06,.067)
    strut(a,-.515,h,b,-.415,1.315)
    strut(b,-.415,1.315,b,-.147,1.76,.041,.048,tire)
    s.post(a,-.243,.139,.424,h-.01,h+.064,rubber)
  }
}
export function cardio(s){
  const f=room(s,-7.657,0,-pi/2)
  for(const z of [-1.182,-.242,.697,1.647,2.574,3.477,4.372,5.268]){
    treadmill(f,-z,0)
    f.post(-z,-.453,.167,.008,1.303,1.322,0xe68939)
    f.post(-z,.817,.658,.078,.072,.133,tire)
  }
  for(const z of [6.104,6.892,7.681])elliptical(f,-z)
  // The two black A-frames face one another. Stagger the fixed weights
  // and leave the chrome bars exposed on the inside.
  for(const line of [-.123,1.71])fixedBars(room(s,-4.13,line,pi/2))
  // Chrome handles and low kettlebells, in front of the belt line.
  for(let j=0;j<3;j++){
    const u=-5.963+j*.407
    column(s,u,.837,.143,.022,.28,frame,9,.153)
    for(const m of signs)s.post(u+.093*m,.837,.041,.05,.254,.396,tire)
    s.post(u,.837,.236,.043,.364,.412,rubber)
  }
  s.k.flush('P gym · western cardio and fixed barbell racks')
}

function fixedBars(rack){
  const rail=framework(rack)
  for(const j of signs){
    const z=j*.938
    for(const i of signs)rail(i*.39,z,.07,i*.173,z,1.284,.069,.083,tire)
    rack.post(0,z,.831,.113,.011,.097,frame)
    rack.post(0,z,.425,.082,1.242,1.314,tire)
  }
  for(const i of signs){
    rack.post(i*.277,0,.061,1.86,.086,.144,frame)
    for(let j=0;j<4;j++){
      const a=.417-.061*j,h=.291+j*.281
      rack.post(i*a,0,.052,2.166,h,h+.043,metal)
      if(j!==1||i===1)for(const n of signs)
        disc(rack,i*a,n*1.067,h,.139,.113,rubber)
    }
  }
}

function press(s){
  const {post}=s,b=framework(s)
  // Inclined leg sled, broad ribbed footplate and two loaded horns.
  post(0,.281,.123,2.057,.028,.115,steel)
  post(0,-.495,.908,.092,.022,.107,silver)
  for(const m of signs){
    const x=.341*m
    b(x,-.534,.117,x,.871,1.013,.082,.111,metal)
    b(x,.864,.967,x,1.052,.071)
    b(x*.95,-.357,.253,x*.95,.149,.715,.063,.066,steel)
    post(x,.62,.092,1.162,.058,.119,steel)
  }
  post(0,.73,1.044,.084,.084,.151,silver)
  barbell(s,0,-.104,.658,1.416,.467,.226,2)
  b(0,-.003,.717,0,.149,1.016,.123,.111)
  b(0,-.131,.923,0,.18,1.279,.846,.09,rubber)
  for(let i=1;i<9;i++)b(-.356,-.171+.035*i,.937+.039*i,.356,-.171+.035*i,.937+.039*i,.021,.016,tire)
  post(0,.901,.397,.502,.251,.363,pad)
  b(0,.996,.332,0,1.426,.789,.352,.127,navy)
}

export function incline(s,h=.637,skin=navy){
  const {post}=s,b=framework(s)
  for(const v of [-.671,.735]){
    post(0,v,.472,.126,.017,.078,silver)
    b(0,v,.072,0,v*.853,.39,.082,.09,steel)
  }
  post(0,0,.089,1.516,.261,.342,silver)
  post(0,.571,.307,.481,.366,.451,skin)
  b(0,.283,.419,0,-.81,h,.295,.093,skin)
  post(0,.185,.104,.114,.215,.383,yellow)
  b(0,-.419,.267,0,-.695,h-.063,.057,.069)
}

export function standing(s){
  const {post}=s,b=framework(s)
  // Full cage with pins, alternating hooks and three plate levels.
  for(const m of signs){
    const x=m*.617
    post(x,.043,.099,1.698,.037,.108,silver)
    column(s,x,.693,.062,.028,2.224,steel,10)
    b(x,.706,2.183,x,-.668,2.013,.092,.094)
    b(x,-.668,2.046,x,-.738,.066,.081,.112)
    for(let j=0;j<7;j++)post(x,.232,.091,.184,.692+j*.19,.732+j*.19,frame)
    for(let i=0;i<3;i++){
      const h=.361+i*.516
      post(x+m*.144,-.548,.304,.048,h,h+.058,silver)
      disc(s,x+m*.129,-.548,h+.021,i===2?.171:.19,.072,tire)
    }
    post(x*.811,.151,.043,.049,.273,1.988,metal)
    post(x*.933,.179,.067,.167,.822,.894,yellow)
  }
  post(0,.609,1.304,.091,2.064,2.155,steel)
  barbell(s,0,.136,1.25,1.957,.724,.162,2)
  incline(room(s,0,.173),.499,tire)
}

export function pulley(s,r=0){
  const {post}=s,b=framework(s)
  post(0,-.399,.676,.458,.137,1.695,0x828c8f)
  post(0,-.401,.729,.513,1.691,1.804,frame)
  post(0,-.417,.761,.524,.059,.165,navy)
  post(0,-.136,.159,.026,.136,1.681,frame)
  for(const i of signs){
    const x=.372*i
    post(x,-.375,.06,.067,.071,1.793,silver)
    post(x,-.452,.081,.216,.041,.226,tire)
    post(x*.744,-.13,.042,.041,.207,1.736,steel)
    b(x,-.412,.093,x,.682,.094,.087,.086)
    b(x,-.332,1.603,x*1.618,.173,1.216,.073,.081)
    b(x*1.618,.173,1.216,x*.972,.61,1.074,.061,.058)
    b(x*.972,.609,1.168,x*.972,.61,.91,.049,.049,rubber)
  }
  post(0,.177,.118,.136,.047,.562,steel)
  post(0,.369,.411,.364,.481,.554,r?red:pad)
  post(0,.057,.362,.131,.529,1.168,r?red:navy)
  post(0,-.072,.066,.066,.264,.293,yellow)
  if(r){
    post(0,-.395,.087,.081,1.698,2.223,metal)
    b(0,-.392,2.162,0,.292,2.264,.071,.07,silver)
    b(0,.289,2.264,0,.288,1.994,.018,.016,tire)
    for(const i of signs)b(0,.294,1.989,i*.56,.259,1.869,.033,.039,rubber)
  }
}
function storage(s){
  const {post}=s,b=framework(s)
  for(const m of signs){
    b(m*1.177,.208,.051,m*1.177,-.16,1.03,.071,.086,steel)
    post(m*1.177,0,.087,.667,.012,.083,frame)
    post(1.166*m,-.169,.07,.068,.886,1.421,silver)
  }
  for(let j=0;j<2;j++){
    const h=.473+j*.403,z=.124-.171*j
    post(0,z,2.362,.249,h-.063,h,frame)
    for(let i=-3;i<=3;i++)barbell(s,i*.325,z,h+.098,.302,.092,.102)
  }
  post(0,-.16,2.337,.062,1.366,1.416,silver)
}
export function bench(s){
  const brace=framework(s)
  for(const i of signs){
    const x=.534*i
    brace(x,.216,.053,x,-.173,1.321)
    s.post(x,.009,.089,.629,.029,.101,steel)
    for(let j=0;j<4;j++)s.post(x,.014-j*.063,.079,.151,.644+.19*j,.684+.19*j,silver)
  }
  s.post(0,-.216,1.109,.046,.364,.415,metal)
  incline(room(s,0,.672),.476,tire)
}

export function weights(s){
  // Foreground of 268f, mirrored in 268b.
  press(room(s,-1.303,2.212))
  const p=room(s,.087,2.438)
  const b=framework(p)
  p.post(0,0,.088,1.768,.06,.159,silver)
  p.post(0,-.846,.444,.093,.029,.103,steel)
  p.post(0,-.127,.088,.099,.071,1.333,frame)
  p.post(0,-.102,.452,.101,1.262,1.362,rubber)
  barbell(p,0,-.354,.703,.814,.124,.211,2)
  barbell(p,0,.421,.268,1.289,.463,.201,2)
  barbell(p,0,.154,1.046,.74,.224,.125)
  b(0,.42,.091,0,-.107,.872,.072,.042)
  p.post(0,-.862,.139,.094,.033,.145,tire)
  incline(room(s,1.201,1.863,0),.911)
  b(1.313,.835,.091,1.095,.853,1.267,.08,.079,silver)
  s.post(1.171,3.281,.236,.137,.987,1.446,navy)
  b(1.346,.294,.137,1.176,.849,1.241,.078,.084,steel)
  for(const [u,v,a] of [[3.482,1.421,pi/2],[3.624,2.423,pi/2],[3.24,4.348,pi/2]])
    incline(room(s,u,v,a),.871)
  standing(room(s,1.492,-1.811))
  bench(room(s,-1.381,-2.156))
  s.patch(4.602,-.596,1.647,3.18,'oakDeck',.028)
  for(const v of [-2.12,.918])s.post(4.602,v,1.639,.081,.026,.076,tire)
  bench(room(s,3.646,-.548,pi/2))
  storage(room(s,6.988,-.364,pi/2))
  s.post(7.231,2.014,.569,1.663,.005,1.69,0xaaa99f)
  for(let j=0;j<4;j++){
    s.post(6.926,1.36+j*.41,.052,.367,.101,1.661,0xb4b7b2)
    s.post(6.881,1.481+j*.41,.048,.032,.842,.891,frame)
  }
  for(const [x,z,a,r] of [[6.204,3.788,pi/2,1],[6.204,5.541,pi/2,0],
    [1.647,5.613,pi,0],[2.996,7.335,pi,0],[.241,5.735,pi,1],[-4.861,5.191,-pi/2,0],
    [-4.928,6.779,-pi/2,0],[-5.252,8.415,-pi/2,1]]){
    pulley(room(s,x,z,a),r)
  }
  storage(room(s,-1.991,8.937,pi))
  // Tall storage for training balls, silhouetted against the end pane.
  for(let i=0;i<2;i++){
    const v=6.143+i*1.451,t=room(s,6.884,v)
    for(const m of signs){
      t.post(m*.49,0,.033,1.38,.109,.149,metal)
      t.post(0,m*.528,.934,.047,.056,.116,metal)
      t.post(m*.49,0,.043,.051,.145,1.634,metal)
    }
    for(const z of [-.596,-.192,.192,.596]){
      t.post(0,z,.967,.034,.291,.323,frame)
      const p=a=>t.q(.47*Math.sin(a),z,1.502+.661*Math.cos(a))
      for(let j=-4;j<4;j++)beam(t.k,p(j*pi/8),p((j+1)*pi/8),.026,.026,silver)
      for(const m of signs)t.post(m*.467,z,.029,.024,.278,1.512,metal)
    }
    t.post(0,0,.032,1.218,2.151,2.181,metal)
  }
  s.k.flush('P gym · incline benches, cable stacks and plate-loaded machines')
}
