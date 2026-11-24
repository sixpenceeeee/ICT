import { P, grp } from "../../_shared/lab-kit.js";

export function WaterCycle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rain = 0.6, ...rest }) {
  const drops = Array.from({ length: Math.round(rain * 18) }, (_, i) =>
    P.cyl([0.008, 0.004, 0.08, 8], {
      key: "drop" + i,
      at: [-0.42 + (i % 6) * 0.12 + Math.sin(i) * 0.02, 0.62 - Math.floor(i / 6) * 0.12, -0.18 + ((i * 7) % 5) * 0.07],
      kind: "water",
      opacity: 0.75,
    })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.3, 0.06, 0.9], { at: [0, 0.03, 0], kind: "soil" }),
    P.cyl([0.28, 0.5, 0.5, 32, 1, true], { at: [-0.34, 0.31, -0.06], kind: "green" }),
    P.cone([0.14, 0.3, 24], { at: [-0.34, 0.7, -0.06], kind: "leaf" }),
    P.box([0.52, 0.02, 0.8], { at: [0.36, 0.07, 0], kind: "water", opacity: 0.85 }),
    P.box([1.26, 0.012, 0.86], { at: [0, 0.065, 0], kind: "water", opacity: 0.25 }),
    P.cyl([0.09, 0.1, 0.05, 20], { at: [0.34, 0.75, 0.04], kind: "water", color: "#cfe6f2", opacity: 0.85 }),
    P.sph([0.15, 16, 12], { at: [0.5, 0.66, 0.02], kind: "white", opacity: 0.85 }),
    P.sph([0.1, 16, 12], { at: [0.6, 0.7, 0.04], kind: "white", opacity: 0.8 }),
    ...drops,
    P.cyl([0.007, 0.007, 0.42, 8], { at: [-0.16, 0.5, 0.1], rot: [0, 0, 0.35], kind: "red", opacity: 0.45 }),
    P.cone([0.022, 0.06, 10], { at: [-0.02, 0.68, 0.1], rot: [0, 0, -0.9], kind: "red", opacity: 0.5 }),
    P.cyl([0.007, 0.007, 0.3, 8], { at: [0.44, 0.3, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red", opacity: 0.4 }),
    P.cone([0.02, 0.05, 10], { at: [0.44, 0.3, 0.02], rot: [-Math.PI / 2, 0, 0], kind: "red", opacity: 0.45 }),
    P.sph([0.05, 16, 12], { at: [-0.62, 0.9, 0.2], kind: "bulbOn", opacity: 0.5 })
  );
}

export const Component = WaterCycle;
export default WaterCycle;
