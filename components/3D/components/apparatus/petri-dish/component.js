import { P, grp } from "../../_shared/lab-kit.js";

export function PetriDish({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = false, fill = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.2, 0.2, 0.05, 44, 1, true], { at: [0, 0.025, 0], kind: "glass" }),
    P.disc([0.2, 44], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.2, 0.008, 6, 44], { at: [0, 0.05, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    fill > 0 && P.cyl([0.185, 0.185, 0.022, 40], { at: [0, 0.016, 0], kind: "sand", opacity: 0.85 }),
    covered && P.cyl([0.21, 0.21, 0.035, 44, 1, true], { at: [0, 0.075, 0], kind: "glass" }),
    covered && P.tor([0.21, 0.008, 6, 44], { at: [0, 0.092, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = PetriDish;
export default PetriDish;
