// 仿真模型与实验配置：基因指导蛋白质合成 (bio-protein)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-protein",
  resource: "1920",
  phase: 3,
  topic: "遗传信息",
  name: "转录与翻译",
  parts: [["细胞核内转录", "以DNA模板链为模板，合成互补RNA；RNA用U代替T。"], ["mRNA输出", "真核细胞成熟mRNA经核孔进入细胞质；加工过程在本例省略。"], ["核糖体翻译", "核糖体沿mRNA的5′→3′方向读取；起始AUG指定甲硫氨酸，终止密码子不编码氨基酸。"]],
  principle: "示例编码链5′-ATG GCT TTT TAA-3′对应mRNA 5′-AUG GCU UUU UAA-3′，模板链方向相反。翻译产物为Met–Ala–Phe，UAA为终止信号。采用真核细胞空间示意，核内转录和细胞质翻译不能混作同一步骤。",
  source: "https://openstax.org/books/biology-2e/pages/15-5-ribosomes-and-protein-synthesis"
}, {
  camera: [.93, 3.32, 7.88],
  target: [.05, 2.56, 0]
}, "仅翻译示例短序列，省略真核mRNA加工和多数因子。肽链球体不代表真实蛋白折叠；终止信号不计作氨基酸。");
