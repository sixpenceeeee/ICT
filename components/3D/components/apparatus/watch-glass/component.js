import { P, grp } from "../../_shared/lab-kit.js";

export function WatchGlass({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.22, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([radius * 2.2, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.26], { at: [0, -radius * 1.76, 0], kind: "glass" }),
    P.tor([radius, 0.008, 6, 44], { at: [0, 0.006, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.disc([radius * 0.28, 20], { at: [0.04, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "ivory" })
  );
}

export const Component = WatchGlass;
export default WatchGlass;
