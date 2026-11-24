// 仿真模型与实验配置：同液同深时不同杯形的底部压强 (shaped-vessels)
import { Ct, wa } from "../../../_shared/runtime.js";

const ii = .3;
function Q1(e, s, r) {
  return Math.sqrt(e / Math.PI) * (1 + s * r / ii);
}
function R9(e, s, r, o) {
  const a = e * (s + o * s * s / ii + o * o * s ** 3 / (3 * ii ** 2)),
    n = r * wa * s,
    i = n * e,
    l = r * wa * a;
  return {
    area: e,
    height: s,
    density: r,
    taper: o,
    volume: a,
    pressure: n,
    bottomForce: i,
    weight: l,
    wallForce: l - i,
    taredSupport: l,
    baseRadius: Q1(e, o, 0),
    waterRadius: Q1(e, o, s),
    rimRadius: Q1(e, o, ii)
  };
}
function Q5(e, s, r, o) {
  return [-o, 0, o].map(a => R9(e, s, r, a));
}
const $9 = "https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid";
const mf = e => Q5(e.area / 1e4, e.level / 100, e.density, e.flare / 100);
export const experimentConfig = {
  id: "shaped-vessels",
  defaults: {
    area: 100,
    level: 20,
    density: 1e3,
    flare: 40
  },
  camera: [5.2, 4.9, 11.6],
  target: [.2, 2.1, 0],
  model: "形杯 · 同底面积、同液体、同高度",
  goal: "比较三种杯形的底部压强、底压力和液重，分清底面压力与整杯去皮称重",
  fields: [Ct("area", "三杯共同底面积", 60, 120, 10, "cm²"), Ct("level", "共同液高", 10, 25, 1, "cm"), Ct("density", "共同液体密度", 800, 1200, 100, "kg/m³"), Ct("flare", "杯口半径收放比例", 20, 60, 10, "%")],
  presets: [{
    label: "同液等高",
    values: {
      area: 100,
      level: 20,
      density: 1e3,
      flare: 40
    }
  }, {
    label: "液面升高",
    values: {
      area: 100,
      level: 25,
      density: 1e3,
      flare: 40
    }
  }, {
    label: "杯形更接近",
    values: {
      area: 100,
      level: 20,
      density: 1e3,
      flare: 20
    }
  }, {
    label: "杯口差异增大",
    values: {
      area: 100,
      level: 20,
      density: 1e3,
      flare: 60
    }
  }],
  steps: ["比较三杯相同底面积与同一条水平液面线", "拖动中杯蓝色手柄同步改变液高，读三杯底压和底压力", "观察底座去皮支持力，它反映液重而不是单独底面的压力", "改变杯口收放，比较液体体积与侧壁竖向合力"],
  principle: "同液体同液高时底表压 p=ρgh，同底面积时底压力 F底=pA底 相同。斜侧壁参与竖向受力，因此液重通常不等于F底。以向上为正，侧壁对液体合力 F壁=G液−F底；整杯去皮后的支持力为G液。体积按沿高度截面积积分计算。",
  limitation: "三个开口轴对称杯，高均30cm，内半径沿高度线性变化；收放比例是杯口相对底半径的变化，不是液面半径。水体按实际截面绘制，静水不可压缩，忽略表面张力和玻璃形变。杯自重已去皮；底压取相对大气表压，底压力指液体对内底面的表压力。侧壁箭头表示竖向合力而非局部压力方向；改变液高代表重新配液的静态样本，非连通流动。g=9.81m/s²，1m=10场景单位。",
  source: $9,
  result: e => {
    const s = mf(e);
    return {
      title: "三杯底压力相同",
      value: `${s[0].bottomForce.toFixed(3)} N`,
      details: [`共同底表压 ${s[0].pressure.toFixed(1)} Pa`, `体积：${s.map(r => (r.volume * 1e6).toFixed(1)).join(" / ")} mL`, `去皮支持力：${s.map(r => r.taredSupport.toFixed(3)).join(" / ")} N`, `侧壁对水竖向合力（向上+）：${s.map(r => r.wallForce.toFixed(3)).join(" / ")} N`]
    };
  },
  headers: ["底面积/cm²", "液高/cm", "液体密度/(kg/m³)", "杯口收放/%", "共同底压/Pa", "共同底压力/N", "收口体积/mL", "直筒体积/mL", "扩口体积/mL", "收口去皮支持/N", "直筒去皮支持/N", "扩口去皮支持/N", "收口壁力/N", "直筒壁力/N", "扩口壁力/N"],
  record: e => {
    const s = mf(e);
    return [e.area, e.level, e.density, e.flare, s[0].pressure.toFixed(3), s[0].bottomForce.toFixed(4), ...s.map(r => (r.volume * 1e6).toFixed(3)), ...s.map(r => r.taredSupport.toFixed(4)), ...s.map(r => r.wallForce.toFixed(4))].map(String);
  }
};

export { ii, Q1, R9, Q5, $9, mf };
