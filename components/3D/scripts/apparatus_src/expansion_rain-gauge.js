/* @component rain-gauge */
// 雨量筒:铸铁底座 + 金属圆筒 + 顶部承水漏斗(带滤网),配套刻度玻璃量杯置于座侧,rainfall 参数驱动量杯水位
import { P, grp } from "../../_shared/lab-kit.js";

export function RainGauge({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rainfall = 0.35, ...rest }) {
  const level = Math.max(0, Math.min(1, rainfall));
  const ticks = Array.from({ length: 5 }, (_, i) =>
    P.box([0.014, 0.002, 0.002], { key: "rk" + i, at: [0.026, 0.022 + i * 0.014, 0], kind: "black" })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 铸铁底座 + 地脚
    P.cyl([0.15, 0.17, 0.032, 36], { at: [0, 0.016, 0], kind: "castIron" }),
    [[0.11, 0.11], [-0.11, 0.11], [0.11, -0.11], [-0.11, -0.11]].map(([x, z], i) =>
      P.cyl([0.02, 0.024, 0.016, 12], { key: "ft" + i, at: [x, 0.008, z], kind: "rubber" })
    ),
    // 金属圆筒筒身 + 上下箍环 + 标牌
    P.cyl([0.072, 0.072, 0.3, 28], { at: [0, 0.18, 0], kind: "aluminum" }),
    P.tor([0.072, 0.008, 8, 32], { at: [0, 0.334, 0], kind: "steel" }),
    P.tor([0.074, 0.006, 8, 32], { at: [0, 0.1, 0], kind: "steel" }),
    P.box([0.08, 0.03, 0.004], { at: [0, 0.2, 0.072], kind: "white" }),
    // 承水漏斗(喇叭口朝上)+ 口缘 + 滤网
    P.cone([0.105, 0.1, 28], { at: [0, 0.39, 0], rot: [Math.PI, 0, 0], kind: "aluminum" }),
    P.tor([0.105, 0.006, 8, 40], { at: [0, 0.442, 0], kind: "steel" }),
    P.disc([0.03, 20], { at: [0, 0.372, 0], rot: [-Math.PI / 2, 0, 0], kind: "brass", opacity: 0.8 }),
    // 配套量杯:玻璃杯身(底部锚在底座顶面)+ 水位(rainfall 驱动,封顶在杯口下)+ 杯口 + 五道刻线
    grp({ position: [0.12, 0.032, 0.07] },
      P.cyl([0.034, 0.028, 0.095, 20], { at: [0, 0.0475, 0], kind: "clear", opacity: 0.45 }),
      P.cyl([0.024, 0.024, Math.max(0.004, 0.07 * level), 16], {
        at: [0, 0.002 + Math.max(0.004, 0.07 * level) / 2, 0],
        kind: "water",
      }),
      P.tor([0.034, 0.004, 8, 24], { at: [0, 0.095, 0], kind: "glass", opacity: 0.5 }),
      ticks
    )
  );
}

export const Component = RainGauge;
export default RainGauge;
