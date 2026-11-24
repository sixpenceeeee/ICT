import { P, grp } from "../../_shared/lab-kit.js";

export function DiffractionGrating({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, linesPerMm = 300, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.5, 0.03], { at: [0, 0.62, 0], kind: "black" }),
    P.box([0.4, 0.4, 0.008], { at: [0, 0.62, 0.02], kind: "film" }),
    Array.from({ length: 21 }, (_, i) =>
      P.box([0.0015, 0.4, 0.002], { key: "gr" + i, at: [-0.19 + i * 0.019, 0.62, 0.026], kind: "steel", opacity: 0.55 })
    ),
    P.tor([0.25, 0.016, 10, 44], { at: [0, 0.62, 0.03], kind: "brass" }),
    P.cyl([0.016, 0.02, 0.42, 14], { at: [0, 0.22, 0], kind: "steel" }),
    P.box([0.3, 0.035, 0.22], { at: [0, 0.018, 0], kind: "castIron" }),
    P.cyl([0.006, 0.006, 0.5, 8], { at: [0, 0.62, 0.6], rot: [0, 0, Math.PI / 2], kind: "white", opacity: 0.35 }),
    linesPerMm > 500 && P.box([0.03, 0.03, 0.01], { at: [0.2, 0.84, 0], kind: "deepRed" })
  );
}

export const Component = DiffractionGrating;
export default DiffractionGrating;
