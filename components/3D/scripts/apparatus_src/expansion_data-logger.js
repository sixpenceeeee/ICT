/* @component data-logger */
// 数据采集器：斜面点阵屏主机实时显示多通道波形，顶部多通道端口接传感器线
import { P, grp } from "../../_shared/lab-kit.js";

export function DataLogger({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, channels = 2, display = 0.6, ...rest }) {
  const nCh = Math.max(1, Math.min(4, Math.round(channels)));
  const amp = Math.max(0, Math.min(1, display));
  const traceColors = ["green", "yellow", "orange", "blue"];
  const bandColors = ["red", "blue", "green", "yellow"];
  const ports = [-0.105, -0.035, 0.035, 0.105];
  const pixels = [];
  for (let t = 0; t < nCh; t++) {
    for (let c = 0; c < 16; c++) {
      const v = Math.round(2 + Math.sin(c * 0.75 + t * 2.2) * 1.8 * amp);
      const r = Math.max(0, Math.min(4, v));
      pixels.push(
        P.box([0.009, 0.009, 0.003], {
          key: "px" + t + "_" + c,
          at: [-0.084 + c * 0.0112, 0.08 + (r - 2) * 0.0112, 0.033],
          kind: traceColors[t],
        })
      );
    }
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    // 主机：楔形机身 + 斜面点阵屏
    P.box([0.32, 0.06, 0.24], { at: [0, 0.03, 0], kind: "bakelite" }),
    grp(
      { key: "panel", position: [0, 0.05, -0.005], rotation: [-0.55, 0, 0] },
      P.box([0.3, 0.19, 0.05], { at: [0, 0.075, 0], kind: "bakelite" }),
      P.box([0.22, 0.125, 0.01], { at: [0, 0.078, 0.027], kind: "black" }),
      pixels,
      P.box([0.3, 0.018, 0.054], { at: [0, -0.022, 0.002], kind: "darkIron" })
    ),
    Array.from({ length: 5 }, (_, i) =>
      P.box([0.02, 0.008, 0.012], { key: "btn" + i, at: [-0.08 + i * 0.04, 0.064, 0.07], kind: i === 0 ? "red" : "darkIron" })
    ),
    P.box([0.1, 0.012, 0.004], { at: [0, 0.03, 0.121], kind: "ivory" }),
    P.box([0.024, 0.014, 0.024], { at: [-0.13, 0.007, 0.1], kind: "rubber" }),
    P.box([0.024, 0.014, 0.024], { at: [0.13, 0.007, 0.1], kind: "rubber" }),
    P.box([0.024, 0.014, 0.024], { at: [-0.13, 0.007, -0.1], kind: "rubber" }),
    P.box([0.024, 0.014, 0.024], { at: [0.13, 0.007, -0.1], kind: "rubber" }),
    // 多通道端口
    ports.map((x, i) =>
      grp(
        { key: "port" + i, position: [x, 0.062, -0.098] },
        P.cyl([0.016, 0.016, 0.02, 16], { kind: "black" }),
        P.tor([0.015, 0.004, 8, 20], { at: [0, 0.005, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    // 已接入的传感器线：端口 → 垂落到台面 → 探头
    ports.slice(0, nCh).map((x, i) =>
      grp(
        { key: "cbl" + i, position: [x, 0, 0] },
        P.cyl([0.011, 0.011, 0.024, 10], { at: [0, 0.056, -0.106], rot: [-0.35, 0, 0], kind: "black" }),
        P.cyl([0.006, 0.006, 0.06, 8], { at: [0, 0.033, -0.121], rot: [-0.6, 0, 0], kind: "black" }),
        P.cyl([0.008, 0.008, 0.05, 10], { at: [0, 0.008, -0.158], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
        P.cyl([0.0095, 0.0095, 0.012, 10], { at: [0, 0.008, -0.138], rot: [Math.PI / 2, 0, 0], kind: bandColors[i] }),
        P.sph([0.006, 10, 8], { at: [0, 0.008, -0.185], kind: "steel" })
      )
    )
  );
}

export const Component = DataLogger;
export default DataLogger;
