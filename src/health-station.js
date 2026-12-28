// Lower campus community health station, VR 136–137. The lettering
// describes the sign visible when the panorama was captured.
import {signs,pi,arc} from './site.js'
import {edge,metal,concrete} from './envelope.js'
import {column,beam} from './spatial.js'
import {sapling} from './horticulture.js'
import {waitingRoom} from './lower-clinic.js'
import {glassPair} from './passage-doors.js'

const ivory=0xf1ece2,stone=0xd4cec1,ink=0x292c33,cx=24.689,z=8.443
function entrance(s,panes){
  const {post,patch,q,k}=s
  const f=edge(s,[4.433,z],[35.061,z])
  const x=cx-4.433
  const w=1.055
  for(const [a,b] of [[14.204,22.139],[22.658,cx-w],[cx+w,35.057]]){
    const n=Math.round((b-a)/1.01)
    for(let j=0;j<n;j++){
      const l=a+(b-a)*j/n,r=a+(b-a)*(j+1)/n
      const shade=j%3?0xadc2ce:0xc0d2db
      const blurred=l>14.19&&r<23.69||l>25.66
      if(blurred){
        post((l+r)/2,z,r-l-.042,.051,.164,2.461,shade)
        post((l+r)/2,z,r-l-.042,.056,.104,.359,0x909fa8)
      }else panes.push([q(l,z,.069),q(r,z,.069),q(r,z,2.397),q(l,z,2.397)])
      if(l>14.19&&r<25.754)panes.push([q(l,z,2.462),q(r,z,2.462),q(r,z,3.831),q(l,z,3.831)])
      else f.pane(l-4.397,r-4.465,2.443,3.838,0xe1e7e6,.034)
      post(l,z,.071,.112,.011,3.843,ink)
    }
    post(b,z,.071,.114,.013,3.843,ink)
    for(const y of [.033,2.39])post((a+b)/2,z,b-a,.131,y,y+.077,ink)
  }
  // One leaf stays closed in the source, with the hospital stripe
  // through its middle. The public entry is the right-hand leaf.
  post(cx,z,.059,.116,.049,3.816,ink)
  post(cx,z,2*w,.107,2.467,2.554,ink)
  panes.push([q(cx-w,z,.082),q(cx,z,.082),q(cx,z,2.483),q(cx-w,z,2.483)])
  panes.push([q(cx-w,z,2.554),q(cx+w,z,2.554),q(cx+w,z,3.85),q(cx-w,z,3.85)])
  post(cx-.5,z,.989,.111,.04,.162,ink)
  post(cx-.5,z,.981,.036,1.154,1.256,0x9d2869)
  f.sign(x-.956,x-.062,1.156,1.244,'香港中文大学（深圳）','',{fg:'#fffcee'},.049)
  const leaf=edge(s,[cx+w,z],[cx,z])
  glassPair('Lower clinic main door',88,{single:true,frame:ink,handle:[.616,1.948],radius:4.776})(leaf.l,w/2,w,2.474)
  k.threshold(q(cx+.528,z,.064),s.angle,.861)
  post(cx+.505,z+.078,.957,.344,.016,.069,0xbcb7a7)
  f.bar(0,f.w,3.826,5.414,stone,.384,-.171)
  f.panel(.012,f.w-.018,3.846,5.417,'terrazza',.233,0xe6e1d9)
  f.bar(x-2.648,x-2.043,.013,3.869,concrete,.265,-.094)
  f.bar(x-2.071,x+3.013,2.816,3.82,0x4d355d,.262,.078)
  f.bar(x-2.192,x+3.199,3.782,3.859,0x6a6565,.607,.018,0x67605e,true)
  const a=x-2.037
  f.panel(a,a+5.037,2.845,3.786,0x623677,.352)
  const px=a+.573
  for(const [r,c,d] of [[.326,0xf0f2ef,.361],[.266,0x65357f,.368],[.159,0xa3dbc8,.372],[.102,0x6a387c,.379]]){
    for(let i=0;i<24;i++){
      const p=j=>f.l.q(px+Math.cos(j*pi/12)*r,d,3.307+Math.sin(j*pi/12)*r)
      k.triangle(f.l.q(px,d,3.307),p(i),p(i+1),c)
    }
  }
  f.panel(px-.02,px+.021,3.228,3.391,0xeaf9f7,.384)
  f.panel(px-.078,px+.078,3.285,3.327,0xeaf9f7,.384)
  const dye={fg:'#f7f2ff'}
  f.sign(a+.991,a+2.866,3.21,3.693,'香港中文大学（深圳）','附 属 第 二 医 院',dye,.377)
  f.sign(a+2.895,a+4.793,3.191,3.677,'社区健康服务站','',dye,.374)
  f.sign(a+.993,a+4.739,2.916,3.187,'THE SECOND AFFILIATED HOSPITAL OF THE CHINESE UNIVERSITY OF HONG KONG','(SHENZHEN) COMMUNITY HEALTH SERVICE STATION',dye,.378)
  f.bar(x-2.586,x-2.123,.598,2.743,0xab9d80,.042,.201)
  for(const [u,label] of [[x-2.478,'附属第二医院'],[x-2.274,'社区健康服务站']]){
    f.sign(u-.081,u+.081,.717,2.399,label,'',{vertical:true,fg:'#2b2929'},.257)
  }
  f.bar(x-1.798,x-1.235,1.428,1.804,0xbbb9ad,.079,.141)
  f.sign(x-1.779,x-1.247,1.438,1.79,'社康站','',{fg:'#565047'},.233)
  patch(cx+.501,z+.433,.501,.252,0xe7c643,.063)
  post(35.112,7.39,.317,2.276,-.276,5.394,ivory)
  for(let i=0;i<2;i++){
    const u=29.049+i*3.461
    s.base(arc(u,9.509,1.868,1.076,0,2*pi,21),.024,.083,0x858553)
    sapling(s,u,9.53,i?.479:.721,.084,16+i)
    for(const j of signs){
      const x=u+j*.306
      column(s,x,9.614,.024,.064,1.586,metal,6)
      post(x,9.572,.041,.171,1.386,1.419,metal)
    }
  }
}

function barricade(s,x,v){
  const {post}=s
  for(const m of signs){
    post(x+m*.901,v,.034,.043,.091,1.106,metal)
    post(x+m*.901,v,.051,.615,.108,.169,metal)
    for(const n of signs)column(s,x+m*.901,v+n*.241,.043,.032,.111,0x505055,8)
  }
  for(const y of [.24,1.085])post(x,v,1.809,.029,y,y+.032,metal)
  for(let j=0;j<6;j++)post(x-.679+j*.272,v,.022,.024,.244,1.099,metal)
  post(x,v,.633,.071,.661,.913,0xdec5b6)
  s.sign([x-.294,v+.047],[x+.294,v+.047],.683,.91,'请勿停车','',{fg:'#73383a'})
}

export function healthStation(s,panes){
  entrance(s,panes)
  waitingRoom(s,panes)
  for(const [x,v] of [[21.303,11.927],[28.571,12.169],[31.637,12.226]])barricade(s,x,v)
  s.patch(24.122,13.327,20.661,.069,0xf4f1e2,.059)
  s.base(arc(21.682,13.348,.347,.342,0,2*pi,20),.048,.079,0xdcb437)
  s.base(arc(21.682,13.348,.292,.298,0,2*pi,20),.081,.091,0x474345)
  for(let i=0;i<5;i++)s.post(21.486+i*.098,13.346,.021,.392,.085,.096,metal)
  for(const x of [23.44,26.353]){
    s.patch(x,11.613,.687,.626,0x868580,.052)
    s.patch(x,11.613,.637,.58,'lunaTile',.056)
  }
  for(const m of signs){
    const p=(x,y,h)=>s.q(26.686+x,10.117+y,h)
    const c=s.k
    for(const n of signs)beam(c,p(.198*n,.18*m,.054),p(.198*n,0,.511),.029,.03,metal)
    c.quad(p(-.199,.18*m,.064),p(.199,.18*m,.064),p(.199,0,.511),p(-.199,0,.511),0x888884)
  }
  s.post(27.884,8.251,14.382,.339,9.302,9.699,stone,concrete,0,true)
}
