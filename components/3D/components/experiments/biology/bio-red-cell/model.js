// 仿真模型与实验配置：观察红细胞的吸水和失水 (bio-red-cell)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-red-cell",
  resource: "1879",
  phase: 3,
  topic: "渗透作用",
  name: "成熟人红细胞与外液",
  parts: [["等渗", "正常双面凹圆盘形，水分进出动态平衡。"], ["高渗", "净失水，细胞皱缩；示意形成棘状边缘。"], ["低渗", "净吸水，细胞膨胀；足够低渗和足够时间可导致溶血。"]],
  principle: "成熟人红细胞无细胞壁和细胞核。相对细胞内部的外液张力决定水的净移动方向。低渗先膨胀、再可能破裂，不会无限增大；高渗导致皱缩。这里只给定相对张力，不由任意盐浓度预测体积、溶血阈值或所需时间。",
  source: "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"
}, {
  camera: [1.18, 3.53, 7.38],
  target: [.1, 2.61, 0]
}, "低渗后是否溶血由明确的观察条件选择，不能理解为所有低渗条件立即溶血；没有实测体积和溶血时间。");
