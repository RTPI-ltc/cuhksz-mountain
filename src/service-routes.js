// Each leg ends at a vertex of a tested passage. The floor map, the
// forward instructions and the return prompts use the same indices.
export const serviceTrips=[
  {
    key:'lawfood',title:'到罗森取餐',detail:'从树池旁的玻璃门走到鲜食台',
    view:'service',from:'思廷北广场',code:'首层',legs:[
      [4,'沿着外廊','从两排树池之间走向橙色廊柱，左转到罗森门前。','沿廊柱回到树池旁','罗森门前','lawson'],
      [6,'进罗森','在蓝白店招下右转，走进玻璃门。','从玻璃门走回店外','玻璃门','lawseat'],
      [10,'到柜台','穿过用餐区，沿左边的收银台走到餐袋旁。','沿收银台和座位区走出店门','鲜食台','lawtill']
    ],
    path:({leg,join})=>join(leg('P · plaza to convenience store'),
      leg('Lawson · street to hot food').slice(3),leg('Service · 罗森便利店'))
  },{
    key:'atm',title:'上园 ATM',detail:'从广场看橙色柱子，往自助银行走',
    view:'service',from:'思廷北广场',code:'首层',legs:[
      [3,'北广场','往自助银行的黑色门头走，在廊下找玻璃门。','沿着树池走回广场','橙色廊柱','atmdoor'],
      [5,'廊下入口','从两根廊柱之间穿过玻璃门。','穿过玻璃门，回到廊下','玻璃门','atmsquare'],
      [7,'自助银行','靠右走到红白色的机位旁，左手边是另一台机器。','从红色机位前转回两扇门中间','柜员机','atm']
    ],
    path:({leg,join})=>join(leg('P · plaza to ATM'),leg('P · ATM entry'))
  },{
    key:'pgym',title:'从公告栏去健身房',detail:'穿过球场边的门廊，右转到深色实门',
    view:'pentry',from:'P 栋公告栏旁',code:'球场层',legs:[
      [3,'球场边门','沿外廊经过公告栏，再向右进门。','左转沿外廊回到公告栏','外廊门','pwest'],
      [6,'室内通道','走到过道向右转，穿过走廊尽头的深色门。中间这段走向为推定。','出门后沿通道走，左转回到球场边门','深色门','prun'],
      [10,'健身房','左转绕过杠铃架，走到镜墙前的空地。','沿着镜墙绕回深色门','镜墙','pmirror']
    ],
    path:({leg})=>leg('P gym · from the noticeboard')
  },{
    key:'prun',title:'从二号场去健身房',detail:'从幼儿园门前经过，沿围栏去玻璃门',
    view:'hoops',from:'二号场中圈',code:'球场层',legs:[
      [3,'侧边网门','沿中线向 P 栋走，从长凳旁的网门出去。','从同一扇网门进二号场，走到中圈','球场边','hoops'],
      [8,'穿过窄路','在幼儿园门头旁右转，再左转沿着围栏走，进左手的玻璃门。门外路线按窗景推定。','沿围栏走，在园名墙后右转回到球场边','玻璃门','pgymdoor'],
      [14,'器械之间','直走到器械尽头，左转到镜墙前，看向跑步机。','穿过两列器械走到玻璃门','健身房','prun']
    ],
    path:({leg,join})=>join(leg('Public courts · service centre to court 2').slice(1).reverse(),leg('P gym · glazed door'))
  },{
    key:'basketball',title:'从院徽阶梯到一号场',detail:'从海月廷西侧上山，穿过网球场，绕过雨棚',
    view:'musecrest',from:'思廷院徽阶梯',code:'户外',legs:[
      [33,'院徽阶梯','走到草坪西侧，沿三段台阶直上网球场。','沿台阶走回海月廷西侧','平台','musecrest'],
      [37,'网球场','穿过围网开口，左转后沿场地边线走。','从靠楼梯的网门走出去','边线','tennisline'],
      [40,'另一侧网门','从球网南面绕过网柱，右转到对面的出口。','从网门进场，绕过网柱','西侧步道','tennisrest'],
      [46,'绕过雨棚','出网门右转，从雨棚外侧绕到二号场旁，沿着围网向前走。','沿着二号场外的围网走，绕回网球场','两场之间','courtacross'],
      [49,'一号场','两场之间继续直走，左转进网门，到排球网前。','走出网门，右转到两块球场之间','排球网','courtbank']
    ],
    path:({leg,join})=>join(leg('Public courts · crest approach'),leg('Muse · crest stair centre'),
      leg('Muse · net court from upper landing'),leg('Muse · traverse to opposite gate'),
      leg('Public courts · around the covered seats'),leg('Public courts · between pitches').slice(0,2).reverse(),
      leg('Public courts · benches to court 1').slice(3))
  }
]
