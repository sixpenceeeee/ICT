/* @component pinch-clamp */
// 止水夹——塑料簧式管夹:夹体+压臂+上下夹齿,夹住一小段乳胶管;
// closed 为 true/1 时夹齿压瘪管段,false/0 时压臂抬起松开
import { P, grp } from "../../_shared/lab-kit.js";

export function PinchClamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, closed = true, ...rest }) {
  const c = typeof closed === "number" ? Math.max(0, Math.min(1, closed)) : closed ? 1 : 0;
  const open = (1 - c) * 0.5; // 压臂绕后部轴的抬起角
  // 被夹的乳胶管:中段水平、两端斜落至台面
  const run = 0.045;
  const drop = 0.063;
  const tail = Math.hypot(run, drop);
  const a = Math.asin(run / tail);
  const hose = { kind: "rubber", color: "#d4d6cf" };
  return grp(
    { position: at, rotation, scale, ...rest },
    // 乳胶管中段与两端落地段
    P.cyl([0.011, 0.011, 0.12, 18], { at: [0, 0.075, 0], rot: [0, 0, Math.PI / 2], ...hose }),
    P.cyl([0.011, 0.011, tail, 12], { at: [-0.0825, 0.0435, 0], rot: [0, 0, Math.PI - a], ...hose }),
    P.cyl([0.011, 0.011, tail, 12], { at: [0.0825, 0.0435, 0], rot: [0, 0, -(Math.PI - a)], ...hose }),
    // 夹体:后立柱 + 下臂(固定)
    P.box([0.022, 0.08, 0.028], { at: [-0.05, 0.082, 0], kind: "plastic" }),
    P.box([0.08, 0.014, 0.026], { at: [-0.008, 0.059, 0], kind: "plastic" }),
    ...[-0.04, -0.02, 0].map((tx) => P.box([0.008, 0.006, 0.02], { key: "lt" + tx, at: [tx, 0.07, 0], kind: "plastic" })),
    // 压臂(绕后轴转动)+ 上夹齿 + 手压柄
    grp(
      { key: "arm", position: [-0.05, 0.122, 0], rotation: [0, 0, open] },
      P.box([0.085, 0.014, 0.026], { at: [0.02, -0.03, 0], kind: "blue" }),
      ...[0.01, 0.03, 0.05].map((tx) => P.box([0.008, 0.006, 0.02], { key: "ut" + tx, at: [tx, -0.041, 0], kind: "blue" })),
      P.box([0.026, 0.012, 0.028], { at: [-0.028, 0.006, 0], rot: [0, 0, 0.55], kind: "blue" })
    ),
    // 扭簧(双圈)与转轴
    P.tor([0.017, 0.0035, 6, 18], { at: [-0.05, 0.122, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    P.tor([0.014, 0.0035, 6, 18], { at: [-0.044, 0.122, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    P.cyl([0.004, 0.004, 0.034, 10], { at: [-0.05, 0.122, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
  );
}

export const Component = PinchClamp;
export default PinchClamp;
