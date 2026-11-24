// 仿真模型与实验配置：减数分裂中的染色体分离 (bio-meiosis)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-meiosis",
  resource: "2768",
  phase: 3,
  topic: "细胞分裂",
  name: "2n=4 减数分裂",
  parts: [["联会 / 中期Ⅰ", "两对同源染色体联会；4条染色体、8个DNA分子。"], ["后期Ⅰ", "同源染色体分离，姐妹染色单体仍连接。"], ["第一次分裂完成", "两个细胞，每个2条染色体、4个DNA分子。"], ["后期Ⅱ", "每个第二次分裂细胞的姐妹染色单体分开，暂为4条染色体。"], ["第二次分裂完成", "形成4个单倍体细胞，每个2条染色体、2个DNA分子。"]],
  principle: "DNA在减数分裂前复制一次，随后连续分裂两次。第一次分裂分离同源染色体，第二次分裂分离姐妹染色单体。长短代表两对同源染色体，颜色代表亲本来源；本模型不演示交叉互换与随机取向的全部可能组合。",
  source: "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis"
}, {
  camera: [.68, 3.44, 8.16],
  target: [.06, 2.62, 0]
}, "计数为每个当前细胞，颜色不是显微观察的天然颜色。本版不模拟互换、突变和各配子基因型概率。");
