// 仿真模型与实验配置：肾脏结构及肾单位 (bio-kidney)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-kidney",
  resource: "3242",
  phase: 2,
  topic: "泌尿系统",
  name: "肾脏剖面与肾单位",
  parts: [["皮质与髓质", "肾小体位于皮质。髓袢向髓质延伸，肾锥体顶端的肾乳头伸入小肾盏。"], ["肾小球与肾小囊", "血液经入球小动脉进入毛细血管球，滤液进入肾小囊腔。"], ["肾小管", "原尿经肾小管，多数水、无机盐及通常全部葡萄糖被重吸收。"], ["集合管 → 肾盂", "多条肾单位通向集合管，尿液经肾盏、肾盂进入输尿管。"]],
  principle: "肾单位由肾小体和肾小管组成。血细胞和大分子蛋白质通常不进入滤液；肾小管的重吸收与分泌共同改变管液，不能把滤液直接称最终尿液。集合管接收多个肾单位。",
  source: "https://openstax.org/books/biology-2e/pages/41-2-the-kidneys-and-osmoregulatory-organs"
}, {
  camera: [.59, 3.52, 10],
  target: [.13, 2.63, 0]
}, "肾脏与肾单位分别放大。管腔内的标记区分血流和管液方向，移动速度为示意。");
