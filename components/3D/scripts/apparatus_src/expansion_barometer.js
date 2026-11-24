/* @component barometer */
// 空盒气压计：黄铜圆壳 + 白底黑字刻度盘 + 指针，顶部悬挂环，座式摆放，pressure 参数驱动指针角度
import { P, grp } from "../../_shared/lab-kit.js";

export function Barometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, pressure = 101.3, ...rest }) {
  const ratio = Math.max(0, Math.min(1, (pressure - 95) / 10));
  const needleA = -2.3 + ratio * 4.6;
  const ticks = Array.from({ length: 21 }, (_, i) => {
    const a = -2.3 + (i / 20) * 4.6;
    return P.box([0.005, i % 5 === 0 ? 0.032 : 0.018, 0.002], {
      key: "bt" + i,
      at: [Math.sin(a) * 0.102, Math.cos(a) * 0.102, 0.031],
      rot: [0, 0, -a],
      kind: "black",
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木质底座 + 黄铜立柱
    P.box([0.22, 0.04, 0.16], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.02, 0.026, 0.13, 16], { at: [0, 0.105, 0], kind: "brass" }),
    // 圆形黄铜表壳
    grp(
      { key: "case", position: [0, 0.3, 0] },
      P.cyl([0.14, 0.14, 0.05, 48], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.tor([0.135, 0.011, 10, 48], { at: [0, 0, 0.025], kind: "brass" }),
      P.disc([0.128, 48], { at: [0, 0, 0.02], kind: "ivory" }),
      ticks,
      P.box([0.05, 0.016, 0.002], { at: [0, -0.052, 0.031], kind: "black" }),
      grp(
        { rotation: [0, 0, -needleA] },
        P.box([0.008, 0.115, 0.002], { at: [0, 0.03, 0.0285], kind: "deepRed" }),
        P.cyl([0.009, 0.009, 0.012, 14], { at: [0, 0, 0.031], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      ),
      P.disc([0.126, 48], { at: [0, 0, 0.038], kind: "glass", opacity: 0.25 }),
      P.cyl([0.008, 0.008, 0.02, 10], { at: [0, 0.15, 0], kind: "brass" }),
      P.tor([0.02, 0.005, 8, 20], { at: [0, 0.172, 0], kind: "brass" })
    )
  );
}

export const Component = Barometer;
export default Barometer;
