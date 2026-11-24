# 3D/scripts/apparatus_src — 124 件手写器材的组件源码

## 职责

以「学科一文件、`/* @component <id> */` 分段」的形式存放原站没有、但初高中实验台必备的常规器材源码。`extract_components.mjs` 按标记切段后，原样落成 `components/apparatus/<id>/component.js`；这里改一行，重跑生成即生效。

## 内容

| 文件 | 件数 | 覆盖 |
|---|---|---|
| [`electricity.js`](electricity.js) | 17 | 电阻箱、多用电表、干电池、电池盒、电磁铁、蹄形磁铁、电动机模型、手摇发电机、电铃、电能表、保险丝座、试电笔、发光二极管、平行板电容器、磁场显示板、单刀双掷开关、灵敏电流计 |
| [`mechanics.js`](mechanics.js) | 14 | 游标卡尺、机械秒表、光电门、电火花计时器、密度计、量杯、重垂线、气垫导轨、弹簧振子、音叉、牛顿管、连通器、U 形压强计、数字力传感器 |
| [`optics.js`](optics.js) | 11 | 凹透镜、凹面镜、凸面镜、玻璃砖、半圆玻璃砖、滤光片、偏振片组、单目显微镜、天文望远镜、小孔成像、衍射光栅 |
| [`chemistry.js`](chemistry.js) | 24 | 试管、试管架、普通/长颈/分液漏斗、蒸发皿、坩埚、坩埚钳、玻璃棒、药匙、研钵、表面皿、培养皿、容量瓶、酸式滴定管、移液管、洗瓶、洗气瓶、干燥管、U 形管、三脚架、泥三角、燃烧匙、pH 计 |
| [`biology.js`](biology.js) | 8 | 体视显微镜、载玻片与盖玻片、解剖盘、解剖器械、放大镜、血细胞计数板、恒温水浴锅、恒温培养箱 |
| [`geography.js`](geography.js) | 6 | 三球仪、太阳系模型、水循环模型、火山模型、地震仪、天球仪 |
| [`electricity_more.js`](electricity_more.js) | 10 | 验电器、摩擦起电实验组、马德堡半球、真空罩与抽气机、电磁继电器、可拆变压器、安培力演示仪、示波器、阴极射线管、静电屏蔽罩 |
| [`mechanics_more.js`](mechanics_more.js) | 12 | 物理天平、量热器、压缩空气点火仪、汽油机模型、轮轴、吸盘、向心力演示器、平抛运动实验器、潜水艇模型、活塞式抽水机、体温计、数字传感器 |
| [`optics_more.js`](optics_more.js) | 4 | 照相机模型、投影仪模型、分光计、油膜法实验盘 |
| [`chemistry_more.js`](chemistry_more.js) | 18 | 平底烧瓶、三口烧瓶、广口瓶、滴瓶、启普发生器、酒精喷灯、布氏漏斗、抽滤瓶、干燥器、盐桥、电解槽、原电池、试管刷、点滴板、铁圈、洗耳球、漏斗架、打孔器 |

每个组件都只 import [`../templates/lab-kit.js`](../templates/lab-kit.js)（产出为 `components/_shared/lab-kit.js`）的 `P` / `grp`，用 `mesh + boxGeometry/cylinderGeometry/… + meshStandardMaterial` 原生 Three.js 几何，不引用任何压缩符号。

## 与上下层的关系

- 上层脚本：[`../extract_components.mjs`](../extract_components.mjs)；元数据与机位：[`../apparatus_extra.mjs`](../apparatus_extra.mjs)；产物：[`../../components/apparatus/`](../../components/apparatus/README.md)。

## 已知的坑与纪律

- 这些文件是**模板**，不是可独立运行的模块：`import "../../_shared/lab-kit.js"` 是按「落盘后」的位置写的，在 `scripts/` 下直接 import 会解析失败，属预期。
- 每个 `@component` 的 id 必须在 `apparatus_extra.mjs` 的 `META` 与 `FRAME` 里有同名条目，否则生成直接抛错（缺元数据）或相机落到默认值。
- 组件的函数签名就是参数契约：`defaults` 与 `propsSchema` 由签名反解，`at / rotation / scale` 三个标准空间属性会被自动排除。新增 prop 必须给默认值，否则不会被识别。
