/* @component transpiration-demo */
// 蒸腾作用演示器(简易蒸腾计):带叶枝条经软木塞插入玻璃量管,油膜封液面;transpired 0~1 驱动液面沿刻度下降、红色指针随动
import { P, grp } from "../../_shared/lab-kit.js";

export function TranspirationDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, transpired = 0.35, ...rest }) {
  const t = Math.max(0, Math.min(1, transpired));
  const top = 0.315 - t * 0.225; // 液面高度:满管 0.315 → 蒸腾拉低至 0.09
  const h = Math.max(0.04, top - 0.045);
  // 固定刻度(长短相间)贴在量管前壁
  const ticks = Array.from({ length: 8 }, (_, i) =>
    P.box([0.02, i % 2 ? 0.006 : 0.012, 0.002], { key: "tk" + i, at: [0.03, 0.075 + i * 0.034, 0.014], kind: "black" })
  );
  // 叶片:原点为茎上着生点,叶柄伸向 +x,椭球叶身接在柄端
  const leaf = (k, at, rot, s = 1) =>
    grp({ key: k, position: at, rotation: rot },
      P.cyl([0.003, 0.003, 0.032 * s, 6], { at: [0.016 * s, 0, 0], rot: [0, 0, Math.PI / 2], kind: "leaf" }),
      P.sph([0.03 * s, 14, 10], { at: [0.05 * s, 0, 0], scl: [1, 0.22, 0.5], kind: "leaf" })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木底座 + 铁架立杆(底盘)与两道夹持臂
    P.box([0.2, 0.02, 0.18], { at: [0, 0.01, 0], kind: "darkWood" }),
    P.cyl([0.009, 0.009, 0.5, 12], { at: [-0.07, 0.26, -0.05], kind: "castIron" }),
    P.cyl([0.03, 0.035, 0.014, 20], { at: [-0.07, 0.007, -0.05], kind: "castIron" }),
    P.box([0.06, 0.012, 0.02], { at: [-0.04, 0.16, -0.05], kind: "castIron" }),
    P.box([0.014, 0.034, 0.03], { at: [-0.028, 0.16, -0.05], kind: "castIron" }),
    P.box([0.06, 0.012, 0.02], { at: [-0.04, 0.31, -0.05], kind: "castIron" }),
    P.box([0.014, 0.034, 0.03], { at: [-0.028, 0.31, -0.05], kind: "castIron" }),
    // 玻璃量管(下封口)+ 管内水柱(高度随 transpired 变化)
    P.cyl([0.026, 0.03, 0.3, 24, 1, true], { at: [0, 0.19, 0], kind: "glass" }),
    P.disc([0.026, 24], { at: [0, 0.042, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.022, 0.024, h, 20], { at: [0, 0.045 + h / 2, 0], kind: "water", opacity: 0.7 }),
    // 油膜封液面 + 随液面移动的红色读数指针 + 固定刻度
    P.disc([0.021, 20], { at: [0, top + 0.004, 0], rot: [-Math.PI / 2, 0, 0], kind: "film" }),
    P.box([0.018, 0.004, 0.003], { at: [0.032, top, 0.014], kind: "red" }),
    ticks,
    // 软木塞 + 主茎与两根分枝
    P.cyl([0.019, 0.027, 0.035, 16], { at: [0, 0.352, 0], kind: "cork" }),
    P.cyl([0.005, 0.007, 0.17, 8], { at: [0.004, 0.438, 0], rot: [0.06, 0, 0.08], kind: "darkWood" }),
    P.cyl([0.004, 0.005, 0.1, 8], { at: [0.042, 0.445, 0.008], rot: [0.08, 0, 0.72], kind: "darkWood" }),
    P.cyl([0.004, 0.005, 0.09, 8], { at: [-0.033, 0.468, -0.008], rot: [-0.08, 0, -0.62], kind: "darkWood" }),
    // 叶片五枚:主茎对生两枚 + 分枝端部两枚 + 顶叶一枚
    leaf("l1", [0.008, 0.47, 0.01], [0.1, 0.4, -0.6]),
    leaf("l2", [0.012, 0.5, 0.008], [-0.15, -0.35, 2.6]),
    leaf("l3", [0.075, 0.483, 0.012], [0.2, 0.3, -0.9], 0.8),
    leaf("l4", [-0.062, 0.505, -0.01], [0.15, -0.5, 2.3], 0.8),
    leaf("l5", [0.017, 0.532, 0], [-0.2, 0.2, 0.5], 0.85)
  );
}

export const Component = TranspirationDemo;
export default TranspirationDemo;
