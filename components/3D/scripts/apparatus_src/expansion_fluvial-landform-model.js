/* @component fluvial-landform-model */
// 流水地貌模型:长条底板自上游 V 形峡谷经中游蛇曲到下游冲积扇与三角洲,蓝色河道蜿蜒入海,stage 高亮对应河段
import { P, grp } from "../../_shared/lab-kit.js";

const WAY = [
  [-0.66, 0.02, 0.21], [-0.5, 0.0, 0.21], [-0.38, 0.1, 0.206],
  [-0.22, -0.06, 0.203], [-0.06, 0.09, 0.203], [0.1, -0.05, 0.203],
  [0.26, 0.06, 0.203], [0.4, 0.0, 0.203], [0.53, 0.0, 0.203]
];

export function FluvialLandformModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 1, ...rest }) {
  const zone = Math.max(0, Math.min(2, Math.round(stage)));
  const zx = [-0.52, -0.05, 0.45][zone];
  const river = WAY.slice(0, -1).map((p, i) => {
    const q = WAY[i + 1];
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const r = 0.012 + i * 0.0015;
    return P.cyl([r, r, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.02, 8], {
      key: "rv" + i,
      at: [(p[0] + q[0]) / 2, (p[2] + q[2]) / 2, (p[1] + q[1]) / 2],
      rot: [0, -a, Math.PI / 2],
      kind: "water"
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 长条底板:上游基岩谷地、中游草甸平原、下游沙质平原与海
    P.box([1.4, 0.18, 0.62], { at: [0, 0.09, 0], kind: "soil" }),
    P.box([0.68, 0.02, 0.56], { at: [-0.03, 0.19, 0], kind: "leaf" }),
    P.box([0.44, 0.015, 0.56], { at: [0.47, 0.1875, 0], kind: "sand" }),
    // 上游 V 形峡谷:两坡相夹、谷底窄流、山顶尖峰
    P.box([0.32, 0.1, 0.2], { at: [-0.52, 0.25, -0.21], rot: [0.32, 0, 0], kind: "sand", color: "#8f8f88" }),
    P.box([0.32, 0.1, 0.2], { at: [-0.52, 0.25, 0.21], rot: [-0.32, 0, 0], kind: "sand", color: "#8f8f88" }),
    P.box([0.36, 0.03, 0.12], { at: [-0.52, 0.195, 0.01], kind: "sand", color: "#6e6e68" }),
    P.cone([0.07, 0.16, 12], { at: [-0.62, 0.34, -0.18], kind: "sand", color: "#8f8f88" }),
    P.cone([0.06, 0.13, 12], { at: [-0.4, 0.325, 0.2], kind: "sand", color: "#8f8f88" }),
    // 中游蛇曲凸岸点坝
    ...[[-0.14, 0.03], [0.2, -0.02]].map(([x, z], i) =>
      P.sph([1, 14, 10], { key: "bar" + i, scl: [0.045, 0.012, 0.03], at: [x, 0.205, z], kind: "sand" })
    ),
    // 下游冲积扇 + 三角洲入海
    P.cone([0.13, 0.03, 24], { at: [0.42, 0.185, 0.02], kind: "sand", color: "#dbc78e" }),
    P.box([0.2, 0.02, 0.56], { at: [0.59, 0.185, 0], kind: "water" }),
    P.cyl([0.075, 0.075, 0.016, 3], { at: [0.55, 0.19, 0], rot: [0, Math.PI / 2, 0], kind: "sand", color: "#dbc78e" }),
    river,
    // 河段高亮指示针 + 三段铭牌
    grp(
      { position: [zx, 0.36, 0] },
      P.cyl([0.005, 0.005, 0.08, 8], { at: [0, -0.02, 0], kind: "red", opacity: 0.6 }),
      P.cone([0.024, 0.06, 12], { rot: [Math.PI, 0, 0], kind: "red", opacity: 0.75 })
    ),
    ...[-0.52, -0.05, 0.45].map((x, i) =>
      P.box([0.14, 0.016, 0.032], { key: "lb" + i, at: [x, 0.19, 0.3], kind: "ivory" })
    )
  );
}

export const Component = FluvialLandformModel;
export default FluvialLandformModel;
