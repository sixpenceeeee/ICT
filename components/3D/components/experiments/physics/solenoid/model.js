// 仿真模型与实验配置：观察通电螺线管的磁场与磁极 (solenoid)
import { T0, _l, da } from "../../../_shared/runtime.js";

const bg = 4 * Math.PI * 1e-7;
function ju(e, s, r, o = .24, a = .04) {
  const n = e + o / 2,
    i = e - o / 2;
  return bg * s * r / (2 * o) * (n / Math.hypot(n, a) - i / Math.hypot(i, a));
}
export const experimentConfig = _l({
  id: "solenoid",
  defaults: {
    current: 2,
    turns: 24,
    reversed: 0,
    closed: 1
  },
  camera: [3.5, 4.3, 10],
  target: [-.2, 1.6, 0],
  model: "通电螺线管 · 空芯磁场",
  goal: "改变电流和匝数，按右手定则判定磁极并比较中心磁场",
  fields: [da("current", "电流大小", 0, 3, .1, "A"), da("turns", "线圈匝数", 12, 36, 4, "匝"), T0("reversed", "电源极性", ["正向", "反向"]), T0("closed", "开关", ["断开", "闭合"])],
  presets: [{
    label: "正向通电",
    values: {
      current: 2,
      turns: 24,
      reversed: 0,
      closed: 1
    }
  }, {
    label: "交换磁极",
    values: {
      current: 2,
      turns: 24,
      reversed: 1,
      closed: 1
    }
  }, {
    label: "增大电流",
    values: {
      current: 3,
      turns: 24,
      reversed: 0,
      closed: 1
    }
  }, {
    label: "断开电源",
    values: {
      closed: 0
    }
  }],
  steps: ["线圈长 24 cm、半径 4 cm；观察可见绕组和电源连接", "点击开关，观察通电前后的磁场", "交换电源极性，用右手定则判断内部场与 N 极", "保持长度、半径和电流不变，增加匝数，记录中心磁场"],
  principle: "右手四指沿线圈电流方向弯曲，拇指指向内部磁场与 N 极。固定几何形状时，磁场与电流成正比。有限长空芯螺线管中心 B=μ₀NI/[2√(R²+(L/2)²)]。",
  limitation: "理想恒流电源、空芯，无铁芯和地磁。中心数值按均匀面电流的有限长解析近似，磁感线按相同匝数的圆环电流数值积分；忽略绕组螺距轴向电流和引线磁场。线是场的可视化，疏密与亮度不作定量标尺。关闭电源后不保留磁场。",
  source: "https://openstax.org/books/university-physics-volume-2/pages/12-6-solenoids-and-toroids",
  result: e => ({
    title: "线圈中心磁场",
    value: `${Math.abs(ju(0, e.turns, e.closed ? e.current : 0) * 1e3).toFixed(3)} mT`,
    details: [!e.closed || e.current === 0 ? "断流 · 无线圈磁场" : e.reversed ? "内部向左 · 左端 N 极" : "内部向右 · 右端 N 极", `空芯 · ${e.turns} 匝 · 长 24 cm · 半径 4 cm`]
  }),
  observations: [{
    label: "中心磁感应强度/mT",
    read: e => (ju(0, e.turns, e.closed ? e.current : 0) * 1e3).toFixed(6)
  }, {
    label: "N极端",
    read: e => !e.closed || e.current === 0 ? "无" : e.reversed ? "左端" : "右端"
  }]
});

export { bg, ju };
