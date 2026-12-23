# 学勤书院实景比对

模型以 [OpenStreetMap 的上园轮廓](https://www.openstreetmap.org/way/544063816)为底图，结合书院公开照片还原空间关系。照片来自不同年份，活动布置、楹联、植被与路牌都可能变化。模型没有经过现场测量。

## 照片里能看到什么

- **入口**　从门外面向书院，[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)中，蓝色指路牌位于白色牌坊右前方，立柱顶端有窗形标识。书院也在[参访记录](https://diligentia.cuhk.edu.cn/article/878)中提到这块“通往世界的窗”路牌。
- **主院**　红砖铺地间有浅灰条带。A 座转角可见白柱、退入柱后的玻璃门厅和灰色台阶。大树长在低绿篱围出的树池内。对面宿舍楼的开口里能看到多层连桥。[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)与[2020 年迎新照片](https://diligentia.cuhk.edu.cn/article/502)提供了不同角度的视图。
- **侧院**　高柱支撑着一片带绿植和栏杆的平台，下方可通行。平台另一侧有方形水池、喷泉、草坪和通往楼外的穿堂。[书院环境图集](https://diligentia.cuhk.edu.cn/page/254)可核对这些细节。[下沉广场的活动照片](https://diligentia.cuhk.edu.cn/article/1082)可见阶梯坐席，单凭这些照片无法确定它与主院的高差和连接位置。

## 书院站一侧的取餐路线

- 从[学勤牌坊](https://rtpi-ltc.github.io/cuhksz-mountain/#gate)走进主院，面向 B 栋从[右侧电梯](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiafood)下到下首层。麦当劳和乐凯撒共用[下层公共空间](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentialg)，出梯后去各自的柜台。
- 从[上园收发室](https://rtpi-ltc.github.io/cuhksz-mountain/#parcel)旁边的柜机过路，经车位和 C 栋之间的[通道](https://rtpi-ltc.github.io/cuhksz-mountain/#tealane)到[太清](https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiatea)。临通道的门可以直接走进店内，穿过座位区再抵达取餐台。
- 从书院站往厚含走，先到[负三楼电梯厅](https://rtpi-ltc.github.io/cuhksz-mountain/#minervalift)。去东南西北风需要上到[负一楼](https://rtpi-ltc.github.io/cuhksz-mountain/#minervab1)，走过下沉广场。三个入口及楼层的公开资料与估算范围见[餐厅说明](dining.md)。

## 模型如何补足缺失信息

[入口](../src/diligentia.js)以牌坊中心为局部原点，面向书院时右侧为 `u` 正方向，门外为 `v` 正方向。[中庭](../src/yard.js)把顶部花园下的开敞空间与门边有窗的房间分开建模。[OSM 轮廓 1204078533](https://www.openstreetmap.org/way/1204078533)未标明开口范围，模型中的分界、净高、柱距和各处地面标高均为估算。树池、长凳和喷头的数量与位置也经过简化。

[路牌](../src/sign.js)采用重新绘制的图案。北京、纽约、香港等牌面使用照片中可辨认的数字。部分城市和箭头朝向依据有限视角补绘，代码中调用 `estimate` 的距离取书院附近到城市中心的球面直线距离，可能与原牌不同。

## 还需要哪些现场资料

最有帮助的是带日期和拍摄方向的连续照片，覆盖牌坊至主院、柱廊至喷泉、主院至下沉广场三段路线。路牌正反面特写可校订地名与里程。若能提供柱间距、台阶级数或铺砖尺寸中的任意一项，也能帮助校正比例。
