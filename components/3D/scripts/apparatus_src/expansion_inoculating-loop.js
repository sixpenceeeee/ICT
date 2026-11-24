/* @component inoculating-loop */
// 接种环:胶木隔热柄(防滑环+尾帽+黄铜箍)+铬丝前端,loopOpen 环丝/直针两态,平放台面柄端微沉
import { P, grp } from "../../_shared/lab-kit.js";

export function InoculatingLoop({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, loopOpen = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 隔热柄:胶木杆 + 尾帽 + 三道防滑滚花环 + 黄铜连接箍
    grp(
      { key: "handle", position: [-0.17, 0.017, 0], rotation: [0, 0, -0.03] },
      P.cyl([0.013, 0.015, 0.16, 14], { rot: [0, 0, Math.PI / 2], kind: "bakelite" }),
      P.cyl([0.008, 0.008, 0.012, 10], { at: [-0.086, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.tor([0.006, 0.002, 6, 14], { at: [-0.087, 0, 0], rot: [0, Math.PI / 2, 0], kind: "chrome" }),
      ...[-0.045, 0, 0.045].map((x, i) =>
        P.tor([0.0135, 0.002, 6, 20], { key: "gr" + i, at: [x, 0, 0], rot: [0, Math.PI / 2, 0], kind: "black" })
      ),
      P.cyl([0.01, 0.01, 0.022, 12], { at: [0.086, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.cyl([0.011, 0.011, 0.008, 6], { at: [0.076, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
    ),
    // 铬丝杆:从柄箍水平伸向前方,过箍处有一道定位瓷珠
    P.cyl([0.0035, 0.0035, 0.09, 10], { at: [-0.045, 0.017, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.cyl([0.005, 0.005, 0.008, 10], { at: [-0.096, 0.017, 0], rot: [0, 0, Math.PI / 2], kind: "porcelain" }),
    // 两态前端:loopOpen=true 铂丝小环(可带菌膜)/ false 直针(短丝+锥尖)
    loopOpen
      ? grp(
          { key: "loop", position: [0, 0.017, 0] },
          P.cyl([0.003, 0.003, 0.018, 8], { at: [0.009, 0, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
          P.tor([0.012, 0.0022, 8, 24], { at: [0.03, 0, 0], kind: "chrome" }),
          P.disc([0.0095, 16], { at: [0.03, 0, 0], kind: "film", opacity: 0.45 })
        )
      : grp(
          { key: "needle", position: [0, 0.017, 0] },
          P.cyl([0.0025, 0.0025, 0.055, 8], { at: [0.028, 0, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
          P.cone([0.0025, 0.012, 8], { at: [0.061, 0, 0], rot: [0, 0, -Math.PI / 2], kind: "chrome" })
        )
  );
}

export const Component = InoculatingLoop;
export default InoculatingLoop;
