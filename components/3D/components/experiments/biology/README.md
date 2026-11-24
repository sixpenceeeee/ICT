# 生物 3D 实验组件（23 项）

## 职责

汇总 生物学科全部 **23 项** 已按单实验粒度抽离的三维交互组件。

## 内容

| sceneId | 实验名称 | 学段 | 主要复用器材 |
|---|---|---|---|
| `bio-leaf-structure` | [叶片结构](bio-leaf-structure/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、CylinderRod |
| `bio-leaf-starch` | [绿叶在光下制造有机物](bio-leaf-starch/README.md) | 初中 | HotPlateHeater、GlassVessel、ReactionBeaker、DropperPipette |
| `bio-breathing` | [模拟膈肌运动与肺通气](bio-breathing/README.md) | 初中 | GlassTube、RubberStopper、LabBench、LabelBadge |
| `bio-plant-cell` | [植物细胞结构](bio-plant-cell/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、PlantCellModel |
| `bio-animal-cell` | [动物细胞结构](bio-animal-cell/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、AnimalCellModel |
| `bio-seed` | [观察种子的结构](bio-seed/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、BioVesselMesh |
| `bio-flower` | [观察桃花的结构](bio-flower/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、CylinderRod |
| `bio-root-tip` | [根尖的结构](bio-root-tip/README.md) | 初中 | BioSpecimenBench、LabelBadge、ActionButton、BioVesselMesh |
| `bio-heart` | [心脏的结构和功能](bio-heart/README.md) | 初中 | LabelBadge、BioHeartModel |
| `bio-kidney` | [肾脏结构及肾单位](bio-kidney/README.md) | 初中 | LabelBadge、BioKidneyModel |
| `bio-eye` | [眼球的结构及视觉的形成](bio-eye/README.md) | 初中 | LabelBadge、Polyline3D、BioEyeModel |
| `bio-ear` | [耳的结构及听觉的形成](bio-ear/README.md) | 初中 | LabelBadge、BioEarModel |
| `bio-joint` | [关节的结构](bio-joint/README.md) | 初中 | LabelBadge、BioJointModel |
| `bio-prokaryote` | [原核细胞的结构](bio-prokaryote/README.md) | 高中 | LabelBadge、BioProkaryoteModel |
| `bio-membrane` | [生物膜的流动镶嵌模型](bio-membrane/README.md) | 高中 | BioSpecimenBench、LabelBadge、BioVesselMesh、BioMembraneModel |
| `bio-mitosis` | [有丝分裂中的染色体变化](bio-mitosis/README.md) | 高中 | BioSpecimenBench、LabelBadge、MitosisChromosomeStage、BioVesselMesh |
| `bio-meiosis` | [减数分裂中的染色体分离](bio-meiosis/README.md) | 高中 | BioSpecimenBench、LabelBadge、MeiosisChromosomeStage、BioVesselMesh |
| `bio-dna-replication` | [DNA分子的复制](bio-dna-replication/README.md) | 高中 | BioSpecimenBench、LabelBadge、LineArrow2D、Polyline3D |
| `bio-protein` | [基因指导蛋白质合成](bio-protein/README.md) | 高中 | BioSpecimenBench、LabelBadge、BioVesselMesh、BioRibosomeTranslation |
| `bio-plasmolysis` | [观察洋葱表皮细胞的质壁分离与复原](bio-plasmolysis/README.md) | 高中 | BioSpecimenBench、LabelBadge、BioVesselMesh |
| `bio-pigments` | [绿叶中色素的提取和分离](bio-pigments/README.md) | 高中 | GlassVessel、DropperPipette、ReagentBottle、LiquidFill |
| `bio-pcr` | [PCR扩增](bio-pcr/README.md) | 高中 | BioSpecimenBench、LabelBadge、LineArrow2D、Polyline3D |
| `bio-red-cell` | [观察红细胞的吸水和失水](bio-red-cell/README.md) | 高中 | BioSpecimenBench、LabelBadge、LineArrow2D、Polyline3D |

## 与上下层的关系

- 上层目录：[实验组件总表](../README.md)。

## 已知的坑与纪律

- 每个子目录均包含可单独引入的 `index.js`、`scene.js`、`model.js` 与 `manifest.json`。
