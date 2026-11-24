import { P, grp } from "../../_shared/lab-kit.js";

export function ResistanceBox({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1234, terminals = true, ...rest }) {
  const digits = String(Math.max(0, Math.min(9999, Math.round(value)))).padStart(4, "0").slice(-4).split("").map(Number);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.02, 0.14, 0.66], { at: [0, 0.07, 0], kind: "bakelite" }),
    P.box([0.98, 0.02, 0.62], { at: [0, 0.15, 0], kind: "black" }),
    digits.map((d, i) =>
      grp(
        { key: "dial" + i, position: [-0.36 + i * 0.24, 0.16, 0] },
        P.cyl([0.1, 0.1, 0.04, 40], { at: [0, 0.02, 0], kind: "brass" }),
        P.cyl([0.084, 0.084, 0.05, 40], { at: [0, 0.03, 0], kind: "ivory" }),
        P.box([0.014, 0.012, 0.08], { at: [0, 0.058, 0.032], rot: [0, (d / 10) * Math.PI * 2, 0], kind: "deepRed" }),
        Array.from({ length: 10 }, (_, k) =>
          P.box([0.006, 0.004, 0.018], {
            key: "tick" + k,
            at: [Math.sin((k / 10) * Math.PI * 2) * 0.074, 0.056, Math.cos((k / 10) * Math.PI * 2) * 0.074],
            rot: [0, (k / 10) * Math.PI * 2, 0],
            kind: "black",
          })
        )
      )
    ),
    P.box([0.34, 0.012, 0.09], { at: [0, 0.156, -0.22], kind: "ivory" }),
    terminals && P.cyl([0.035, 0.035, 0.08, 24], { at: [-0.34, 0.19, -0.24], kind: "brass" }),
    terminals && P.cyl([0.035, 0.035, 0.08, 24], { at: [0.34, 0.19, -0.24], kind: "brass" }),
    terminals && P.sph([0.045, 20, 16], { at: [-0.34, 0.24, -0.24], kind: "red" }),
    terminals && P.sph([0.045, 20, 16], { at: [0.34, 0.24, -0.24], kind: "black" })
  );
}

export const Component = ResistanceBox;
export default ResistanceBox;
