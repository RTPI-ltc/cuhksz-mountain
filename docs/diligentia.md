# 学勤书院实景比对

模型以 [OpenStreetMap 的上园轮廓](https://www.openstreetmap.org/way/544063816)为底图，结合书院公开照片还原空间关系。照片来自不同年份，活动布置、楹联、植被与路牌都可能变化。模型没有经过现场测量。

打开模型里的步行视角，按 V 落地，W 前进，S 后退。以下照片链接来自[校园全景](https://campusvr.cuhk.edu.cn/)的不同方向。学校照片仅供比对。网站上的墙面、图案和家具都由模型绘制。

## 从书院站上空核对方位

[两条步行线在快递点附近分开](routes.md)。图中是模型实机画面，点图可切换航拍方向，再点「校方原图」查看相应的全景照片。两组照片的视点经建筑轮廓和路面标志估算，屋顶设备间的尺寸、管线布置和树冠形状仍有偏差。

| [书院站北侧的岔口](https://rtpi-ltc.github.io/cuhksz-mountain/#stationair/compare/4) | [学勤和书院路转盘](https://rtpi-ltc.github.io/cuhksz-mountain/#collegeair/compare/4) |
| --- | --- |
| [![快递点与服务中心](../media/station-air.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#stationair/compare/4) | [![学勤楼顶和转盘](../media/college-air.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#collegeair/compare/4) |
| [从快递点望向学勤](https://rtpi-ltc.github.io/cuhksz-mountain/#diliair/compare/2) | [思廷广场的树池](https://rtpi-ltc.github.io/cuhksz-mountain/#servicetrees) |
| [![楼顶的设备平台和板阵](../media/dili-altitude.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diliair/compare/2) | [![服务中心的行道树](../media/service-trees.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#servicetrees) |

### 屋檐和临街竖联

从[转盘方向](https://rtpi-ltc.github.io/cuhksz-mountain/#collegeair/compare/4)和[快递点方向](https://rtpi-ltc.github.io/cuhksz-mountain/#diliair/compare/2)分别认出三个楼翼的转角，用两组视线交会估计屋顶标高。保持低层走廊、庭院和连桥的标高，调整上部六排窗和女儿墙，外沿到主院地面的高差估计约 30 米。运行 `python3 tools/measure-dili-air.py` 可以把 16 个屋角投回两张航拍。换算成 512 像素方图后，32 个落点的偏差中位数为 4.1 像素，最大 8.3 像素。这些点也参与了定位，偏差仅说明图上吻合程度。

[校方俯拍下缘](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_d.jpg)能看见 C 栋临街一侧的两幅蓝红竖联。[报道记载的联文](https://tidenews.com.cn/news.html?id=3382096)从右往左读作「一湖碧水馳龍馬，半城書香步青雲」。[移到竖联正面](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicpoem)可以看清每一行。题字、顶部图案与落款都经简化重绘。保留的是全景拍摄时的布置。

[![学勤 C 栋外墙、竖联和停车位](../media/dili-c-couplet.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicpoem)

## 书院站路口与学勤中庭

从学校[书院站转盘处全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984769/imgs/mobile_b.jpg)看，路面有一个白圈，圈内有五条斜线。三侧各有一组斑马线，靠近弯道的几条逐渐缩短。向校巴站方向的路上能看见圆井盖和黄边检修口。沿坡往祥波书院走，还会遇到一个[中央种着树的环岛](https://rtpi-ltc.github.io/cuhksz-mountain/#roundabout)。

| 站在白圈附近看斜纹 | 俯看路口的三组斑马线 |
| --- | --- |
| [![转盘近景](../media/college-circle.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#collegehatch/compare/2) | [![书院路口俯视](../media/college-plan.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#collegeplan) |
| 道扬方向的指路牌 | 祥波方向的导览牌 |
| [![道扬方向](../media/college-zebra.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#collegering/compare/0) | [![路边导览牌](../media/college-board.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#collegeeast/compare/3) |

进学勤牌坊后，沿红砖路往前走，右侧铺地有两条斜向分带。靠近 A 栋的黄色砖带与金属排水沟平行。玻璃门前有三阶，屋檐下的门向内斜收。向连廊看，有两张木椅和一张白椅，白椅旁的小摆件用简化造型表示。

| A 栋转角的白柱与门框 | 连桥旁的三张长椅 |
| --- | --- |
| [![看 A 栋入口](../media/dili-entrance.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiaa/compare/3) | [![向东看连桥](../media/dili-bench.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diliabench/compare/0) |

复查时先对齐[门外路缘](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_f.jpg)、[主院柱廊](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_b.jpg)和[玻璃转角](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_l.jpg)，再将路面投回平面，观察排水沟与铺装的交点。运行 `python3 -B tools/measure-court.py` 可把模型中的 28 处位置投到对应的全景方向。折算为 512 × 512 画面，像素偏差中位数为 1.6，最大为 9.0。选点也参与了校准，数据只描述这些点在画面上的贴合程度。路口导览牌内容、灯杆尺寸和远处立面仍有推定成分。

## 从书院站走到学勤

| [学勤一侧的站牌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilistop/compare/1) | [红心立字](https://rtpi-ltc.github.io/cuhksz-mountain/#diliheart) | [蓝底白字的小路牌](https://rtpi-ltc.github.io/cuhksz-mountain/#diliblue/compare/0) |
| --- | --- | --- |
| ![紫色圆牌与曲面白顶](../media/dili-bus.jpg) | ![红心与蓝色的书院名](../media/dili-heart.jpg) | ![我在学勤很想你](../media/dili-blue.jpg) |

路两侧都叫书院站。校方全景里的[学勤侧站台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984401/imgs/mobile_r.jpg)和[思廷侧站台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_l.jpg)分别可见白色曲面顶棚、紫色站牌与候车区。两边的站牌都保留线路栏布局，模型里的时刻表示意无法用于查询班次。

[红心立字后面](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984401/imgs/mobile_f.jpg)有一块「我在学勤很想你」小蓝牌，靠 A 栋的百叶窗和绿植。沿路走到正门才是标有伦敦、巴黎等城市的[多向里程牌](https://rtpi-ltc.github.io/cuhksz-mountain/#signroad)。两块牌分别建模。蓝牌底部小字未能读清。

## 从街边进入两个庭院

- **入口**　从街边正对[白色牌坊](https://rtpi-ltc.github.io/cuhksz-mountain/#gate)，蓝色里程牌在左手靠 C 栋的一侧，夹在两只木花槽之间。可对照[正对牌坊](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_r.jpg)和[沿街望向里程牌](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_f.jpg)两个方向。[沿街视角](https://rtpi-ltc.github.io/cuhksz-mountain/#signroad)可以看到木花槽和路牌的位置，[伦敦与巴黎特写](https://rtpi-ltc.github.io/cuhksz-mountain/#signlondon)可以读到箭头上的字。书院[参访记录](https://diligentia.cuhk.edu.cn/article/878)称它为“通往世界的窗”。
- **主院**　红砖铺地间有浅灰条带。A 座转角可见白柱、退入柱后的玻璃门厅和灰色台阶。大树长在低绿篱围出的树池内。对面宿舍楼的开口里能看到多层连桥。[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)与[2020 年迎新照片](https://diligentia.cuhk.edu.cn/article/502)提供了不同角度的视图。
- **侧院**　高柱支撑着一片带绿植和栏杆的平台，下方可通行。平台另一侧有方形水池、喷泉、草坪和通往楼外的穿堂。[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)可核对这些细节。[下沉广场的活动照片](https://diligentia.cuhk.edu.cn/article/1082)可见阶梯坐席，单凭这些照片无法确定它与主院的高差和连接位置。

从[C 栋街边](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiac)直行，经过黄色墙面的穿堂可到[喷泉旁](https://rtpi-ltc.github.io/cuhksz-mountain/#dilifountain)，也可从[主院柱廊](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicolonnade)进入。[反向视角](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicpass)指向来恩一侧。庭院的方向取自[上园俯视图](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_d.jpg)，地砖折线和树池位置参考了主院[脚下的铺装](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_d.jpg)、[高柱平台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_b.jpg)和[牌坊方向](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_r.jpg)。复原时将地面投影到同一平面，远处有透视误差。

| [路牌 · 伦敦和巴黎](https://rtpi-ltc.github.io/cuhksz-mountain/#signlondon) | [从 C 栋穿堂望向喷泉](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiac) |
| --- | --- |
| ![路牌模型近照](../media/sign-london.jpg) | ![C 栋连桥和穿堂模型](../media/dili-c.jpg) |
| [A 栋门前的台阶](https://rtpi-ltc.github.io/cuhksz-mountain/#diliaentry) | [B 栋门厅](https://rtpi-ltc.github.io/cuhksz-mountain/#diliblobby) |
| ![A 栋门外模型](../media/dili-a.jpg) | ![B 栋室内模型](../media/dili-b.jpg) |

## 楼栋入口和公共活动室

[A 栋转角](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiaa)有退入柱后的玻璃门和台阶，旁边是[黄色穿堂](https://rtpi-ltc.github.io/cuhksz-mountain/#diliaeast)。可与主院[转角照片](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_l.jpg)和[穿堂照片](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_f.jpg)比对。建模时分别参考了[书院标明楼栋的门厅照片](https://diligentia.cuhk.edu.cn/page/1051)。

| 从室外走进 | 室内参照物 |
| --- | --- |
| [A 栋入口](https://rtpi-ltc.github.io/cuhksz-mountain/#diliaentry) | [绿色吊顶与木前台](https://rtpi-ltc.github.io/cuhksz-mountain/#diliadesk)，向侧面转入[活动室走廊](https://rtpi-ltc.github.io/cuhksz-mountain/#diliahall) |
| [B 栋正门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance) | [窗边蓝色立体字与木饰面](https://rtpi-ltc.github.io/cuhksz-mountain/#diliblobby)，另一侧是[前台](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibdesk) |
| [C 栋穿堂内侧门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicentry) | [木前台后的公告板](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicdesk) |

### A 栋一楼

从中庭面向 A 栋，沿三级台阶走进转角的玻璃门。可以分别走到 [A101 多功能活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiaa/walk/a101)、[A106 阅读室](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiaa/walk/a106) 和 [A109 斯诺克室](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiaa/walk/a109)。进门后仍能回头望见中庭。在导览里可按 G 跟走，按 M 看楼内路线图。

[六间房的全景](https://campusvr.cuhk.edu.cn/)给出了房号和可见陈设。[书院介绍](https://diligentia.cuhk.edu.cn/page/28)说明了功能房的用途和使用办法。模型以全景拍摄时的陈设为准，房间用途和布置可能已调整。原图只提供外链，展板、挂画和小字为示意。

| [A101 长桌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia101/compare/0) | [门前八块展板](https://rtpi-ltc.github.io/cuhksz-mountain/#a101boards/compare/1) |
| --- | --- |
| ![沿斜向吊顶望向红色沙发](../media/dili-a101.jpg) | ![黄绿色门扇旁的八块展板](../media/dili-a101-displays.jpg) |
| [A103 社团室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia103/compare/0) | [A105 洽谈室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia105/compare/0) |
| ![社团室的高桌与木脚凳](../media/dili-a103.jpg) | ![两组灰沙发沿窗和侧墙摆成直角](../media/dili-a105.jpg) |
| [A106 高窗和书架](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia106/compare/0) | [A109 绿台呢和球杆](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia109/compare/0) |
| ![阅读室双层窗和书架](../media/dili-a106.jpg) | ![球桌长边垂直于双窗](../media/dili-a109.jpg) |

**能从图中判断的细节**　A101 的格栅在两组灯具之间转向。沿长桌边线和墙脚把原图投回水平面，桌边与展板墙的方向差约 28°，与楼栋的折角接近。窗下座椅分红蓝两组，沿长桌一侧的是黑色折椅。A105 的电视与照片墙相对。A106 的大书架延伸到挂钟一侧，蓝灰地面与深色门槛相接。A109 的球杆和叶纹墙隔着球桌相对。A110 的三组双人课桌之间有两条纵向过道。

**仍需核实的位置**　基于上述线索，把 A101 放在两翼相接处，前台放在中庭的落地窗旁。全景没有拍出整条走廊。相邻关系、门外连接、房间进深、窗景和陈设数量为推定。跟走覆盖模型里的公共空间，不代表现实中的开放范围。

| 模型 | 全景参照 |
| --- | --- |
| [A101 多功能活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia101) | [三面长桌和吊顶](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426762/imgs/mobile_f.jpg) |
| [A103 社团室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia103) | [隔板桌与靠窗座位](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426764/imgs/mobile_f.jpg) |
| [A105 洽谈室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia105) | [电视、茶几和沙发](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426754/imgs/mobile_l.jpg) |
| [A106 阅读室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia106) | [窗下彩色坐墩](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426753/imgs/mobile_f.jpg) |
| [A109 斯诺克室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia109) | [绿台呢和球杆](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426755/imgs/mobile_r.jpg) |
| [A110 学习室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilia110) | [课桌与吊灯](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426761/imgs/mobile_f.jpg) |

## B 栋的前台、两层活动室和连桥

从[正门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance)进入，经过[前台](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibdesk)，沿窗走进[侧廊](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibfoyer)。一楼有[浅绿门的活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibfirst)和通向[二楼](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibstairs)的楼梯。二楼沿黄门走廊经过[红房子墙画和三色分类桶](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibbins)，在[阅读室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib223)附近过[连桥](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibbridge)。从[桥上](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibview)能看到主院。去下首层餐厅另走[B 栋右侧的电梯厅](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiafood)。

房内主要陈设参照[校方全景](https://campusvr.cuhk.edu.cn/)、[功能房介绍](https://diligentia.cuhk.edu.cn/page/28)和[书院介绍短片](https://diligentia.cuhk.edu.cn/sites/default/files/2020-02/c30509kb908.m701.mp4)。门的颜色和开扇方向随房间变化。走廊顶的管线和吊架参照[书院公共区域照片](https://diligentia.cuhk.edu.cn/page/1051)。展柜合影、画作、墙贴、公告栏和行走提示经过重新绘制或简化。两处全景都标作 B225，模型保留两种室内布置，研讨室不重复标号。

### 站在全景相机的位置复查

B 栋的十五组全景可以在模型里看前、右、后、左四个方向。每次切换时沿用同一个相机中心，保留从窗框、墙角和顶梁估计出的俯仰角和横滚角。下表左栏打开同向对照，右栏链接学校的原图。可在本机选择一张照片叠到模型上检查，文件留在浏览器中。

- [从柱廊走到 B105](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance/walk/b105)会经过前台和形体室。陈列室与交流室的窗户都朝绿带，转角处的浅木展格避开了外墙构件。B102 的两扇深色门在原图中关闭，模型里靠近时打开其中一扇。
- [从正门上二楼到 B203](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance/walk/b203)会经过阶梯教室。墙上挂有四幅卷轴，长案上有三组毛笔架，案边有十二只木鼓凳。[活动隔断中部有开口](https://rtpi-ltc.github.io/cuhksz-mountain/#b203fold/compare/2)，可以步行穿到另一侧。书院的[功能房组图](https://diligentia.cuhk.edu.cn/sites/default/files/inline-images/IMG_3570.jpg)补充了画架、长案和舞蹈室短墙背面的屏幕。
- [从正门过连桥到 B226](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance/walk/b226)会经过阅读室，再从学习室的黄门进去。窗前的通道连通两列桌子之间的过道。门外有一段[二楼连桥路线图](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibentrance/walk/b226/map/3)。

相机的朝向、桌椅相对窗和门的位置可由全景交叉检查。现有照片无法确认走廊的精确长度、室内各房间的绝对位置、闭门后的空间和两间同号房的实际门牌。天花和墙面设备、镜中倒影、书画与奖杯采用简化模型。路线用于体验项目中的空间连接。

| 模型 | 全景中可核对的陈设 |
| --- | --- |
| [B102 行政会议室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib102/compare/0) | [长桌与前方投影幕](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426756/imgs/mobile_f.jpg) |
| [B105 陈列室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib105/compare/0) | [中央展台与展柜](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426766/imgs/mobile_f.jpg) |
| [B106 交流室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib106/compare/0) | [茶会海报与绿色沙发](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426757/imgs/mobile_f.jpg) |
| [B107 形体室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib107/compare/0) | [镜面、移动把杆和紫色瑜伽球](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426760/imgs/mobile_f.jpg) |
| [B108 音乐室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib108/compare/1) | [双钢琴、琴罩和木饰面](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426758/imgs/mobile_r.jpg) |
| [B203 素描室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib203/compare/3) | [笔架、书画和木凳](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426763/imgs/mobile_l.jpg) |
| [B207 迷你阶梯教室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib207/compare/2) | [靠窗阶梯座位和豆袋椅](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25429002/imgs/mobile_b.jpg) |
| [B211 电视房](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib211/compare/0) | [蓝白条纹坐垫和玩偶](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428989/imgs/mobile_f.jpg) |
| [B213 游戏房](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib213/compare/0) | [蓝色球台和电视架](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25429001/imgs/mobile_f.jpg) |
| [B216 舞蹈室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib216/compare/2) | [把杆、镜面和木地板](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25429000/imgs/mobile_b.jpg) |
| [B221 绘画室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib221/compare/0) | [长桌与木画架](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426759/imgs/mobile_f.jpg) |
| [B223 阅读室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib223/compare/0) | [两侧书架和桌上的绿植](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25426765/imgs/mobile_f.jpg) |
| [B225 社团室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib225/compare/0) | [橙白座椅和白桌](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25429004/imgs/mobile_f.jpg) |
| [研讨室，房号待核](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibseminar/compare/0) | [左墙电视与长桌](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428995/imgs/mobile_f.jpg) |
| [B226 学习室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib226/compare/2) | [气球和太阳墙贴](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428998/imgs/mobile_b.jpg) |

### 模型内的视图

| [会议桌、双侧屏幕与内嵌灯槽](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib102) | [钢琴、挂钟和红琴罩](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib108) |
| --- | --- |
| [![会议桌、双侧屏幕与内嵌灯槽](../media/dili-b102.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib102/compare) | [![钢琴、挂钟和红琴罩](../media/dili-b108.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib108/compare) |
| [陈列室的展台和开放格](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib105) | [陈列室高窗下的奖杯和绶带](https://rtpi-ltc.github.io/cuhksz-mountain/#b105cups) |
| [![陈列室的展台和开放格](../media/dili-b105.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib105/compare) | [![陈列室高窗下的奖杯和绶带](../media/dili-b105-cups.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#b105cups/compare) |
| [下午茶活动的窗边沙发](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib106) | [形体室的把杆与健身球](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib107) |
| [![下午茶活动的窗边沙发](../media/dili-b106.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib106/compare) | [![形体室的把杆与健身球](../media/dili-b107.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib107/compare) |
| [素描室的卷轴和笔架](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib203) | [活动隔断的开口](https://rtpi-ltc.github.io/cuhksz-mountain/#b203fold) |
| [![素描室的卷轴和笔架](../media/dili-b203.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib203/compare) | [![活动隔断的开口](../media/dili-b203-door.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#b203fold/compare) |
| [阶梯教室的深色玻璃墙](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib207) | [电视房的布偶和条纹坐垫](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib211) |
| [![阶梯教室的深色玻璃墙](../media/dili-b207.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib207/compare) | [![电视房的布偶和条纹坐垫](../media/dili-b211.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib211/compare) |
| [游戏房的落地屏和台球桌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib213) | [舞蹈室的把杆和镜面](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib216) |
| [![游戏房的落地屏和台球桌](../media/dili-b213.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib213/compare) | [![舞蹈室的把杆和镜面](../media/dili-b216.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib216/compare) |
| [画架与橙色椅子](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib221) | [长桌与书墙](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib223) |
| [![画架与橙色椅子](../media/dili-b221.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib221/compare) | [![长桌与书墙](../media/dili-b223.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilib223/compare) |

## C 栋的对门关系

从[穿堂内的玻璃门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicentry)进入，经过[前台](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicdesk)后上[楼梯](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicstairs)。二楼可沿[跨街侧穿堂的连桥](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicbridge)前往学习室，或经过[另一段走廊](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicrooms)，走到[通往来恩一侧的连桥](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicwest)。

- 在[C222 朝门口看的全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428997/imgs/mobile_b.jpg)中能看到吊椅和蓝色圆毯。[C203 反向全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428999/imgs/mobile_l.jpg)中能看到绿椅、长桌和黄色桌花。两间在模型中[隔走廊相对](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicpod)，门洞互通视线。
- [从 C202 向外看](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428990/imgs/mobile_b.jpg)能见到对面的按摩椅，模型据此把[C224](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic224)放在对面。[C224 的反向照片](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428996/imgs/mobile_r.jpg)中对门关着，尚不能从这个方向读出房号。
- [C214 看门外](https://rtpi-ltc.github.io/cuhksz-mountain/#c214door/compare/2)和 [C215 看门外](https://rtpi-ltc.github.io/cuhksz-mountain/#c215door/compare/2)时，可见走廊另一侧的关门。两间相对安排是推测。C202、C214、C215 和 B102 的部分门扇会随观察者靠近沿铰链转动，方便步行通过。现实中的开门方式、门禁状态以现场为准。
- B、C 栋的楼梯位置、房间顺序、门窗间距、连桥标高及其与走廊的接法均有推定成分。两处对门关系只能帮助判断相邻位置。模型开放这些房间供漫游，实际到访和使用以[书院预约说明](https://diligentia.cuhk.edu.cn/page/28)为准。

| 模型 | 全景中可核对的陈设 |
| --- | --- |
| [C202 静思斋](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic202/compare/0) | [蒲团与两张圆桌](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428990/imgs/mobile_f.jpg) |
| [C203 舒心室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic203/compare/0) | [吊椅与海鸟墙画](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428999/imgs/mobile_f.jpg) |
| [C206 乐队排练室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic206/compare/0) | [拼接地垫、橙色吸音板和电子鼓](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428992/imgs/mobile_f.jpg) |
| [C214 研讨室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic214/compare/0) | [表情墙贴和白板](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25429003/imgs/mobile_f.jpg) |
| [C215 学习室](https://rtpi-ltc.github.io/cuhksz-mountain/#c215frames/compare/3) | [两张黑框画](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428993/imgs/mobile_l.jpg) |
| [C222 研讨室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic222/compare/0) | [长桌、黄花和猫咪墙贴](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428997/imgs/mobile_f.jpg) |
| [C224 休闲室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic224/compare/0) | [靠墙的两张按摩椅](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25428996/imgs/mobile_f.jpg) |

| [C203 舒心室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic203) | [C206 乐队排练室](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic206) |
| --- | --- |
| ![模型中的透明吊椅](../media/dili-c203.jpg) | ![吸音墙与电子鼓](../media/dili-c206.jpg) |
| [隔走廊看对门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicpod) | [桥上看侧院](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicview) |
| ![从研讨室望向舒心室](../media/dili-c222.jpg) | ![从连桥看喷泉](../media/dili-c-bridge.jpg) |

| [从舒心室看研讨室](https://rtpi-ltc.github.io/cuhksz-mountain/#c203door/compare/3) | [排练室转角和进门处](https://rtpi-ltc.github.io/cuhksz-mountain/#c206door/compare/3) |
| ![走廊另一侧的绿椅和黄花](../media/dili-c203-door.jpg) | ![黄门旁的转角](../media/dili-c206-door.jpg) |
| [静思斋往外看](https://rtpi-ltc.github.io/cuhksz-mountain/#c202door/compare/2) | [休闲室往回看](https://rtpi-ltc.github.io/cuhksz-mountain/#c224door/compare/1) |
| ![鞋架和对门的按摩椅](../media/dili-c202-door.jpg) | ![门旁靠墙的按摩椅](../media/dili-c224-door.jpg) |
| [研讨室的窗和表情墙](https://rtpi-ltc.github.io/cuhksz-mountain/#dilic214/compare/0) | [学习室的两幅字画](https://rtpi-ltc.github.io/cuhksz-mountain/#c215frames/compare/3) |
| ![研讨室](../media/dili-c214.jpg) | ![学习室](../media/dili-c215.jpg) |

[C224 墙上两层木搁板](https://rtpi-ltc.github.io/cuhksz-mountain/#c224dolls/compare/3)和竖向蓝色装饰在同一面墙上。靠窗的按摩椅旁有一只小圆几，另一张椅子靠近房门。

[![C224 木挂钩、垂腿的小摆件和蓝色拱形装饰](../media/dili-c224-dolls.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#c224dolls/compare/3)

从穿堂的同一个位置跟走到 [C203](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicentry/walk/c203)、[C206](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicentry/walk/c206) 或 [C215](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicentry/walk/c215)。三条路在楼梯上方的公告栏处分开。C203 方向经过研讨室，C206 进门要绕过转角，C215 则会跨过穿堂上方的连桥。

## 书院站一侧的取餐路线

- 从[学勤牌坊](https://rtpi-ltc.github.io/cuhksz-mountain/#gate)走进主院，面向 B 栋从[右侧电梯](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiafood)下到下首层。麦当劳和乐凯撒共用[下层公共空间](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentialg)，出梯后去各自的柜台。
- 从[上园收发室](https://rtpi-ltc.github.io/cuhksz-mountain/#parcel)旁边的柜机过路，经车位和 C 栋之间的[通道](https://rtpi-ltc.github.io/cuhksz-mountain/#tealane)到[太清](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiatea)。临通道的门可以直接走进店内，穿过座位区再抵达取餐台。
- 从书院站往厚含走，先到[负三楼电梯厅](https://rtpi-ltc.github.io/cuhksz-mountain/#minervalift)。去东南西北风需要上到[负一楼](https://rtpi-ltc.github.io/cuhksz-mountain/#minervab1)，走过下沉广场。三个入口及楼层的公开资料与估算范围见[餐厅说明](dining.md)。

## 学勤 B 栋的两个下楼入口

| [面向 B 栋，右边下楼](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibdoor) | [从楼梯下看餐厅侧门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicafedoor) |
| --- | --- |
| [![面向 B 栋，右边下楼](../media/dili-gable.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibdoor) | [![从楼梯下看餐厅侧门](../media/dili-cafe.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicafedoor) |

[主院全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_b.jpg)中，浅褐色的山墙上有一排窄窗，白色 B 字在门边。模型补了门头横幅、楼梯两侧的不锈钢扶手、「小心台阶」立牌和停在树边的车。[上园航拍](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_b.jpg)可以核对背面的楼体、连桥和靠车道的树列。

配送时穿过主院，到[B 栋右侧的电梯](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiafood)按 E，下到 LG 后沿走廊转入[两家共用的大厅](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentialg)。[大学餐厅名录](https://www.cuhk.edu.cn/zh-hans/page/181)确认共用空间和楼层。电梯入口在右侧、两家走同一条路，依据在校实走反馈。电梯井位置、转弯方向和走廊长度仍靠推算。全景远端闸机后的金属门只作为背景，不能据此判定那扇门通往主院。

自由漫游也可以从[室外梯口](https://rtpi-ltc.github.io/cuhksz-mountain/#dilistaircourt)按 V 落地，顺着台阶走进乐凯撒旁的玻璃门。主院能看到往下的楼梯，餐厅内能看到门外的台阶和长凳。两张照片之间缺少连续视角，这段接法及踏步数量暂按模型高差推定。

## 两家店在同一张全景里的位置

| [麦当劳的两排取餐桌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilipickup) | [乐凯撒的外带窗口](https://rtpi-ltc.github.io/cuhksz-mountain/#dilipizza) |
| --- | --- |
| [![麦当劳的两排取餐桌](../media/dili-orders.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilipickup) | [![乐凯撒的外带窗口](../media/dili-pizza.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilipizza) |

| 实景方向 | 进模型看什么 |
| --- | --- |
| [麦当劳](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486949/imgs/mobile_l.jpg) | [吊装店名](https://rtpi-ltc.github.io/cuhksz-mountain/#diliburger)、木墙、双排桌、红色尾号牌、深砖柱前的绿植和菜单立牌。按尾号找餐的[试玩方式](dining.md#麦当劳按尾号找餐)。 |
| [乐凯撒](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486949/imgs/mobile_f.jpg) | 绿色砖面、柜台底灯、[可见后厨的滑窗](https://rtpi-ltc.github.io/cuhksz-mountain/#dilipass)、外带取餐牌和侧门反向可读的 McCafé 字样。 |
| [共用座位区](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486949/imgs/mobile_r.jpg) | [交叉椅架和软包椅](https://rtpi-ltc.github.io/cuhksz-mountain/#dilichairs)、圆桌、包柱早餐海报、条栅吊顶、暖黄色边带与远端闸机。 |
| [通往车道的玻璃门](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486949/imgs/mobile_b.jpg) | 自助点餐机、白瓷砖墙、警示牌、[后门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilirear)和[车道](https://rtpi-ltc.github.io/cuhksz-mountain/#dililane)。门口与室外车道的接法、高差和路边停车位置按照片估算。 |

| [落地窗和高脚凳](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibar) | [共用餐桌旁的早餐海报](https://rtpi-ltc.github.io/cuhksz-mountain/#dilichairs) |
| --- | --- |
| [![落地窗和高脚凳](../media/dili-high.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibar) | [![共用餐桌旁的早餐海报](../media/dili-chairs.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilichairs) |

[麦当劳 2022 年 12 月的开业报道](https://www.mcdonalds.com.cn/news/20221226-LEED1800)还拍到了[LEED 纪念牌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilileed)、[汉堡与薯条隔板](https://rtpi-ltc.github.io/cuhksz-mountain/#dilibar)和靠窗的高桌。开业照与大学全景中的柜台布置有差别，取餐桌按全景制作。海报、餐袋、菜单和灯箱用程序重绘。模型不反映实时营业情况。

### 从取餐桌环看六个方向

在[两家店之间](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentialg/compare/3)向右看，绿色柜台向外突出。砖柱和花槽后的另一排窗口退得更深，窗前是空钢架和脚踏桶。餐桌旁的柱子有两张不同的海报，一面是早餐套餐，转过去能看到校园插画和白色线管。图案和标价描述全景拍摄时的样子。海报和柜台的文字有简化，不能据此判断今天的售价。

沿地上的疏散箭头能走到白框玻璃后门，门上方有风幕机。另一边的 McCafé 玻璃侧门装有长拉手。两处都是走近开门，离开后关闭。门扇转角和开启方式用于游戏交互。现场的门禁、通行规则和开启方式仍要以现场为准。

| [砖柱后的第二排窗口](https://rtpi-ltc.github.io/cuhksz-mountain/#dilirack/compare/3) | [砖柱窄面的 LEED 纪念牌](https://rtpi-ltc.github.io/cuhksz-mountain/#dilileed) |
| --- | --- |
| [![砖柱后的第二排窗口](../media/dili-pass.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilirack/compare/3) | [![砖柱窄面的 LEED 纪念牌](../media/dili-leed.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilileed) |
| [白墙转角的灯箱与后门](https://rtpi-ltc.github.io/cuhksz-mountain/#diliboard/compare/2) | [柱子两面不同的海报](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicolumn/compare/1) |
| [![白墙转角的灯箱与后门](../media/dili-corner.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diliboard/compare/2) | [![柱子两面不同的海报](../media/dili-pillar.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilicolumn/compare/1) |
| [格栅、灯带和嵌入式空调](https://rtpi-ltc.github.io/cuhksz-mountain/#dilislats/compare/4) | [地砖与绿色箭头](https://rtpi-ltc.github.io/cuhksz-mountain/#diliarrow/compare/5) |
| [![格栅、灯带和嵌入式空调](../media/dili-slats.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilislats/compare/4) | [![地砖与绿色箭头](../media/dili-tiles.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diliarrow/compare/5) | |

### 怎样复查比例

运行 `python3 tools/measure-shared-hall.py` 可以从模型源码读取窗口、砖柱、桌脚、门框等位置，并投影到全景的六个面。23 个定位点在 512 像素方图上的偏差中位数为 2.5 像素，最大 6.6 像素。定位点参与了建模，不能拿这个结果推算实地测绘精度。

从镜头下方连续的砖缝推得相邻两缝间隔约 65 厘米。根据餐区包柱和上方格栅的交线反推吊顶高约 3.7 米。为保持首层和主院标高不变，模型下首层地面连同电梯停靠层、外梯底部和后门外车道整体下移 63 厘米。下沉广场仍有九排坐阶，两侧小台阶按新的高差均分。

在仓库根目录运行 `python3 tools/measure-floor.py diligentia` 可复算[全景地面投影](../tools/measure-floor.py)。选取乐凯撒柜台脚线的两个点，令脚线与横轴平行，可估得全景前向相对店面法线偏转约 36.2°。综合顶棚和脚下的平行线后采用 36.004°、俯仰 −0.103°、横滚 0.146°。假定镜头离地 1.565 米，向下投影侧门、两处柱角、后门和瓷砖墙的落地点。相机位置为原点，面向乐凯撒时向右为 X 正、向后为 Z 正。

脚本列出模型对这些点的拟合差和像素误差的影响。以车道门为例，在 608 像素宽的参考图上将一个落地点上移 2 像素，投影就能偏移约 0.4 米。输入 `--height 1.65` 可查看另一种镜头高度下的结果。上述数值只能用来对齐视图，无法证明现场尺寸。

## 车道尽头的下沉广场

| [餐厅后门](https://rtpi-ltc.github.io/cuhksz-mountain/#dilirear) | [下沉广场的九排坐阶](https://rtpi-ltc.github.io/cuhksz-mountain/#dilisunken) |
| --- | --- |
| [![餐厅后门](../media/dili-rear.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilirear) | [![下沉广场的九排坐阶](../media/dili-square.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#dilisunken) |

从后门沿车道走到底，进入[学勤下沉广场](https://rtpi-ltc.github.io/cuhksz-mountain/#dilisunken)。沿[两侧窄阶](https://rtpi-ltc.github.io/cuhksz-mountain/#diliside)上行可回到喷泉一边。[2022 年书院记录](https://diligentia.cuhk.edu.cn/article/682)和[另一场活动](https://diligentia.cuhk.edu.cn/article/1082)给出场地名称。[2023 年照片](https://diligentia.cuhk.edu.cn/article/745)可见[正面的九排坐阶与蓝绿条带](https://diligentia.cuhk.edu.cn/sites/default/files/inline-images/640%20%284%29_10.jpg)及[侧面的楼体和树列](https://diligentia.cuhk.edu.cn/sites/default/files/inline-images/640%20%281%29_11.jpg)。模型保留了当时条带的配色，未放置临时舞台。广场在 B、C 两栋之间的落位、与[车道](https://www.openstreetmap.org/way/1204078506)的衔接、进深和高差均为推定。

## 太清凉茶与来恩空间

从[书院站附近的柜机一侧](https://rtpi-ltc.github.io/cuhksz-mountain/#teastart)向学勤 C 栋走，穿过马路，经过[车位背后的小路](https://rtpi-ltc.github.io/cuhksz-mountain/#teacar)，在[黄墙转角](https://rtpi-ltc.github.io/cuhksz-mountain/#teatree)看向有花槽的玻璃立面。[进店后](https://rtpi-ltc.github.io/cuhksz-mountain/#teaentrance)，前面是三格陶砖橱窗。往右绕过[高脚凳](https://rtpi-ltc.github.io/cuhksz-mountain/#teawindow)就能看到[取餐吊牌](https://rtpi-ltc.github.io/cuhksz-mountain/#teapickup)。[试走骑手的路线](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-23/inside)。

| [从停车位一侧看向来恩](https://rtpi-ltc.github.io/cuhksz-mountain/#tealane) | [门头与玻璃柜](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiatea) |
| --- | --- |
| [![从停车位一侧看向来恩](../media/gratia-lane.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#tealane) | [![门头与玻璃柜](../media/gratia-shop.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiatea) |

[商业设施中文页](https://www.cuhk.edu.cn/zh-hans/page/14377)把店址标为上园学勤书院来恩 C 栋一楼，[英文页](https://www.cuhk.edu.cn/en/page/14377)标为 Gratia Lounge。校方提供的[店内照片](https://www.cuhk.edu.cn/sites/default/files/inline-images/%E5%A4%AA%E6%B8%85%E5%87%89%E8%8C%B6%E7%B3%96%E6%B0%B4%E9%93%BA.jpg)可见从三格橱窗到转角高台的关系。[上园航拍](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_b.jpg)用于判断低楼、转角、车位和[屋顶设备井](https://rtpi-ltc.github.io/cuhksz-mountain/#tearoof)。正门朝书院站和快递柜的方向取自实走反馈。门洞具体位置、店招、绿化和前后两处外摆的分配均有推定。

| [橱窗和侧面高桌](https://rtpi-ltc.github.io/cuhksz-mountain/#teadisplay) | [转角处的点单和取餐柜台](https://rtpi-ltc.github.io/cuhksz-mountain/#teabar) |
| --- | --- |
| [![橱窗和侧面高桌](../media/gratia-display.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teadisplay) | [![转角处的点单和取餐柜台](../media/gratia-counter.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teabar) |

### 站在吧台转角看四面

| 大学全景 | 可以对照的内容 |
| --- | --- |
| [朝大窗](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540950/imgs/mobile_f.jpg) | [圆桌、编织靠背与吊轨](https://rtpi-ltc.github.io/cuhksz-mountain/#teacafe)。这排窗与高脚凳所在的长窗垂直。原来的展览照片没有转载，[十一张展板](https://rtpi-ltc.github.io/cuhksz-mountain/#teaprints)用本站模型渲染。 |
| [看向室内](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540950/imgs/mobile_l.jpg) | 柜台左端的屏幕、移动推车、黑色音箱、[两组展示架和收起的投影幕](https://rtpi-ltc.github.io/cuhksz-mountain/#teagallery)。 |
| [正对露台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540950/imgs/mobile_r.jpg) | [双扇门](https://rtpi-ltc.github.io/cuhksz-mountain/#teaplant)、柱边长画、小心地滑提示牌、室外铺装和树池。 |
| [顺着吧台望去](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540950/imgs/mobile_b.jpg) | 高脚凳沿长窗排成两组，尽头还有一扇[斜着的玻璃门](https://rtpi-ltc.github.io/cuhksz-mountain/#teagarden)，旁边有矮柜和彩色墙。门外可看见绿植、树和白色楼体。模型把斜门接向[喷泉庭院的连桥下](https://rtpi-ltc.github.io/cuhksz-mountain/#teareturn)，这一对应关系仍待核实。 |

| [顺着吧台走到另一扇门](https://rtpi-ltc.github.io/cuhksz-mountain/#teagarden) | [靠庭院的圆桌和彩色墙](https://rtpi-ltc.github.io/cuhksz-mountain/#teaglass) |
| --- | --- |
| [![顺着吧台走到另一扇门](../media/gratia-angled.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teagarden) | [![靠庭院的圆桌和彩色墙](../media/gratia-glass.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teaglass) |

[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)拍到外面的遮阳伞、藤椅、条砖和拼画。模型用不规则色块和楼宇图案表达彩色墙。两次经管学院活动分别拍到了[展示架前的投影](https://sme.cuhk.edu.cn/article/3456)和[投影机、桌椅和木墙](https://sme.cuhk.edu.cn/article/3517)。活动海报和现场布置没有作为固定装修。

| [陈列墙上方的投影幕](https://rtpi-ltc.github.io/cuhksz-mountain/#teagallery) | [窗边的校园展板](https://rtpi-ltc.github.io/cuhksz-mountain/#teaprints) |
| --- | --- |
| [![陈列墙上方的投影幕](../media/gratia-shelf.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teagallery) | [![窗边的校园展板](../media/gratia-window.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teaprints) |

### 从同一个位置转一圈

走近[露台玻璃门](https://rtpi-ltc.github.io/cuhksz-mountain/#teascroll/compare/1)，门会带着四根长拉手向外转开。回头看[取餐台](https://rtpi-ltc.github.io/cuhksz-mountain/#teaposter/compare/3)，矮推车在挂屏与陈列墙之间，两排茶盒嵌在柜台转角。沿高脚凳往前看，吧台上方的两块灯箱和侧面的「取餐」吊牌朝向不同。木柱上的金塔山水、海报和茶盒图案按照片的色块和轮廓重新画过。菜单仅作示意。

| [木柱挂画和露台门](https://rtpi-ltc.github.io/cuhksz-mountain/#teascroll/compare/1) | [取餐处和陈列墙](https://rtpi-ltc.github.io/cuhksz-mountain/#teaposter/compare/3) |
| --- | --- |
| [![玻璃门与金塔挂画](../media/gratia-scroll.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teascroll/compare/1) | [![柜台转角、墙上的显示屏和茶具陈列架](../media/gratia-screen.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teaposter/compare/3) |
| [沿长窗看向斜门](https://rtpi-ltc.github.io/cuhksz-mountain/#teapickup/compare/2) | [吊顶灯轨和空调出风口](https://rtpi-ltc.github.io/cuhksz-mountain/#tealights/compare/4) |
| [![来恩吧台与成排高脚凳](../media/gratia-pickup.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#teapickup/compare/2) | [![来恩空调格栅和管线](../media/gratia-ceiling.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#tealights/compare/4) |

### 如何复查

`python3 tools/measure-dili-air.py` 的第二组检查对照室内的 13 处桌面、门框、柜体和空调位置。按 512 像素方图计算，偏差中位数为 1.8 像素，最大 9.8 像素。远处斜门和陈列墙在画面里紧挨地平线，深度更难确定。

在仓库根目录运行 `python3 tools/measure-floor.py gratia` 可复算取餐台、门框和木柱在地面上的相对位置。假定镜头高 1.49 米，前向方位为相对局部负 Z 轴转动 −91.57°，俯仰 −0.704°，横滚 −1.61°。以 530 像素的参考图计，露台近门两个落地点上移 2 像素约影响 5 厘米，远端斜门可能影响 1 米以上。走廊长度和门外连通方式无法根据这些数字单独确定。

启动站点后，运行 `node tools/test-building-walk.cjs http://127.0.0.1:8764/ teastart teareturn teaplant` 用键盘和鼠标往返三条路线。运行 `node tools/window-prints.cjs` 可重拍展板的[校园图片](../data/window-prints.jpg)。

## 从门外和中庭核对牌坊

[面向正门](https://rtpi-ltc.github.io/cuhksz-mountain/#gate/compare/1)时，沿两条灰色石带中间的红砖路穿过白色牌坊。左边是 C 栋的蓝色院训和金色双翼。右边的红色竖幅挂在 A 栋临街的第一根大柱上。从[中庭往回看](https://rtpi-ltc.github.io/cuhksz-mountain/#gateinside/compare/1)，A 栋架空层在左，C 栋退进去的玻璃门在右。[院训文字](https://diligentia.cuhk.edu.cn/page/22)按书院官网核对。标语、花木、对联和墙画取材于拍摄当时的校园，可能与今天不同。

| [按 V 落地，按住 W 穿过牌坊](https://rtpi-ltc.github.io/cuhksz-mountain/#gatewalk) | [从主院看 A、C 两翼](https://rtpi-ltc.github.io/cuhksz-mountain/#gateinside) |
| --- | --- |
| ![两道石带与四柱牌坊](../media/dili-gate.jpg) | ![中庭反向视角](../media/dili-reverse.jpg) |
| [沿街看路牌和花箱](https://rtpi-ltc.github.io/cuhksz-mountain/#gatecurve) | [C 栋外墙的弯线字](https://rtpi-ltc.github.io/cuhksz-mountain/#diliwire) |
| ![门前弯道、路灯和世界路牌](../media/dili-bend.jpg) | ![钢丝字与立面百叶](../media/dili-wire.jpg) |
| [A 栋的帆船壁画](https://rtpi-ltc.github.io/cuhksz-mountain/#dilimural) | [C 栋门口的玻璃窗](https://rtpi-ltc.github.io/cuhksz-mountain/#diligatec) |
| ![沿白色柱子下的三级台阶看墙面](../media/dili-sail.jpg) | ![C 栋底层的玻璃窗与台阶](../media/dili-glass.jpg) |

[门前全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_r.jpg)和[中庭全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984246/imgs/mobile_r.jpg)都拍到了同一组立柱。分别取建筑横边、竖边和向远处延伸的铺装线，估算两台相机朝向，再把两侧柱脚、墙角和门楣投回相机。入口的四根白柱由此向中庭退进约 4.7 米。用 `python3 tools/measure-gate.py` 可以复算 [14 处照片与模型的像素偏差](../tools/measure-gate.py)。正方形画面缩放为 746 像素时，偏差中位数为 4.5 像素。校正和检查使用了相同的参照物，不能把它当作独立测量所得的米级精度。

`node tools/test-corridors.cjs http://127.0.0.1:8764/ gatewalk diliarch` 以键盘从正门和 A 栋架空层各往返一次，检查花盆、立柱和门前台阶会不会卡住行人。

## 模型如何补足缺失信息

[入口](../src/diligentia.js)以临街立面之间的基准点为局部原点，牌坊中心约为 `(-0.14, -4.71)` 米，面向书院时右侧为 `u` 正方向，门外为 `v` 正方向。[中庭](../src/yard.js)把顶部花园下的开敞空间与门边有窗的房间分开建模。[OSM 轮廓 1204078533](https://www.openstreetmap.org/way/1204078533)未标明开口范围，模型中的分界、净高、柱距和各处地面标高均为估算。树池、长凳和喷头的数量与位置也经过简化。

## 通往世界的窗

从[快递柜一侧沿街走近](https://rtpi-ltc.github.io/cuhksz-mountain/#signroad)可以看到两只木花槽中间的蓝色钢柱。顶部是一扇向两侧打开的窗，往下是十一支有厚度的双面箭头。每面单独排字，背面也能正常阅读。箭头、窗和花槽以[书院正面照片](https://diligentia.cuhk.edu.cn/sites/default/files/inline-images/WeChat%20Image_20221027104238.jpg)和[校方沿街全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984247/imgs/mobile_f.jpg)为参考。拍摄时间不同，地面陈设以全景为主。

| [从北京、纽约看到香港](https://rtpi-ltc.github.io/cuhksz-mountain/#signwindow) | [沿街看伦敦、巴黎、莫斯科](https://rtpi-ltc.github.io/cuhksz-mountain/#signlondon) |
| --- | --- |
| ![顶部窗框和三支箭头](../media/sign-window.jpg) | ![英国钟楼和巴黎箭头](../media/sign-london.jpg) |
| [转到圣保罗和堪培拉一侧](https://rtpi-ltc.github.io/cuhksz-mountain/#signsouth) | [靠花槽看东京、罗马和约翰内斯堡](https://rtpi-ltc.github.io/cuhksz-mountain/#signrome) |
| ![圣保罗和堪培拉](../media/sign-south.jpg) | ![花槽上方的箭头](../media/sign-rome.jpg) |

![沿街看学勤里程牌与两侧花槽](../media/sign-road.jpg)

里程单位为公里。照片中的数字可能和今天的路牌不同。带「≈」的数字没有精确读数。

| 依据 | 模型牌面 |
| --- | --- |
| 正面或侧面照片可读 | 北京 2158，纽约 13090.3，香港 67.32，莫斯科 7100，东京 2472.98，罗马 9267 |
| 只取较清楚的部分 | 巴黎约 9495，约翰内斯堡约 11000。模糊的小数和尾数没有补写 |
| 从书院到城市中心的大圆距离 | 伦敦、圣保罗、堪培拉。照片中原数值被遮挡或难辨 |

[手绘图案和文字](../src/sign.js)与[三维窗框、箭头和双面贴图](../src/sign-panels.js)可以分别修改。窗心用「学」字代替徽记。插画、箭头角度、窗框开合角和尺寸为近似。执行 `node tools/test-signs.cjs` 可复查牌面与金属背板相交、近景截字及门前遮挡。

## 还需要哪些现场资料

最有帮助的是带日期和拍摄方向的连续照片，覆盖牌坊至主院、柱廊至喷泉、主院至下沉广场三段路线。路牌正反面特写可校订地名与里程。若能提供柱间距、台阶级数或铺砖尺寸中的任意一项，也能帮助校正比例。
