// These are sequences of viewpoints. Interactive route geometry comes
// from walk-routes.js and is shared with the public map, not this album.
module.exports=[
  ['ridge','全校精选','神仙岭下','从整座山看上园、中园与下园，再沿大道、水院和山路走到神仙湖。',[],
    'home mountain lower axisplan basket adminmosaic library pond lotus pondportal studentsteps middle musicpond upper gate sign court garden lake wood gazebo hiking'],
  ['tea','太清凉茶','书院站与快递柜到来恩','从书院站或上园快递柜出发，走到学勤 C 栋一楼。两条路汇入车位后的通道，共用玻璃门和柜台。门的朝向来自现场反馈。',['tea','parceltea'],
    'stationwind stationair servicetrees museplaza parcel parcellockers parcellane parcelroof teasky teastart teacar tealane teatree teapatio diligentiatea teaentrance teadisplay teawindow teabar teapickup tealong teagarden teacafe teacourt'],
  ['food','麦当劳与乐凯撒','学勤 B 栋右侧下楼','从牌坊走到 B 栋，乘右侧的共用电梯到下首层。两家店共用大厅。电梯位置按现场反馈调整，厅内按校方全景重建。',['burger','pizza'],
    'dilistop collegeair gate gatewalk courtwalk bsky dilibdoor diligentiafood diligentialg diliburger dilipickup dilidecal dilidining dilipizza dilipass dilichairs dilirear'],
  ['wind','东南西北风','从厚含 B3 到 B1','走过两处斑马线，到厚含 B3 乘电梯。选 B1，出梯后沿树池走过下沉广场，再从玻璃门进餐厅。',['wind'],
    'stationwind stationair northfront minervacross parcelmap minervasecond minervasplit minervagarden minervadoor minervalift minervab1 minervawayout minervatrees minervabend courtyard wind winddoors windaisle nanyang windnoodle windwok windbraise windsnack'],
  ['gate','学勤书院','从路牌走进中庭','先看伦敦和巴黎的箭头，再从牌坊进主院。伦敦里程按大圆距离估计，部分箭头与照片中的模糊数字仍待核对。',[],
    'diliair gatecurve dilistop diliheart signroad signlondon signwindow sign signsouth gate gatewalk gateinside diliarch dilimural court courtwalk dilicolonnade garden dilifountain diligentia asky csky busturn'],
  ['student','学一与学二','从学生中心上二楼','在黄砖连廊下找学一。去学二可以从外梯上二楼，也可以在楼梯旁乘电梯。取餐要走到具体的档口。',['first','second','lift'],
    'studentsteps scflagrow scflags scinscription canteen scwindows youranju youranjulin scdrinks sccasserole scroast sctrays scsteps studentlanding shxdoor terrace shxsky shanghexuan shxstalls shxrice shxlift studentlift'],
  ['axis','下园中轴','从东门到行政楼','站在花篮附近看中央大道，再对照连廊、荷花池和后山红亭。四楼合影墙可从平台抵达，楼内台阶走向为推定。',['pavilion','portrait','pond'],
    'eastgate drive axis boulevard basket axiseast axiswest axisflags axisplan adminwalk adminyard admintea adminmosaic libraryroad libcorner galleryflags flagwalk lotus pondportal lily'],
  ['water','山路与湖岸','沿神仙湖上山','切换视角查看湖中圆亭、木栈道、林下台阶与山脊。山体基于公开高程数据重建，林木按地形分布模拟。',[],
    'mountain ridge hiking canopyline valley forest foreststeps hillside hillpark lake lakegate lakesteps lakepath letters gazebo wood wetland']
].map(([id,label,title,description,routes,keys])=>({id,label,title,description,routes,keys:keys.split(' ')}))
