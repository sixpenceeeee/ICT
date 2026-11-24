/* @component bio-prepared-slides */
// 生物玻片标本套装:木盒装 7 片染色玻片(标签色带区分),一片斜立展示,shown 指定展示片序号
import { P, grp } from "../../_shared/lab-kit.js";

const BANDS = ["#c23a32", "#2f6fb5", "#3f8f5a", "#e0b93c", "#8a5fb0", "#d97a2c", "#2a9a9a"];

function slide(color) {
  return grp(
    {},
    P.box([0.022, 0.005, 0.076], { kind: "glass" }),
    P.box([0.02, 0.002, 0.02], { at: [0, 0.0035, -0.024], kind: "wax", color }),
    P.sph([1, 12, 8], { scl: [0.007, 0.0018, 0.007], at: [0, 0.0035, 0.008], kind: "wax", color }),
    P.box([0.016, 0.002, 0.016], { at: [0, 0.0055, 0.008], kind: "glass", opacity: 0.5 })
  );
}

export function BioPreparedSlides({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, shown = 2, ...rest }) {
  const k = Math.max(0, Math.min(6, Math.round(shown)));
  const row = Array.from({ length: 7 }, (_, i) =>
    i === k ? null : grp({ key: "s" + i, position: [-0.096 + i * 0.032, 0.028, 0] }, slide(BANDS[i]))
  ).filter(Boolean);
  return grp(
    { position: at, rotation, scale, ...rest },
    // 盒体:底 + 四壁
    P.box([0.3, 0.014, 0.1], { at: [0, 0.007, 0], kind: "darkWood" }),
    P.box([0.3, 0.038, 0.01], { at: [0, 0.031, 0.045], kind: "darkWood" }),
    P.box([0.3, 0.038, 0.01], { at: [0, 0.031, -0.045], kind: "darkWood" }),
    P.box([0.01, 0.038, 0.1], { at: [-0.145, 0.031, 0], kind: "darkWood" }),
    P.box([0.01, 0.038, 0.1], { at: [0.145, 0.031, 0], kind: "darkWood" }),
    P.box([0.03, 0.012, 0.008], { at: [0, 0.037, 0.048], kind: "brass" }),
    // 盒盖向后掀开(过垂直后仰),内衬深绿绒布
    grp(
      { key: "lid", position: [0, 0.05, -0.045], rotation: [-1.9, 0, 0] },
      P.box([0.3, 0.014, 0.1], { at: [0, 0.007, 0.045], kind: "darkWood" }),
      P.box([0.28, 0.004, 0.085], { at: [0, -0.002, 0.045], kind: "wax", color: "#24402e" })
    ),
    row,
    // 展示片:立于盒前,上端后仰倚住盒体
    grp(
      { key: "shown", position: [0.06, 0.004, 0.105], rotation: [-1.9, 0, 0] },
      grp({ position: [0, 0, 0.038] }, slide(BANDS[k]))
    )
  );
}

export const Component = BioPreparedSlides;
export default BioPreparedSlides;
