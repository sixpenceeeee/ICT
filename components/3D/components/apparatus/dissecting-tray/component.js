import { P, grp } from "../../_shared/lab-kit.js";

export function DissectingTray({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.02, 0.42], { at: [0, 0.01, 0], kind: "steel" }),
    P.box([0.62, 0.06, 0.02], { at: [0, 0.05, 0.2], kind: "steel" }),
    P.box([0.62, 0.06, 0.02], { at: [0, 0.05, -0.2], kind: "steel" }),
    P.box([0.02, 0.06, 0.42], { at: [0.3, 0.05, 0], kind: "steel" }),
    P.box([0.02, 0.06, 0.42], { at: [-0.3, 0.05, 0], kind: "steel" }),
    P.box([0.56, 0.025, 0.36], { at: [0, 0.03, 0], kind: "wax" }),
    P.box([0.18, 0.012, 0.12], { at: [-0.1, 0.04, 0.02], kind: "water", color: "#c98a9a", opacity: 0.55 }),
    P.cyl([0.012, 0.012, 0.24, 10], { at: [0.16, 0.05, 0.08], rot: [0, 0.3, Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.2, 10], { at: [0.16, 0.05, -0.04], rot: [0, -0.2, Math.PI / 2], kind: "steel" })
  );
}

export const Component = DissectingTray;
export default DissectingTray;
