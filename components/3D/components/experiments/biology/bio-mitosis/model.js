// 仿真模型与实验配置：有丝分裂中的染色体变化 (bio-mitosis)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-mitosis",
  resource: "1893",
  phase: 3,
  topic: "细胞分裂",
  name: "2n=4 动物细胞有丝分裂",
  parts: [["复制后前期", "DNA已复制，4条染色体、8条染色单体、8个DNA分子。"], ["中期", "4条复制染色体排列在赤道板附近。"], ["后期", "着丝粒分裂，姐妹染色单体成为染色体；整个未分开的细胞暂为8条。"], ["胞质分裂完成", "形成两个子细胞，每个4条染色体、4个DNA分子。"]],
  principle: "以2n=4的动物细胞为模型，从DNA复制后开始。有丝分裂后期姐妹染色单体分开；染色体以着丝粒数计数。胞质分裂结束后两个子细胞通常保持与母细胞相同的染色体组数。未显示复制前间期、基因突变等过程。",
  source: "https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle"
}, {
  camera: [.64, 3.36, 8.05],
  target: [.05, 2.62, 0]
}, "计数为每个当前细胞；后期胞质未分开前包含两极，胞质分裂完成后按每个子细胞计算。");
