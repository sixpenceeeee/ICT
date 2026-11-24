import { P, grp } from "../../_shared/lab-kit.js";

export function Volcano({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, eruption = 0.6, ...rest }) {
  const smoke = Array.from({ length: Math.round(6 + eruption * 10) }, (_, i) =>
    P.sph([0.05 + (i % 3) * 0.02, 12, 10], {
      key: "smoke" + i,
      at: [Math.sin(i * 1.7) * 0.08, 0.72 + i * 0.055, Math.cos(i * 1.3) * 0.08],
      kind: "white",
      opacity: 0.36 - i * 0.014,
    })
  );
  const lavas = [];
  for (const az of [0.25, 2.4, 4.55]) {
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const y = 0.69 - t * 0.6;
      const r = 0.1 + (0.52 * (0.71 - y)) / 0.66 + 0.012;
      lavas.push(
        P.sph([0.03 - t * 0.014, 10, 8], {
          key: "lava" + az + "-" + i,
          at: [Math.sin(az) * r, y, Math.cos(az) * r],
          kind: "magma",
        })
      );
    }
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.34, 0.05, 1.04], { at: [0, 0.025, 0], kind: "soil" }),
    P.cyl([0.1, 0.62, 0.66, 40, 1, true], { at: [0, 0.38, 0], kind: "soil" }),
    P.tor([0.1, 0.014, 8, 32], { at: [0, 0.705, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.cyl([0.095, 0.095, 0.02, 32], { at: [0, 0.69, 0], kind: "magma" }),
    ...lavas,
    ...smoke,
    eruption > 0.8 && P.sph([0.05, 12, 10], { at: [0.06, 0.86, -0.03], kind: "orange", opacity: 0.7 }),
    P.box([0.24, 0.02, 0.06], { at: [0, 0.06, 0.44], kind: "ivory" })
  );
}

export const Component = Volcano;
export default Volcano;
