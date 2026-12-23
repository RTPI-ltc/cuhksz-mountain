# 龙岗校园场景数据

`campus.geojson` 采用 WGS84，经度在前，纬度在后。该文件为独立的开放数据库，按 [Open Data Commons Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。地理底图及要素来自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。项目代码的许可证不替代数据库的许可证。

## 数据来源

从 [OpenStreetMap](https://www.openstreetmap.org/#map=16/22.69100/114.20230) 公共 API 读取地图要素，按对象类型与编号去重，保留建筑、地表道路、水体、运动场及相关地标。原始记录中的编辑者资料不进入场景。三处校区轮廓由[下园](https://www.openstreetmap.org/way/533650675)、[上园](https://www.openstreetmap.org/way/544063816)、[音乐学院](https://www.openstreetmap.org/way/1551687669)提供，神仙湖采用[神仙岭水库](https://www.openstreetmap.org/way/51194164)的外轮廓。道路按场景范围裁切，同一条道路可能包含多段。

学校和设计单位公开材料用于核对名称、区域、用途及空间关系。未将参考图像打包。

- [学校校园地图](https://www.cuhk.edu.cn/zh-hans/page/4908)及[招生办公室校园说明](https://admissions.cuhk.edu.cn/node/909)用于核对校区功能、门名和书院名称。
- [道扬书院宿舍说明](https://ling.cuhk.edu.cn/page/29)用于核对三座宿舍的布局。根据公共建筑底座估算分翼，不区分具体房号或内部空间。
- [王维仁建筑设计研究室的校园二期介绍](https://www.archiposition.com/items/f3e75b3c9e)用于核对科研楼高低双翼、连廊、会议楼、图书馆及水庭的空间关系。
- [医学院项目招标范围](https://med.cuhk.edu.cn/article/666)和[医学院建设进度](https://med.cuhk.edu.cn/page/999)用于确认神仙湖南北岸建设中的校区。两个范围面只用于示意，未将效果图作为已建成建筑。

## 数据解读

- `kind` 为要素类别。本版包含校内 99 个建筑体块和 111 个周边体块（含 50 个按 OSM 楼层或高度属性绘制的远景体块，标为 `background`），另外包含 495 段道路、34 个运动场、33 处地标、17 处绿地和铺地、6 处水面、3 个校区轮廓和 2 片在建区域。体块包含裙楼、连廊和分翼，同一栋建筑可能有多个体块。
- `osmId` 默认表示 OSM way，节点另带 `osmType: "node"`。补画几何以 `geometrySource: "estimate"` 标记，引用 OSM 底座的补画体块保留底座编号，其余补画几何的编号为空。
- `zone` 使用 `upper`、`lower`、`music`、`context` 和 `fairy`。区域一般按要素中心落点划分，`context` 也包含未处于三条校园边界之内的山峰和神仙湖。
- `height` 和 `minHeight` 分别表示屋顶和架空底面相对于地面的米数。校内体块中，16 个使用 OSM 高度属性，36 个按 OSM 层数换算，47 个按建筑用途或形态估算，以 `heightSource` 的 `osm`、`levels`、`estimate` 区分。住宅楼的典型层高取 3.15 米，多数公共建筑取 3.8 米。道路宽度和部分连廊底标高也为近似值。
- 适用范围为校园景观展示。公开地图的外轮廓、建筑细部及施工进度会有缺漏或滞后，不可用于工程、权属认定或导航。
