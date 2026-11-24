import { P, grp } from "../../_shared/lab-kit.js";

export function Oscilloscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, amplitude = 0.7, waveform = "sine", ...rest }) {
  const amp = Math.max(0, Math.min(1, amplitude)) * 0.075;
  const trace = Array.from({ length: 44 }, (_, i) => {
    const x = -0.19 + i * 0.0085;
    const p = (i / 43) * Math.PI * 3;
    const y = (waveform === "square" ? Math.sign(Math.sin(p)) : Math.sin(p)) * amp;
    return P.box([0.006, 0.006, 0.004], { key: "tr" + i, at: [x, 0.24 + y, 0.196], kind: "green" });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.4, 0.36], { at: [0, 0.22, 0], kind: "castIron" }),
    P.box([0.42, 0.3, 0.02], { at: [-0.04, 0.24, 0.185], kind: "black" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.004, 0.26, 0.003], { key: "gv" + i, at: [-0.21 + i * 0.058, 0.24, 0.196], kind: "green", opacity: 0.22 })
    ),
    Array.from({ length: 5 }, (_, i) =>
      P.box([0.36, 0.004, 0.003], { key: "gh" + i, at: [-0.04, 0.13 + i * 0.055, 0.196], kind: "green", opacity: 0.22 })
    ),
    ...trace,
    P.cyl([0.035, 0.035, 0.05, 24], { at: [0.21, 0.13, 0.19], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.028, 0.028, 0.04, 20], { at: [0.21, 0.26, 0.19], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.018, 0.018, 0.05, 12], { at: [-0.22, 0.05, 0.18], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.005, 0.005, 0.4, 8], { at: [0.08, 0.03, 0.26], rot: [0.5, 0, 0.35], kind: "black" }),
    P.box([0.16, 0.03, 0.08], { at: [0, 0.04, 0.12], kind: "ivory" })
  );
}

export const Component = Oscilloscope;
export default Oscilloscope;
