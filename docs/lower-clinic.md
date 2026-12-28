# 张灵斌楼下首层

从社康站门前到全家，沿路能看见两座不同的楼梯。社康站这边的长外梯沿楼身直上，靠全家那边的楼梯在半层转向。有一条[从全家上楼、沿一楼回到社康站的路线](https://rtpi-ltc.github.io/cuhksz-mountain/#familymart/walk/lcpatio)，也可以从全家门口直接进店。地图中的骑手全程走楼梯和过道。

## 门口如何辨认

| [社康站门头](https://rtpi-ltc.github.io/cuhksz-mountain/#lcpatio/compare/0) | [全家的蓝绿店招](https://rtpi-ltc.github.io/cuhksz-mountain/#fmseats/compare/1) |
| --- | --- |
| ![隔着车道看外梯与紫色招牌](../media/lower-lcpatio.jpg) | ![靠玻璃窗摆放的桌椅和柱边电动车](../media/lower-fmseats.jpg) |

校方的[医疗服务页](https://www.cuhk.edu.cn/zh-hans/page/486)和[商业设施页](https://www.cuhk.edu.cn/zh-hans/page/14377)分别列明下园社康站、全家便利店和内山书店位于张灵斌楼下首层。窗框、招牌、设备、停车位和花箱以校方拍摄全景时的外观为参照。商户招贴和设备屏幕为重新绘制的示意内容。

## 走进社康站

| [登记窗与药房](https://rtpi-ltc.github.io/cuhksz-mountain/#lgdesk/compare/0) | [自助机与测量区](https://rtpi-ltc.github.io/cuhksz-mountain/#lgmeasure/compare/1) |
| --- | --- |
| ![登记收费台玻璃与药房空调](../media/lower-lgdesk.jpg) | ![自助设备、黑屏、身高秤和蓝凳](../media/lower-lgmeasure.jpg) |
| [从大厅回望入口](https://rtpi-ltc.github.io/cuhksz-mountain/#lgclock/compare/2) | [沿候诊沙发望向侧门](https://rtpi-ltc.github.io/cuhksz-mountain/#lgwait/compare/3) |
| ![玻璃门边的挂钟与消防柜](../media/lower-lgclock.jpg) | ![斜玻璃门和候诊座椅](../media/lower-lgwait.jpg) |

- 从两盆苏铁之间横过车道，经右边的玻璃门去[登记台](https://rtpi-ltc.github.io/cuhksz-mountain/#lcpatio/walk/lgdesk)。转身时，挂钟下方是消防柜。
- 自助机在大厅右边，面向登记窗向右可进[诊室走廊](https://rtpi-ltc.github.io/cuhksz-mountain/#lcpatio/walk/lghall)。走廊深度和远端门位按可见部分估算。诊室内部没有全景依据，模型保留了公共通道。
- 在候诊座椅和药房窗口之间走到斜玻璃门，经停车区[从外梯回到一楼](https://rtpi-ltc.github.io/cuhksz-mountain/#lcpatio/walk/lgdown)。玻璃门开合、车位顺序和门外通道的接法为推定。

## 沿外廊去全家

| [便利店入口](https://rtpi-ltc.github.io/cuhksz-mountain/#familymart/compare/0) | [楼梯与车位](https://rtpi-ltc.github.io/cuhksz-mountain/#fmcorner/compare/3) |
| --- | --- |
| ![双扇玻璃门、门垫和菜单架](../media/lower-familymart.jpg) | ![左侧立牌与右侧的转角梯](../media/lower-fmcorner.jpg) |
| [从全家看服务庭院](https://rtpi-ltc.github.io/cuhksz-mountain/#fmlab/compare/2) | [进店取便当](https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-25/inside) |
| ![接驳车和带红篷的两扇门](../media/lower-fmlab.jpg) | ![深处货架与取餐柜台](../media/lower-fmbento.jpg) |

从社康站可以[步行进全家取便当](https://rtpi-ltc.github.io/cuhksz-mountain/#lcpatio/walk/fmbento)。玻璃门外有两张斜面菜单架。过门后沿第一排货架左边走到底，再向右转。全景只展示了部分店内空间，后部的货架间距和取餐台为游戏布置。

走向书店一侧时，先经过柱边蓝牌，再绕到[转角梯的起点](https://rtpi-ltc.github.io/cuhksz-mountain/#familymart/walk/lgstairs)。第一段通向半层，转弯后继续上楼。楼板开口、上段长度、上层通廊和两端的接续均按模型楼高估算。

## 复核方法

全景原图留在学校网站。下表链接到校方发布的三处方形画面。使用场景内的对照按钮可切换六个方向。

| 机位 | 校方全景 | 校正依据 |
| --- | --- | --- |
| 136 | [登记台](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486943/imgs/mobile_f.jpg) | 同一个视点看四面墙、地面、灯盘和门窗 |
| 137 | [社康站门口](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486944/imgs/mobile_f.jpg) | 与室内共用的门洞、外梯平台、上层窄窗和井盖 |
| 138 | [全家外梯](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/82486942/imgs/mobile_l.jpg) | 门框、门垫、招牌拼缝、柱网及梯段折点 |

运行 `python3 -B tools/measure-clinic.py` 可以从源码读出位置、镜头和楼层参考面，再投影到边长 512 像素的方形画面。所选 96 个点的偏差中位数为 2.5 像素，最大值为 6.9 像素。部分点也参与了相机定位。结果只衡量画面对齐，无法据此判断所有建筑的实地尺寸。

启动本地预览后，以下命令可用 Chrome 沿六条路线实走往返。测试覆盖 170 个路段和两座外梯。另用 `node tools/test-swing.cjs` 沿入口中心线检查门扇、玻璃与碰撞体。

```sh
node tools/test-building-walk.cjs http://127.0.0.1:8764/ lgdesk lghall lgdown fmbento lgstairs lcpatio
```
