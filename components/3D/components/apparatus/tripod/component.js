import { P, grp } from "../../_shared/lab-kit.js";

export function Tripod({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 0.5, ...rest }) {
  const h = Math.max(0.2, height);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([0.3, 0.018, 10, 44], { at: [0, h, 0], rot: [Math.PI / 2, 0, 0], kind: "castIron" }),
    [0, 1, 2].map((k) =>
      P.cyl([0.016, 0.02, h, 12], {
        key: "leg" + k,
        at: [Math.sin((k / 3) * Math.PI * 2) * 0.15, h / 2, Math.cos((k / 3) * Math.PI * 2) * 0.15],
        rot: [Math.cos((k / 3) * Math.PI * 2) * 0.28, 0, -Math.sin((k / 3) * Math.PI * 2) * 0.28],
        kind: "castIron",
      })
    ),
    [0, 1, 2].map((k) =>
      P.tor([0.028, 0.01, 6, 16], {
        key: "ring" + k,
        at: [Math.sin((k / 3) * Math.PI * 2) * 0.3, h, Math.cos((k / 3) * Math.PI * 2) * 0.3],
        rot: [Math.PI / 2, 0, 0],
        kind: "castIron",
      })
    )
  );
}

export const Component = Tripod;
export default Tripod;
