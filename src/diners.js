// A seated student and the meal in front of them share a single local frame.
// Local v points towards the table, u points to the student's right.
export function diner({box,cylinder},x,z,facing,i,meal='rice'){
  const id=Math.abs(Math.trunc(i)),s=facing<0?-1:1,base=s<0?Math.PI:0
  const cube=(u,y,v,w,h,d,c,ry=0,rx=0)=>box(x+s*u,y,z-s*v,w,h,d,c,base+ry,rx)
  const round=(u,y,v,r,h,c,n=12,t=1)=>cylinder(x+s*u,y,z-s*v,r,h,c,n,t)
  function join(a,b,w,c,d=w){
    const [u,y,v]=a,du=b[0]-u,dy=b[1]-y,dv=b[2]-v
    cube(u+du*.5,y+dy*.5,v+dv*.5,w,Math.hypot(du,dy,dv)+.003,d,c,
      Math.atan2(du,-dv),Math.atan2(Math.hypot(du,dv),dy))
  }
  const pairs=[
    [0x773390,0xeeb95d],[0x37767a,0xf1ead3],[0xe8cbb1,0x7d302a],
    [0xaf4939,0xffdcac],[0x365486,0xbcd7e2],[0x799752,0xfff8dd],
    [0xe1a12d,0x6b3930],[0xe7e3de,0x342e52],[0x345845,0xbcd492]
  ]
  const [shirt,accent]=pairs[id%pairs.length]
  const skin=[0xecac77,0xd79464,0xf7c79a,0xd99462,0xe9b07f][id%5]
  const hair=[0x312422,0x1b1c22,0x503125,0x3b2f2f][(id*3)%4]
  const pants=[0x29313c,0x434c62,0x374b53,0x423741][(id+1)%4]
  const ivory=0xfff4da,ink=0x252335,wood=0x783e25
  const style=id%6,pose=(id+Math.floor(id/6))%4
  const drinking=pose===2||meal!=='rice'&&pose===0,lifting=pose===0&&!drinking
  const lean=lifting?.126:drinking?.074:.096
  const h=1.046+((id*7)%5-2)*.017
  const hand=id%7===3?-1:1

  // The seating renderer fits these reference heights to each chair and table.
  cube(0,.563,.022,.309,.129,.235,pants)
  for(const k of [-1,1]){
    const d=.302+.027*k*(id%3-1),a=.248+.056*k*(id%2?1:-1)
    const knee=[k*.128,.565,d]
    join([k*.087,.564,.016],knee,.13,pants,.123)
    round(...knee,.071,.122,pants)
    join(knee,[k*.137,.108,a],.098,pants,.102)
    round(k*.137,.142,a,.055,.043,ivory)
    cube(k*.14,.036,a+.049,.128,.06,.225,ivory,-k*.104)
    cube(k*.14,.079,a+.042,.119,.055,.203,accent,-k*.104)
    cube(k*.138,.106,a,.108,.04,.117,ivory)
  }

  // Dropped shoulders, collar, contrasting side panels and a small chest pocket.
  const chest=[0,h-.055,lean*.64]
  join([0,.603,.024],chest,.32,shirt,.209)
  cube(0,h-.059,lean*.63,.348,.11,.192,shirt,0,-.13)
  cube(0,.659,.032,.327,.029,.216,accent,0,-.14)
  round(0,h+.017,lean*.85,.065,.126,skin)
  round(0,h-.012,lean*.71,.09,.038,accent)
  if(id%3===0){
    cube(0,h-.047,lean*.47-.097,.238,.114,.092,shirt,0,.36)
    for(const k of [-1,1])join([k*.04,h-.018,lean*.67+.082],[k*.055,h-.143,lean*.59+.123],.008,ivory)
  }else{
    cube(-.086,h-.118,lean*.61+.107,.083,.067,.012,accent,0,-.165)
    cube(-.086,h-.094,lean*.61+.116,.082,.012,.009,shirt)
  }

  // Hair and face rotate together. Coordinates follow the faceted cheek surface.
  const yaw=(id%5-2)*.093,cs=Math.cos(yaw),sn=Math.sin(yaw)
  const cx=0,cv=lean+.053,cy=h+.187
  const point=(u,y,v)=>[cx+u*cs-v*sn,cy+y,cv+u*sn+v*cs]
  const detail=(u,y,v,w,height,depth,c,a=0,pitch=0)=>
    cube(...point(u,y,v),w,height,depth,c,yaw+a,pitch)
  const r=.146
  round(cx,cy-.017,cv,r,.194,skin)
  round(cx,cy-.131,cv,.113,.049,skin,10,1.25)
  round(cx,cy+.106,cv,.159,.099,hair)
  round(cx,cy+.164,cv,.152,.037,hair,8,.54)
  detail(0,.004,-.095,.229,.209,.114,hair)
  for(const k of [-1,1]){
    detail(.144*k,-.044,.001,.03,.059,.047,skin)
    detail(.135*k,.045,-.021,.042,.136,.142,hair)
    detail(.057*k,-.021,.133,.021,.034,.014,ink,-k*.36)
    detail(.053*k,-.014,.141,.007,.009,.007,ivory,-k*.36)
    detail(.086*k,-.059,.119,.028,.012,.01,0xce7968,-k*.56)
    detail(.056*k,.017,.134,.042,.007,.012,hair,-k*.38)
  }
  detail(0,-.052,.145,.022,.019,.017,0xc48258)
  detail(0,-.089,.144,lifting?.036:.032,lifting?.016:.007,.012,0x8a4037)
  if(style===1||style===4){
    for(const k of [-1,1]){
      for(const b of [-1,1]){
        detail(k*.058,-.02+b*.032,.141,.086,.007,.008,ink,-k*.39)
        detail(k*(.058+b*.039),-.02,.141-b*.016,.007,.066,.008,ink)
      }
      join(point(k*.097,-.02,.125),point(k*.152,-.006,.001),.008,ink)
    }
    detail(0,-.012,.154,.039,.007,.007,ink)
  }
  if(style===0||style===3){
    // Tied hair with a scrunchie or a compact high bun.
    const p=point(0,.111,-.146)
    round(...p,.048,.064,accent)
    if(style===0){
      join(point(0,.129,-.164),point(.015,-.117,-.199),.093,hair,.072)
      detail(.014,-.119,-.201,.077,.073,.065,hair,0,-.22)
    }else{
      round(...point(0,.167,-.129),.076,.112,hair)
      round(...point(0,.223,-.129),.068,.034,hair,8,.54)
    }
  }else if(style===1||style===5){
    detail(0,-.084,-.11,.264,.269,.094,hair)
    for(const k of [-1,1])detail(k*.137,-.073,-.005,.053,.288,.158,hair,-k*.11,-.069)
  }else if(style===2){
    round(cx,cy+.13,cv,.167,.068,accent)
    round(cx,cy+.178,cv,.158,.041,accent,8,.54)
    detail(0,.097,.153,.24,.019,.108,accent,0,.055)
    detail(0,.133,.163,.052,.024,.011,ivory)
    round(cx,cy+.203,cv,.019,.015,shirt)
  }
  if(style!==2){
    detail(-.053,.067,.128,.116,.046,.038,hair,.375,.06)
    detail(.074,.068,.115,.103,.052,.045,hair,-.52)
    detail(-.086,.038,.125,.035,.048,.024,hair,.54,.17)
  }

  // Tray and bowl stay on the diner's half of the table even for paired seats.
  const bowl=-hand*.022,rim=0x3f7471
  if(meal==='fast'){
    cube(0,.792,.502,.431,.024,.285,0x803d29)
    cube(0,.806,.50,.414,.01,.269,0xf5e5c7)
    const side=-.063*hand
    for(const [j,color] of [0xce8144,0x688545,0x502718,0xeeb536,0xa2381c,0xd38e41].entries()){
      const y=.829+j*.016
      round(side,y,.506,.082,.018,color,10,j===5?.87:1)
    }
    round(side,.926,.506,.071,.025,0xdf9843,10,.638)
    for(let j=0;j<4;j++)round(side+.034*Math.sin(3.54*j),.94,.5+.031*Math.cos(3.54*j),.006,.003,ivory,6)
    cube(-.157*hand,.867,.567,.076,.101,.058,0xc04427)
    for(let j=0;j<5;j++)cube(-hand*(.129+j*.013),.927,.569,.012,.074+.013*(j%3),.018,0xf9c443,j*.4)
  }else if(meal==='plate'){
    for(let i=0;i<8;i++){
      const x=.074*Math.sin(3.11*i),z=.51+.076*Math.cos(5.83*i)
      round(x,.789+.004*i,z,.041,.028,[0xc77732,0xdba540,0x829430][i%3],7)
    }
  }else if(meal==='tea'){
    round(bowl,.792,.509,.114,.026,ivory)
    round(bowl,.836,.509,.063,.072,0xd8caba,12,1.36)
    round(bowl,.873,.509,.079,.01,id%2?0xf5edcf:0x3e251d)
    join([bowl,.872,.506],[bowl+.132,.923,.544],.009,ivory)
  }else{
    if(meal==='rice')cube(0,.792,.502,.413,.024,.284,0x735647)
    round(bowl,.848,.504,.078,.088,ivory,12,1.48)
    round(bowl,.894,.504,.117,.015,rim)
    round(bowl,.905,.504,.106,.013,id%2?0xd48a47:0xe1c07b)
    for(let j=-1;j<=1;j++)round(bowl+.049*j,.916,.52+.015*j,.025,.015,
      [0x6c923c,0xffefd1,0xb84c2e][j+1])
  }
  const lip=point(0,-.087,.163)
  const wrist=drinking?[hand*.109,cy-.186,cv+.257]:
    lifting?[hand*.178,cy-.173,cv+.231]:[hand*.146,.995,.405]
  const rest=[-hand*.143,.856,.433]
  for(const k of [-1,1]){
    const palm=k===hand?wrist:rest
    const shoulder=[k*.17,h-.06,lean*.65]
    const elbow=[k*.242,k===hand&&(lifting||drinking)?.881:.823,k===hand?.256:.238]
    const cuff=shoulder.map((v,j)=>v+(elbow[j]-v)*.76)
    join(shoulder,cuff,.108,shirt)
    round(...shoulder,.062,.105,shirt)
    join(cuff,elbow,.109,accent)
    join(elbow,palm,.068,skin)
    round(...elbow,.044,.074,skin)
    round(...palm,.044,.076,skin)
  }
  if(drinking){
    const [u,y,v]=wrist
    const cup=u-hand*.061
    round(cup,y,v,.058,.157,0xa26836,10,1.25)
    round(cup,y+.083,v,.073,.013,ivory)
    join([cup,y+.09,v],lip,.009,rim)
  }else if(meal==='fast'||meal==='tea'||meal==='plate'){
    const x=hand*.134
    round(x,.898,.464,.062,.198,meal==='tea'?0xa26836:0xfdf2de,10,1.184)
    round(x,.998,.464,.076,.014,ivory)
    cube(x,1.047,.466,.013,.108,.014,meal==='tea'?wood:0xc25942)
  }else{
    const bite=lifting?lip:[bowl+.014,.917,.504]
    for(const k of [-1,1]){
      const tip=[bite[0],bite[1],bite[2]+k*.006]
      const end=wrist.map((v,j)=>v+(v-bite[j])*.32)
      end[2]+=k*.016
      join(tip,end,.008,wood)
    }
    if(lifting)round(...lip,.019,.024,ivory)
    round(hand*.15,.871,.581,.043,.134,0x86b2ae,10,1.25)
    round(hand*.15,.94,.581,.055,.013,ivory)
  }
}
