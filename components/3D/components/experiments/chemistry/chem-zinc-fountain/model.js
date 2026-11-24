// 仿真模型与实验配置：锌与稀硫酸反应形成压差喷泉 (chem-zinc-fountain)
import { At, Ue, __createChemConfigV2, lt } from "../../../_shared/runtime.js";

function M5(e, s = 10) {
  const r = Ue(s),
    o = e.zinc === 1 && e.acid === 1,
    a = o && e.sealed === 1,
    n = a ? .6 * At((r - .18) / .72) : 0;
  return {
    progress: r,
    gas: o,
    works: a,
    fill: n,
    jet: a && r > .18 && r < .9,
    value: r === 0 ? "等待混合" : o ? e.sealed ? "产气增压，推动液体向外喷出" : "气体逸出，未形成持续喷泉" : "缺少反应物",
    details: ["Zn + H₂SO₄(稀) → ZnSO₄ + H₂↑", "下瓶生成H₂、液面下降；上方敞口接收瓶液面上升", "这是正压喷泉；不由氢气密度决定，不预测压力或速率"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-zinc-fountain",
  title: "Zn / 稀硫酸喷泉 · 产气正压",
  goal: "与耗气减压喷泉比较，观察产气加压推动液体向外运动",
  controls: [lt("zinc", "锌粒"), lt("acid", "稀硫酸"), lt("sealed", "反应瓶密封")],
  trial: M5,
  steps: ["辨认下方产气瓶和上方敞口接收瓶，喷管下端浸入反应液", "选择锌、稀硫酸与密封条件", "点击发生瓶并演示，观察气泡、下瓶液面下降和上瓶喷流", "撤去一种条件作对照；不以氢气轻重解释喷泉"],
  principle: "Zn + H₂SO₄(稀) → ZnSO₄ + H₂↑。产生的气体使瓶内压强增大，推动液体经浸入液中的喷管进入上方敞口接收瓶。",
  limitation: "独立采用正压版本，与CO₂/HCl耗气减压版本明确区分。仅展示压差方向和等量液体转移，不输出压力阈值、用量配方或喷流速度；不设置点火。",
  source: "https://www.huhst.edu.cn/chxy/info/1145/2576.htm",
  presets: [{
    label: "完整条件",
    values: {
      zinc: 1,
      acid: 1,
      sealed: 1
    }
  }, {
    label: "缺锌",
    values: {
      zinc: 0
    }
  }, {
    label: "缺酸",
    values: {
      acid: 0
    }
  }, {
    label: "漏气",
    values: {
      sealed: 0
    }
  }]
});

export { M5 };
