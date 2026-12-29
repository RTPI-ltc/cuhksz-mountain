# 从行政楼西翼上二楼

[从柱廊进门，跟走到 W201](https://rtpi-ltc.github.io/cuhksz-mountain/#adapproach/walk/ad201) · [在第二排打开全景](https://rtpi-ltc.github.io/cuhksz-mountain/#ad201/compare/0)

[![行政楼大厅的玻璃扶手、树池和三段楼梯](../media/w-adstairs.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#adstairs/compare/1)

在正门前停下，先看两根深色柱子之间的空隙。穿过玻璃门，[转身看向中央大道](https://rtpi-ltc.github.io/cuhksz-mountain/#adexit/compare/0)，还能看到对面的橙色教学楼。此时左手边是[接待台](https://rtpi-ltc.github.io/cuhksz-mountain/#addesk/compare/3)，右手边是楼梯。大厅尽头[四块牌匾](https://rtpi-ltc.github.io/cuhksz-mountain/#adlobby/compare/2)从右往左读作博文約禮。地砖缝、倒影和灯槽的位置可以在[脚下](https://rtpi-ltc.github.io/cuhksz-mountain/#adfloor/compare/5)和[头顶](https://rtpi-ltc.github.io/cuhksz-mountain/#adlight/compare/4)的对照中核查。

走上[第一处平台](https://rtpi-ltc.github.io/cuhksz-mountain/#adturn)再右转。短梯之间有一处平台，能隔着玻璃扶手俯看树池。到达[二楼](https://rtpi-ltc.github.io/cuhksz-mountain/#adupper)后，从双扇木门进会议室，沿桌边绕行到压着黄铜色边条的中央台阶。登上[最后一排](https://rtpi-ltc.github.io/cuhksz-mountain/#ad201/walk/ad201back)前，可以回头找三扇卷帘窄窗和上下叠放的两台投影机。

[![W201 的两圈圆桌与弧形座席](../media/w-ad201.jpg)](https://rtpi-ltc.github.io/cuhksz-mountain/#ad201/compare/0)

## 可以核对到哪一步

| 位置 | 可见依据 | 仍待核实 |
| --- | --- | --- |
| 西翼入口 | [中央大道](https://rtpi-ltc.github.io/cuhksz-mountain/#basketfront/compare/0)和[门厅](https://rtpi-ltc.github.io/cuhksz-mountain/#adexit/compare/0)双向箭头、教学楼外墙和侧窗对面的东翼 | 校方全景只写“行政楼大厅”。西翼归属、入口坐标和门外柱距据此推断。 |
| 楼梯与回廊 | [大厅楼梯](https://rtpi-ltc.github.io/cuhksz-mountain/#adstairs/compare/1)可见第一段、转向、第二个平台和高窗 | 每段级数、二楼回廊、侧门外通向连桥的平台路径为模拟连接。 |
| 冼为坚国际会议中心 | [医学院会场登记页](https://med.cuhk.edu.cn/en/joint-med-symposium/register)确认行政楼西翼 201。[全景](https://rtpi-ltc.github.io/cuhksz-mountain/#ad201/compare/0)可见两圈桌子、前墙两道门、弧形座席、观察窗、窄窗和吊顶。 | 房间朝向按外墙窗槽间距推定。座位总数、门宽、房间进深与观察室内部均无竣工图确认。 |
| 配色与细部 | 参考木墙、浅黄色石材、门头、题字、盆景和灯具的相对位置。 | 木纹、书法、图案和盾徽为重新制作的近似表达。模拟场景不表示真实通行权限。 |

## 复查

在仓库根目录运行 `python3 -B tools/measure-admin.py`。脚本从几何参数、全景相机和手动选取的像素点复算 74 处投影。每面按 339 至 512 像素的边长标记。误差描述的是已选特征的画面对齐程度，无法通过单个全景确定房间的绝对尺度。

`node tools/test-building-walk.cjs http://127.0.0.1:8764/ adlobby addesk admotto adupper ad201 ad201round ad201entry ad201back adlink` 检查九条路线的双向实走。正门、木门、回廊侧门都使用连续场景。
