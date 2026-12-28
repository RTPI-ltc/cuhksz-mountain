# 逸夫书院

可从 D 字路口进入西座，或从 A 字旁进入东座。点图可打开对应机位。对照页显示模型，可打开校方原图。校园照片和全景不随项目分发。

## 从外廊进 D 座

[从东座走到 D 座三楼](https://rtpi-ltc.github.io/cuhksz-mountain/#shawbridge/walk/shawdoor)后，可以从同一扇玻璃门出发看功能房。选择“对照”可以查看模型视角和校方原图链接。鼠标、键盘和触屏都能操作。门扇以门框为轴转动，靠近时连同把手和贴纸一起打开。

| 从三楼出发 | 核对位置 | 参考画面 |
| --- | --- | --- |
| [D304 台球室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawpool) | 沿桌子看向磨砂玻璃。窗下有等候椅，背后是挂钟。 | [球桌与球杆架](https://rtpi-ltc.github.io/cuhksz-mountain/#shawpool/compare/0) |
| [小组学习室 · 蓝椅](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawblue) | 蓝椅、白桌、玻璃隔扇和小间之间的过道。 | [蓝椅旁的过道](https://rtpi-ltc.github.io/cuhksz-mountain/#shawblue/compare/3) |
| [小组学习室 · 灰椅](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawgroup) | 白桌上的插线盒，桌子后方是红白防撞带。 | [对面玻璃门](https://rtpi-ltc.github.io/cuhksz-mountain/#shawgroup/compare/0) |
| [D307 电视房](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawtv) | 电视墙和黑沙发在书架另一侧。 | [书墙与横幅](https://rtpi-ltc.github.io/cuhksz-mountain/#shawbooks/compare/0)、[电视墙](https://rtpi-ltc.github.io/cuhksz-mountain/#shawtv/compare/2) |
| [D308 健身房](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawfit) | 登记桌对着门，穿过前厅，跑步机在窗帘下。 | [成排跑步机](https://rtpi-ltc.github.io/cuhksz-mountain/#shawfit/compare/0) |
| [D308 力量区](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawweights) | 挂钟下过门，浅黄地面换成黑垫。 | [放杠铃的一侧](https://rtpi-ltc.github.io/cuhksz-mountain/#shawweights/compare/3) |
| [本科生样板房](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdoor/walk/shawroom) | 上折返楼梯，在浅绿色门框旁进屋，沿床间通道走到窗前。 | [床间踏柜](https://rtpi-ltc.github.io/cuhksz-mountain/#shawroom/compare/1)、[入口柜](https://rtpi-ltc.github.io/cuhksz-mountain/#shawcubicle/compare/3) |

| [![D304 球桌](../media/shaw-d-pool.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawpool/compare/0) | [![分组讨论桌](../media/shaw-d-group.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawgroup/compare/0) |
| --- | --- |
| [![电视房书墙](../media/shaw-d-books.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawbooks/compare/0) | [![电视和转角沙发](../media/shaw-d-tv.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawtv/compare/2) |
| [![跑步机](../media/shaw-d-fit.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawfit/compare/0) | [![样板房](../media/shaw-d-room.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawroom/compare/1) |

### 能从现场资料确认的部分

- [书院功能房名录](https://shaw.cuhk.edu.cn/page/36)把台球室、学习室、电视房和健身房依次列为 D304、D305–306、D307 和 D308。名录照片中的墙面、灯具与沙发颜色和全景有差异。模型按全景 95 到 98 的布置，房名与房号按名录。
- 从台球室和小组学习室的玻璃门能看见对面的门窗和器械。结合[建筑师刊载的平面图](https://www.archiposition.com/items/20190905014221)，模型将健身房设在走廊另一侧。相对位置、门间距、各讨论间对应哪个房号和远端器械数量都是推定。房间里的插画、书脊和海报经过重绘，镜面使用静态材质。
- [书院住宿环境](https://shaw.cuhk.edu.cn/page/37)说明本科生宿舍为四人间。全景 99 中能看到四张高床、床下桌柜、带扶手的踏步和进门处的储物格。全景没有标示所拍楼栋、楼层或房号。这里把它作为展示间放在 D 座功能房上层，模型中的连接楼梯和走廊不代表真实寝室地址。

### 怎样复核

```sh
python3 -B tools/measure-shaw-study.py
node tools/test-building-walk.cjs http://127.0.0.1:8764/ shawpool shawblue shawgroup shawtv shawfit shawweights shawroom
node tools/test-swing.cjs http://127.0.0.1:8764/
node tools/benchmark.cjs http://127.0.0.1:8764/ 2 home shawdoor shawpass shawpool shawcues shawcueball shawgroup shawgreen shawgrey shawblue shawtv shawbooks shawsofa shawwindows shawfit shawcardio shawdesk shawweights shawmat shawexhibit shawroomdoor shawroom shawdeskbed shawlocker shawcubicle shawbedstep
```

用五组全景的 83 个标记复核门窗、开间、书柜、球桌和床架，按每面宽 512 像素换算。中位偏差 4.0 像素，最大 10.6 像素，在健身房饮水机旁开口的上沿。标记也用于校准，这项结果只衡量同一视角下的画面吻合程度。

七条路线用键盘分别走到终点再原路返回，合计 128 段，模型路径约 404 米。开门检查对 140 扇门做了 6,860 次采样。苹果 M4 上用 Chrome 159，画布 1408 × 880，首页、三层外廊和 24 个室内机位每处移动 3 秒，都记录到 180 次有效绘制。这个短测不代表其他设备或连续游玩时的最低帧率。

## 从 D 字路口走进西座

[从 D 字走到 F301 舞台](https://rtpi-ltc.github.io/cuhksz-mountain/#shawletter/walk/shawstage)时，从灯箱右边上矮台阶，在白色门框里折返。上了二楼，再沿黄墙旁的露天梯登上三层。朝 E 座走，在玻璃门前右转就能看见通往后院的走廊。

从另一个方向来，可以[从东座的雨棚下走到 D 座三楼](https://rtpi-ltc.github.io/cuhksz-mountain/#shawbridge/walk/shawdoor)。想直接从中庭出发，可以选 [E301 冥想室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawwest/walk/shawzen)、[E302 逸空间](https://rtpi-ltc.github.io/cuhksz-mountain/#shawwest/walk/shawspace)或 [F302 活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawwest/walk/shawclass)。打开路线地图可逐段查看，走到目的地后能原路返回。

| [西座 D 字路口](https://rtpi-ltc.github.io/cuhksz-mountain/#shawletter/compare/0) | [从庭院看露天楼梯](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstairs/compare/1) |
| --- | --- |
| [![西座 D 字路口](../media/shaw-west-letter.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawletter/compare/0) | [![从庭院看露天楼梯](../media/shaw-west-stairs.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstairs/compare/1) |
| [柱画与金色 E、F](https://rtpi-ltc.github.io/cuhksz-mountain/#shawwest/compare/0) | [侧面的竖格栅](https://rtpi-ltc.github.io/cuhksz-mountain/#shawscreen/compare/2) |
| [![柱画与金色 E、F](../media/shaw-west-court.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawwest/compare/0) | [![侧面的竖格栅](../media/shaw-west-screen.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawscreen/compare/2) |
| [F301 舞台](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstage/compare/1) | [后院的长窗](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstacks/compare/0) |
| [![F301 舞台](../media/shaw-west-stage.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstage/compare/1) | [![后院的长窗](../media/shaw-west-stacks.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstacks/compare/0) |
| [E301 冥想室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawzen) | [E302 逸空间](https://rtpi-ltc.github.io/cuhksz-mountain/#shawspace) |
| [![E301 冥想室](../media/shaw-west-zen.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawzen) | [![E302 逸空间](../media/shaw-west-space.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawspace) |
| [F302 活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawclass) | [两座庭院的关系](https://rtpi-ltc.github.io/cuhksz-mountain/#shawcourtairwest) |
| [![F302 活动室](../media/shaw-west-class.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawclass) | [![两座庭院的关系](../media/shaw-west-aerial.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawcourtairwest) |

### 如何定位门楼、楼梯和后庭

- [路口全景](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70011958/imgs/mobile_f.jpg)里，灯泡 D 字和凸面镜在路边，D 字后能看见折返的两段楼梯。[转过身看](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70008343/imgs/mobile_b.jpg)，木格栅靠近院子这一侧，正面下方有书院牌。两处视角共同约束门楼的开口。
- [中庭正面](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70008343/imgs/mobile_f.jpg)的柱画、红色管线和两座金字沿进深展开。[中庭右侧](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70008343/imgs/mobile_r.jpg)能看到黄墙的两层窗带、交错的梯段和花池。[抬头看](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70008343/imgs/mobile_u.jpg)可比对双层阳台与屋顶转角。
- [建筑师发表的西座三层平面图和航拍](https://www.archiposition.com/items/20190905014221)能看出前后两座院落和临山一侧的架空楼翼。F301 的[临院大窗](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25310398/imgs/mobile_f.jpg)与[山侧小窗](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25310398/imgs/mobile_b.jpg)朝向相反。[红幕和气球](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/25310398/imgs/mobile_r.jpg)采用全景拍摄时的布置，吊饰与挂幅图案重新绘制。
- [逸夫书院功能房名录](https://shaw.cuhk.edu.cn/page/36)提供了 E301、E302、F301、F302 的房号、用途和室内照片。[校方体育设施页](https://www.cuhk.edu.cn/zh-hans/page/183)注明室外攀岩墙在 F 栋旁，仅限教学使用。

三层走廊转角、玻璃门位置、隐蔽梯段、跨路雨棚远端和场地坡度均有推定成分。F301 在三楼的落位是结合平面图和窗外景象作出的判断。E301、E302、F302 内部的房深、桌椅数量，以及攀岩墙朝向和岩点分布仍待现场核对。

### 西座复核

`python3 tools/measure-shaw-west.py` 直接读取场景和相机参数。按边长 512 像素的全景方图计，路口和中庭的 34 个标记中位偏差为 2.7 像素，最大 15.7 像素，位于 E 座远端檐角。F301 的 38 个标记中位偏差为 3.1 像素，最大 8.6 像素。标记用于拟合和复查同一批画面，不能据此判断实地距离误差。

```sh
node tools/test-building-walk.cjs http://127.0.0.1:8764/ shawstage shawclass shawzen shawspace shawdoor
node tools/benchmark.cjs http://127.0.0.1:8764/ 2 home shawletter shawbulbs shawcanopy shawlane shawwestend shawportal shawporch shawbridge shawwest shawstairs shawscreen shawpath shawloggia shawgold shawlanding shawdoor shawe shawrear shawcourtairwest shawzen shawspace shawzenlight shawbooth shawstacks shawstage shawpa shawfestival shawribbons shawbatik shawclass shawrocks
```

用键盘逐段走完上述五条往返路线，共 266 段，按模型路径计约 1,061 米。楼梯、半层平台、E 座门口和 F301 红幕前均留有通行空间。苹果 M4 上用 Chrome 159（画布 1408 × 880）移动测试首页和西座等 32 个机位，每处约 3 秒。31 处平均 60 fps，后庭为 59.67 fps。短测不能代表长时间游戏、后台负载或其他设备的表现。

## 逸夫东座、篮球场与连桥

从[书院路口上三楼庭院](https://rtpi-ltc.github.io/cuhksz-mountain/#shaweast/walk/shawpatio)。先认准墙上的紫色院徽，经过蓝黄活动栏后右转，穿过 C 座的黄色通道。在天井旁绕开方柱，登上两段楼梯，到二楼平台掉头，再上两段。一路可以自由停下、折返或继续走。

另外三条路线分别从[门前广场沿树荫走到旗廊](https://rtpi-ltc.github.io/cuhksz-mountain/#shaweast/walk/shawpromenade)、[穿过下园两片篮球场](https://rtpi-ltc.github.io/cuhksz-mountain/#lowercircle/walk/shawball)和[沿木廊进星巴克，从另一侧到庭院](https://rtpi-ltc.github.io/cuhksz-mountain/#tustairs/walk/tucafe)。在路线图中点「实景对照」就能打开对应的参考资料。

| [逸夫东座正门](https://rtpi-ltc.github.io/cuhksz-mountain/#shawentry) | [C 座与活动栏](https://rtpi-ltc.github.io/cuhksz-mountain/#shaweast/compare/0) |
| --- | --- |
| [![逸夫东座正门](../media/shaw-east-entry.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawentry) | [![C 座与活动栏](../media/shaw-east.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shaweast/compare/0) |
| [A 座转角](https://rtpi-ltc.github.io/cuhksz-mountain/#shawturn/compare/1) | [东座退台和天井](https://rtpi-ltc.github.io/cuhksz-mountain/#shawcourtair) |
| [![A 座转角](../media/shaw-east-turn.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawturn/compare/1) | [![东座退台和天井](../media/shaw-east-courtair.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawcourtair) |
| [篮球场看东座](https://rtpi-ltc.github.io/cuhksz-mountain/#lowercircle/compare/0) | [两场之间看涂辉龙楼](https://rtpi-ltc.github.io/cuhksz-mountain/#lowerlights/compare/1) |
| [![篮球场看东座](../media/lower-court-circle.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#lowercircle/compare/0) | [![两场之间看涂辉龙楼](../media/lower-court-lights.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#lowerlights/compare/1) |
| [涂辉龙楼架空层](https://rtpi-ltc.github.io/cuhksz-mountain/#tualcove/compare/1) | [从连桥下看科研楼 A](https://rtpi-ltc.github.io/cuhksz-mountain/#ra/compare/0) |
| [![涂辉龙楼架空层](../media/tu-alcove.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#tualcove/compare/1) | [![从连桥下看科研楼 A](../media/research-a.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#ra/compare/0) |

### 路口与院落的依据

- [东座转角](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70040608/imgs/mobile_f.jpg)能看到院徽、活动栏、白色车道线、黄色洞口和一部分格栅。[启动区航拍](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540876/imgs/mobile_b.jpg)能确认门楼横梁和三栋宿舍围合的方向。[“修德臻善”四字](https://shaw.cuhk.edu.cn/page/24)按书院介绍核对，海报和院徽用代码重绘。海报内容会更换，未逐字复制。
- 从[另一个路口](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70040609/imgs/mobile_r.jpg)能数出三只花箱。抬头看[A 座的退台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70040609/imgs/mobile_u.jpg)，一端在半高处收进，另外两边的开窗仍延伸到顶层。紫色竖幅上的字看不清，保留色块与笔画轮廓。
- [建筑师发表的剖面、航拍和设计说明](https://www.archiposition.com/items/20190905014221)与[东座外景](https://www.beyondvision.cn/show/958.html)帮助确定了正门木格栅、灰白外墙、挑窗、天井与平台关系。楼梯位置、折返方式、廊柱间距、部分天井尺寸及 C 座底层门位仍是推定。
- [下园球场](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70009398/imgs/mobile_f.jpg)和[侧面的灯杆](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70009398/imgs/mobile_r.jpg)确定红圈、绿色面层、蓝色篮架、并场缓冲带及投光灯。[涂辉龙楼立面](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70040609/imgs/mobile_l.jpg)和[科研楼 A 连桥](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70215343/imgs/mobile_u.jpg)确定北面棕色竖向格栅、门前楼名、天井横梁及排水槽的相对位置。咖啡店与木廊的衔接、通道背面和阶梯做了近似处理。
- [诚道楼玻璃转角](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70040608/imgs/mobile_l.jpg)、[启动区广场](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/70003414/imgs/mobile_b.jpg)和[从空中看楼顶](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540876/imgs/mobile_b.jpg)共同约束诚道楼。墙角、面宽和首层玻璃高度在三个方向上仍有偏差，未对单独的视角移动楼体。新增窗带、蓝色竖幅、玻璃横档及沿外墙下行的风管。

### 投影与步行复查

运行 `python3 -B tools/measure-shaw-court.py`。将四处全景统一投影到边长 512 像素的方图，东座、球场、连桥的 50 个取点中位偏差 3.1 像素，最大 11.4 像素。单独复查诚道楼的 8 个点，中位 23.2 像素，最大 41.5 像素。取点与建模共用照片，只反映图上对齐程度，不能换算成实地定位精度。

运行 `node tools/test-building-walk.cjs http://127.0.0.1:8764/ shawpatio shawpromenade tucafe shawball`，用鼠标和键盘逐段往返。四条路线共 110 段，约 727 米。另用 `node tools/test-guides.cjs` 测试正常、快走及帧间隔不规则三种情形。

本机 Apple M4 使用 Chrome 159，视口 1440 × 900，画布 1408 × 880。东座、篮球场、科研楼及周边共 28 个机位每处连续移动 3 秒，均记录到 180 次有效绘制。它不代表其他设备、后台负载或长时间游戏的最低帧率。

## A 座门厅

门左侧是黑白拼贴墙。楼梯的第一段在饮料机和闸机之间。接待台上方有一幅蓝绿色画作，另一侧是绿色高背椅、卷帘和玻璃门。在模型里，这道门通往一楼的活动室。

| [门厅与楼梯](https://rtpi-ltc.github.io/cuhksz-mountain/#shawfront/compare/0) | [活动室的侧门](https://rtpi-ltc.github.io/cuhksz-mountain/#sadesk/compare/1) |
| --- | --- |
| [![门厅与楼梯](../media/shaw-a-front.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawfront/compare/0) | [![活动室的侧门](../media/shaw-a-desk.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#sadesk/compare/1) |
| [黑白拼贴墙](https://rtpi-ltc.github.io/cuhksz-mountain/#shawphoto/compare/3) | [门外的 A 字](https://rtpi-ltc.github.io/cuhksz-mountain/#saletter/compare/2) |
| [![黑白拼贴墙](../media/shaw-a-photo.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawphoto/compare/3) | [![门外的 A 字](../media/shaw-a-letter.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#saletter/compare/2) |

## 活动室和共享空间

| 从架空层步行 | 辨认位置的细节 | 资料 |
| --- | --- | --- |
| [A101a 乐队排练室](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawband) | 插画墙、木门观察窗、鼓组和窗前背对房间的电钢琴 | 校方全景与书院照片 |
| [A101b 钢琴房](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawkeys) | 两台立式钢琴，其中一台从隔壁小门能看见 | 书院近照与隔壁全景，数量推定 |
| [A101c 音乐室](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawmusic) | 琴盖上有酒红色布，琴键露出，旁边有一张白椅 | 书院照片 |
| [A102 舞蹈室](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawdance) | 正面屏幕、两面镜墙、磨砂窗与红带、可移动把杆 | 校方全景与书院照片 |
| [A103 趣味活动室](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawgame) | 木色桌上足球、黑色手柄、蓝黄两队和磨砂玻璃 | 书院照片 |
| [A201 共享空间](https://rtpi-ltc.github.io/cuhksz-mountain/#saentrance/walk/shawstudy) | 两张黄沙发、印花靠垫、紫黄地毯和四只圆凳 | 书院照片 |

| [乐队排练室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawband/compare/0) | [舞蹈室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdance/compare/0) |
| --- | --- |
| [![乐队排练室](../media/shaw-a-band.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawband/compare/0) | [![舞蹈室](../media/shaw-a-dance.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawdance/compare/0) |
| [两扇木门](https://rtpi-ltc.github.io/cuhksz-mountain/#saleaves/compare/3) | [舞蹈室侧镜](https://rtpi-ltc.github.io/cuhksz-mountain/#samirror/compare/3) |
| [![两扇木门](../media/shaw-a-leaves.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#saleaves/compare/3) | [![舞蹈室侧镜](../media/shaw-a-mirror.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#samirror/compare/3) |

| [A101b 钢琴房](https://rtpi-ltc.github.io/cuhksz-mountain/#shawkeys/compare/0) | [A101c 音乐室](https://rtpi-ltc.github.io/cuhksz-mountain/#shawmusic/compare/0) |
| --- | --- |
| [![A101b 钢琴房](../media/shaw-a-keys.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawkeys/compare/0) | [![A101c 音乐室](../media/shaw-a-music.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawmusic/compare/0) |
| [A103 桌上足球](https://rtpi-ltc.github.io/cuhksz-mountain/#shawgame/compare/0) | [A201 黄沙发](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstudy/compare/0) |
| [![A103 桌上足球](../media/shaw-a-game.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawgame/compare/0) | [![A201 黄沙发](../media/shaw-a-study.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#shawstudy/compare/0) |

[书院功能房名录](https://shaw.cuhk.edu.cn/page/36)确认房号和名称。[迎新手册](https://shaw.cuhk.edu.cn/sites/shaw.prod.dpsite02.cuhk.edu.cn/files/2023-08/%E8%BF%8E%E6%96%B0%E6%89%8B%E5%86%8C2023%E6%9C%80%E7%BB%88%E7%89%88-%E5%B7%B2%E5%8E%8B%E7%BC%A9.pdf#page=9)和[书院宣传册](https://shaw.cuhk.edu.cn/sites/default/files/2025-07/%E9%80%B8%E5%A4%AB%E4%B9%A6%E9%99%A2%E5%AE%A3%E4%BC%A0%E5%86%8C2025_compressed.pdf#page=8)也能看到门厅和活动室。校方没有在这些资料中给出完整的 A 座室内平面。走廊的转角和长度、房间相邻次序、A101a 后门连向 A101b、楼梯上段和二楼阅读区是推定。墙上拼贴、插画和织物花纹是重新绘制的简化图案。

## A 座对照和通行测试

`python3 tools/measure-shaw-east.py` 从模型源码读取建筑变换、门框、墙面、家具和相机，在门厅、舞蹈室、排练室三组全景上复投 66 个可辨认的位置。折算到边长 512 像素的方图，中位误差为 3.2 像素，最大为 11.5 像素。尺寸与相机位置是一起估算的，这组数值只能描述对应画面的贴合程度。没有用这些点推断整座楼的位置精度。

本地服务启动后运行以下测试。脚本沿地面和台阶移动角色，检查门口、玻璃门、内梯和转角，并按原路返回。乐队路线还会穿过后面的小门。

```sh
node tools/test-building-walk.cjs http://127.0.0.1:8764/ shawstudy shawdance shawband shawkeys shawmusic shawgame
```

## B 座二楼

[从楼下架空层到逸帆风顺两间餐厅](dining.md#从逸夫-b-座走到食堂)。

## A 座测试环境

在 Apple M4 上以 Chrome 159、Metal、1408 × 880 画面测试首页、东座外观和 A 座的 22 个移动视角。每个视角连续采样约 3 秒，平均帧率在 59.67 到 60 之间。这个结果只覆盖所列路线和设备。

```sh
node tools/benchmark.cjs http://127.0.0.1:8764/ 2 home shaweast saentrance shawfront shawphoto sadesk saletter sadoor sahallway shawband sadrums sacurtain sapiano saleaves shawkeys shawmusic shawdance saglass sabar samirror shawgame saland sa201 shawstudy
```
