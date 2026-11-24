// 仿真模型与实验配置：关节的结构 (bio-joint)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-joint",
  resource: "3450",
  phase: 2,
  topic: "运动系统",
  name: "滑膜关节剖面",
  parts: [["关节面与软骨", "股骨髁和胫骨平台覆盖关节软骨。内外侧半月板由纤维软骨构成，帮助两侧关节面贴合并分散载荷。"], ["关节囊", "关节囊的外层为纤维组织，内面由滑膜衬里。滑膜产生滑液。"], ["关节腔", "关节腔是关节囊内含少量滑液的潜在间隙。"], ["韧带", "前、后交叉韧带连接股骨与胫骨。内侧副韧带止于胫骨，外侧副韧带止于腓骨头，髌韧带连接髌骨与胫骨粗隆。"]],
  principle: "以膝关节为例，屈曲时股骨髁在胫骨平台上滚动并滑动，髌骨沿股骨滑车沟移动，半月板随关节面轻微移位。观察展开会人为拉开组织，方便辨认切面和附着点。",
  source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints"
}, {
  camera: [3.65, 4.38, 8.36],
  target: [.02, 3, 0]
}, "屈曲用定性运动示意，展开距离为观察设置。活动度、接触压力与韧带张力未作定量测量。");
