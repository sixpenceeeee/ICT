import { P, grp } from "../../_shared/lab-kit.js";

export function ClinicalThermometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, temperature = 37.2, ...rest }) {
  const t = Math.max(35, Math.min(42, temperature));
  const x = -0.2 + ((t - 35) / 7) * 0.4;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cap([0.012, 0.42, 8, 14], { at: [0, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.022, 18, 14], { at: [-0.24, 0.014, 0], kind: "mercury" }),
    P.cyl([0.004, 0.004, 0.36, 8], { at: [0, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "mercury" }),
    P.cyl([0.005, 0.005, x + 0.2, 8], { at: [-0.2 + (x + 0.2) / 2, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.box([0.44, 0.004, 0.03], { at: [0, 0.028, 0], kind: "ivory" }),
    Array.from({ length: 15 }, (_, i) =>
      P.box([0.003, 0.003, i % 5 === 0 ? 0.03 : 0.018], { key: "tc" + i, at: [-0.2 + (i / 14) * 0.4, 0.03, 0], kind: "black" })
    ),
    P.box([0.5, 0.01, 0.05], { at: [0, 0.004, 0], kind: "ivory", opacity: 0.3 })
  );
}

export const Component = ClinicalThermometer;
export default ClinicalThermometer;
