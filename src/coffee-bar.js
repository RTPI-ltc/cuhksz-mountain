// A recessed counter instead of a shop window. Campus panorama 159.
// Offsets here are relative to the front edge of the covered corridor.
import {handoff} from './handoff.js'
import {site,signs,pi,arc} from './site.js'
import {volume,edge,concrete,frame,metal,milk} from './envelope.js'
import {column} from './spatial.js'
import {poster} from './poster-art.js'
const milkGlass=0xebe9d9,black=0x28262a,cream=0xf8f2e1,brass=0xb78349

export function supplies(s){
  const {post,base}=s
  // Espresso machine, drip tray, grinder, cups and point-of-sale terminal.
  post(.87,-.391,1.138,.63,1.211,1.992,0x757471,0x575452)
  post(.87,-.062,1.087,.092,1.516,1.912,metal)
  post(.875,.013,1.092,.187,1.249,1.31,frame)
  for(let j=0;j<3;j++){
    const x=.51+j*.361
    post(x,.027,.28,.28,1.506,1.58,0x393131)
    post(x,.051,.158,.021,1.723,1.83,black)
    post(x,-.237,.045,.375,1.735,1.88,0xaca59c)
    column(s,x,.053,.055,1.314,1.464,cream,8,.073)
    base(arc(x,.053,.069,.069,0,2*pi,8),1.458,1.468,0x633111)
  }
  post(.06,-.37,.285,.42,1.192,1.773,black)
  column(s,.057,-.32,.058,1.749,2.14,0x4b3123,8,.163)
  base(arc(.057,-.32,.169,.169,0,pi*2,10),2.128,2.18,black)
  post(-1.423,-.27,.31,.252,1.187,1.54,frame)
  post(-1.44,-.22,.558,.067,1.413,1.762,black)
  post(-1.44,-.179,.498,.027,1.47,1.729,0xd7c2a0)
  for(let i=0;i<4;i++){
    const x=-.91+.186*i,h=1.371+i*.033
    column(s,x,-.153,.065,1.209,h,cream,9,.081)
    base(arc(x,-.153,.083,.083,0,2*pi,9),h-.015,h+.021,i%2?milkGlass:black)
  }
}
export function display(s){
  const {post,q}=s
  for(const [x,y,b,w,n] of [[-2.696,1.64,.75,1.067,3],[2.853,2.592,.44,1.052,5]]){
    const L=x-w/2,R=x+w/2,c=x<0?black:milk
    post(x,-.559,w,.827,.192,b,c)
    post(x,-.943,w,.094,b,y,0x8c9193)
    for(const u of [L,R])post(u,-.544,.039,.84,b,y,c)
    for(const u of [L+.048,R-.048])post(u,-.136,.051,.066,b,y,c)
    const dy=(y-b)/n
    for(let i=0;i<n;i++){
      const h=b+dy*i
      post(x,-.543,w,.824,h,h+.029,c)
      for(let j=0;j<5;j++){
        const u=L+.146+.188*j
        const tint=[0xcc8a42,0xe6ad88,0xd85b3b,0x8c582c,0x5fa497,0xb3a24d,0xf1e5cf][(i*5+j)%7]
        if(x<0){
          post(u,-.398,.161,.28,h+.04,h+.16,tint,cream)
          post(u,-.233,.171,.092,h+.032,h+.08,0xfbf3dd)
        }else{
          column(s,u,-.371,.071,h+.039,h+.264,tint,7)
          column(s,u,-.371,.072,h+.26,h+.318,tint,7,.038)
          post(u,-.379,.081,.081,h+.316,h+.374,milk)
        }
      }
    }
    s.panel([L,-.104],[R,-.104],b+.033,b+.058,metal)
    post(x,-.556,w+.024,.877,y,y+.082,c)
    for(const f of signs)post(x+f*.201,-.089,.085,.052,b+.27,y-.04,0xbfc5c4)
    if(x>0){
      post(x,-.41,w,.578,y,y+.248,milk)
      s.sign([L+.044,-.075],[R-.129,-.075],y+.02,y+.237,'冷 饮','',{fg:'#a4865f',serif:true})
    }
  }
  for(let i=0;i<2;i++){
    const x=.298+i*.436
    poster(s,q(x,.16,.419),q(x+.411,.16,.419),q(x+.411,.16,1.019),q(x,.16,1.019),4+i)
  }
}
function coffeeBar(e){
  const s=site(e.l.k,[...e.l.p(24.78,0),e.l.angle],e.l.y(24.78,0))
  const {post,patch}=s
  const rear=edge(s,[-3.47,-3.611],[3.47,-3.611])
  rear.panel(-.04,6.98,.14,3.51,'paleBrick',.122)
  rear.panel(-.04,4.09,1.987,3.427,'redBrick',.169)
  post(0,-1.7,7.32,3.812,3.416,3.989,milk,concrete,0,true)
  post(0,-1.613,7.29,4.083,-1.11,.17,concrete)
  for(const x of [-3.49,3.49])post(x,-1.581,.171,4.092,.056,4.393,milk)
  patch(0,-.131,7.15,7.068,'sand',.21,0xe9dbd1)
  post(0,.078,7.546,.527,3.246,4.192,0x82451f,brass,0,true)
  s.panel([-3.731,.362],[3.732,.362],3.25,4.173,'timber',0xdfcdc0)
  s.sign([-3.08,.419],[.683,.419],3.294,4.125,'會 飲 咖 啡','',{fg:'#fff4e8',serif:true})
  s.sign([.816,.423],[3.183,.423],3.27,4.023,'Symposium','',{fg:'#fff4e8',font:'400'})
  post(0,-.413,4.328,.93,.208,1.163,0x875235)
  s.panel([-2.146,.067],[2.146,.067],.263,1.133,'timber')
  post(0,-.424,4.418,1.09,1.124,1.211,black)
  post(0,.082,4.341,.061,.207,.338,metal)
  post(-.756,-3.234,5.203,.818,.19,1.202,concrete,frame)
  for(const [i,x] of [.752,1.659,3.169].entries()){
    rear.bar(x,x+.749,2.08,3.132,0x754830,.092,.168)
    rear.panel(x+.022,x+.728,2.111,3.093,0x272221,.288)
    rear.sign(x+.024,x+.723,2.827,3.058,['咖 啡','COFFEE','TEA'][i],'',{fg:'#ffe9c2'},.324)
    for(let j=0;j<6;j++){
      rear.panel(x+.068,x+.431+(i+j)%3*.051,2.189+.104*j,2.202+.104*j,0xe1c2ab,.315)
      rear.panel(x+.58,x+.693,2.188+.104*j,2.212+.104*j,0xce987e,.314)
    }
  }
  for(let i=-3;i<=3;i++){
    const x=i*1.012
    post(x,.196,.178,.132,3.202,3.261,0xffe6b7,0xede2cf,0,true)
    post(x,-3.057,.128,.146,3.287,3.426,0xffdec0,milk,0,true)
  }
  supplies(s)
  display(s)
  post(0,4.25,7.17,.176,.159,5.724,milk)
  post(0,4.164,7.16,.037,.151,.434,0x9d9b95)
  const board=edge(s,[3.58,4.165],[-3.576,4.165])
  board.bar(.205,6.961,.757,2.269,0x202020,.09)
  for(const x of [1.271,5.03]){
    const q=board.l.q
    poster(s,q(x,.129,1.009),q(x+.694,.129,1.009),q(x+.694,.129,2.107),q(x,.129,2.107),5)
  }
  handoff(s,21,-.021,-.017,1.211)
  s.k.passage('Symposium coffee counter',s.q(-6.312,1.799,.2),s.q(0,1.799,.219),s.q(0,.69,.229))
}

export function redLobby(s){
  volume(s,777.24,57.9,37.4,11.94,-2.64,5.73,'redBrick','roof')
  volume(s,785.372,50.135,21.136,3.646,-2.65,5.72,'redBrick','roof')
  volume(s,763.191,50.129,9.303,3.641,-2.66,5.721,'redBrick','roof')
  volume(s,771.174,50.127,7.79,3.644,3.951,5.72,'redBrick','roof')
  const e=edge(s,[795.94,48.31],[758.54,48.31])
  e.door(14.96,7.61,3.87,.225,6)
  e.sign(3.25,10.97,2.28,3.76,'教学综合楼 D','Teaching Complex D',{fg:'#f6eddf'})
  coffeeBar(e)
}
