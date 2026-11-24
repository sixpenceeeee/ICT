import { P, grp } from "../../_shared/lab-kit.js";

export function TestTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = 1, fill = 0.4, color = "#8fd0e8", ...rest }) {
  const r = 0.052 * size;
  const h = 0.3 * size;
  const lv = Math.max(0, Math.min(0.95, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([r, r, h, 28, 1, true], { at: [0, h / 2 + r, 0], kind: "glass" }),
    P.sph([r, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, r, 0], kind: "glass" }),
    P.tor([r, 0.008 * size, 8, 28], { at: [0, h + r, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([r * 0.94, r * 0.94, h * lv, 26], { at: [0, r + (h * lv) / 2 + 0.005, 0], kind: "water", color, opacity: 0.75 }),
    lv > 0 && P.sph([r * 0.94, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, r + 0.005, 0], kind: "water", color, opacity: 0.75 })
  );
}

export const Component = TestTube;
export default TestTube;
