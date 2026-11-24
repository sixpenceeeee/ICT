/* @component wet-dry-bulb-thermometer */
// 干湿球温度表:木挂板白底刻度,左右并排双温度计(干球/湿球),湿球带纱布套+小水杯+托板,dryTemp/wetTemp 参数驱动两支液柱高度
import { P, grp } from "../../_shared/lab-kit.js";

function columnHeight(t) {
  return 0.02 + Math.max(0, Math.min(1, t / 50)) * 0.18;
}

// 单支温度计:玻璃管+球泡+液柱+两侧刻度,挂在刻度板前
function thermometer(x, t) {
  const col = columnHeight(t);
  return grp(
    { key: "th" + x, position: [x, 0.03, 0.02] },
    P.cyl([0.008, 0.008, 0.24, 12], { at: [0, 0.16, 0], kind: "clear", opacity: 0.5 }),
    P.sph([0.016, 14, 10], { at: [0, 0.028, 0], kind: "clear", opacity: 0.5 }),
    P.cyl([0.0045, 0.0045, col, 8], { at: [0, 0.032 + col / 2, -0.002], kind: "red" }),
    [-0.014, 0.014].map((dx, s) =>
      Array.from({ length: 6 }, (_, i) =>
        P.box([0.008, 0.002, 0.002], { key: "tk" + s + i, at: [dx, 0.05 + i * 0.036, -0.004], kind: "black" })
      )
    )
  );
}

export function WetDryBulbThermometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, dryTemp = 24, wetTemp = 18, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座 + 木挂板 + 白底刻度板
    P.box([0.2, 0.024, 0.12], { at: [0, 0.012, 0], kind: "darkWood" }),
    P.box([0.24, 0.4, 0.018], { at: [0, 0.224, 0], kind: "darkWood" }),
    P.box([0.21, 0.35, 0.005], { at: [0, 0.225, 0.012], kind: "porcelain" }),
    // 顶部黄铜挂环
    P.cyl([0.006, 0.006, 0.022, 10], { at: [0, 0.432, 0], kind: "brass" }),
    P.tor([0.018, 0.004, 8, 24], { at: [0, 0.452, 0], kind: "brass" }),
    // 干球温度表(左)
    thermometer(-0.052, dryTemp),
    // 湿球温度表(右):纱布套 + 小水杯 + 托板
    thermometer(0.052, wetTemp),
    P.cyl([0.019, 0.019, 0.034, 14], { at: [0.052, 0.118, 0.02], kind: "white" }),
    P.box([0.07, 0.008, 0.05], { at: [0.052, 0.044, 0.02], kind: "darkWood" }),
    P.cyl([0.026, 0.022, 0.05, 14], { at: [0.052, 0.072, 0.02], kind: "clear", opacity: 0.45 }),
    P.cyl([0.02, 0.02, 0.03, 14], { at: [0.052, 0.066, 0.02], kind: "water" }),
    // 板面铭牌
    P.box([0.06, 0.018, 0.003], { at: [0, 0.37, 0.015], kind: "brass" })
  );
}

export const Component = WetDryBulbThermometer;
export default WetDryBulbThermometer;
