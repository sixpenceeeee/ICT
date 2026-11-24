// 仿真模型与实验配置：DNA分子的复制 (bio-dna-replication)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-dna-replication",
  resource: "1919",
  phase: 3,
  topic: "遗传信息",
  name: "DNA半保留复制",
  parts: [["解旋与模板暴露", "双链局部解开，两条亲代链分别作模板。"], ["互补链合成", "DNA聚合酶沿新链5′→3′方向延伸；两条模板方向相反。"], ["两条子代DNA", "每个子代DNA均含一条亲代链与一条新链，称半保留复制。"]],
  principle: "DNA双链反向平行，A与T、G与C互补配对。复制产生的每条双链都保留一条原有链。本场景将两条模板分开观察方向及产物，不用两条同向连续合成来冒充复制叉；实际滞后链由多个片段合成并连接。",
  source: "https://openstax.org/books/biology-2e/pages/14-4-dna-replication-in-prokaryotes"
}, {
  camera: [.82, 3.25, 7.95],
  target: [.03, 2.58, 0]
}, "复制叉处酶复合体与拓扑关系未按原子尺度建模；分开两条模板用于比较新链方向，不是完整复制机器动力学。");
