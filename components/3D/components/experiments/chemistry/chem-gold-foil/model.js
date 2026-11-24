// 仿真模型与实验配置：α 粒子散射与原子核 (chem-gold-foil)
import { Tr, Ue, __createChemConfigV2, ms } from "../../../_shared/runtime.js";

function _M(e, s, r = 79) {
  return 2 * Math.atan(1.43996448 * 2 * r / (2 * e * Math.max(s, 1e-9))) * 180 / Math.PI;
}
function F5(e, s = 10) {
  const r = Ue(s),
    o = _M(e.energy, e.impact, e.model === 0 ? 79 : 1);
  return {
    progress: r,
    angle: o,
    value: `单粒子偏转 ${o.toFixed(2)}°`,
    details: [e.model === 0 ? "集中正电荷（Au核Z=79）的库仑散射近似" : "Z=1弱散射对照，不把它当作真实金箔", `入射能量 ${e.energy} MeV · 瞄准距离 b=${e.impact} fm`, "θ = 2 atan(k·2Ze² / 2Eb)；重核固定、非相对论、忽略电子屏蔽", "金箔绝大多数α粒子近直行，少数大角偏转；单轨迹不是发生频率统计，图中核及路径均非同一比例"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-gold-foil",
  title: "金箔散射 · 单粒子库仑偏转",
  goal: "调节入射能量和瞄准距离，比较集中正电荷对α粒子的偏转",
  controls: [Tr("energy", "α粒子入射能量", 2, 8, 1, 5, "MeV"), Tr("impact", "瞄准距离 b", 10, 300, 10, 100, "fm"), ms("model", "散射中心", ["Au核 Z=79", "弱散射 Z=1对照"], 0)],
  trial: F5,
  steps: ["辨认准直狭缝、金箔与环形荧光屏", "调节瞄准距离b；这不是金箔的宏观移动距离", "播放单粒子轨迹，并比较入射能量变化", "恢复Au核，记录偏转角及所用近似，不从单轨迹推断发生频率"],
  principle: "α粒子带+2e，与金核正电荷库仑排斥。固定重核非相对论近似下tan(θ/2)=k·2Ze²/(2Eb)。近核通过时可大角偏转。",
  limitation: "轨迹按同一库仑双曲线关系绘制，但空间被教学放大，不是原子实尺度。Z=1仅作弱场对照，不是汤姆孙模型。不模拟电子屏蔽、多次散射、核反冲或核反应，也不输出虚构散射统计。",
  source: "https://www.sfu.ca/~boal/211lecs/211supp2.pdf",
  presets: [{
    label: "近直行",
    values: {
      impact: 300,
      energy: 8,
      model: 0
    }
  }, {
    label: "大角偏转",
    values: {
      impact: 10,
      energy: 2,
      model: 0
    }
  }, {
    label: "默认",
    values: {
      impact: 100,
      energy: 5,
      model: 0
    }
  }, {
    label: "弱场对照",
    values: {
      model: 1
    }
  }],
  metrics: [["angle", "偏转角/deg", 6]]
});

export { _M, F5 };
