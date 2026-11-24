// 仿真模型与实验配置：测量匀变速直线运动物体的加速度 (high-phys-ticker)
import { $c, $n, Kr, Qr, Y, eo, go, nt, vt } from "../../../_shared/runtime.js";

const Ll = .1;
const db = e => e * Math.PI / 180;
function Rd(e, s) {
  const r = go * Math.sin(db(e)),
    o = s * Ll,
    a = Array.from({
      length: s + 1
    }, (c, d) => $c(r, d * Ll)),
    n = a[s],
    i = s ? n - a[s - 1] : null,
    l = s >= 2 ? (n - 2 * a[s - 1] + a[s - 2]) / Ll ** 2 : null;
  return {
    time: o,
    theory: r,
    points: a,
    displacement: n,
    spacing: i,
    measured: l
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-ticker",
  model: "打点计时器 · 斜轨小车与点迹纸带",
  camera: [.25, 4.45, 10.6],
  target: [0, 1.45, .1],
  defaults: {
    angle: 7,
    index: 8
  },
  fields: [nt("angle", "轨道倾角", 2, 9, 1, "°"), nt("index", "点迹序号", 0, 10, 1, "× 0.10 s")],
  presets: [{
    label: "三点刚够测量",
    values: {
      index: 2
    }
  }, {
    label: "缓坡全段",
    values: {
      angle: 3,
      index: 10
    }
  }, {
    label: "陡坡全段",
    values: {
      angle: 9,
      index: 10
    }
  }],
  goal: "从相邻三点的位移差求加速度，对照不同倾角的纸带。",
  steps: ["拖动小车或调整点迹序号，从第 0 个点开始观察。", "至少取得连续三个点，用后段点距减去前段点距。", "除以打点周期平方求加速度，再只改变倾角比较。"],
  principle: "相邻标记的时间间隔 T = 0.10 s。匀变速时 a = (x₂ − 2x₁ + x₀)/T²，沿斜面理论值为 g sin θ。",
  limitation: "采用理想无摩擦模型，纸带质量、滚轮转动惯量和打点误差忽略。点迹属于模拟采样。10 Hz 用于教学观察。",
  result: e => {
    const s = Rd(e.angle, e.index);
    return Qr("纸带逐差法", s.measured === null ? "至少需要三个点" : Y(s.measured) + " m/s²", `t = ${Y(s.time, 2)} s · x = ${Y(s.displacement * 100, 2)} cm`, s.spacing === null ? "还没有相邻点距。" : `最新点距 ${Y(s.spacing * 100, 2)} cm`, `沿轨道理论值 ${Y(s.theory)} m/s²`);
  },
  headers: ["倾角/°", "点迹序号", "时刻/s", "位置/cm", "最新点距/cm", "逐差加速度/(m/s²)"],
  record: e => {
    const s = Rd(e.angle, e.index);
    return [String(e.angle), String(e.index), Y(s.time, 2), Y(s.displacement * 100, 2), s.spacing === null ? "—" : Y(s.spacing * 100, 2), s.measured === null ? "点数不足" : Y(s.measured)];
  },
  parameterRun: {
    positionField: "index",
    create: e => $n(e, "index", 0, 10, 1, `按 ${e.angle}° 倾角释放小车，观察等时间间隔的纸带点迹。`)
  },
  demonstration: vt({
    index: 1
  }, [{
    seconds: 7,
    from: {
      angle: 4,
      index: 0
    },
    to: {
      index: 10
    },
    caption: "计时器以固定时间间隔标点，观察相邻点距怎样拉开。"
  }, {
    seconds: 7,
    from: {
      angle: 9,
      index: 0
    },
    to: {
      index: 10
    },
    caption: "增大倾角。对照同一个序号下的点距与逐差加速度。"
  }]),
  source: Kr + "1/pages/3-4-motion-with-constant-acceleration"
};

export { Ll, db, Rd };
