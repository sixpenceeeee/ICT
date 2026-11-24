// 仿真模型与实验配置：心脏的结构和功能 (bio-heart)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-heart",
  resource: "2020",
  phase: 2,
  topic: "人体循环",
  name: "心脏四腔与单向通路",
  parts: [["右心房 → 右心室", "腔静脉 → 右心房 → 三尖瓣 → 右心室。"], ["右心室 → 肺", "右心室 → 肺动脉瓣 → 肺动脉 → 肺。"], ["左心房 → 左心室", "肺静脉 → 左心房 → 二尖瓣 → 左心室。"], ["左心室 → 全身", "左心室 → 主动脉瓣 → 主动脉 → 全身。"]],
  principle: "左右心腔由间隔分开，左心室壁较右心室厚。房室瓣和动脉瓣保证血液单向流动。红、蓝区分含氧相对较高和较低的血液，实际静脉血并不是蓝色。前面观中人体右侧在画面左边。",
  source: "https://openstax.org/books/biology-2e/pages/40-3-mammalian-heart-and-blood-vessels"
}, {
  camera: [1.13, 3.62, 9.5],
  target: [.12, 2.88, 0]
}, "通路标记及瓣叶开合用于说明选定的充盈或射血方向；不计算流速、压力或心动周期。剖切位置、展开距离及瓣膜尺寸供教学观察，左右心腔没有直接连通。");
