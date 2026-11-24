/* @component sundial */
// 日晷仪:木石底座 + 石制圆盘晷面(12 时辰刻线)+ 倾斜铜晷针,shadowAngle 参数驱动晷面投影线方位
import { P, grp } from "../../_shared/lab-kit.js";

export function Sundial({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, shadowAngle = 0.35, ...rest }) {
  const shadowYaw = (Math.max(0, Math.min(1, shadowAngle)) - 0.5) * 2.7;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return P.box([i % 3 === 0 ? 0.05 : 0.03, 0.004, 0.012], {
      key: "tick" + i,
      at: [Math.sin(a) * 0.16, 0.212, Math.cos(a) * 0.16],
      rot: [0, -a, 0],
      kind: "black",
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木底座 + 两级石雕基座
    P.box([0.46, 0.05, 0.36], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.13, 0.16, 0.09, 32], { at: [0, 0.095, 0], kind: "sand" }),
    P.cyl([0.19, 0.22, 0.035, 40], { at: [0, 0.155, 0], kind: "sand" }),
    // 石制晷面圆盘 + 黄铜缘圈
    P.cyl([0.3, 0.32, 0.04, 48], { at: [0, 0.19, 0], kind: "sand" }),
    P.tor([0.295, 0.006, 8, 64], { at: [0, 0.211, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    ticks,
    // 指北小标
    P.box([0.022, 0.003, 0.022], { at: [0, 0.2125, 0.24], kind: "deepRed" }),
    // 晷针:斜置铜片(倾角约 35°,即当地纬度),从黄铜基座长出
    P.cyl([0.016, 0.02, 0.024, 14], { at: [0, 0.222, 0], kind: "brass" }),
    grp({ position: [0, 0.226, 0], rotation: [0, 0, -0.62] },
      P.box([0.014, 0.2, 0.004], { at: [0, 0.1, 0], kind: "brass" })
    ),
    // 投影线:从晷针根部扫过晷面的暗色影子
    P.box([0.17, 0.002, 0.02], {
      at: [Math.cos(shadowYaw) * 0.09, 0.2115, -Math.sin(shadowYaw) * 0.09],
      rot: [0, shadowYaw, 0],
      kind: "black",
      opacity: 0.55,
    }),
    P.box([0.2, 0.02, 0.06], { at: [0, 0.05, 0.19], kind: "ivory" })
  );
}

export const Component = Sundial;
export default Sundial;
