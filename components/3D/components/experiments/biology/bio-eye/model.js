// 仿真模型与实验配置：眼球的结构及视觉的形成 (bio-eye)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-eye",
  resource: "1962",
  phase: 2,
  topic: "人体感觉",
  name: "眼球剖面与成像方向",
  parts: [["角膜与虹膜", "角膜折射入射光；虹膜中央为瞳孔，调节进入眼内的光量。"], ["晶状体", "晶状体位于虹膜后方，形状受睫状肌作用而改变。"], ["视网膜", "视网膜上形成倒立缩小的实像，感光细胞将光刺激转为神经信号。"], ["视神经", "神经信号经视神经传至脑的视觉中枢，形成视觉。"]],
  principle: "光依次经过角膜、瞳孔、晶状体、玻璃体到达视网膜。看近物时睫状肌收缩，悬韧带张力减小，晶状体变厚。模型用四个折射界面说明光路和视网膜倒像。视觉在脑内形成。",
  source: "https://openstax.org/books/biology-2e/pages/36-5-vision"
}, {
  camera: [.48, 3.3, 7.85],
  target: [.01, 2.6, -.13]
}, "使用四个简化折射界面追踪近、远两个示例的光线。眼内介质及晶状体用等效折射率表示，调节幅度为示意。");
