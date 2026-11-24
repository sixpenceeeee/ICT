// 仿真模型与实验配置：耳的结构及听觉的形成 (bio-ear)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-ear",
  resource: "3268",
  phase: 2,
  topic: "人体感觉",
  name: "耳的传音与感音",
  parts: [["外耳与鼓膜", "耳廓收集声波，外耳道将声波引向鼓膜。"], ["听小骨", "锤骨、砧骨、镫骨传递振动，镫骨连接卵圆窗。"], ["耳蜗", "前庭阶和鼓阶含外淋巴，蜗管含内淋巴。基底膜的振动使柯蒂器毛细胞受刺激。"], ["听神经", "神经信号经听神经到达脑中听觉中枢；半规管主要参与平衡。"]],
  principle: "空气声波经外耳道使鼓膜振动，听小骨将振动传至卵圆窗和耳蜗，柯蒂器毛细胞把机械刺激转为神经信号。卵圆窗接受镫骨传振，圆窗膜为耳蜗液体位移提供顺应性。咽鼓管有助于平衡鼓膜两侧气压。",
  source: "https://openstax.org/books/biology-2e/pages/36-4-hearing-and-vestibular-sensation"
}, {
  camera: [.27, 3.73, 9.25],
  target: [.03, 2.58, -.2]
}, "传音速度和鼓膜振幅经过放大。耳蜗基底回横断单独放大，颜色用于区分组织和腔室。");
