/* @component rubber-tubing */
// 乳胶管——灰白橡胶软管,两端落地、中段自然下垂的一段弧;
// 形态 = 半圆下垂弧 + 两端落地斜段 + 贴地余量,落点处有压扁压痕
import { P, grp } from "../../_shared/lab-kit.js";

export function RubberTubing({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.5, color = "#d4d6cf", ...rest }) {
  const L = Math.max(0.25, Math.min(0.9, length)); // 管全长(米),决定弧与斜段比例
  const r = 0.011; // 管外径半径
  const R = L * 0.16; // 下垂弧半径
  const endH = Math.max(0.1, L * 0.3); // 弧两端离地高度
  const run = endH * 0.36; // 两端落地斜段的水平跨距
  const tail = Math.hypot(run, endH - r); // 斜段实长
  const a = Math.asin(run / tail); // 斜段倾角
  const tube = { kind: "rubber", color };
  return grp(
    { position: at, rotation, scale, ...rest },
    // 中段下垂半圆弧(开口朝下)
    P.tor([R, r, 10, 40, Math.PI], { at: [0, endH, 0], rot: [Math.PI, 0, 0], ...tube }),
    // 弧两端与斜段衔接的过渡球
    P.sph([r * 1.12, 12, 10], { at: [-R, endH, 0], ...tube }),
    P.sph([r * 1.12, 12, 10], { at: [R, endH, 0], ...tube }),
    // 左右两端落地斜段(管口斜切向地),落点后沿地面再拖出一小段余量
    P.cyl([r, r, tail, 12], { at: [-(R + run / 2), (endH + r) / 2, 0], rot: [0, 0, Math.PI - a], ...tube }),
    P.cyl([r, r, tail, 12], { at: [R + run / 2, (endH + r) / 2, 0], rot: [0, 0, -(Math.PI - a)], ...tube }),
    P.cyl([r, r, 0.05, 12], { at: [-(R + run + 0.025), r, 0], rot: [0, 0, Math.PI / 2], ...tube }),
    P.cyl([r, r, 0.05, 12], { at: [R + run + 0.025, r, 0], rot: [0, 0, Math.PI / 2], ...tube }),
    // 落点处橡胶被压扁的压痕(小扁球)与折弯环痕
    P.sph([r * 1.05, 12, 8], { at: [-(R + run), r, 0], scl: [1.3, 0.55, 1.15], ...tube }),
    P.sph([r * 1.05, 12, 8], { at: [R + run, r, 0], scl: [1.3, 0.55, 1.15], ...tube }),
    P.tor([r * 1.08, 0.0018, 6, 16], { at: [-(R + run), r * 1.8, 0], rot: [0, Math.PI / 2, 0], kind: "rubber", color: "#c2c4bd" }),
    P.tor([r * 1.08, 0.0018, 6, 16], { at: [R + run, r * 1.8, 0], rot: [0, Math.PI / 2, 0], kind: "rubber", color: "#c2c4bd" }),
    // 管口内圈的暗色断面(地面余量段的两端管口,朝外)
    // 断面盘片法线随管口朝向翻转
    P.disc([r * 0.8, 12], { at: [-(R + run + 0.05), r, 0], rot: [0, -Math.PI / 2, 0], kind: "black", opacity: 0.35 }),
    P.disc([r * 0.8, 12], { at: [R + run + 0.05, r, 0], rot: [0, Math.PI / 2, 0], kind: "black", opacity: 0.35 })
  );
}

export const Component = RubberTubing;
export default RubberTubing;
