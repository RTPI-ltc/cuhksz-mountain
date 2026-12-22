# 神仙岭下 · 香港中文大学（深圳）3D 校园漫游

[玩《山间速递》](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html) · [进入校园](https://rtpi-ltc.github.io/cuhksz-mountain/) · [观看 36 秒宣传片](https://rtpi-ltc.github.io/cuhksz-mountain/media/shenxian.mp4) · [下载三维模型 GLB](https://rtpi-ltc.github.io/cuhksz-mountain/media/cuhksz.glb)

[![从下园望向上园和神仙岭](media/cover.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/)

从下园的田径场出发，经钟楼、大学图书馆和神仙湖，沿山谷来到上园。点击地标就能切换视角，按住鼠标左键旋转、右键平移、滚轮缩放。触屏支持单指旋转和双指平移缩放。方向键左右环绕，`Home` 回全景。非官方作品，欢迎对照校园实景提出修正。

## 山间速递 · 校园外卖模拟器

[![从逸夫书院旁接单](media/delivery.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html)

接一单，骑到餐车取餐，把饭送进取餐柜。按住 W 或 ↑ 加速，A、D 或左右键控制横向位置，S、↓ 或空格刹车。到站按 E 取餐或确认送达。按 P 或 Esc 暂停。手机可双指同时按方向和加速，点击按钮完成交接。

| 订单 | 取餐到交付的路程 | 时限 | 基础配送费 |
| --- | ---: | ---: | ---: |
| [照烧鸡腿饭 → 大学图书馆](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-1) | 266 m | 50 秒 | ¥8 |
| [芋泥鲜奶茶 → 逸夫书院](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-2) | 396 m | 72 秒 | ¥12 |
| [山笋牛肉面 → 学勤书院](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-3) | 1,403 m | 160 秒 | ¥26 |

- 接单时开始计时，取餐前还有约 23 米准备路段。沿途每枚金币增加 ¥0.20 小费，撞上路障会降低餐品完好度和基础配送费。超时或餐品洒完即失败。
- 准时送达获得一星。完好度至少 75% 再得一星。完好度至少 94%、时间剩余至少 15% 且收集至少 4 枚金币可获第三星。结算后可复制成绩和同一关的挑战链接。最高成绩仅保存在当前浏览器，无账号或远程排行榜。
- 三条单人线路取自同一份校园道路数据。游戏对弯道、道路宽度及坡面做了调整，采用辅助转弯、进站制动和手动横向控制。取餐车、柜机、订单、障碍和报酬均为虚构。请勿作为现实送餐或通行指引。
- 路线与地表见 [courses.js](src/courses.js) 和 [track.js](src/track.js)，骑行与结算见 [ride.js](src/ride.js)。[电动车与骑手](src/rider.js)和[餐车与柜机](src/stalls.js)在游戏页面独立生成，校园下载版 GLB 不含这些道具。可在 Node.js 22.7+ 运行 `node tools/test-delivery.mjs`，覆盖三条路线的三星通关、超时、餐品损失和重置。
- 在静态服务器上打开 [本地游戏](http://127.0.0.1:8764/delivery.html)。加上 `?benchmark` 可在开发者工具中读取 `window.bench.draws` 的渲染调用累计值。接单界面以约 30 帧刷新，行驶期间以 60 帧为目标。

## 从学勤书院门口走进去

| [① 学勤牌坊](https://rtpi-ltc.github.io/cuhksz-mountain/#gate) | [② 通往世界的窗](https://rtpi-ltc.github.io/cuhksz-mountain/#sign) |
| --- | --- |
| [![白色牌坊和楹联](media/diligentia.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#gate) | [![世界里程牌](media/sign.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#sign) |
| [③ 中庭、A 座与 B 座连桥](https://rtpi-ltc.github.io/cuhksz-mountain/#court) | [④ C 座喷泉庭院](https://rtpi-ltc.github.io/cuhksz-mountain/#garden) |
| [![学勤主院](media/court.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#court) | [![喷泉侧院](media/garden.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#garden) |

[书院公开照片](https://diligentia.cuhk.edu.cn/page/254)显示，白色牌坊右前方立着蓝色里程牌。主院的红砖铺地有浅灰分隔带，侧院藏在高柱平台背后。照片跨越不同年份，入口采用一组周年楹联。伦敦、巴黎等里程按大圆距离估算。详见[实景比对记录与待核对处](docs/diligentia.md)。

## 还原范围和误差

- [山体全貌](https://rtpi-ltc.github.io/cuhksz-mountain/#mountain)覆盖约 6.17 × 6.64 公里。取 Copernicus GLO-30 地表高程的 217 × 217 个样本，在校园附近加密网格，整平主要建筑基底、湖面及部分步道。高程包含植被和建筑影响，插值不增加测量精度。树木按地表和道路分布生成。
- [地理数据](data/CAMPUS-DATA.md)含校内 99 个基础体块，包含分翼和连廊。其中 16 个有地图高度、36 个按楼层换算、47 个估高。建模时又按照片拆分部分楼体、打开穿堂、补平台和门厅。建筑内部及施工中的未来状态未完整建模。
- 建筑配色和立面参考[一期设计](https://www.gooood.cn/chinese-university-of-hong-kong-shenzhen-china-by-rocco-design-architects.htm)、[二期设计](https://www.gooood.cn/the-chinese-university-of-hong-kong-shenzhen-phase-ii-by-wang-weijen-architecture.htm)、[大学图书馆](https://www.gooood.cn/chinese-university-of-hong-kong-sz-library-by-wang-weijen-architecture.htm)、[学生中心](https://www.gooood.cn/student-center-chinese-university-of-hong-kong-shenzhen-campus-by-wang-weijen-architecture.htm)、[逸夫书院](https://www.archiposition.com/items/20190905014221)、[思廷书院](https://muse.cuhk.edu.cn/page/76)、[祥波书院](https://harmonia.cuhk.edu.cn/page/25)及[音乐学院](https://www.cuhk.edu.cn/zh-hans/article/15580)。色值受拍摄光线、显示器和浏览器渲染影响。
- 本地坐标单位为米。原点为东经 114.203°、北纬 22.6915°，X 向东、Y 向上、Z 向南。模型用于视觉漫游，不适用于导航或工程测量。GLB 为通用网格，简化了树冠，天空、雾和交互控件由网页生成。

## 宣传片

制作时参考了哔哩哔哩上的[校园三维重建](https://www.bilibili.com/video/BV1kyTizCEXX/)、[济南城市重建](https://www.bilibili.com/video/BV1YE2LBEEfe/)和[南京城市重建](https://www.bilibili.com/video/BV1K2HJzuEz5/)。这些案例提供了剪辑思路，播放量受发布时间、受众和平台分发影响，无法由此判断唯一最受欢迎的拍法。

影片开头直接给出可辨认的校园全景。中段用钟楼、图书馆和湖坝建立方位，第 24 秒从山间俯瞰切到路牌、牌坊、主院，再拉回山脊，片尾给出可操作的网页地址。可用分享标题 **我把港中大（深圳）和整座山装进了浏览器**。

全部 3D 镜头从本站模型渲染。原创器乐配乐《湖畔拾级》由 [Python 脚本](tools/score.py)合成。成片为 1920 × 1080、30 fps、H.264、AAC 立体声。网页使用 Three.js 与 WebGL 2，支持独立交互，静止时停止重绘。树木按距离切换精度，帧率偏低时下调画布分辨率。页面不需要预先下载 GLB 或影片。

## 本地运行与复现

在仓库根目录启动静态服务器，无需打包。

```sh
python3 -m http.server 8764 --bind 127.0.0.1
```

打开 [本地校园](http://127.0.0.1:8764/)。如需重导出，保持服务器运行，在另一终端准备 Node.js、Google Chrome、FFmpeg 和 Python 环境。

```sh
npm install --no-save playwright@1.56.1
python3 -m pip install numpy scipy Pillow
python3 tools/score.py score.wav
node tools/render.cjs preview '[1,8,17,24.8,26.5,28.5,34]'
node tools/render.cjs model campus.glb
node tools/render.cjs movie campus.mp4 score.wav
node tools/benchmark.cjs
```

- 如需重建地表，运行 `python3 tools/landscape.py`。原始裁切高程已包含在仓库中，可选运行 `python3 tools/make_terrain.py --out data/terrain.json` 重新下载、验证并裁切源数据，再运行地表脚本。
- 视角和剪辑点分别见 [views.js](src/views.js) 和 [film.js](src/film.js)。字牌及字幕使用系统字体，跨平台字形会有差异。
- GitHub Pages 直接发布 `main` 分支根目录。自建站点时需修改站点分享链接、仓库链接和片尾地址后重新渲染。
- 贡献实景修正时，请给出地点、拍摄朝向、大致日期和可公开使用的来源，尽量避免包含可识别个人的照片。

## 开源协议与署名

原创代码采用 [MIT](LICENSE)。原创模型美术、渲染图、影片与音乐部分采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。请保留[第三方许可及署名](NOTICE.md)。

地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，遵循 ODbL 1.0。Terrain produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA. All rights reserved. 依法或受委托负责哥白尼计划的各机构，对 Copernicus WorldDEM-30 的任何使用均不承担责任。
