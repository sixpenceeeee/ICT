/* @component resonance-pendulum */
// 受迫振动和共振摆：公共横梁挂摆长渐变的四只单摆，中央驱动摆经钢簧片带动横梁，等长摆共振摆幅最大
import { P, grp } from "../../_shared/lab-kit.js";

export function ResonancePendulum({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, bobs = 4, driveAmplitude = 0.35, ...rest }) {
  const n = Math.max(3, Math.min(4, Math.round(bobs)));
  const amp = Math.max(0, Math.min(0.8, driveAmplitude));
  const lengths = Array.from({ length: n }, (_, i) => 0.52 - i * (0.3 / (n - 1)));
  const matched = 1;
  const pendulum = (x, y, L, r, angle, kind, key, z) =>
    grp(
      { key, position: [x, y, z], rotation: [0, 0, angle] },
      P.cyl([0.0025, 0.0025, L, 6], { at: [0, -L / 2, 0], kind: "steel" }),
      P.sph([r, 18, 14], { at: [0, -L, 0], kind })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.05, 0.26], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.06, 0.838, 0.06], { at: [-0.41, 0.469, 0], kind: "wood" }),
    P.box([0.06, 0.838, 0.06], { at: [0.41, 0.469, 0], kind: "wood" }),
    P.box([0.92, 0.05, 0.06], { at: [0, 0.913, 0], kind: "brass" }),
    P.cyl([0.01, 0.01, 0.03, 12], { at: [-0.41, 0.888, 0], kind: "brass" }),
    P.cyl([0.01, 0.01, 0.03, 12], { at: [0.41, 0.888, 0], kind: "brass" }),
    P.box([0.46, 0.014, 0.018], { at: [0, 0.881, 0.085], kind: "steel" }),
    P.tor([lengths[matched], 0.002, 6, 20, 0.8], {
      at: [0, 0.874, 0.085],
      rot: [0, 0, -Math.PI / 2 - 0.4],
      kind: "steel",
      opacity: 0.45,
    }),
    Array.from({ length: n }, (_, i) => {
      const x = -0.27 + (i * 0.54) / (n - 1);
      const angle = i === matched ? -amp * 0.72 : i % 2 ? -0.02 : 0.02;
      return pendulum(x, 0.888, lengths[i], 0.024, angle, i === matched ? "brass" : "steel", "bob" + i, 0);
    }),
    pendulum(0, 0.874, lengths[matched], 0.044, -amp, "brass", "driver", 0.085)
  );
}

export const Component = ResonancePendulum;
export default ResonancePendulum;
