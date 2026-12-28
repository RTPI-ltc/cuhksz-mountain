// Front rooms of the sunken retail gallery. Fit broad spans from the
// orthogonal walls in 133. All small goods and festive art are redrawn.
import {pi,signs,arc} from './site.js'
import {beam,column} from './spatial.js'
import {edge,metal,frame,milk} from './envelope.js'
import {spray} from './horticulture.js'

const oak=0xd6b174,wood=0xb28753,gold=0xf6d489,black=0x29252a
const purple=0x632350,red=0xb5222b,ivory=0xf5ead9
const colours=[0x37526b,purple,0x9a334a,0xb29b7a,0x295749,red,0x3e3947,ivory]

function grille(s,x,z,y,d){
  s.post(x,z,d,d,y-.023,y+.017,0x464648,frame,0,true)
  for(let j=0;j<5;j++)for(const i of signs){
    const r=d*.477-j*d*.086,h=y-.039-.002*j
    s.post(x+i*r,z,.023,r*2+.023,h,h+.034,metal,milk,0,true)
    s.post(x,z+i*r,r*2,.022,h,h+.034,metal,milk,0,true)
  }
}
export function ceilingLights(f,w,d,H){
  const {post}=f,store=w<11
  const x=store?2.038:.487,X=w-x,z=store?-8.152:-d+.62,Z=store?-3.246:-.497
  for(const [a,b,c,e] of [[0,x,z,Z],[X,w,z,Z],[0,w,-d,z],[0,w,Z,0]]){
    const y=H-(store?.369:.141)
    post((a+b)/2,(c+e)/2,b-a,e-c,y,H+.014,milk,ivory,0,true)
    const n=Math.ceil((b-a)/1.318),m=Math.ceil((e-c)/1.97)
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const u=a+(i+.5)*(b-a)/n,v=c+(j+.5)*(e-c)/m
      column(f,u,v,.061,y-.017,y+.014,0xfffbf2,9,.059,true)
      f.diffuser(u,v,y-.022,.128,.126,2.836,3.1,.866)
    }
  }
  const lines=[[[x,z],[X,z]],[[X,z],[X,Z]],[[X,Z],[x,Z]],[[x,Z],[x,z]]]
  for(const [a,b] of lines){
    const e=edge(f,a,b)
    e.bar(0,e.w,H-.124,H-.076,0xffe4a6,.044,0,milk,true)
    if(!store)continue
    const m=Math.ceil(e.w/.11)
    const c=(j,h)=>e.l.q(e.w*j/m,.011,h)
    for(let j=0;j<m;j++){
      const top=i=>3.206+.026*Math.cos(i*.34)+.023*Math.cos(i*.552)
      f.k.quad(c(j,3.023),c(j+1,3.023),c(j+1,top(j+1)),c(j,top(j)),0xe6dac8)
    }
  }
  for(let i=0;i<(store?4:7);i++)for(let j=0;j<4;j++){
    const u=store?[3.234,4.871,5.989,6.718][i]:x+(X-x)*(i+.676)/7.37,v=store?-3.415-j*1.01:Z-(.5+j)*(Z-z)/4
    column(f,u,v,.084,H-.02,H+.02,0xfffbf4,10,.082,true)
    f.diffuser(u,v,H-.026,.142,.145,3.244,3.213,.755)
  }
  if(store){
    for(const u of [2.736,7.422])for(const v of [-3.707,-6.448])grille(f,u,v,H,.489)
    for(const u of [4.922,5.866])post(u,-3.812,.383,.324,H-.021,H+.012,0xcfc7b9,milk,0,true)
    for(const v of [-5.557,-6.832])column(f,4.878,v,.076,H-.065,H+.018,0xe6decf,9,.123,true)
  }else{
    for(let j=0;j<5;j++)grille(f,1.51+j*3.459,-d+.937,H,.317)
  }
}

// Paper pennants alternate with small lanterns. Only the two large
// characters and the lines of gold trim are drawn on the paper.
export function celebration(s,a,b,y,z,n,r,drop=0){
  const {k,q,post}=s
  const cord=x=>y-drop*Math.sin((x-a)/(b-a)*pi)
  const flag=k.art.illustration('Arcade · red hanging tags',142,206,(c,w,h)=>{
    c.fillStyle='#b01d21';c.beginPath();c.moveTo(0,0);c.lineTo(w,0)
    c.lineTo(w,h);c.lineTo(w*.5,h*.801);c.lineTo(0,h);c.fill()
    c.fillStyle='#ffdd8d';c.textAlign='center';c.font='800 76px serif'
    c.fillText('福',w*.5,125)
    for(const j of [10,21,143])c.fillRect(12,j,w-24,4)
  })
  for(let j=0;j<n;j++){
    const l=a+(b-a)*j/n,u=l+(b-a)*.5/n,h=cord(u),L=u*2-l
    beam(k,q(l,z,cord(l)),q(L,z,cord(L)),.008,.009,red)
    if(j%2){
      flag([q(u-r*.47,z,h-r*1.53),q(u+r*.47,z,h-r*1.53),q(u+r*.47,z,h),q(u-r*.47,z,h)])
    }else{
      column(s,u,z,r*.329,h-r*.446,h-r*.17,red,8,r*.175)
      column(s,u,z,r*.182,h-r*.784,h-r*.44,0xc42726,8,r*.325)
      for(const t of [.16,.773])post(u,z,r*.317,r*.301,h-r*(t+.057),h-r*t,gold)
      post(u,z,r*.064,r*.064,h-r*1.182,h-.766*r,red)
    }
  }
}

function miniPlant(s,x,z,h,r=.086,white=false){
  column(s,x,z,.72*r,h,h+1.32*r,white?ivory:0xa66a43,8,r)
  for(let i=0;i<6;i++){
    const a=2.4*i
    spray(s,x+r*.537*Math.sin(a),z+r*.547*Math.cos(a),h+r*(2.124+i*.048),
      r*2.75,r*2.68,i%2?0x4c793e:0x698e4f,a,.473)
  }
}

function cap(f,x,z,y,c){
  column(f,x,z,.126,y+.014,y+.127,c,9,.079)
  column(f,x,z,.081,y+.125,y+.158,c,9,.041)
  f.post(x,z+.085,.218,.183,y+.008,y+.023,c)
  f.post(x,z+.12,.054,.012,y+.047,y+.093,gold)
}

function rack(e,x,X,rod,high=false){
  const {post,q,k}=e.l,n=Math.floor((X-x-.144)/.132),dx=(X-x-.123)/n
  for(const t of [x,X])post(t,high?.361:.279,.035,high?.716:.552,.004,high?3.016:2.206,wood,oak)
  for(const h of [.093,rod+.096,high?2.982:2.173]){
    post((x+X)*.5,high?.361:.285,X-x,high?.716:.556,h,h+.041,wood,oak,0,true)
    if(h===rod+.096)post((x+X)*.5,.512,X-x-.056,.021,h-.011,h+.016,0xffe0a3,milk,0,true)
  }
  post((x+X)*.5,.301,X-x,.024,rod-.012,rod+.014,black)
  const sets=high?[ivory,0xe5e1dd,0x255694,0x88a7c4,ivory,milk,milk,0xfaf5ec,black,ivory]:
    [black,0x39454c,ivory,0x6c3233,red,0xc99033,ivory,black]
  for(let j=0;j<n;j++){
    const u=x+.057+dx*(j+.5),c=sets[Math.floor(j*sets.length/n)]
    const y=rod-.15-.024*(j%3),b=y-(high?.808:.85)+.073*Math.sin(j*4.276)
    post(u,.298,.011,.015,y+.027,rod+.018,metal)
    post(u,.298,.064,.403,b,y-.032,c)
    for(const m of signs){
      beam(k,q(u,.298,y+.057),q(u,.298+.243*m,y-.055),.027,.033,wood)
      beam(k,q(u,.298,y-.031),q(u,.298+.248*m,y-.103),.073,.131,c,.069,.112)
      beam(k,q(u,.298+.178*m,y-.125),q(u,.298+.307*m,y-.363),.091,.143,c,.076,.13)
    }
    post(u,.491,.051,.024,b+.041,b+.067,j%3===0?red:c)
  }
}

function fan(f,x,z,h,r){
  const p=(a,u,d)=>f.q(x+r*u*Math.sin(a),z+r*(d-.085*u),h+r*u*Math.cos(a))
  for(let j=-9;j<=9;j++){
    const a=j*.145,c=j%2?0xe5ce8d:0xfff0c7
    f.k.quad(p(a-.077,.31,0),p(a+.077,.31,0),p(a+.077,1,0),p(a-.077,1,0),c)
    beam(f.k,p(a,0,.018),p(a,.596,.018),.007,.009,wood)
    if(j%2)f.k.quad(p(a-.032,.676,.016),p(a+.032,.671,.016),p(a+.034,.841,.016),p(a-.038,.853,.016),black)
  }
  for(const m of signs)beam(f.k,p(.74*m,.2,.074),p(.98*m,.43,.074),.018,.013,black)
  f.post(x,z,r*.781,r*.388,h-.007,h+.026,black)
}

function framed(s,u,z,h,w,d,tone){
  s.post(u,z,w,.056,h,h+d,black,oak)
  s.post(u,z+.034,w-.047,.011,h+.034,h+d-.042,tone)
  s.post(u,z+.043,w*.572,.012,h+d*.296,h+d*.699,0xc09d73)
  for(let j=0;j<5;j++)s.post(u-w*.206+j*w*.104,z+.055,w*.068,.015,h+d*.322,h+d*.581,ivory)
}

function cardStand(s,x,z,h,c){
  s.post(x,z,.218,.032,h,h+.134,ivory)
  for(let i=0;i<3;i++)s.post(x,z+.017,i===2?.113:.185,.003,h+.026+i*.031,h+.037+i*.031,c)
}

function ladder(s,x,z){
  const {q,post,k}=s
  for(const m of signs)beam(k,q(x+.214*m,z+.201,.013),q(x+.214*m,z-.106,1.612),.036,.032,0x8e2825)
  for(let i=0;i<5;i++){
    const h=.218+.317*i,v=z+.16-i*.062
    post(x,v,.471,.134,h,h+.028,0x92322b)
    if(i===4||i===0)continue
    post(x,v,.327,.092,h+.028,h+.288,i%2?ivory:0xe3cdb2)
    post(x,v+.052,.124,.017,h+.092,h+.193,i%2?0x68445c:0x49614b)
    post(x,v+.053,.237,.018,h+.046,h+.066,red)
  }
}

function displayWall(f){
  const {post}=f
  // A 1.74 m hanging rail between the two uprights of the first bay.
  post(.483,-5.986,.853,6.471,.024,3.285,0xefe9df)
  const side=edge(f,[.908,0],[.908,-9.261]),s=side.l
  side.bar(2.812,9.252,.004,.083,black,.026,.014)
  rack(side,3.475,5.062,1.424,true)
  framed(s,4.082,.226,1.567,.644,.515,0xe8ddc8)
  framed(s,4.668,.216,1.564,.332,.381,ivory)
  for(const u of [3.555,4.922])miniPlant(s,u,.228,1.561,.062)
  celebration(s,3.515,5.021,2.927,.507,8,.268,.091)
  for(const h of [.163,2.305])s.post(3.475,.296,.031,.526,h,h+.043,wood)
  for(const h of [1.481,1.921]){
    s.post(6.143,.263,1.994,.475,h,h+.043,oak,gold,0,true)
    s.post(6.143,.451,1.936,.032,h-.019,h+.016,0xffdc89,milk,0,true)
    s.diffuser(6.143,.452,h-.032,1.673,.061,1.749,1.387,.689)
  }
  fan(s,6.044,.327,1.971,.355)
  for(const u of [5.603,6.622]){
    column(s,u,.233,.068,1.964,2.172,u<6?0x8eae89:0x8294a1,9,.036)
    column(s,u,.233,.026,2.167,2.257,0xa6b496,8,.025)
  }
  s.post(6.112,.304,.734,.217,1.521,1.626,0x34302e)
  celebration(s,5.173,6.593,1.419,.526,7,.158,.033)
  s.post(5.888,.469,1.268,.609,.742,.786,oak,gold,0,true)
  for(const u of [5.283,6.477]){
    for(const z of [.242,.685])s.post(u,z,.042,.044,.014,.751,wood)
    framed(s,u+(u<6?.172:-.172),.295,.79,.326,.266,0xcb9060)
  }
  s.post(5.924,.483,.248,.173,.788,.823,purple)
  ladder(s,3.064,.617)
  ladder(s,6.816,.609)
  rack(side,7.208,8.796,1.534,true)
  celebration(s,7.263,8.751,2.87,.486,7,.247,.126)
  // Soft folded purple cushion against the wall, short of the cubbies.
  for(const j of [0,1])beam(f.k,f.q(1.513,-8.077,.112+j*.064),f.q(2.387,-8.077,.511+j*.057),.762,.099,j?0x6d3657:black)
  const line=edge(f,[9.276,-8.966],[9.276,-2.598]),r=line.l
  post(9.589,-5.92,.642,6.45,.008,3.171,0xeee6d9)
  rack(line,3.874,5.958,1.531)
  for(let j=0;j<3;j++)cap(r,4.182+j*.693,.268,1.687,[black,0x295966,black][j])
  for(const y of [.114,.679,1.276]){
    r.post(1.904,.354,3.137,.584,y,y+.047,oak,gold,0,true)
    if(y>.2){
      r.post(1.9,.55,3.067,.041,y-.012,y+.019,0xffdf90,milk,0,true)
      r.diffuser(1.889,.574,y-.032,2.742,.109,2.678,1.8,.671)
    }
    for(let i=0;i<5;i++){
      const u=.683+i*.58
      if(y>.8)r.post(u,.154,.077,.087,y+.057,y+.133,wood)
      else if(i<2&&y>.3)cap(r,u,.326,y+.052,black)
      else{
        for(let j=0;j<2;j++)r.post(u,.339,.429,.264,y+.047+.071*j,y+.119+.071*j,colours[(i+2*j)%8])
      }
    }
  }
  r.post(1.905,.126,2.306,.068,2.46,2.492,metal)
  for(let j=0;j<3;j++){
    const u=1.114+j*.746
    r.post(u,.133,.761,.07,1.549,2.484,[0x214365,0xbc8751,0x763625][j])
    for(let i=0;i<7;i++)r.post(u-.248+i*.075,.183,.049,.016,1.607+i*.057,1.768+.416*Math.sin(.54*i)+.087*i,ivory)
  }
  for(let j=0;j<3;j++){
    const u=3.297+j*.247
    r.post(u,.405,.025,.026,.054,1.798,metal)
    r.post(u,.405,.37,.146,.324+j*.414,.715+j*.414,colours[4-j])
    r.post(u,.481,.217,.014,.51+j*.414,.571+j*.414,gold)
  }
  const brick=edge(f,[9.329,-2.666],[9.329,-1.133])
  brick.bar(0,brick.w,0,3.15,frame,.101,-.107)
  brick.panel(.018,1.514,.071,3.079,'greyBrick',.017,0x544e4a)
  brick.sign(.053,1.501,1.338,1.857,'2025','',{font:'900',fg:'#f6db96'},.032)
}

function cubbies(f){
  // Three columns, four rows. Behind the books the return of the
  // slatted back stays visible. Open spaces are intentional.
  const L=2.8,W=1.5984,D=-8.719,H=2.53,B=.075,S=(H-B)/4
  const {post}=f
  post(L+W*1.5,D-.432,3*W,.093,.005,H,0xe5c995)
  for(let j=1;j<50;j++)post(L+j*3*W/50,D-.377,.031,.019,.025,H-.036,oak)
  for(let i=0;i<=3;i++)post(L+i*W,D-.182,.048,.425,.013,H+.013,wood,oak)
  for(let j=0;j<=4;j++){
    const y=B+j*S
    post(L+W*1.5,D-.181,3*W,.426,y-.034,y+.004,oak,gold,0,true)
    if(j===4)continue
    for(let i=0;i<3;i++){
      const u=L+(i+.5)*W,k=j*3+i
      for(let m=-1;m<=1;m++){
        const x=u+m*.437
        if((k+m)%7===3){miniPlant(f,x,D-.176,y+.004,.057,true);continue}
        if((k+m)%4===1){
          for(let n=0;n<5;n++)post(x-.137+n*.071,D-.151,.066,.201,y,y+.284+.036*Math.cos(n*k),colours[(k+n)%8])
        }else if(k===4||k===2||k===5){
          cap(f,x,D-.171,y+.004,colours[(k+m+3)%8])
        }else if(k===10){
          framed(f,x,D-.181,y+.007,.364,.327,ivory)
        }else{
          post(x,D-.197,.267,.192,y+.004,y+.181+.049*((k+m+3)%4),colours[(k+m+2)%8])
          post(x,D-.096,.134,.016,y+.051,y+.116,0xe8cc88)
        }
      }
      if(k%3===1||k===9)cardStand(f,u+.181,D-.009,y+.009,purple)
    }
  }
}

function island(f){
  const {k,post}=f
  // Fan faces across the counter, as seen from the clothing rail.
  const s=edge(f,[4.491,-6.259],[4.491,-2.901]).l,y=.901
  post(5.056,-4.589,1.039,3.184,.026,.835,wood,oak)
  post(5.056,-4.579,1.13,3.359,.824,y,oak,0xf2d59d,0,true)
  fan(s,2.433,-.356,y+.01,.24)
  cardStand(s,.544,-.475,y+.014,black)
  s.post(.215,-.375,.408,.564,y+.004,y+.019,0x87b2b5)
  for(let j=0;j<8;j++){
    const x=1.123+(j%4)*.195,z=-.184-Math.floor(j/4)*.25
    if(j%4===2){
      for(let i=0;i<10;i++){
        const t=i*.2*pi
        column(s,x+.047*Math.cos(t),z+.071*Math.sin(t),.012,y+.002,y+.021,red,6,.012)
      }
    }else{
      s.post(x,z,.071,.179,y+.004,y+.022,j%3?red:purple,red,.119*(j-3))
      s.post(x,z,.021,.102,y+.023,y+.027,gold,gold,.119*(j-3))
    }
  }
  for(let j=0;j<11;j++){
    const u=.787+j*.126
    s.post(u,-.783,.104,.167,y+.002,y+.032,colours[(j+5)%8])
    s.post(u,-.783,.049,.119,y+.032,y+.039,ivory)
  }
  for(let j=0;j<4;j++)s.post(2.146+j*.043,-.503,.027,.219,y+.004,y+.026,purple)
  for(let j=0;j<4;j++){
    const a=j*pi*.25
    s.post(.188,-.903,.021,.31,y+.015,y+.43,black,black,a)
    s.post(.188,-.903,.023,.248,y+.427,y+.582,0xb46f3e,black,a)
  }
  for(const h of [y+.006,y+.216,y+.435])column(s,.188,-.903,.182,h,h+.023,black,10)
  miniPlant(s,3.116,-.601,y+.005,.129,true)
  for(let i=0;i<7;i++){
    const x=3.112+.121*Math.sin(i*2.399),z=-.587+.124*Math.cos(i*2.399),t=y+.421+i*.021
    beam(k,s.q(3.11,-.59,y+.096),s.q(x,z,t),.009,.012,0x618242)
    column(s,x,z,.029,t,t+.041,milk,6,.057)
  }
}

export function cabinetRoom(f){
  displayWall(f)
  cubbies(f)
  island(f)
}
