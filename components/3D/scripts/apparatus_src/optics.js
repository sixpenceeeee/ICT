/* @component concave-lens */
import { P, grp } from "../../_shared/lab-kit.js";

export function ConcaveLens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focal = -0.5, showHolder = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([0.3, 0.11, 24, 64], { at: [0, 0.62, 0], scl: [1, 1, 0.42], kind: "glass" }),
    P.cyl([0.29, 0.29, 0.03, 48], { at: [0, 0.62, 0], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.45 }),
    P.tor([0.41, 0.022, 12, 48], { at: [0, 0.62, 0], kind: "brass" }),
    showHolder && P.cyl([0.018, 0.022, 0.56, 16], { at: [0, 0.3, 0], kind: "steel" }),
    showHolder && P.box([0.34, 0.04, 0.26], { at: [0, 0.02, 0], kind: "castIron" }),
    showHolder && P.cyl([0.03, 0.03, 0.06, 16], { at: [0, 0.05, 0], kind: "brass" }),
    focal < 0 && P.box([0.03, 0.03, 0.012], { at: [0, 0.62, 0.5], kind: "deepRed", opacity: 0.7 })
  );
}

export const Component = ConcaveLens;
export default ConcaveLens;

/* @component concave-mirror */
import { P, grp } from "../../_shared/lab-kit.js";

export function ConcaveMirror({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, curvature = 0.55, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.62, 0] },
      P.sph([curvature, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.42], { rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
      P.tor([curvature * 0.92, 0.02, 12, 48], { at: [0, 0, curvature * 0.1], rot: [0, 0, 0], kind: "brass" })
    ),
    P.cyl([0.018, 0.022, 0.55, 16], { at: [0, 0.3, 0], kind: "steel" }),
    P.box([0.34, 0.04, 0.26], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.03, 0.03, 0.06, 16], { at: [0, 0.05, 0], kind: "brass" })
  );
}

export const Component = ConcaveMirror;
export default ConcaveMirror;

/* @component convex-mirror */
import { P, grp } from "../../_shared/lab-kit.js";

export function ConvexMirror({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, curvature = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.62, 0] },
      P.sph([curvature, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.5], { rot: [-Math.PI / 2, 0, 0], kind: "chrome" }),
      P.tor([curvature * 0.96, 0.022, 12, 48], { at: [0, 0, -0.02], kind: "brass" })
    ),
    P.cyl([0.018, 0.022, 0.55, 16], { at: [0, 0.3, 0], kind: "steel" }),
    P.box([0.34, 0.04, 0.26], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.03, 0.03, 0.06, 16], { at: [0, 0.05, 0], kind: "brass" })
  );
}

export const Component = ConvexMirror;
export default ConvexMirror;

/* @component glass-block */
import { P, grp } from "../../_shared/lab-kit.js";

export function GlassBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ior = 1.5, beam = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.86, 0.34, 0.38], { at: [0, 0.17, 0], kind: "glass" }),
    P.box([0.88, 0.006, 0.4], { at: [0, 0.341, 0], kind: "glass", opacity: 0.5 }),
    P.box([0.3, 0.004, 0.34], { at: [-0.2, 0.345, 0], kind: "ivory", opacity: 0.75 }),
    beam && P.cyl([0.006, 0.006, 0.4, 8], { at: [-0.62, 0.19, 0.12], rot: [0, 0.5, Math.PI / 2], kind: "red", opacity: 0.75 }),
    beam && P.cyl([0.006, 0.006, 0.36, 8], { at: [0.2, 0.12, -0.05], rot: [0, -0.35, Math.PI / 2], kind: "red", opacity: 0.4 }),
    P.disc([0.5, 48], { at: [-0.2, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "white", opacity: 0.65 }),
    ior > 1.8 && P.box([0.02, 0.02, 0.02], { at: [0.3, 0.36, 0.1], kind: "deepRed" })
  );
}

export const Component = GlassBlock;
export default GlassBlock;

/* @component semicircular-glass */
import { P, grp } from "../../_shared/lab-kit.js";

export function SemicircularGlass({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.6, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.62, 0.62, 0.02, 64], { at: [0, 0.01, 0], kind: "white" }),
    Array.from({ length: 37 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return P.box([0.005, 0.004, i % 3 === 0 ? 0.07 : 0.035], {
        key: "pt" + i,
        at: [Math.sin(a) * 0.55, 0.022, Math.cos(a) * 0.55],
        rot: [0, a, 0],
        kind: "black",
      });
    }),
    P.cyl([0.4, 0.4, 0.12, 48, 1, false, 0, Math.PI], { at: [0, 0.08, 0], kind: "glass" }),
    P.box([0.8, 0.12, 0.012], { at: [0, 0.08, 0], kind: "glass" }),
    P.cyl([0.006, 0.006, 0.62, 8], { at: [-0.31, 0.15, 0.18], rot: [0, angle, Math.PI / 2], kind: "red", opacity: 0.8 }),
    P.cyl([0.006, 0.006, 0.4, 8], { at: [0.16, 0.1, -0.16], rot: [0, angle * 0.5, Math.PI / 2], kind: "red", opacity: 0.45 })
  );
}

export const Component = SemicircularGlass;
export default SemicircularGlass;

/* @component color-filter */
import { P, grp } from "../../_shared/lab-kit.js";

export function ColorFilter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#e23b3b", showHolder = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.42, 0.42, 0.04], { at: [0, 0.55, 0], kind: "black" }),
    P.box([0.34, 0.34, 0.012], { at: [0, 0.55, 0.028], kind: "glass", color, opacity: 0.55 }),
    P.tor([0.21, 0.015, 10, 40], { at: [0, 0.55, 0.032], kind: "brass" }),
    showHolder && P.cyl([0.016, 0.02, 0.5, 14], { at: [0, 0.27, 0], kind: "steel" }),
    showHolder && P.box([0.28, 0.035, 0.22], { at: [0, 0.018, 0], kind: "castIron" })
  );
}

export const Component = ColorFilter;
export default ColorFilter;

/* @component polarizer-pair */
import { P, grp } from "../../_shared/lab-kit.js";

export function PolarizerPair({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.1, 0.04, 0.3], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.016, 0.02, 0.5, 14], { at: [-0.35, 0.27, 0], kind: "steel" }),
    P.cyl([0.016, 0.02, 0.5, 14], { at: [0.35, 0.27, 0], kind: "steel" }),
    P.tor([0.19, 0.018, 10, 40], { at: [-0.35, 0.56, 0], kind: "brass" }),
    P.cyl([0.175, 0.175, 0.012, 40], { at: [-0.35, 0.56, 0], rot: [Math.PI / 2, 0, 0], kind: "film" }),
    grp(
      { position: [0.35, 0.56, 0], rotation: [0, 0, angle] },
      P.tor([0.19, 0.018, 10, 40], { kind: "brass" }),
      P.cyl([0.175, 0.175, 0.012, 40], { rot: [Math.PI / 2, 0, 0], kind: "film" }),
      P.box([0.012, 0.16, 0.008], { at: [0, 0.1, 0.02], kind: "ivory" })
    ),
    P.cyl([0.04, 0.04, 0.02, 20], { at: [0.35, 0.56, -0.04], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.box([0.006, 0.36, 0.004], { at: [0, 0.56, 0.2], kind: "red", opacity: 0.8 }),
    P.box([0.004, 0.3, 0.004], { at: [0.02, 0.56, 0.21], rot: [0, 0, angle], kind: "red", opacity: 0.4 })
  );
}

export const Component = PolarizerPair;
export default PolarizerPair;

/* @component optical-microscope */
import { P, grp } from "../../_shared/lab-kit.js";

export function OpticalMicroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, magnification = 10, ...rest }) {
  const stageY = 0.32 + focus * 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, -0.5, 0] },
      P.tor([0.17, 0.035, 12, 36, Math.PI], { at: [0, 0.035, 0], rot: [Math.PI / 2, 0, Math.PI / 2], kind: "steel" }),
      P.box([0.36, 0.03, 0.18], { at: [0, 0.02, -0.02], kind: "steel" }),
      P.box([0.1, 0.64, 0.1], { at: [-0.12, 0.35, -0.04], kind: "castIron" }),
      P.box([0.28, 0.08, 0.1], { at: [-0.01, 0.67, -0.04], kind: "castIron" }),
      P.cyl([0.052, 0.052, 0.22, 28], { at: [0.09, 0.72, -0.04], kind: "black" }),
      P.cyl([0.058, 0.058, 0.03, 28], { at: [0.09, 0.84, -0.04], kind: "steel" }),
      P.cyl([0.03, 0.036, 0.14, 22], { at: [0.09, 0.9, -0.04], kind: "darkIron" }),
      P.cyl([0.062, 0.062, 0.05, 28], { at: [0.09, 0.6, -0.04], kind: "steel" }),
      [-0.055, 0, 0.055].map((dx, i) =>
        P.cyl([0.02, 0.026, 0.13, 18], { key: "obj" + i, at: [0.09 + dx, 0.535, -0.04], kind: "chrome" })
      ),
      P.box([0.3, 0.025, 0.3], { at: [0.07, stageY, -0.02], kind: "black" }),
      P.box([0.2, 0.006, 0.22], { at: [0.07, stageY + 0.016, -0.02], kind: "glass", opacity: 0.5 }),
      P.box([0.06, 0.22, 0.08], { at: [-0.07, stageY - 0.11, -0.02], kind: "castIron" }),
      P.cyl([0.085, 0.085, 0.015, 32], { at: [0.07, 0.14, -0.02], rot: [Math.PI / 3, 0, 0], kind: "chrome" }),
      P.cyl([0.012, 0.012, 0.13, 10], { at: [0.07, 0.075, -0.02], kind: "steel" }),
      P.cyl([0.055, 0.055, 0.035, 24], { at: [-0.12, 0.42, 0.03], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.045, 0.045, 0.03, 24], { at: [-0.12, 0.31, 0.03], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      magnification >= 40 && P.cyl([0.012, 0.012, 0.02, 12], { at: [0.09, 0.87, 0], kind: "red" })
    )
  );
}

export const Component = OpticalMicroscope;
export default OpticalMicroscope;

/* @component telescope */
import { P, grp } from "../../_shared/lab-kit.js";

export function Telescope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.35, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    [0, 2, 4].map((k) =>
      P.cyl([0.02, 0.028, 0.72, 14], {
        key: "leg" + k,
        at: [Math.sin((k / 3) * Math.PI * 2) * 0.22, 0.35, Math.cos((k / 3) * Math.PI * 2) * 0.22],
        rot: [Math.cos((k / 3) * Math.PI * 2) * 0.42, 0, -Math.sin((k / 3) * Math.PI * 2) * 0.42],
        kind: "aluminum",
      })
    ),
    P.cyl([0.05, 0.05, 0.08, 20], { at: [0, 0.72, 0], kind: "darkIron" }),
    grp(
      { position: [0, 0.84, 0], rotation: [tilt, 0, 0] },
      P.cyl([0.11, 0.11, 0.9, 32], { at: [0, 0.12, 0], rot: [Math.PI / 2, 0, 0], kind: "white" }),
      P.cyl([0.115, 0.115, 0.06, 32], { at: [0, 0.12, 0.46], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.118, 0.118, 0.02, 32], { at: [0, 0.12, 0.49], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.4 }),
      P.cyl([0.045, 0.045, 0.16, 24], { at: [0, 0.12, -0.52], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.05, 0.05, 0.05, 24], { at: [0, 0.12, -0.6], rot: [Math.PI / 2, 0, 0], kind: "aluminum" }),
      P.cyl([0.032, 0.032, 0.3, 20], { at: [0.12, 0.22, 0.2], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.04, 0.04, 0.02, 20], { at: [0.12, 0.22, 0.36], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
      P.box([0.05, 0.26, 0.05], { at: [0.14, 0.0, 0.05], kind: "darkIron" }),
      P.cyl([0.07, 0.07, 0.06, 24], { at: [-0.14, 0.02, -0.06], rot: [0, 0, Math.PI / 2], kind: "steel" })
    )
  );
}

export const Component = Telescope;
export default Telescope;

/* @component pinhole-camera */
import { P, grp } from "../../_shared/lab-kit.js";

export function PinholeCamera({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, holeSize = 0.02, distance = 0.6, ...rest }) {
  const d = Math.max(0.3, distance);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([d, 0.36, 0.34], { at: [0, 0.2, 0], kind: "darkWood" }),
    P.box([0.02, 0.4, 0.38], { at: [-d / 2, 0.2, 0], kind: "black" }),
    P.cyl([holeSize, holeSize, 0.03, 20], { at: [-d / 2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.015, 0.34, 0.32], { at: [d / 2 - 0.01, 0.2, 0], kind: "frostedGlass", opacity: 0.55 }),
    P.box([d, 0.03, 0.4], { at: [0, 0.015, 0], kind: "black" }),
    grp(
      { position: [-0.62, 0, 0] },
      P.cyl([0.035, 0.04, 0.18, 20], { at: [0, 0.09, 0], kind: "ivory" }),
      P.cone([0.035, 0.12, 20], { at: [0, 0.21, 0], kind: "bulbOn" }),
      P.cyl([0.02, 0.02, 0.04, 12], { at: [0, 0.26, 0], kind: "yellow" })
    ),
    P.cyl([0.006, 0.006, 0.34, 8], { at: [-0.4, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "yellow", opacity: 0.35 }),
    P.sph([0.05, 16, 12], { at: [d / 2 - 0.04, 0.2, 0], kind: "bulbOn", opacity: 0.22 }),
    holeSize < 0.015 && P.disc([0.1, 24], { at: [d / 2 - 0.02, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "bulbOn", opacity: 0.3 })
  );
}

export const Component = PinholeCamera;
export default PinholeCamera;

/* @component diffraction-grating */
import { P, grp } from "../../_shared/lab-kit.js";

export function DiffractionGrating({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, linesPerMm = 300, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.5, 0.03], { at: [0, 0.62, 0], kind: "black" }),
    P.box([0.4, 0.4, 0.008], { at: [0, 0.62, 0.02], kind: "film" }),
    Array.from({ length: 21 }, (_, i) =>
      P.box([0.0015, 0.4, 0.002], { key: "gr" + i, at: [-0.19 + i * 0.019, 0.62, 0.026], kind: "steel", opacity: 0.55 })
    ),
    P.tor([0.25, 0.016, 10, 44], { at: [0, 0.62, 0.03], kind: "brass" }),
    P.cyl([0.016, 0.02, 0.42, 14], { at: [0, 0.22, 0], kind: "steel" }),
    P.box([0.3, 0.035, 0.22], { at: [0, 0.018, 0], kind: "castIron" }),
    P.cyl([0.006, 0.006, 0.5, 8], { at: [0, 0.62, 0.6], rot: [0, 0, Math.PI / 2], kind: "white", opacity: 0.35 }),
    linesPerMm > 500 && P.box([0.03, 0.03, 0.01], { at: [0.2, 0.84, 0], kind: "deepRed" })
  );
}

export const Component = DiffractionGrating;
export default DiffractionGrating;
