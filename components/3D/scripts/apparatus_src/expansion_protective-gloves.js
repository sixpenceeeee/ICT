/* @component protective-gloves */
// 防护手套——一只自然摊开、一只横转 90° 对搭其上的乳胶手套;
// 五指用胶囊体,蓝胶色,第二只手指前垂表现搭放姿态
import { P, grp } from "../../_shared/lab-kit.js";

// 单只手套:掌心贴地、指尖朝 +Z、袖口朝 -Z;droop 让手指向前下弯(搭放姿态)
// 局部原点在掌心下方,手套整体厚度约 0.04m
function Glove({ key, droop = 0 }) {
  const fingers = [0.05, 0.062, 0.058, 0.044]; // 四指长度(米),中指最长
  return grp(
    { key },
    P.box([0.072, 0.02, 0.08], { at: [0, 0.011, 0], kind: "blue" }), // 手掌
    P.sph([0.037, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.02, -0.004], scl: [1, 0.4, 1.1], kind: "blue" }), // 手背隆起
    ...fingers.map((len, i) =>
      P.cap([0.0088, len, 6, 10], {
        key: "f" + i,
        at: [(i - 1.5) * 0.017, 0.011, 0.03 + len / 2],
        rot: [Math.PI / 2 + droop * (0.5 + i * 0.22), 0, (i - 1.5) * 0.06],
        kind: "blue",
      })
    ),
    P.cap([0.0095, 0.042, 6, 10], { at: [0.044, 0.011, 0.012], rot: [Math.PI / 2, 0, -0.95], kind: "blue" }), // 拇指
    P.cyl([0.03, 0.037, 0.034, 20, 1, true], { at: [0, 0.012, -0.055], rot: [Math.PI / 2, 0, 0], kind: "blue" }), // 翻边袖口
    P.tor([0.034, 0.005, 6, 20], { at: [0, 0.012, -0.071], rot: [Math.PI / 2, 0, 0], kind: "blue" }), // 袖口卷边
    P.box([0.06, 0.002, 0.05], { at: [-0.012, 0.0225, 0.02], rot: [0, 0.12, 0], kind: "blue", color: "#3a7cc0" }) // 掌纹压痕
  );
}

export function ProtectiveGloves({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 第一只:自然摊平在台面(掌心贴地、指尖朝 +Z)
    Glove({ key: "flat" }),
    // 第二只:横转 90° 对搭在第一只掌背上,手指下垂
    grp({ key: "draped", position: [0.075, 0.021, -0.008], rotation: [0, Math.PI / 2, 0] }, Glove({ key: "b", droop: 0.6 }))
  );
}

export const Component = ProtectiveGloves;
export default ProtectiveGloves;
