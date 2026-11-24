// 仿真模型与实验配置：制取氢气并用排水法收集 (chem-hydrogen-water)
import { Tr, Ue, __createChemConfigV2, lt, ns } from "../../../_shared/runtime.js";

function _5(e, s = 10) {
  const r = Ue(s),
    o = Math.min(e.zinc / 65.38, e.acid / 1e3) * r,
    a = ns(o),
    n = e.purge === 1 ? a : 0;
  return {
    progress: r,
    extent: o,
    volume: a,
    collected: n,
    zincLeft: e.zinc - o * 65.38,
    acidLeft: e.acid - o * 1e3,
    value: r === 0 ? "先排尽初始空气，再收集" : e.purge === 1 ? `理论H₂ ${a.toFixed(1)} mL` : "未排空气：不能当纯氢气计量",
    details: [`Zn剩 ${(e.zinc - o * 65.38).toFixed(4)} g · H₂SO₄剩 ${(e.acid - o * 1e3).toFixed(3)} mmol`, "Zn + H₂SO₄(稀) → ZnSO₄ + H₂↑", "25°C、101.325kPa干气等效；忽略水汽/溶解，水上实际湿气体积不直接等同此读数", "未排空气不显示假纯度或假混合体积；不提供未验纯的点火按钮"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-hydrogen-water",
  title: "氢气排水收集 · 排空气与限量",
  goal: "调节Zn与稀硫酸的量，核对产气上限和排水液位",
  controls: [Tr("zinc", "锌初始质量", .065, .39, .065, .195, "g"), Tr("acid", "H₂SO₄初始量", 1, 8, 1, 4, "mmol"), lt("purge", "已排尽初始空气")],
  trial: _5,
  steps: ["辨认发生瓶、水槽与装满水的倒置200mL集气瓶", "先排尽导管及发生器中的初始空气，才接入集气瓶", "开始演示，比较Zn或稀硫酸不足时的理论产气", "记录干气等效值和剩余反应物；不点燃未验纯气体"],
  principle: "Zn + H₂SO₄(稀) → ZnSO₄ + H₂↑。氢气难溶于水，可用排水法收集。n(H₂)=min[n(Zn),n(H₂SO₄)]。",
  limitation: "25°C、101.325kPa理论干气；湿气体需水蒸气分压修正。忽略溶解和死体积，未排空气时导管暂不接入集气瓶，不显示纯氢计量或虚构混合气体积。集气瓶200mL覆盖当前参数上限。",
  source: "https://www.huhst.edu.cn/chxy/info/1145/2576.htm",
  presets: [{
    label: "酸不足",
    values: {
      zinc: .39,
      acid: 1,
      purge: 1
    }
  }, {
    label: "锌不足",
    values: {
      zinc: .065,
      acid: 8
    }
  }, {
    label: "未排空气",
    values: {
      purge: 0
    }
  }, {
    label: "最大产气",
    values: {
      zinc: .39,
      acid: 8,
      purge: 1
    }
  }],
  metrics: [["volume", "理论H2干气/mL", 4], ["zincLeft", "Zn剩/g", 5], ["acidLeft", "H2SO4剩/mmol", 5]]
});

export { _5 };
