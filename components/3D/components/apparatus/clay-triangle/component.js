import { P, grp } from "../../_shared/lab-kit.js";

export function ClayTriangle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const arms = [0, 1, 2].map((k) => {
    const a = (k / 3) * Math.PI * 2 + Math.PI / 2;
    return P.cyl([0.022, 0.022, 0.34, 14], {
      key: "arm" + k,
      at: [Math.sin(a) * 0.15, 0.02, Math.cos(a) * 0.15],
      rot: [0, a + Math.PI / 2, Math.PI / 2],
      kind: "porcelain",
    });
  });
  return grp({ position: at, rotation, scale, ...rest }, ...arms, P.tor([0.17, 0.005, 6, 40], { at: [0, 0.02, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }), P.tor([0.17, 0.005, 6, 40], { at: [0, -0.01, 0], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.5 }));
}

export const Component = ClayTriangle;
export default ClayTriangle;
