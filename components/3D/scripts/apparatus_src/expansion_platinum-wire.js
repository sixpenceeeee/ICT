/* @component platinum-wire */
// 铂丝——焰色反应用:细直铂丝竖在玻璃柄棒顶端,银亮金属;
// loop 为 true 时丝端弯成小环,便于蘸取试样
import { P, grp } from "../../_shared/lab-kit.js";

export function PlatinumWire({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.05, rodLength = 0.13, loop = false, ...rest }) {
  const wl = Math.max(0.02, Math.min(0.15, length));
  const rl = Math.max(0.06, Math.min(0.25, rodLength));
  const top = rl + 0.006; // 柄棒顶面(含封珠高度)
  return grp(
    { position: at, rotation, scale, ...rest },
    // 玻璃柄棒(直棒立于台面,底缘一圈圆边)
    P.cyl([0.0055, 0.0065, rl, 18], {
      at: [0, rl / 2 + 0.004, 0],
      kind: "glass",
    }),
    P.tor([0.0062, 0.0016, 6, 20], {
      at: [0, 0.006, 0],
      rot: [Math.PI / 2, 0, 0],
      kind: "glass",
    }),
    // 顶端封珠(铂丝熔封进棒头)与穿丝座
    P.sph([0.0045, 12, 10], { at: [0, top, 0], kind: "glass" }),
    P.sph([0.0026, 10, 8], { at: [0, top + 0.0035, 0], kind: "glass" }),
    // 细直铂丝(银亮铬色)+ 丝端圆头
    P.cyl([0.0014, 0.0014, wl, 8], { at: [0, top + wl / 2, 0], kind: "chrome" }),
    P.sph([0.0021, 8, 6], { at: [0, top + wl, 0], kind: "chrome" }),
    // 可选:丝端弯成的小环,便于蘸取试样做焰色反应
    loop &&
      P.tor([0.0075, 0.0014, 6, 18], {
        key: "loop",
        at: [0, top + wl + 0.0062, 0],
        rot: [Math.PI / 2, 0, 0],
        kind: "chrome",
      })
  );
}

export const Component = PlatinumWire;
export default PlatinumWire;
