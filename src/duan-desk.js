// Reception furniture. VR 279 has a monitor on wheels, a visitor console
// and a single cooler. In VR 280 two tall machines flank the printer.
import {pi,signs} from './site.js'
import {room,white,black} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column} from './spatial.js'
import {flowers} from './dili-quiet.js'
import {pot,analogClock} from './sports-fixtures.js'
import {lounge} from './library-fixtures.js'
import {ochre,graphite} from './north-rooms.js'
const red=0xa43742,blue=0x203451,gold=0xffaf37,teal=0x305852

export function desk(s,x,z,w,a=0,id='西翼'){
  const f=room(s,x,z,a),{post}=f
  const chalk=0xfffbea
  post(0,-.047,w-.019,.963,.026,.107,0xc4bfaf)
  post(0,0,w,1.05,.092,.877,chalk)
  post(-.225,.314,w-.45,.421,.858,1.076,chalk)
  post(w/2-.294,.267,.588,.524,.774,.917,chalk)
  for(const i of signs){
    const u=w*.263*i
    post(u,-.084,.226,.154,.878,.921,metal)
    post(u,-.101,.042,.073,.911,1.077,graphite)
    post(u,-.104,.556,.094,.983,1.288,graphite)
    post(u,-.057,.379,.032,1.096,1.214,frame)
    post(u,.176,.136,.063,1.062,1.076,metal)
  }
  // Clear acrylic desk sign, document trays, radio and pen stand.
  post(.531,.397,.534,.101,1.077,1.097,metal)
  post(.531,.388,.522,.046,1.093,1.431,milk)
  f.sign([.291,.419],[.764,.419],1.128,1.405,'永平'+id,'服务台',{fg:'#292b34',bg:'#fffaf1'})
  for(let j=0;j<3;j++)post(-.744,.361,.25,.25,1.08+j*.054,1.114+j*.054,0xe3dcce-j*0x040d0e)
  column(f,-.269,.303,.059,1.076,1.184,0x8b765b,8)
  for(let i=-2;i<=2;i++)post(-.269+.014*i,.307,.007,.009,1.169,1.245+.009*i,i?black:blue)
  const wall=edge(f,[-1.497,-1.62],[1.497,-1.62])
  analogClock(wall,1.435,2.911,.198)
}
export function roster(e,x,y,caption){
  const {q,k}=e.l,w=1.922,h=1.639
  // Anonymous head-and-shoulder symbols retain the pattern of the board.
  const paint=k.art.illustration('Duan · staff board '+caption,512,448,(c,W,H)=>{
    c.textAlign='center';c.fillStyle='#382e31';c.font='bold 54px Arial'
    const tags=caption.split(' ')
    for(let i=0;i<tags.length;i++)c.fillText(tags[i],W*(i+.5)/tags.length,56)
    for(let j=0;j<3;j++)for(let i=0;i<5;i++){
      const dark=(i+j)%2===0,x=i*103+10,Y=81+j*122
      c.fillStyle=dark?'#2c2b40':'#fff6df';c.fillRect(x+2,Y+1,79,111)
      c.fillStyle=dark?'#bcb1a5':'#49404b';c.beginPath();c.arc(x+41,Y+28,14,0,2*pi);c.fill()
      c.beginPath();c.ellipse(x+41,Y+64,27,21,0,pi,2*pi);c.fill()
      c.fillRect(x+18,Y+77,44,4);c.fillRect(x+24,Y+89,35,3)
    }
  })
  const X=x+w,Y=y+h
  paint([q(x,.048,y),q(X,.048,y),q(X,.048,Y),q(x,.048,Y)])
}
export function vending(s,x,z,a=0,pair=false){
  const f=room(s,x,z,a),{post}=f
  const cols=[0xc53c39,0xd4b04e,0x97ab4a,0xf3ffe9,0x348293,0xbe7238]
  for(let j=0;j<(pair?2:1);j++){
    const u=j*.904
    post(u,0,.85,.828,.023,2.14,j?0x302936:0xa5acb1)
    post(u,.433,.758,.053,.262,2.037,0xe6ece8,metal)
    post(u,.467,.671,.043,.271,1.731,0x3b4748)
    for(let k=0;k<5;k++){
      const y=.305+.279*k
      post(u,.516,.681,.098,y,y+.021,milk)
      for(let i=0;i<5;i++){
        const v=u-.271+.134*i,h=y+.169+.032*(i%2)
        post(v,.517,.109,.074,y+.022,h,cols[(9*i+2*k+j)%cols.length])
        post(v,.518,.059,.051,h,h+.026,milk)
        post(v,.559,.078,.016,y+.092,y+.117,milk)
      }
    }
    post(u,.475,.722,.045,1.769,1.985,j?red:blue)
    f.sign([u-.333,.508],[u+.333,.508],1.802,1.965,j?'冷 饮':'自助售货','',{fg:'#fbf6e8'})
    post(u,.437,.532,.152,.123,.219,graphite)
  }
  if(pair){
    post(-.931,.081,.694,.627,.021,1.114,0xe8e7df)
    post(-.931,.081,.669,.513,1.139,1.256,graphite)
    for(let i=0;i<3;i++)post(-.931,.411,.611,.027,.134+i*.273,.149+i*.273,metal)
    post(-.931,.438,.411,.06,.891,1.046,inkScreen)
  }
}
const inkScreen=0x456477
export function kiosk(s,x,z,a=0){
  const g=room(s,x,z,a)
  g.post(0,.141,.638,.455,.014,1.071,ochre)
  g.post(0,.114,.683,.492,1.062,1.328,0xf6cc69)
  g.post(0,.039,.639,.18,1.301,1.629,ochre)
  g.post(0,.144,.411,.052,1.335,1.57,graphite)
  g.panel([-.158,.172],[.158,.172],1.361,1.55,inkScreen)
  g.post(0,.379,.137,.041,1.141,1.236,0x394859)
}
export function turnstiles(s,x,z,a=0,n=2){
  const f=room(s,x,z,a)
  for(let j=0;j<=n;j++){
    const u=(j-.5)*1.418
    f.post(u,0,.264,1.114,.023,.917,metal,0x9a9d95)
    f.post(u,0,.242,1.071,.911,.947,0x3d4344)
    f.post(u,.218,.162,.192,.94,.978,0x488f82,0x74d4a4)
    f.post(u,.398,.034,.047,.947,1.381,graphite)
    f.post(u,.394,.147,.089,1.217,1.473,graphite)
    f.post(u,.442,.125,.021,1.244,1.401,inkScreen)
    f.post(u,.448,.11,.023,1.421,1.438,0x53bc97)
  }
}
export function waiting(s,x,z,a=0,west=false){
  const f=room(s,x,z,a)
  lounge(f,-.761,.993,1.432,0,blue)
  lounge(f,.703,.993,1.418,0,gold)
  lounge(f,-1.872,-.155,.988,pi/2,red)
  lounge(f,1.77,-.208,.997,-pi/2,blue)
  // Alternating red, green and yellow ottomans around the patterned table.
  for(let i=0;i<3;i++){
    const u=(i-1)*.687
    column(f,u,-1.372,.255,.022,.243,[gold,teal,red][i],12)
    column(f,u,-1.372,.261,.229,.262,0xbda36e,12)
    column(f,u,-1.372,.265,.25,.459,[gold,teal,red][i],12,.222)
  }
  column(f,0,-.193,.658,.112,.553,0xa86447,18,.636)
  f.base(Array.from({length:20},(_,i)=>[.684*Math.cos(i*pi/10),-.193+.682*Math.sin(i*pi/10)]),
    .549,.581,0x9d5946,0xe1be94)
  for(let i=0;i<18;i++){
    const g=room(f,0,-.193,i*pi/9)
    g.post(0,.634,.126,.044,.127,.521,i%2?0xede2c5:0x6f3934)
    g.post(0,.652,.087,.035,.212,.361,i%2?0x653230:0xdab784)
    g.post(0,.657,.068,.026,.398,.443,i%2?red:white)
  }
  flowers(f,.042,-.162,.581,0xf8cb26)
  if(west)pot(f,-2.438,1.067,.773)
}
