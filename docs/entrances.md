# 从山坡走到门廊

## 齐贤楼

| [池边看入口](https://rtpi-ltc.github.io/cuhksz-mountain/#qixian) | [从下坡侧看屋顶](https://rtpi-ltc.github.io/cuhksz-mountain/#qixianroof) |
|---|---|
| ![红灯笼和水池的模型画面](../media/qi-xian.jpg) | ![圆洞和两排屋面梁的模型画面](../media/qi-xian-roof.jpg) |

[校方的驻校艺术家活动页](https://www.cuhk.edu.cn/zh-hans/event/5526)有一张[标作齐贤楼入口的照片](https://www.cuhk.edu.cn/sites/default/files/inline-images/%E6%A5%BC.png)。可对照白色薄挑檐、檐底筒灯、红灯笼、右手的楼牌、深色长条石板、矮篱、卵石池岸和[方亭](https://rtpi-ltc.github.io/cuhksz-mountain/#qixianpond)。在池边按 V 可沿小径走向门廊，或绕到亭子背面走上亭台。

[官方全景的启动区航拍](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540877/imgs/mobile_f.jpg)中，山坡上能看见六排深绿色窗、两片白色竖墙、中部百叶和分层屋面。按这个窗带节奏重做了立面。圆洞在高出两翼的屋面板上，孔下能看到较低一层楼板。树冠挡住了水池，所以门廊朝向是根据下坡侧窗带和可用平地推断的。照片不能确定池岸线、楼牌小字、房间数量、亭子尺寸及建筑精确标高，楼内未开放。

## 校园里的其他入口

[校方命名公告](https://www.cuhk.edu.cn/zh-hans/article/9570)说明实验楼 A 是李贤义楼。[楼侧的入口](https://rtpi-ltc.github.io/cuhksz-mountain/#leeyard)按斜坡和架空柱网估放，门前先留平台，排水沟外再顺坡接到林下路。祥波书院、逸夫书院、知新楼和体育馆也调整了门前地面与柱子的位置。模型只在已建室内的入口提供穿行。

## 怎样检查

在仓库根目录启动预览后运行以下脚本。均可将站点根网址作为第一个参数。

- [test-paving.cjs](../tools/test-paving.cjs) 在每道门前沿宽度取五列，分别检查离门 0.42、0.82、1.28、1.74 米的落脚面。没有叠加铺路时再检查地表颜色。绿色是复查线索，不能据此断定现场路面材料。
- [test-glazing.cjs](../tools/test-glazing.cjs) 复查玻璃的重合区域。门框、招牌和空调百叶用各自的开口裁切玻璃与立挺。局部遮阳板允许覆盖一部分窗面。
- [test-signs.cjs](../tools/test-signs.cjs) 沿门面法线检查门框外的障碍，同时检查招牌正反面及遮挡。
- [test-paths.cjs](../tools/test-paths.cjs) 使用游戏相同的落脚与碰撞计算，双向检查山路、门廊、楼梯及室内通道。通过测试只说明模型内能走通。原始参考照由各网站提供，仓库里的截图来自模型。
