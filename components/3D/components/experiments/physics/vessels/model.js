// 仿真模型与实验配置：连通器原理 (vessels)
import { ft, io, kc, lo } from "../../../_shared/runtime.js";

function Fg(e, s, r, o) {
  const a = e / (s + r);
  return {
    height: a,
    leftVolume: a * s,
    rightVolume: a * r,
    bottomPressure: kc(o, a)
  };
}
const la = e => Fg(e.volume / 1e6, e.leftArea / 1e4, e.rightArea / 1e4, e.density);
export const experimentConfig = lo({
  id: "vessels",
  defaults: {
    volume: 1800,
    leftArea: 30,
    rightArea: 60,
    density: 1e3
  },
  camera: [4.5, 4, 8.9],
  target: [-.4, 1.8, 0],
  model: "连通器 · 静止液面",
  goal: "向不同粗细的连通管注液，比较两侧静止液面高度",
  fields: [ft("volume", "底管以上液体体积", 100, 2e3, 100, "mL"), ft("leftArea", "左管截面积", 30, 150, 10, "cm²"), ft("rightArea", "右管截面积", 30, 150, 10, "cm²"), ft("density", "同种液体密度", 800, 1300, 50, "kg/m³")],
  presets: [{
    label: "两管等粗",
    values: {
      volume: 1200,
      leftArea: 60,
      rightArea: 60,
      density: 1e3
    }
  }, {
    label: "一粗一细",
    values: {
      volume: 1200,
      leftArea: 30,
      rightArea: 120,
      density: 1e3
    }
  }, {
    label: "增加液体",
    values: {
      volume: 2e3,
      leftArea: 60,
      rightArea: 120,
      density: 1e3
    }
  }],
  steps: ["确认两端开口、底部连通，装同种液体", "点击注液或放液按钮，观察静止液面高度", "改变一侧截面积，比较两侧分配体积", "记录共同高度与连接处压强，验证液面等高"],
  principle: "两端受相同大气压、盛同种液体的连通器，静止时液面等高。忽略底管体积变化时，h=V/(A左+A右)，同一水平面上的压强相等。",
  limitation: "展示参数改变后的静态平衡，不模拟注液水流或振荡。底管预先充满，体积参数只计竖管液体；忽略毛细现象。改变密度是整体换液，非两侧装不同液体；器材尺寸按同一长度比例绘制。",
  source: io("11-4-variation-of-pressure-with-depth-in-a-fluid"),
  result: e => ({
    title: "两侧静止液面",
    value: `等高 ${(la(e).height * 100).toFixed(2)} cm`,
    details: [`左 ${(la(e).leftVolume * 1e6).toFixed(0)} mL · 右 ${(la(e).rightVolume * 1e6).toFixed(0)} mL`, `竖管底部表压 ${la(e).bottomPressure.toFixed(1)} Pa`]
  }),
  observations: [{
    label: "共同液面/cm",
    read: e => (la(e).height * 100).toFixed(3)
  }, {
    label: "左管液量/mL",
    read: e => (la(e).leftVolume * 1e6).toFixed(1)
  }, {
    label: "右管液量/mL",
    read: e => (la(e).rightVolume * 1e6).toFixed(1)
  }, {
    label: "竖管底部表压/Pa",
    read: e => la(e).bottomPressure.toFixed(2)
  }]
});

export { Fg, la };
