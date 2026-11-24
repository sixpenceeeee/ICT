import { P, grp } from "../../_shared/lab-kit.js";

export function ProjectileRamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 0.5, ballAt = 0.65, ...rest }) {
  const h = Math.max(0.28, Math.min(0.66, height));
  const x0 = -0.42;
  const y0 = h + 0.1;
  const x1 = -0.05;
  const y1 = 0.18;
  const len = Math.hypot(x1 - x0, y0 - y1);
  const ang = Math.atan2(y0 - y1, x1 - x0);
  const bx = x0 + (x1 - x0) * ballAt;
  const by = y0 + (y1 - y0) * ballAt;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.02, 0.05, 0.5], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.92, 0.72, 0.02], { at: [0.04, 0.4, -0.21], kind: "steel" }),
    P.box([0.88, 0.68, 0.006], { at: [0.04, 0.4, -0.198], kind: "ivory" }),
    Array.from({ length: 9 }, (_, i) =>
      P.box([0.86, 0.003, 0.002], { key: "gh" + i, at: [0.04, 0.08 + i * 0.08, -0.194], kind: "black", opacity: 0.45 })
    ),
    Array.from({ length: 9 }, (_, i) =>
      P.box([0.003, 0.66, 0.002], { key: "gv" + i, at: [-0.37 + i * 0.103, 0.4, -0.194], kind: "black", opacity: 0.45 })
    ),
    grp(
      { position: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rotation: [0, 0, ang] },
      P.box([len, 0.025, 0.12], { at: [0, 0, 0], kind: "aluminum" }),
      P.box([len, 0.05, 0.012], { at: [0, 0.03, 0.062], kind: "steel" }),
      P.box([len, 0.05, 0.012], { at: [0, 0.03, -0.062], kind: "steel" })
    ),
    P.box([0.05, h, 0.05], { at: [x0 - 0.03, h / 2 + 0.05, 0], kind: "steel" }),
    P.box([0.18, 0.03, 0.22], { at: [x0 - 0.03, 0.06, 0], kind: "castIron" }),
    P.box([0.1, 0.02, 0.13], { at: [x1 + 0.04, y1, 0], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.03, 20], { at: [bx, by + 0.045, 0], kind: "chrome" }),
    P.cyl([0.003, 0.003, 0.3, 6], { at: [x1 + 0.04, y1 - 0.15, 0], kind: "ivory" }),
    P.cone([0.018, 0.05, 10], { at: [x1 + 0.04, y1 - 0.32, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.05, 20], { at: [x0 - 0.03, 0.06, 0.16], kind: "brass" })
  );
}

export const Component = ProjectileRamp;
export default ProjectileRamp;
