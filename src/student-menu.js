// First number is a stable order URL. Keep the physical order independent
// of the game list. Panoramas 86404084, 86404085 and 82486939 show the two
// islands and the middle of both lines. The outer slots use the directory.
export const studentLines=[
  [
    [44,'手工早点','scbreakfast'],
    [14,'东方宫牛肉拉面','scnoodles'],
    [45,'小谷自选','scself'],
    [46,'山东菜系','sclu'],
    [47,'江浙菜系','scjiang'],
    [48,'小谷同学','scbun'],
    [1,'港岛记','scroast'],
    [13,'杨国福麻辣烫','scspicy'],
    [49,'香脆锅盔','scoven']
  ],
  [
    [2,'老长沙盖码饭','shxrice'],
    [50,'黄焖水煮系列','shxchicken'],
    [51,'牛肉饭','shxbeef'],
    [52,'三及第','shxsoup'],
    [53,'哥们铁板饭串烧','shxiron'],
    [54,'粉面担当','shxnoodles']
  ]
]
export const studentIslands=[
  [42,'书亦烧仙草','scdrinks'],
  [43,'煲不同','sccasserole']
]
const offers={
  42:['招牌烧仙草',1,'bell','水吧 书亦 奶茶 仙草'],
  43:['腊味煲仔饭',0,'shaw','煲仔饭 煲仔 中岛'],
  44:['鲜肉包子',5,'sports','早餐 早点 铺位推定'],
  45:['自选小碗菜',0,'admin','大众自选 小碗菜'],
  46:['葱爆肉片饭',0,'science','鲁菜 山东菜'],
  47:['江南红烧肉饭',0,'research','江浙菜 浙菜'],
  48:['鲜肉蒸饺',5,'musicHall','特色包点 包子 蒸点'],
  49:['梅干菜锅盔',9,'teaching','烧饼 铺位推定'],
  50:['黄焖鸡米饭',0,'field','黄焖鸡 水煮肉片'],
  51:['洋葱牛肉饭',0,'gate','牛肉'],
  52:['三及第汤粉',2,'eighth','客家 三及第汤'],
  53:['铁板炒饭',0,'conference','铁板炒粉 烤串 铁板饭'],
  54:['招牌汤粉',2,'library','粉面 汤面']
}
export const studentLinks={}
export const studentOrders=[]
for(const [level,line] of studentLines.entries()){
  const spots=level?line:[...studentIslands,...line]
  for(const [id,name,view] of spots){
    if(!offers[id])continue
    const [food,art,dest,tags]=offers[id]
    const alias=(level?'学二 尚荷轩 二楼 ':'学一 悠然居 一楼 ')+tags
    const tint=level?0x844b31:id===42?0x568339:0x286559
    studentLinks[id]=[view]
    studentOrders[id-42]=[name,'student',level?'2F':'1F',food,art,dest,
      id===42?4:3,id===42?'tea':'counter',tint,alias]
  }
}
