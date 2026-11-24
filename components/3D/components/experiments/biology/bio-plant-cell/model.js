// 仿真模型与实验配置：植物细胞结构 (bio-plant-cell)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-plant-cell",
  resource: "2743",
  phase: 2,
  topic: "细胞结构",
  name: "成熟叶肉细胞",
  parts: [["细胞壁与细胞膜", "细胞壁在膜外；细胞膜控制物质进出。"], ["细胞质", "细胞质位于细胞膜内，围绕中央液泡分布。"], ["细胞核", "细胞核含遗传物质，是细胞生命活动的控制中心。"], ["中央液泡", "成熟植物细胞通常有大液泡；不是所有植物细胞都如此。"], ["叶绿体", "叶肉细胞的叶绿体进行光合作用，根部细胞通常没有。"]],
  principle: "以成熟绿色叶肉细胞为例，观察细胞壁、细胞膜、细胞质、细胞核、液泡和叶绿体的空间关系。细胞器数量与形状有变化，不能把一个典型细胞等同于所有植物细胞。",
  source: "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"
}, null, null);
