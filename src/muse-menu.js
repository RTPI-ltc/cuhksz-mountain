// Stable public order numbers. Distances are in the interior VR frame.
// The centre and dessert stations follow panorama 82486950. Where the
// photograph stops, the programme follows the university dining listing.
export const lunaEye=[-8.874,-8.537]
export const lunaLine=[
  // number, name, English text, window centre, lane centre, map link
  [33,'简式料理','CASUAL DINING',-7.313,-6.632,'museiron'],
  [32,'潮味','CHAOSHAN FLAVOR',-.782,-.719,'musechao'],
  [6,'云贵美肴','YUN-GUI CUISINE',1.459,1.452,'muserice'],
  [35,'正一烧腊','ROAST MEATS',6.444,5.938,'museroast'],
  [36,'笼仔面','STEAMED NOODLES',12.294,12.749,'musebasket'],
  [37,'现烤面包','BAKERY',16.172,15.734,'musebread'],
  [38,'煎饼果子','JIANBING',20.469,20.342,'musepancake'],
  [39,'特色扒餐','STEAK SETS',24.121,23.824,'musesteak'],
  [40,'焗饭','BAKED RICE',28.381,28.552,'musebaked'],
  [41,'宵夜','LATE NIGHT',31.721,31.635,'musenight']
]
export const lunaDessert=[34,'广式甜品','CANTONESE DESSERTS',-2.338,-2.391,'musesweet']
export const lunaStops=[...lunaLine,lunaDessert]
const offers={
  32:['潮汕粿条',2,'gate'],33:['铁板烧',0,'muse'],34:['双皮奶',1,'ling'],
  35:['烧腊双拼饭',0,'harmonia'],36:['鲜虾笼仔面',2,'musicHall'],37:['菠萝包',5,'gate'],
  38:['鸡蛋煎饼果子',9,'shaw'],39:['黑椒鸡扒',0,'eighth'],40:['芝士焗饭',0,'library'],41:['宵夜炒粉',2,'ling']
}
export const lunaOrders=lunaStops.filter(([n])=>n>6).sort((a,b)=>a[0]-b[0]).map(([n,title,en])=>{
  const [food,art,to]=offers[n]
  const tint=n===34?0x7b8e30:n<36?0x895034:0x69663f
  return [title,'muse','1F',food,art,to,3,'counter',tint,'海月廷 思廷书院 C 栋 书院站 '+en+(n===35?' 风味烧腊':'')]
})
export const lunaLinks=Object.fromEntries(lunaStops.filter(([n])=>n!==6).map(([n,,,,,id])=>[n,[id]]))
