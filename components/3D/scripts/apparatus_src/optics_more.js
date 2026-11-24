/* @component camera-model */
import { P, grp } from "../../_shared/lab-kit.js";

export function CameraModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, aperture = 0.5, ...rest }) {
  const bellows = 0.12 + focus * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.3, 0.24, 0.24], { at: [-0.04, 0.16, 0], kind: "black" }),
    P.box([0.03, 0.2, 0.2], { at: [0.02, 0.16, 0], kind: "darkIron" }),
    Array.from({ length: 4 }, (_, i) =>
      P.tor([0.09 - i * 0.004, 0.008, 6, 24], { key: "bel" + i, at: [0.05 + (i / 3) * bellows, 0.16, 0], rot: [Math.PI / 2, 0, 0], kind: "rubber" })
    ),
    P.cyl([0.075, 0.075, bellows + 0.05, 28], { at: [0.05 + bellows / 2, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.cyl([0.08, 0.08, 0.03, 28], { at: [0.07 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    P.cyl([0.06, 0.06, 0.012, 28], { at: [0.09 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.55 }),
    P.cyl([0.062, 0.062, 0.008, 28], { at: [0.085 + bellows, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.03, 16], { at: [0.02, 0.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.06, 0.012, 0.04], { at: [-0.12, 0.29, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.02, 16], { at: [-0.1, 0.3, 0], kind: "brass" }),
    P.box([0.16, 0.12, 0.012], { at: [0.01, 0.16, 0], kind: "frostedGlass", opacity: 0.45 }),
    P.box([0.012, 0.06, 0.02], { at: [-0.02, 0.16, 0], rot: [0, 0, 0.2], kind: "black", opacity: 0.6 }),
    P.cyl([0.025, 0.025, 0.03, 16], { at: [-0.04, 0.03, 0], kind: "steel" }),
    aperture > 0.7 && P.tor([0.05, 0.004, 6, 24], { at: [0.09 + bellows, 0.16, 0], rot: [0, Math.PI / 2, 0], kind: "blue", opacity: 0.4 })
  );
}

export const Component = CameraModel;
export default CameraModel;

/* @component projector-model */
import { P, grp } from "../../_shared/lab-kit.js";

export function ProjectorModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, distance = 0.7, on = true, ...rest }) {
  const d = Math.max(0.4, distance);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.1, 0.3], { at: [0, 0.06, 0], kind: "darkIron" }),
    P.box([0.34, 0.16, 0.24], { at: [-0.04, 0.19, 0], kind: "castIron" }),
    P.cyl([0.06, 0.06, 0.16, 28], { at: [0.2, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.cyl([0.062, 0.062, 0.02, 28], { at: [0.29, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.5 }),
    P.box([0.12, 0.02, 0.18], { at: [0.06, 0.3, 0], kind: "steel" }),
    P.box([0.1, 0.004, 0.14], { at: [0.06, 0.315, 0], kind: "glass", opacity: 0.45 }),
    P.box([0.1, 0.06, 0.16], { at: [-0.18, 0.24, 0], kind: "black" }),
    on && P.sph([0.05, 20, 16], { at: [-0.18, 0.24, 0], kind: "bulbOn" }),
    on && P.cone([0.16, d, 28, 1, true], { at: [0.22 + d / 2, 0.22, 0], rot: [0, 0, -Math.PI / 2], kind: "yellow", opacity: 0.12 }),
    on && P.box([0.24, 0.16, 0.01], { at: [0.24 + d, 0.22, 0], kind: "ivory", opacity: 0.35 }),
    on && P.box([0.05, 0.09, 0.004], { at: [0.24 + d - 0.001, 0.24, 0], kind: "orange", opacity: 0.6 }),
    P.cyl([0.03, 0.03, 0.03, 16], { at: [0.16, 0.07, 0.1], kind: "brass" }),
    P.box([0.08, 0.02, 0.06], { at: [-0.18, 0.35, 0], kind: "steel" })
  );
}

export const Component = ProjectorModel;
export default ProjectorModel;

/* @component spectrometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function Spectrometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.7, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.05, 48], { at: [0, 0.025, 0], kind: "castIron" }),
    P.cyl([0.28, 0.28, 0.015, 48], { at: [0, 0.058, 0], kind: "ivory" }),
    Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return P.box([0.004, 0.004, 0.03], { key: "sp" + i, at: [Math.sin(a) * 0.255, 0.068, Math.cos(a) * 0.255], rot: [0, a, 0], kind: "black" });
    }),
    P.cyl([0.04, 0.045, 0.09, 20], { at: [0, 0.1, 0], kind: "brass" }),
    P.cyl([0.1, 0.1, 0.014, 36], { at: [0, 0.15, 0], kind: "brass" }),
    P.cyl([0.055, 0.055, 0.07, 3], { at: [0, 0.19, 0], kind: "clear" }),
    grp(
      { position: [-0.25, 0.19, 0] },
      P.cyl([0.03, 0.03, 0.3, 20], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.cyl([0.034, 0.034, 0.03, 20], { at: [0.15, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.box([0.006, 0.06, 0.02], { at: [0.165, 0, 0], kind: "ivory" }),
      P.box([0.03, 0.05, 0.05], { at: [-0.14, -0.06, 0], kind: "brass" })
    ),
    grp(
      { position: [0, 0.19, 0], rotation: [0, angle, 0] },
      P.cyl([0.03, 0.03, 0.32, 20], { at: [0.25, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.cyl([0.022, 0.022, 0.06, 18], { at: [0.44, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.03, 18], { at: [0.48, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.box([0.3, 0.012, 0.03], { at: [0.16, -0.05, 0], kind: "brass" })
    ),
    P.box([0.1, 0.012, 0.03], { at: [0, 0.07, 0.24], kind: "brass" })
  );
}

export const Component = Spectrometer;
export default Spectrometer;

/* @component oil-film-tray */
import { P, grp } from "../../_shared/lab-kit.js";

export function OilFilmTray({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 0.5, dropped = true, ...rest }) {
  const r = 0.08 + Math.max(0, Math.min(1, spread)) * 0.18;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.03, 0.6], { at: [0, 0.015, 0], kind: "ivory" }),
    P.box([0.7, 0.06, 0.02], { at: [0, 0.06, 0.24], kind: "glass" }),
    P.box([0.7, 0.06, 0.02], { at: [0, 0.06, -0.24], kind: "glass" }),
    P.box([0.02, 0.06, 0.5], { at: [0.34, 0.06, 0], kind: "glass" }),
    P.box([0.02, 0.06, 0.5], { at: [-0.34, 0.06, 0], kind: "glass" }),
    P.box([0.68, 0.02, 0.46], { at: [0, 0.03, 0], kind: "water", opacity: 0.55 }),
    P.box([0.66, 0.004, 0.44], { at: [0, 0.046, 0], kind: "white", opacity: 0.55 }),
    dropped && P.disc([r, 40], { at: [0, 0.05, 0], rot: [-Math.PI / 2, 0, 0], kind: "film", opacity: 0.35 }),
    dropped && P.tor([r, 0.004, 6, 40], { at: [0, 0.051, 0], rot: [Math.PI / 2, 0, 0], kind: "yellow", opacity: 0.5 }),
    P.box([0.12, 0.12, 0.006], { at: [0.24, 0.08, 0.16], rot: [-Math.PI / 2, 0, 0.3], kind: "ivory" }),
    Array.from({ length: 5 }, (_, i) =>
      P.box([0.1, 0.002, 0.002], { key: "gr" + i, at: [0.24, 0.085, 0.12 + i * 0.02], rot: [-Math.PI / 2, 0, 0.3], kind: "black", opacity: 0.5 })
    ),
    grp(
      { position: [-0.28, 0.16, -0.16] },
      P.cyl([0.03, 0.03, 0.06, 18], { kind: "glass" }),
      P.cone([0.03, 0.06, 18], { at: [0, -0.06, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
      P.sph([0.03, 16, 12], { at: [0, 0.05, 0], kind: "rubber" })
    )
  );
}

export const Component = OilFilmTray;
export default OilFilmTray;
