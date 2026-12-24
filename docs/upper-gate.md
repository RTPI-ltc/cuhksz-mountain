# 从书院站下坡到上园北门

从[书院站](https://rtpi-ltc.github.io/cuhksz-mountain/#stationwind)出发，过街走到[上园快递点](https://rtpi-ltc.github.io/cuhksz-mountain/#parcelroad)一侧，沿人行道继续下坡。经过[网球场和篮球场](https://rtpi-ltc.github.io/cuhksz-mountain/#mailcourts)，走到门柱和岗亭之间，就能看到[黄色外卖柜](https://rtpi-ltc.github.io/cuhksz-mountain/#northlockers)。去[厚含 B3](https://rtpi-ltc.github.io/cuhksz-mountain/#minervalift)则需再过一次街。[厚含的两条电梯路线](minerva.md)另有说明。

| [从厚含看北门](https://rtpi-ltc.github.io/cuhksz-mountain/#minervaoverlook) | [两处球场](https://rtpi-ltc.github.io/cuhksz-mountain/#mailcourts) |
| --- | --- |
| [![从厚含看北门](../media/minerva-overlook.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#minervaoverlook) | [![两处球场](../media/mail-courts.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#mailcourts) |

## 快递和外卖在两处

[厚含生活指南](https://minerva.cuhk.edu.cn/page/81)介绍了从书院南侧下坡到上园北门的走法，也说明校外外卖送至北门外卖柜，学生自行取餐。[学生事务处《2023 新生手册》第 28 页](https://osa.cuhk.edu.cn/sites/osa/files/attachments/2023-09/2023%E6%96%B0%E7%94%9F%E6%89%8B%E5%86%8C%E4%B8%AD%E6%96%87%E7%89%8828M%281%29%281%29-Jimmy.pdf#page=28)列出了上园北门的美团智能外卖柜。校方资料对应各自的发布年份，柜机数量和品牌可能有变化。

| [北门外卖柜](https://rtpi-ltc.github.io/cuhksz-mountain/#northlockers) | [中间岗亭](https://rtpi-ltc.github.io/cuhksz-mountain/#gatebooth) |
| --- | --- |
| [![北门外卖柜](../media/north-cabinets.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#northlockers) | [![中间岗亭](../media/north-booth.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#gatebooth) |

## 按实景逐面检查

打开[门楼对照](https://rtpi-ltc.github.io/cuhksz-mountain/#uppergate/compare/0)可以切换模型和校方原图。以下外部链接只用于核对，仓库内的图片由模型渲染生成。

| 校方全景 | 识别依据 |
| --- | --- |
| [从街外看门楼](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69983711/imgs/mobile_f.jpg)、[右侧校名石](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69983711/imgs/mobile_r.jpg) | 四根石柱、门楣题字、左侧黄柜、中央岗亭、校名石和两轮车停放带 |
| [街口花岛](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69983711/imgs/mobile_b.jpg)、[厚含方向的下坡路](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/69984771/imgs/mobile_r.jpg) | 两侧斑马线、坡脚、路缘和墙体 |
| [书院上空](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540878/imgs/mobile_l.jpg)、[北门上空](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_r.jpg)、[俯瞰球场和过街线](https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/92540879/imgs/mobile_d.jpg) | 门楼宽高、球场位置、厚含楼翼退台和临街露台 |

| [门楣题字](https://rtpi-ltc.github.io/cuhksz-mountain/#gateincised) | [北门校名石](https://rtpi-ltc.github.io/cuhksz-mountain/#gatestone) |
| --- | --- |
| [![门楣题字](../media/north-lintel.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#gateincised) | [![北门校名石](../media/north-tablet.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#gatestone) |

| [厚含临街楼翼](https://rtpi-ltc.github.io/cuhksz-mountain/#minervawing) | [花岛旁的过街线](https://rtpi-ltc.github.io/cuhksz-mountain/#gatezebra) |
| --- | --- |
| [![厚含临街楼翼](../media/minerva-wing.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#minervawing) | [![花岛旁的过街线](../media/north-crossing.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#gatezebra) |

## 怎么估计坡度和门楼尺寸

在两个航拍全景中选取相同点，按相机姿态把两条视线投到空间，取最近点对的中点。用思廷的楼体校准尺度。被遮挡的柱脚会造成较大误差，两条视线相距超过 0.65 米的点不参与尺寸估计。内柱距中心线约 4.6 米，外柱约 9 米。北门路面比厚含 B3 入口低约 11 米。模型按这个高差衔接路面、球场、挡墙和露台。

在仓库根目录运行 `python3 -B tools/measure-upper-gate.py`，需要 NumPy。脚本从拟合后的相机参数开始，打印交会误差和街景对照结果。将街景每面缩至 580 × 580 像素后，18 处标志点的投影偏差中位数为 3.0 像素，最大 9.8 像素。选点参与过校准，这组数值只用于检查画面对齐。

坡面曲率、路缘、柜门分格、岗亭背面、停车数量及局部栏杆为估计。门楣文字按图形描摹，柜体装饰另绘。这里的尺寸和步行距离均不适合工程测量或实地导航。
