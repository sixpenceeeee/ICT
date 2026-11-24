/* @component insect-life-specimen */
// 昆虫生活史标本盒:家蚕卵/幼虫/蛹/成虫四格,桑叶衬底,玻璃面盖,stage 参数抬离对应虫态
import { P, grp } from "../../_shared/lab-kit.js";

function leaf() {
  return grp(
    {},
    P.sph([1, 16, 10], { scl: [0.033, 0.002, 0.02], kind: "leaf" }),
    P.box([0.002, 0.001, 0.036], { at: [0, 0.001, 0], kind: "wax", color: "#2f6a2a" })
  );
}

export function InsectLifeSpecimen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 3, ...rest }) {
  const s = Math.max(0, Math.min(3, Math.round(stage)));
  const cell = (i, x) => {
    const pos = [x, 0.02, 0];
    if (i === 0) {
      const eggs = Array.from({ length: 10 }, (_, j) =>
        P.sph([0.0035, 8, 6], { key: "e" + j, at: [-0.02 + (j % 5) * 0.01, 0.007, j % 2 ? 0.006 : -0.006], kind: "wax", color: "#c8b070" })
      );
      return grp({ key: "cell0", position: pos }, leaf(), ...eggs);
    }
    if (i === 1) {
      const body = Array.from({ length: 9 }, (_, j) => {
        const t = j / 8;
        return P.sph([0.0065, 10, 8], { key: "l" + j, scl: [1, 0.85, 1], at: [-0.03 + t * 0.06, 0.007 + Math.sin(t * Math.PI) * 0.006, Math.sin(t * Math.PI * 1.2) * 0.008], kind: "wax", color: "#6a7a96" });
      });
      return grp({ key: "cell1", position: pos }, leaf(), ...body, P.sph([0.0075, 10, 8], { at: [0.036, 0.012, 0.007], kind: "wax", color: "#3a4250" }));
    }
    if (i === 2) {
      return grp(
        { key: "cell2", position: pos, rotation: [0, 0, 0.12] },
        leaf(),
        P.sph([1, 12, 10], { scl: [0.009, 0.01, 0.009], at: [0, 0.005, 0], kind: "wax", color: "#8a6440" }),
        P.sph([1, 12, 10], { scl: [0.008, 0.008, 0.008], at: [0, 0.016, 0], kind: "wax", color: "#8a6440" }),
        P.sph([1, 10, 8], { scl: [0.006, 0.006, 0.006], at: [0, 0.024, 0], kind: "wax", color: "#7a5636" }),
        P.box([0.005, 0.02, 0.003], { at: [0, 0.012, 0.01], kind: "wax", color: "#6a4c30" })
      );
    }
    return grp(
      { key: "cell3", position: pos },
      leaf(),
      P.cap([0.005, 0.024, 4, 8], { rot: [0, 0, Math.PI / 2], at: [0, 0.012, 0], kind: "wax", color: "#d8d0be" }),
      P.sph([0.005, 10, 8], { at: [0.018, 0.014, 0], kind: "wax", color: "#c4bca8" }),
      P.cyl([0.001, 0.001, 0.02, 6], { at: [0.026, 0.02, 0.006], rot: [0, 0, 0.9], kind: "wax", color: "#3a4250" }),
      P.cyl([0.001, 0.001, 0.02, 6], { at: [0.026, 0.02, -0.006], rot: [0, 0, -0.9], kind: "wax", color: "#3a4250" }),
      P.sph([1, 14, 8], { scl: [0.026, 0.0018, 0.012], at: [-0.014, 0.01, 0.013], rot: [0, 0, -0.35], kind: "wax", color: "#e6ddc8" }),
      P.sph([1, 14, 8], { scl: [0.026, 0.0018, 0.012], at: [-0.014, 0.01, -0.013], rot: [0, 0, 0.35], kind: "wax", color: "#e6ddc8" }),
      P.sph([1, 12, 8], { scl: [0.016, 0.0018, 0.009], at: [-0.01, 0.01, 0.016], rot: [0, 0, -0.55], kind: "wax", color: "#dcd2b8" }),
      P.sph([1, 12, 8], { scl: [0.016, 0.0018, 0.009], at: [-0.01, 0.01, -0.016], rot: [0, 0, 0.55], kind: "wax", color: "#dcd2b8" })
    );
  };
  return grp(
    { position: at, rotation, scale, ...rest },
    // 盒体:底板 + 四壁 + 三隔板
    P.box([0.36, 0.012, 0.24], { at: [0, 0.006, 0], kind: "darkWood" }),
    P.box([0.36, 0.042, 0.012], { at: [0, 0.033, 0.114], kind: "darkWood" }),
    P.box([0.36, 0.042, 0.012], { at: [0, 0.033, -0.114], kind: "darkWood" }),
    P.box([0.012, 0.042, 0.24], { at: [-0.174, 0.033, 0], kind: "darkWood" }),
    P.box([0.012, 0.042, 0.24], { at: [0.174, 0.033, 0], kind: "darkWood" }),
    P.box([0.008, 0.042, 0.216], { at: [-0.09, 0.033, 0], kind: "darkWood" }),
    P.box([0.008, 0.042, 0.216], { at: [0, 0.033, 0], kind: "darkWood" }),
    P.box([0.008, 0.042, 0.216], { at: [0.09, 0.033, 0], kind: "darkWood" }),
    P.box([0.075, 0.006, 0.21], { at: [-0.135, 0.015, 0], kind: "wax", color: "#e8e0d0" }),
    P.box([0.075, 0.006, 0.21], { at: [-0.045, 0.015, 0], kind: "wax", color: "#e8e0d0" }),
    P.box([0.075, 0.006, 0.21], { at: [0.045, 0.015, 0], kind: "wax", color: "#e8e0d0" }),
    P.box([0.075, 0.006, 0.21], { at: [0.135, 0.015, 0], kind: "wax", color: "#e8e0d0" }),
    [0, 1, 2, 3].map((i) => cell(i, [-0.135, -0.045, 0.045, 0.135][i])),
    // 玻璃面盖 + 高亮虫态:红点标记与黄铜指示针(针顶低于玻璃)
    P.box([0.348, 0.004, 0.228], { at: [0, 0.052, 0], kind: "glass" }),
    P.disc([0.006, 16], { at: [-0.135 + s * 0.09, 0.019, 0.092], rot: [-Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.0015, 0.0015, 0.026, 6], { at: [-0.135 + s * 0.09 + 0.012, 0.032, 0.092], kind: "brass" })
  );
}

export const Component = InsectLifeSpecimen;
export default InsectLifeSpecimen;
