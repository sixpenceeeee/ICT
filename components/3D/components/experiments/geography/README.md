# 地理 3D 实验组件（15 项）

## 职责

汇总 地理学科全部 **15 项** 已按单实验粒度抽离的三维交互组件。

## 内容

| sceneId | 实验名称 | 学段 | 主要复用器材 |
|---|---|---|---|
| `geo-contours` | [等高线地形与剖面](geo-contours/README.md) | 初中 | LabelBadge、Polyline3D、TerrainBlock、ContourTopographyModel |
| `geo-rotation` | [地球自转与昼夜交替](geo-rotation/README.md) | 初中 | LabelBadge、ArrowVector、EarthGlobe、GraticuleGlobe |
| `geo-seasons` | [地球公转与四季](geo-seasons/README.md) | 初中 | LabelBadge、ArrowVector、EarthGlobe、SunSphere |
| `geo-graticule` | [地球仪与经纬网定位](geo-graticule/README.md) | 初中 | LabelBadge、ArrowVector、EarthGlobe、GraticuleGlobe |
| `geo-plates` | [板块边界与火山、地震带](geo-plates/README.md) | 初中 | LabelBadge、ArrowVector、TerrainBlock、PlateTectonicsModel |
| `geo-erosion` | [植被覆盖与水土流失](geo-erosion/README.md) | 初中 | LabelBadge、CylinderRod、TerrainBlock |
| `geo-ocean` | [从大陆架到深海：海底地形](geo-ocean/README.md) | 初中 | LabelBadge、Polyline3D、TerrainBlock |
| `geo-fronts` | [冷锋与暖锋](geo-fronts/README.md) | 高中 | LabelBadge、ArrowVector、Polyline3D、TerrainBlock |
| `geo-breezes` | [热力环流与海陆风](geo-breezes/README.md) | 高中 | LabelBadge、ArrowVector、Polyline3D、WindFlowArrows |
| `geo-folds-faults` | [褶皱与断层](geo-folds-faults/README.md) | 高中 | LabelBadge、ArrowVector、Polyline3D、TerrainBlock |
| `geo-global-circulation` | [三圈环流与气压带、风带](geo-global-circulation/README.md) | 高中 | LabelBadge、Polyline3D、WindFlowArrows |
| `geo-alluvial-fan` | [冲积扇形成](geo-alluvial-fan/README.md) | 高中 | LabelBadge、Polyline3D、TerrainBlock、LandformTerrainMesh |
| `geo-groundwater` | [水循环与地下水](geo-groundwater/README.md) | 高中 | LabelBadge、Polyline3D、TerrainBlock、LandformTerrainMesh |
| `geo-ocean-currents` | [洋流成因](geo-ocean-currents/README.md) | 高中 | LabelBadge、ArrowVector、Polyline3D、WindFlowArrows |
| `geo-moon-phases` | [月相观测](geo-moon-phases/README.md) | 高中 | LabelBadge、ArrowVector、Polyline3D、SunSphere |

## 与上下层的关系

- 上层目录：[实验组件总表](../README.md)。

## 已知的坑与纪律

- 每个子目录均包含可单独引入的 `index.js`、`scene.js`、`model.js` 与 `manifest.json`。
