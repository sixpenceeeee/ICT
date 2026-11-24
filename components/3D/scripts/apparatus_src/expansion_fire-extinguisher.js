/* @component fire-extinguisher */
// 灭火器——红色瓶体+黑胶管喷嘴+压力表+保险销+底座,pressurized 控制指针在绿区
import { P, grp } from "../../_shared/lab-kit.js";

export function FireExtinguisher({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, pressurized = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 黑色塑料底座 + 红色筒身(上下收口球面)
    P.cyl([0.082, 0.09, 0.03, 28], { at: [0, 0.015, 0], kind: "black" }),
    P.cyl([0.072, 0.078, 0.32, 28], { at: [0, 0.2, 0], kind: "red" }),
    P.sph([0.078, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.36, 0], scl: [1, 0.55, 1], kind: "red" }),
    P.sph([0.078, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, 0.045, 0], scl: [1, 0.5, 1], kind: "red" }),
    // 白色标签环带
    P.cyl([0.0755, 0.0755, 0.075, 28, 1, true], { at: [0, 0.21, 0], kind: "white" }),
    // 黄铜阀头 + 双压把
    P.cyl([0.026, 0.03, 0.05, 18], { at: [0, 0.425, 0], kind: "brass" }),
    P.box([0.055, 0.01, 0.018], { at: [0.015, 0.462, 0], kind: "steel" }),
    P.box([0.05, 0.008, 0.016], { at: [0.012, 0.447, 0], rot: [0, 0, 0.12], kind: "steel" }),
    // 压力表(表盘朝 +Z,针随 pressurized 摆动)
    grp({ key: "gauge", position: [0.034, 0.425, 0.03] },
      P.cyl([0.006, 0.006, 0.024, 8], { at: [-0.014, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.cyl([0.02, 0.02, 0.016, 18], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.disc([0.017, 20], { at: [0, 0, 0.008], kind: "white" }),
      P.tor([0.017, 0.003, 6, 20], { at: [0, 0, 0.008], kind: "brass" }),
      grp({ key: "needle", position: [0, 0, 0.0095], rotation: [0, 0, pressurized ? 0.6 : 2.6] },
        P.box([0.014, 0.0028, 0.0012], { at: [0.006, 0, 0], kind: "darkIron" })
      )
    ),
    // 保险销 + 铅封小牌
    P.cyl([0.0028, 0.0028, 0.048, 8], { at: [0.004, 0.452, 0.018], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.011, 0.002, 6, 14], { at: [-0.026, 0.452, 0.018], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    P.box([0.02, 0.026, 0.002], { at: [-0.03, 0.428, 0.018], rot: [0.3, 0, 0], kind: "red" }),
    // 黑胶管:阀侧引出 → 竖直贴壁 → 底部喇叭喷嘴
    P.sph([0.013, 10, 8], { at: [-0.012, 0.415, -0.012], kind: "black" }),
    P.cyl([0.009, 0.009, 0.091, 10], { at: [-0.0335, 0.375, -0.012], rot: [0, 0, 2.649], kind: "black" }),
    P.sph([0.013, 10, 8], { at: [-0.055, 0.335, -0.012], kind: "black" }),
    P.cyl([0.009, 0.009, 0.245, 10], { at: [-0.055, 0.2125, -0.012], kind: "black" }),
    P.cone([0.017, 0.055, 14], { at: [-0.055, 0.06, -0.012], rot: [Math.PI, 0, 0], kind: "black" }),
    P.box([0.012, 0.032, 0.018], { at: [-0.043, 0.093, -0.012], kind: "black" })
  );
}

export const Component = FireExtinguisher;
export default FireExtinguisher;
