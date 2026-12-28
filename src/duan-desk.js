// Reception furniture. VR 279 has a monitor on wheels, a visitor console
// and a single cooler. In VR 280 a printer stands to the left of two machines.
import {pi,signs} from './site.js'
import {room,black} from './community-rooms.js'
import {frame,milk,metal} from './envelope.js'
import {column} from './spatial.js'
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
  post(-w*.222,.363,.636,.096,.02,.068,0xcac4af)
}
export function roster(e,x,y,caption,w=1.922,h=1.639){
  const {q,k}=e.l
  // Anonymous head-and-shoulder symbols retain the pattern of the board.
  const paint=k.art.illustration('Duan · staff board '+caption,512,448,(c,W,H)=>{
    c.textAlign='center';c.fillStyle='#382e31';c.font='bold 54px Arial'
    const tags=caption.split(' ')
    const n=tags.length===1?3:7,unit=W/n
    c.font='bold 57px Arial'
    tags.forEach((title,i)=>c.fillText(title,unit*(i?4.68:.71),58))
    for(let j=0;j<3;j++)for(let i=0;i<n;i++){
      if(j===0&&!(i===1||i===5))continue
      if(j===2&&i===3)continue
      const dark=(i+j)%2===0,X=i*unit+5,Y=j*147+4,w=unit-8
      c.fillStyle=dark?'#222233':'#fff8e9';c.fillRect(X,Y,w,137)
      c.fillStyle=dark?'#baa799':'#423734'
      c.beginPath();c.arc(X+w*.49,Y+39,15,0,2*pi);c.fill()
      c.beginPath();c.ellipse(X+w*.49,Y+76,25,21,0,pi,2*pi);c.fill()
      c.fillRect(X+w*.21,Y+93,w*.59,5);c.fillRect(X+w*.28,Y+106,w*.47,3)
    }
  })
  const X=x+w,Y=y+h
  paint([q(x,.048,y),q(X,.048,y),q(X,.048,Y),q(x,.048,Y)])
}
export function vending(s,x,z,a=0,pair=false){
  const f=room(s,x,z,a),{post}=f
  const cols=[0xc53c39,0xd4b04e,0x97ab4a,0xf3ffe9,0x348293,0xbe7238]
  for(let j=0;j<(pair?2:1);j++){
    const u=j*.849
    post(u,0,.834,.828,.023,pair?2.012:2.14,j?0x302936:0xa5acb1)
    post(u,.433,.758,.053,.262,pair?2.011:2.037,0xe6ece8,metal)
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
    for(let i=0;i<3;i++){
      const u=-1.282+i*.343
      post(u,-.615,.317,.027,1.285,1.484,0x292743)
      for(const v of [1.341,1.418])post(u,-.593,.202,.018,v,v+.011,milk)
    }
    post(-.931,.081,.694,.627,.021,1.114,0xe8e7df)
    post(-.931,.081,.669,.513,1.139,1.256,graphite)
    for(let i=0;i<3;i++)post(-.931,.411,.611,.027,.134+i*.273,.149+i*.273,metal)
    post(-.931,.438,.411,.06,.891,1.046,inkScreen)
    post(-.931,.439,.535,.028,.993,1.126,0x393636)
    post(-.931,.046,.492,.471,1.257,1.304,0xebe6de)
    post(-1.249,.309,.32,.21,1.024,1.067,frame)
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
