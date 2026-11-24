// 仿真模型与实验配置：动物细胞结构 (bio-animal-cell)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-animal-cell",
  resource: "2742",
  phase: 2,
  topic: "细胞结构",
  name: "典型动物细胞",
  parts: [["细胞膜", "细胞膜构成细胞边界，不具有植物细胞壁。"], ["细胞质", "细胞质包含细胞质基质及多种细胞器。"], ["细胞核", "细胞核有核膜和核仁；成熟哺乳动物红细胞是无核的特殊例子。"], ["线粒体", "线粒体内膜形成嵴，是有氧呼吸的重要场所。"], ["内膜系统", "内质网与高尔基体参与蛋白质等物质的合成、加工和运输。"]],
  principle: "动物细胞通常具有细胞膜、细胞质和细胞核，有线粒体等细胞器；不具有植物细胞的细胞壁、叶绿体和大型中央液泡。模型中的内膜结构仅作进一步观察。",
  source: "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"
}, null, null);
