// Only used in the delivery view. Dark aprons in Shanghexuan and pale
// jackets and hair coverings in Wind follow campus panoramas 105 / 285.
// These are original generic figures, independent of the photographed staff.
export function server({box,cylinder},look){
  const white=0xfffaee,steel=0x959da3,hair=0x29222a,black=0x28202a
  const skin=[0xd89360,0xf6c59a,0xe4a475,0xe9b080][look%4]
  const cap=look<3,apron=cap?0xe4e7de:look<6?0x32232c:0xa7835f
  const mask=look%2?0xc4dce0:white
  const h=1.512+(look%3)*.042
  const cube=(x,y,v,w,H,d,c,a=0,p=0)=>box(x,y,-v,w,H,d,c,a,p)
  const disk=(x,y,v,r,H,c,t=1,n=10)=>cylinder(x,y,-v,r,H,c,n,t)
  function limb(a,b,w,c,d=w){
    const [x,y,z]=a,U=b[0]-x,V=b[1]-y,W=b[2]-z
    cube(x+U/2,y+V/2,z+W/2,w,Math.hypot(U,V,W)+.003,d,c,
      Math.atan2(U,-W),Math.atan2(Math.hypot(U,W),V))
  }
  // The worktop is in front of the hips. The head leans in a little
  // while both shoes stay inside the service aisle.
  for(const m of [-1,1]){
    const u=m*.125,v=m*.042
    cube(u,.047,v+.033,.111,.089,.241,black,-m*.17)
    limb([u,.079,v],[m*.096,.854,.011],.137,0x39313a,.161)
  }
  cube(0,.864,.014,.329,.149,.229,black)
  limb([0,.903,.021],[0,h-.182,.084],.346,white,.23)
  cube(0,1.112,.178,.319,.441,.029,apron,0,-.111)
  cube(0,.864,.161,.358,.182,.038,apron)
  cube(0,.977,.155,.351,.033,.054,cap?0x9cabb0:apron)
  cube(.059,1.211,.206,.075,.029,.008,cap?0x6b7d83:0x9c3e27)
  disk(0,h-.139,.104,.073,.14,skin)
  disk(0,h-.19,.106,.089,.05,white,.88)
  disk(0,h-.023,.115,.109,.208,skin,.948)
  disk(0,h+.062,.101,.112,.066,hair,.834)
  disk(0,h+.096,.101,.097,.039,hair,.589)
  cube(0,h+.014,.054,.191,.147,.112,hair)
  if(cap){
    disk(0,h+.069,.111,.129,.078,0xe8e8dd,1.11,12)
    disk(0,h+.118,.111,.149,.055,white,.676,13)
    disk(0,h+.148,.106,.087,.017,white,.62)
    cube(0,h+.044,.229,.189,.012,.085,white)
  }else if(look%2===1)disk(0,h+.087,-.006,.07,.079,hair,.776)
  cube(0,h-.066,.216,.179,.097,.039,mask,0,.043)
  for(const m of [-1,1]){
    limb([m*.109,h-.053,.099],[m*.085,h-.038,.213],.011,mask)
    limb([m*.104,h-.034,.106],[m*.085,h-.101,.224],.008,mask)
    disk(m*.109,h-.046,.107,.019,.056,skin)
    cube(m*.042,h+.003,.22,.023,.012,.011,hair)
    cube(m*.045,h+.018,.218,.044,.008,.01,hair)
    limb([m*.102,h-.174,.21],[m*.091,1.232,.196],.041,apron,.018)
    const right=m===1
    const y=cap?1.107:1.233
    const elbow=[m*.249,y+.029,.155]
    const palm=[m*(right?.137:.168),y+(right?.047:-.043),.394]
    const pivot=[m*.206,h-.212,.071]
    limb(pivot,elbow,.124,white,.127)
    disk(...elbow,.063,.087,white)
    limb(elbow,palm,.081,skin,.086)
    const wrist=elbow.map((v,i)=>v+(palm[i]-v)*.736)
    limb(elbow,wrist,.098,white,.1)
    disk(...palm,.046,.079,white)
    if(right){
      limb([palm[0]+.01,palm[1]+.028,palm[2]-.026],[.059,palm[1]-.093,.563],.022,steel)
      disk(.052,palm[1]-.095,.582,.026,.041,steel,1.97)
    }else{
      disk(palm[0],palm[1]+.041,palm[2],.054,.068,0xfff4df,1.53)
      disk(palm[0],palm[1]+.075,palm[2],.078,.007,0xc8863f)
    }
  }
}
