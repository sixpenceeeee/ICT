// 仿真模型与实验配置：PCR扩增 (bio-pcr)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-pcr",
  resource: "3465",
  phase: 3,
  topic: "生物技术",
  name: "PCR三阶段与理想扩增",
  parts: [["变性", "以95°C为教学示例，双链DNA受热分开。"], ["退火", "以55°C为示例，两种引物与互补模板结合；实际温度依引物设计。"], ["延伸", "以72°C为Taq示例，DNA聚合酶从引物3′端延伸新链。"]],
  principle: "PCR需要模板、两种引物、耐热DNA聚合酶、dNTP及合适缓冲体系。理想100%效率且试剂不受限时总双链分子数为N₀×2ⁿ，不等于前几个循环的全部产物都恰为目标长度。温度和循环仅为给定教学方案。",
  source: "https://openstax.org/books/biology-2e/pages/17-1-biotechnology"
}, {
  camera: [.82, 4.77, 9.3],
  target: [.13, 1.93, 0]
}, "95/55/72°C是示例方案，非任意引物或酶的通用参数。循环数指已完成循环的理想总双链计数，右侧阶段为单循环放大快照，不是仪器真实运行。开盖是观察模型内部，并非操作中打开热盖。");
