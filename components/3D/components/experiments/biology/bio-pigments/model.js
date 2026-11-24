// 仿真模型与实验配置：绿叶中色素的提取和分离 (bio-pigments)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-pigments",
  resource: "1888",
  phase: 3,
  topic: "光合作用",
  name: "绿叶色素纸层析",
  parts: [["研磨与提取", "以乙醇提取绿叶色素，示意加入SiO₂辅助研磨、CaCO₃保护叶绿素。"], ["点样与装置", "滤液细线干燥后重复点样，液面必须低于起始线。"], ["展开与分离", "在给定非极性层析体系中，上至下示意胡萝卜素、叶黄素、叶绿素a、叶绿素b。"]],
  principle: "不同色素在层析液与纸上的亲和不同，迁移距离不同。Rf为色素从起点移动距离与溶剂前沿从起点移动距离之比。本图不提供实测Rf或普适迁移速率；不同溶剂和纸张可改变分离情况。",
  source: "https://www.uvm.edu/~cparis/PBIO%20004/6Photosynthetic%20Pigments_2020.pdf"
}, {
  camera: [1.04, 4.01, 9.15],
  target: [.05, 2.23, 0]
}, "色带间距是定性布局，不提供假造Rf。液面高于起始线时不展示有效的四带分离结果；省略过滤器械的完整操作与废液处理流程。");
