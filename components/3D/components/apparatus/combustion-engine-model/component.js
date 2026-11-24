import { P, grp } from "../../_shared/lab-kit.js";

export function CombustionEngineModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.6, running = true, ...rest }) {
  const py = 0.24 + Math.sin(angle) * 0.05;
  const pinX = Math.sin(angle) * 0.055;
  const pinY = 0.13 + Math.cos(angle) * 0.055;
  const rodLen = Math.hypot(pinX, py - pinY);
  const rodAng = Math.atan2(pinX, py - pinY);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.7, 0.045, 0.34], { at: [0, 0.022, 0], kind: "castIron" }),
    grp(
      { position: [-0.16, 0, 0] },
      P.tor([0.12, 0.012, 8, 36], { at: [0, 0.078, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
      P.cyl([0.125, 0.125, 0.018, 36], { at: [0, 0.375, 0], kind: "darkIron" }),
      [0.5, 1.6, 2.7, 3.8].map((a, i) =>
        P.cyl([0.008, 0.008, 0.3, 8], {
          key: "wall" + i,
          at: [Math.sin(a) * 0.12, 0.22, Math.cos(a) * 0.12],
          kind: "steel",
        })
      ),
      P.cyl([0.03, 0.03, 0.035, 16], { at: [0, 0.4, 0], kind: "steel" }),
      P.box([0.02, 0.055, 0.02], { at: [-0.075, 0.4, 0], kind: "red" }),
      P.box([0.02, 0.055, 0.02], { at: [0.075, 0.4, 0], kind: "steel" }),
      P.cyl([0.108, 0.108, 0.08, 36], { at: [0, py, 0], kind: "aluminum" }),
      P.cyl([0.03, 0.03, 0.02, 16], { at: [0, py - 0.01, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.16, (py + pinY) / 2, 0.01], rotation: [0, 0, -rodAng] },
      P.box([0.03, rodLen, 0.03], { at: [0, 0, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.16, 0.13, 0.03], rotation: [0, 0, -angle] },
      P.box([0.045, 0.045, 0.035], { at: [0, 0.08, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.06, 12], { at: [0, 0.08, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.cyl([0.055, 0.055, 0.035, 28], { at: [-0.16, 0.13, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    grp(
      { position: [-0.16, 0.13, 0.1], rotation: [0, 0, -angle] },
      P.cyl([0.1, 0.1, 0.022, 36], { rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.tor([0.1, 0.014, 8, 36], { kind: "darkIron" }),
      P.cyl([0.055, 0.055, 0.03, 20], { at: [0, 0.055, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.box([0.1, 0.04, 0.08], { at: [0.14, 0.33, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.12, 8], { at: [0.06, 0.35, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.045, 0.02, 0.05], { at: [0.17, 0.36, 0.02], kind: "red" }),
    P.cyl([0.02, 0.02, 0.12, 12], { at: [0.14, 0.28, 0], kind: "steel" }),
    running && P.box([0.045, 0.01, 0.01], { at: [-0.16, 0.345, 0.055], kind: "orange", opacity: 0.7 })
  );
}

export const Component = CombustionEngineModel;
export default CombustionEngineModel;
