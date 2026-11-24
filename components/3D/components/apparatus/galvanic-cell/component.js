import { P, grp } from "../../_shared/lab-kit.js";

export function GalvanicCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, connected = true, ...rest }) {
  const beaker = (x, plateKind, liquidColor) =>
    grp(
      { position: [x, 0, 0] },
      P.cyl([0.13, 0.13, 0.2, 36, 1, true], { at: [0, 0.14, 0], kind: "clear" }),
      P.disc([0.13, 36], { at: [0, 0.042, 0], rot: [-Math.PI / 2, 0, 0], kind: "clear" }),
      P.cyl([0.124, 0.124, 0.12, 32], { at: [0, 0.1, 0], kind: "water", color: liquidColor, opacity: 0.55 }),
      P.box([0.018, 0.22, 0.08], { at: [0, 0.2, 0], kind: plateKind }),
      P.box([0.05, 0.02, 0.1], { at: [0, 0.31, 0], kind: "copper" })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.035, 0.36], { at: [0, 0.017, 0], kind: "darkWood" }),
    beaker(-0.22, "zinc", "#bfe3f2"),
    beaker(0.22, "copper", "#9fc7e8"),
    grp(
      { position: [0, 0, -0.08] },
      P.cyl([0.018, 0.018, 0.2, 16], { at: [-0.22, 0.24, 0], kind: "clear" }),
      P.cyl([0.018, 0.018, 0.2, 16], { at: [0.22, 0.24, 0], kind: "clear" }),
      P.cyl([0.018, 0.018, 0.38, 16], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "clear" }),
      P.sph([0.018, 14, 10], { at: [-0.22, 0.34, 0], kind: "clear" }),
      P.sph([0.018, 14, 10], { at: [0.22, 0.34, 0], kind: "clear" }),
      P.cyl([0.015, 0.015, 0.18, 14], { at: [-0.22, 0.23, 0], kind: "water", color: "#e8d27a", opacity: 0.9 }),
      P.cyl([0.015, 0.015, 0.18, 14], { at: [0.22, 0.23, 0], kind: "water", color: "#e8d27a", opacity: 0.9 }),
      P.cyl([0.015, 0.015, 0.34, 14], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#e8d27a", opacity: 0.9 })
    ),
    connected && P.cyl([0.008, 0.008, 0.44, 8], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    connected && P.cyl([0.008, 0.008, 0.12, 8], { at: [-0.22, 0.38, 0], kind: "copper" }),
    connected && P.cyl([0.008, 0.008, 0.12, 8], { at: [0.22, 0.38, 0], kind: "copper" }),
    connected && P.cyl([0.055, 0.055, 0.075, 24], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.4 }),
    connected && P.sph([0.032, 16, 12], { at: [0, 0.44, 0], kind: "bulbOn", opacity: 0.75 })
  );
}

export const Component = GalvanicCell;
export default GalvanicCell;
