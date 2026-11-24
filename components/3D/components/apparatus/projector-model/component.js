import { P, grp } from "../../_shared/lab-kit.js";

export function ProjectorModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, distance = 0.7, on = true, ...rest }) {
  const d = Math.max(0.4, distance);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.1, 0.3], { at: [0, 0.06, 0], kind: "darkIron" }),
    P.box([0.34, 0.16, 0.24], { at: [-0.04, 0.19, 0], kind: "castIron" }),
    P.cyl([0.06, 0.06, 0.16, 28], { at: [0.2, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.cyl([0.062, 0.062, 0.02, 28], { at: [0.29, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.5 }),
    P.box([0.12, 0.02, 0.18], { at: [0.06, 0.3, 0], kind: "steel" }),
    P.box([0.1, 0.004, 0.14], { at: [0.06, 0.315, 0], kind: "glass", opacity: 0.45 }),
    P.box([0.1, 0.06, 0.16], { at: [-0.18, 0.24, 0], kind: "black" }),
    on && P.sph([0.05, 20, 16], { at: [-0.18, 0.24, 0], kind: "bulbOn" }),
    on && P.cone([0.16, d, 28, 1, true], { at: [0.22 + d / 2, 0.22, 0], rot: [0, 0, -Math.PI / 2], kind: "yellow", opacity: 0.12 }),
    on && P.box([0.24, 0.16, 0.01], { at: [0.24 + d, 0.22, 0], kind: "ivory", opacity: 0.35 }),
    on && P.box([0.05, 0.09, 0.004], { at: [0.24 + d - 0.001, 0.24, 0], kind: "orange", opacity: 0.6 }),
    P.cyl([0.03, 0.03, 0.03, 16], { at: [0.16, 0.07, 0.1], kind: "brass" }),
    P.box([0.08, 0.02, 0.06], { at: [-0.18, 0.35, 0], kind: "steel" })
  );
}

export const Component = ProjectorModel;
export default ProjectorModel;
