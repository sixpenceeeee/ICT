/* @component first-aid-kit */
// 急救箱——白箱体+红十字标志+提手+搭扣,lidOpen 控制向后开盖(露出红色内衬)
import { P, grp } from "../../_shared/lab-kit.js";

export function FirstAidKit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lidOpen = 0, ...rest }) {
  const open = Math.max(0, Math.min(1, lidOpen));
  return grp(
    { position: at, rotation, scale, ...rest },
    // 箱体与四只防滑支脚
    P.box([0.24, 0.15, 0.13], { at: [0, 0.105, 0], kind: "white" }),
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) =>
      P.box([0.025, 0.03, 0.025], { key: "foot" + sx + sz, at: [sx * 0.095, 0.015, sz * 0.05], kind: "black" })
    ),
    // 箱口红色内衬与内置纱布盒(开盖可见)
    P.box([0.222, 0.012, 0.112], { at: [0, 0.174, 0], kind: "red" }),
    P.box([0.08, 0.03, 0.05], { at: [-0.04, 0.165, 0.01], kind: "ivory" }),
    // 箱体正面红十字
    P.box([0.07, 0.02, 0.004], { at: [0, 0.105, 0.0665], kind: "red" }),
    P.box([0.02, 0.07, 0.004], { at: [0, 0.105, 0.0665], kind: "red" }),
    // 后沿双铰链
    P.cyl([0.006, 0.006, 0.03, 10], { at: [0.08, 0.18, -0.066], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.006, 0.006, 0.03, 10], { at: [-0.08, 0.18, -0.066], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    // 箱盖(绕后沿上翻)+ 盖顶凸沿、提手与红十字
    grp(
      { key: "lid", position: [0, 0.18, -0.065], rotation: [-1.15 * open, 0, 0] },
      P.box([0.24, 0.045, 0.13], { at: [0, 0.0225, 0.065], kind: "white" }),
      P.box([0.23, 0.01, 0.12], { at: [0, 0.047, 0.065], kind: "white" }),
      P.box([0.07, 0.004, 0.02], { at: [0, 0.054, 0.065], kind: "red" }),
      P.box([0.02, 0.004, 0.07], { at: [0, 0.054, 0.065], kind: "red" }),
      P.tor([0.028, 0.005, 8, 18, Math.PI], { at: [0, 0.052, 0.065], kind: "black" })
    ),
    // 前沿双搭扣(扣座+扣舌)
    P.box([0.022, 0.028, 0.012], { at: [0.085, 0.185, 0.071], kind: "brass" }),
    P.box([0.022, 0.028, 0.012], { at: [-0.085, 0.185, 0.071], kind: "brass" }),
    P.box([0.014, 0.01, 0.008], { at: [0.085, 0.203, 0.073], kind: "brass" }),
    P.box([0.014, 0.01, 0.008], { at: [-0.085, 0.203, 0.073], kind: "brass" })
  );
}

export const Component = FirstAidKit;
export default FirstAidKit;
