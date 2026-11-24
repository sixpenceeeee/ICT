/* @component handheld-gps */
// 手持GPS接收机:灰黄双色壳+液晶屏(经纬度/海拔读数条+卫星信号格)+十字方向键+顶部螺旋天线+腕带,satellites 参数驱动信号格与读数
import { P, grp } from "../../_shared/lab-kit.js";

export function HandheldGps({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, satellites = 5, ...rest }) {
  const sats = Math.max(0, Math.min(8, Math.round(satellites)));
  const locked = sats > 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 灰色机身 + 黄色防滑胶条 + 橡胶脚垫
    P.box([0.085, 0.155, 0.042], { at: [0, 0.1, 0], kind: "plastic", color: "#8d949b" }),
    ...[-1, 1].map((s) =>
      P.box([0.014, 0.12, 0.03], { key: "grip" + s, at: [s * 0.0455, 0.1, 0.004], kind: "yellow", color: "#d8b93c" })
    ),
    ...[-1, 1].map((s) =>
      P.box([0.032, 0.022, 0.038], { key: "pad" + s, at: [s * 0.024, 0.011, 0], kind: "rubber" })
    ),
    // 顶部天线座 + 螺旋短天线
    P.box([0.05, 0.018, 0.032], { at: [0, 0.186, 0], kind: "black" }),
    P.cyl([0.011, 0.011, 0.05, 12], { at: [0, 0.222, -0.004], kind: "black" }),
    ...[0, 1, 2].map((i) =>
      P.tor([0.0125, 0.0035, 8, 16], { key: "coil" + i, at: [0, 0.21 + i * 0.013, -0.004], rot: [Math.PI / 2, 0, 0], kind: "steel" })
    ),
    // 液晶屏:黑框 + 屏面(锁定转绿,未锁定深灰)
    P.box([0.066, 0.055, 0.006], { at: [0, 0.14, 0.022], kind: "black" }),
    P.box([0.054, 0.043, 0.003], { at: [0, 0.14, 0.0255], kind: locked ? "green" : "black", color: locked ? "#173028" : "#0e1114" }),
    // 经纬度/海拔读数条(未锁定变暗)
    ...[[0.152, 0.036], [0.137, 0.036], [0.122, 0.02]].map(([y, w], r) =>
      P.box([w, 0.006, 0.002], { key: "txt" + r, at: [-0.006, y, 0.0282], kind: "green", color: "#a6e2a6", opacity: locked ? 0.95 : 0.22 })
    ),
    // 卫星信号格:satellites 决定点亮格数
    ...Array.from({ length: 6 }, (_, i) =>
      P.box([0.0022, 0.005 + i * 0.0022, 0.002], {
        key: "bar" + i,
        at: [0.008 + i * 0.003, 0.1355 + (0.005 + i * 0.0022) / 2, 0.0282],
        kind: i < sats ? "green" : "black",
        color: i < sats ? "#8ce08c" : "#1c2c22",
      })
    ),
    // 十字方向键 + 四臂
    P.box([0.02, 0.02, 0.007], { at: [0, 0.062, 0.0235], kind: "black", color: "#2a2e33" }),
    P.box([0.008, 0.014, 0.007], { at: [0, 0.077, 0.0235], kind: "black", color: "#3a4048" }),
    P.box([0.008, 0.014, 0.007], { at: [0, 0.047, 0.0235], kind: "black", color: "#3a4048" }),
    P.box([0.014, 0.008, 0.007], { at: [-0.017, 0.062, 0.0235], kind: "black", color: "#3a4048" }),
    P.box([0.014, 0.008, 0.007], { at: [0.017, 0.062, 0.0235], kind: "black", color: "#3a4048" }),
    // 功能键:红色电源 + 绿色定位 + 两侧小键
    P.cyl([0.007, 0.007, 0.006, 12], { at: [-0.018, 0.1, 0.024], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.007, 0.007, 0.006, 12], { at: [0.018, 0.1, 0.024], rot: [Math.PI / 2, 0, 0], kind: "green" }),
    P.box([0.014, 0.012, 0.005], { at: [-0.018, 0.03, 0.0235], kind: "black", color: "#3a4048" }),
    P.box([0.014, 0.012, 0.005], { at: [0.018, 0.03, 0.0235], kind: "black", color: "#3a4048" }),
    // 腕带:侧挂耳 + 垂环
    P.box([0.012, 0.02, 0.012], { at: [-0.047, 0.032, 0], kind: "darkIron" }),
    P.tor([0.028, 0.005, 8, 20, Math.PI * 1.35], { at: [-0.06, 0.048, 0], rot: [0, 0, 2.4], kind: "darkWood" }),
    // 天线座前的品牌小牌
    P.box([0.026, 0.008, 0.002], { at: [0.016, 0.183, 0.017], kind: "ivory" })
  );
}

export const Component = HandheldGps;
export default HandheldGps;
