/* @component planisphere */
// 活动星盘:下层星图盘(星点+星座连线)+ 上层镂空地平窗口盘(粗环+辐条+指标片),黄铜中轴铆钉,rotationHour 参数转动上层盘
import { P, grp } from "../../_shared/lab-kit.js";

const STARS = [
  [0.1, 0.13], [0.16, 0.04], [0.08, -0.08], [-0.04, 0.16], [-0.14, 0.1],
  [-0.17, -0.06], [-0.06, -0.15], [0.15, -0.11], [0.02, 0.02], [-0.11, -0.02],
];
const LINES = [[0, 1], [1, 2], [3, 4], [4, 5], [5, 6], [7, 1], [8, 9], [2, 7]];

function link(x1, z1, x2, z2, y) {
  const dx = x2 - x1, dz = z2 - z1;
  return P.box([Math.hypot(dx, dz), 0.003, 0.003], {
    at: [(x1 + x2) / 2, y, (z1 + z2) / 2],
    rot: [0, Math.atan2(-dz, dx), 0],
    kind: "ivory",
    opacity: 0.5,
  });
}

export function Planisphere({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rotationHour = 8, ...rest }) {
  const reteYaw = ((rotationHour % 24) / 24) * Math.PI * 2;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座 + 立柱 + 铭牌 + 托颈
    P.cyl([0.26, 0.3, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.026, 0.036, 0.5, 16], { at: [0, 0.29, 0], kind: "brass" }),
    P.box([0.1, 0.03, 0.008], { at: [0, 0.35, 0.034], kind: "ivory" }),
    P.cyl([0.018, 0.022, 0.09, 12], { at: [0, 0.58, 0], kind: "brass" }),
    // 下层星图盘:深蓝漆面 + 星点 + 星座连线
    grp({ position: [0, 0.6, 0] },
      P.cyl([0.29, 0.29, 0.018, 48], { kind: "water", color: "#22365e" }),
      STARS.map(([x, z], i) =>
        P.sph([i % 3 ? 0.007 : 0.011, 10, 8], { key: "st" + i, at: [x, 0.012, z], kind: "bulbOn", opacity: 0.9 })
      ),
      LINES.map(([a, b], i) => link(STARS[a][0], STARS[a][1], STARS[b][0], STARS[b][1], 0.011)),
      // 上层镂空窗口盘:粗环 + 四辐条 + 地平指标片,rotationHour 转动
      grp({ rotation: [0, reteYaw, 0] },
        P.tor([0.235, 0.04, 8, 64], { at: [0, 0.03, 0], rot: [Math.PI / 2, 0, 0], kind: "ivory" }),
        [0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return P.box([0.3, 0.016, 0.02], {
            key: "sp" + i,
            at: [Math.cos(a) * 0.115, 0.036, Math.sin(a) * 0.115],
            rot: [0, -a, 0],
            kind: "ivory",
          });
        }),
        P.box([0.13, 0.012, 0.026], { at: [0.22, 0.052, 0], kind: "brass" }),
        P.cyl([0.04, 0.04, 0.02, 24], { at: [0, 0.034, 0], kind: "brass" }),
        P.cyl([0.014, 0.02, 0.032, 14], { at: [0, 0.055, 0], kind: "brass" }),
        P.sph([0.017, 14, 10], { at: [0, 0.072, 0], kind: "brass" })
      )
    ),
    // 黄铜子午护圈
    P.tor([0.305, 0.008, 8, 64], { at: [0, 0.6, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
  );
}

export const Component = Planisphere;
export default Planisphere;
