// Purple reception joinery, painted concrete piers and notice plates.
// 276r gives the sightline to the clock and door. The college handbook
// shows the counter front in greater detail, with an earlier layout.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,milk,frame,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {pot,ball} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'

const purple=0x59204d,gold=0xf5d498,concrete=0xeee9da,base=0x272428
function reception(s){
  const f=room(s,12.439,-3.211,pi/2),{post}=f
  post(0,0,1.977,.721,.017,.795,purple)
  post(0,0,2.012,.753,.789,.827,0xdfcfb9)
  post(.722,.011,.564,.718,.822,1.147,purple)
  post(.722,.011,.603,.758,1.146,1.179,white)
  for(const i of signs){
    const x=i*.874,h=i<0?.786:1.146
    for(const a of [-.057,0,.057])post(x+a,.372,.028,.023,.023,h,0xf5dede)
  }
  const logo=edge(f,[-.587,.362],[.587,.362])
  logo.sign(.151,1.023,.233,.471,'健身服务中心','Sports Service Center',{fg:'#ffe3b1',serif:true},.013)
  // A small geometric shield below the lip of the worktop.
  const p=(x,y)=>f.q(x,.377,y)
  f.k.quad(p(-.073,.549),p(.073,.549),p(.081,.681),p(-.081,.681),gold)
  f.k.triangle(p(-.073,.549),p(0,.502),p(.073,.549),gold)
  post(0,.381,.013,.008,.544,.673,purple)
  post(0,.381,.153,.008,.606,.621,purple)
  post(-.023,-.118,.341,.164,.826,.855,frame)
  post(-.023,-.118,.073,.062,.854,1.172,ink)
  post(-.023,-.119,.518,.044,1.011,1.322,ink)
  post(-.023,-.145,.498,.011,1.032,1.304,0x628489)
  post(-.433,.032,.196,.253,.833,.862,milk)
  for(let i=0;i<4;i++){
    post(.707,-.011,.276,.197,1.182+i*.064,1.193+i*.064,metal)
    post(.707,.012,.263,.133,1.193+i*.064,1.221+i*.064,milk)
  }
  chair(f,.102,-.832,0,0x3b2c34)
  post(-1.239,-.078,.329,.347,.013,.417,0x6688ad)
  post(-1.239,-.078,.361,.378,.414,.458,frame)
  pot(f,-1.924,.107,1.221)
  pot(s,13.738,-1.429,1.004)
  pot(s,-11.742,1.962,1.124)
}
function palm(s,x,z){
  pot(s,x,z,1.263)
  for(let i=0;i<7;i++)column(s,x,z,.217+i*.007,.071+i*.066,.095+i*.066,white,16,.227+i*.007)
  const {k,q}=s
  for(let i=0;i<13;i++){
    const a=i*2.4,h=.754+i%6*.111,t=.474+i%5*.068
    const p=(u,w=0,v=0)=>q(...k.point(x,z,t*u,w,a),.518+h*Math.sin(2.039*u)+v)
    const green=[0x356430,0x41671e,0x2f581f,0x719133][i%4]
    for(let j=0;j<8;j++){
      const u=j/8
      beam(k,p(u),p(u+.125),.009,.009,green)
      if(j<3)continue
      const w=Math.sin(u*2.957)*.184
      for(const m of signs)k.triangle(p(u),p(u+.138,w*m,-.127),p(u+.065),green)
    }
  }
}
function poster(e,center,bg,n){
  const lo=1.218,hi=2.453,x=center
  e.bar(x-.415,x+.415,lo,hi,ink,.051,.02)
  e.panel(x-.381,x+.381,lo+.033,hi-.032,bg,.078)
  e.sign(x-.341,x+.341,hi-.289,hi-.068,n?'超越':'热爱','',{fg:'#fff3df',font:'800'},.087)
  // Original running figure with a bent leading knee.
  const {k,q}=e.l,p=(u,v)=>q(x+u,.093,lo+v*.961)
  const c=n?0xf39d2e:0x50c4bf
  for(const [u,v,U,V,w] of [[-.028,.493,.091,.725,.121],[-.02,.489,.198,.433,.087],[.198,.433,.226,.206,.067],
    [0,.495,-.163,.305,.087],[-.163,.305,-.315,.361,.061],[.086,.704,.212,.609,.057],[.212,.609,.322,.715,.049],
    [.049,.697,-.167,.688,.068],[-.167,.688,-.258,.553,.046]])beam(k,p(u,v),p(U,V),w,w,c)
  for(let i=0;i<10;i++){
    const point=a=>p(.124+.067*Math.cos(a),.84+.067*Math.sin(a))
    k.triangle(point(i*pi/5),point((i+1)*pi/5),p(.124,.84),milk)
  }
  for(let j=0;j<3;j++)e.panel(x-.318,x-.03+j*.082,lo+.071+.031*j,lo+.078+.031*j,white,.094)
}
function blades(s,H){
  const {post}=s
  for(const [x,z,w,d] of [[2.386,-4.371,.636,3.764],[2.013,-4.596,.464,3.447],[-4.163,-3.412,.914,1.059],
    [-7.958,-3.703,1.13,1.416],[2.38,-9.039,.673,2.025],[9.497,-5.607,.952,1.724]]){
    post(x,z,w,d,.011,H,concrete)
    post(x,z,w+.041,d+.036,.011,.111,base)
  }
  for(const [x,z,r] of [[2.324,3.937,.762],[-3.582,3.852,.674],[-6.827,3.912,.523],
    [7.167,-9.338,.426],[-8.711,-7.658,.471],[-12.946,3.901,.39]]){
    column(s,x,z,r,.016,H,concrete,21)
    column(s,x,z,r+.023,.011,.128,base,21)
  }
  const e=edge(s,[2.067,-2.491],[2.708,-2.491])
  e.sign(.157,.486,1.626,1.853,'温馨提示','Reminder',{bg:'#532565',fg:'#f9e9c7'},.014)
  const t=edge(s,[-4.615,-2.874],[-3.709,-2.874])
  t.sign(.281,.62,1.626,1.853,'温馨提示','Reminder',{bg:'#532565',fg:'#f9e9c7'},.014)
  poster(edge(s,[-3.705,-2.877],[-3.705,-3.945]),.534,0x952725,true)
  poster(edge(s,[-7.392,-2.995],[-7.392,-4.411]),.703,0x113850,false)
  column(s,1.84,-2.643,.187,.019,.408,0x595545,12,.194)
  column(s,1.84,-2.643,.203,.395,.441,base,12)
  column(s,1.84,-2.643,.18,.438,.474,0x8f8879,12,.173)
  palm(s,2.375,2.471)
}
// Equipment stored behind the far weight machines appears in the mirror.
function rack(s){
  const f=room(s,11.128,-9.379)
  for(const x of [-.914,.914])for(const v of [-.329,.329])f.post(x,v,.072,.071,.028,1.852,frame)
  for(const y of [.196,.984,1.75]){
    f.post(0,0,1.917,.709,y,y+.041,metal)
    for(const v of [-.31,.31])f.post(0,v,1.908,.049,y+.061,y+.133,frame)
  }
  for(const i of [-1,0,1])for(let j=0;j<2;j++)
    ball(f,.608*i,0,.557+.792*j,.294,(i+j)%2?0xecd033:0x898891)
}
export function lingReception(s,H){
  blades(s,H)
  reception(s)
  rack(s)
}
