// 仿真模型与实验配置：根尖的结构 (bio-root-tip)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-root-tip",
  resource: "2073",
  phase: 2,
  topic: "植物的生长",
  name: "根尖纵切分区",
  parts: [["根冠", "根冠在根尖最下端，保护分生组织。"], ["分生区", "细胞较小、排列紧密，有活跃的分裂活动。"], ["伸长区", "细胞沿根长方向伸长，是根伸长的重要部位。"], ["成熟区", "细胞分化，表皮细胞向外形成根毛，扩大吸收表面积。"]],
  principle: "从根尖向上依次观察根冠、分生区、伸长区和成熟区。分区是连续组织中的功能区域，不是互不相连的四块；根毛位于成熟区而非根冠。",
  source: "https://openstax.org/books/biology-2e/pages/30-3-roots"
}, null, null);
