/* @component stereo-microscope */
import { P, grp } from "../../_shared/lab-kit.js";

export function StereoMicroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, light = true, ...rest }) {
  const headY = 0.62 + focus * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.44, 0.05, 0.34], { at: [0, 0.025, 0], kind: "castIron" }),
    P.box([0.26, 0.04, 0.26], { at: [0.04, 0.07, 0], kind: "black" }),
    P.cyl([0.03, 0.035, 0.5, 20], { at: [-0.14, 0.32, -0.04], kind: "castIron" }),
    P.box([0.1, 0.14, 0.1], { at: [-0.12, 0.58, -0.02], kind: "castIron" }),
    P.box([0.24, 0.03, 0.24], { at: [0.04, 0.09, 0], kind: "glass", opacity: 0.55 }),
    P.cyl([0.045, 0.045, 0.1, 24], { at: [0.04, headY - 0.16, 0], kind: "darkIron" }),
    P.cyl([0.03, 0.034, 0.06, 20], { at: [0.04, headY - 0.22, 0], kind: "steel" }),
    grp(
      { position: [0.02, headY, 0] },
      P.box([0.2, 0.1, 0.12], { kind: "darkIron" }),
      P.cyl([0.028, 0.03, 0.16, 20], { at: [-0.06, 0.12, 0.02], rot: [-0.24, 0, 0.1], kind: "black" }),
      P.cyl([0.028, 0.03, 0.16, 20], { at: [0.06, 0.12, 0.02], rot: [-0.24, 0, -0.1], kind: "black" }),
      P.tor([0.032, 0.006, 6, 22], { at: [-0.07, 0.2, 0.04], rot: [1.32, 0, 0.1], kind: "chrome" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0.07, 0.2, 0.04], rot: [1.32, 0, -0.1], kind: "chrome" }),
      P.cyl([0.04, 0.04, 0.05, 20], { at: [0, 0.04, -0.06], rot: [Math.PI / 2, 0, 0], kind: "black" })
    ),
    light && P.cyl([0.03, 0.03, 0.01, 20], { at: [0.04, 0.11, 0], kind: "bulbOn" }),
    P.cyl([0.05, 0.05, 0.03, 20], { at: [-0.14, 0.5, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
  );
}

export const Component = StereoMicroscope;
export default StereoMicroscope;

/* @component glass-slide */
import { P, grp } from "../../_shared/lab-kit.js";

export function GlassSlide({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, specimen = true, coverslip = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.76, 0.012, 0.26], { at: [0, 0.006, 0], kind: "glass" }),
    P.box([0.74, 0.002, 0.24], { at: [0, 0.013, 0], kind: "glass", opacity: 0.35 }),
    specimen && P.cyl([0.045, 0.045, 0.004, 28], { at: [-0.04, 0.015, 0], kind: "water", color: "#d98fb0", opacity: 0.8 }),
    specimen && P.sph([0.012, 12, 10], { at: [-0.06, 0.018, 0.02], kind: "water", color: "#b04f80" }),
    specimen && P.sph([0.009, 12, 10], { at: [-0.02, 0.018, -0.03], kind: "water", color: "#7a9b4a" }),
    coverslip && P.box([0.18, 0.004, 0.18], { at: [-0.04, 0.021, 0], kind: "glass", opacity: 0.5 }),
    P.box([0.76, 0.002, 0.012], { at: [0, 0.0135, 0.12], kind: "white", opacity: 0.5 })
  );
}

export const Component = GlassSlide;
export default GlassSlide;

/* @component dissecting-tray */
import { P, grp } from "../../_shared/lab-kit.js";

export function DissectingTray({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.02, 0.42], { at: [0, 0.01, 0], kind: "steel" }),
    P.box([0.62, 0.06, 0.02], { at: [0, 0.05, 0.2], kind: "steel" }),
    P.box([0.62, 0.06, 0.02], { at: [0, 0.05, -0.2], kind: "steel" }),
    P.box([0.02, 0.06, 0.42], { at: [0.3, 0.05, 0], kind: "steel" }),
    P.box([0.02, 0.06, 0.42], { at: [-0.3, 0.05, 0], kind: "steel" }),
    P.box([0.56, 0.025, 0.36], { at: [0, 0.03, 0], kind: "wax" }),
    P.box([0.18, 0.012, 0.12], { at: [-0.1, 0.04, 0.02], kind: "water", color: "#c98a9a", opacity: 0.55 }),
    P.cyl([0.012, 0.012, 0.24, 10], { at: [0.16, 0.05, 0.08], rot: [0, 0.3, Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.2, 10], { at: [0.16, 0.05, -0.04], rot: [0, -0.2, Math.PI / 2], kind: "steel" })
  );
}

export const Component = DissectingTray;
export default DissectingTray;

/* @component dissecting-kit */
import { P, grp } from "../../_shared/lab-kit.js";

export function DissectingKit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.7, 0.02, 0.34], { at: [0, 0.01, 0], kind: "rubber" }),
    P.box([0.66, 0.006, 0.3], { at: [0, 0.023, 0], kind: "darkWood" }),
    P.cyl([0.014, 0.014, 0.3, 12], { at: [-0.2, 0.05, 0.08], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.06, 0.012, 0.03], { at: [-0.02, 0.05, 0.08], rot: [0, 0, 0.12], kind: "chrome" }),
    P.cyl([0.012, 0.012, 0.22, 10], { at: [0.06, 0.05, -0.08], rot: [0, 0.4, Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.22, 10], { at: [0.08, 0.05, -0.02], rot: [0, -0.4, Math.PI / 2], kind: "steel" }),
    P.tor([0.03, 0.008, 8, 20, Math.PI * 1.4], { at: [0.2, 0.05, -0.08], rot: [0, 0, 0.3], kind: "steel" }),
    P.tor([0.03, 0.008, 8, 20, Math.PI * 1.4], { at: [0.21, 0.05, -0.02], rot: [0, 0, -0.3], kind: "steel" }),
    P.cyl([0.008, 0.008, 0.26, 8], { at: [0.04, 0.05, 0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cone([0.006, 0.03, 10], { at: [0.18, 0.05, 0.12], rot: [0, 0, -Math.PI / 2], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.26, 8], { at: [-0.02, 0.05, -0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.05, 0.01, 0.02], { at: [-0.16, 0.05, -0.12], kind: "steel" })
  );
}

export const Component = DissectingKit;
export default DissectingKit;

/* @component magnifier */
import { P, grp } from "../../_shared/lab-kit.js";

export function Magnifier({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.5, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.1, 0], rotation: [tilt, 0, 0] },
      P.tor([0.16, 0.018, 12, 44], { kind: "brass" }),
      P.sph([0.55, 48, 32], { scl: [0.29, 0.29, 0.07], kind: "glass" }),
      P.cyl([0.018, 0.018, 0.26, 14], { at: [0, -0.28, 0], kind: "darkWood" }),
      P.cyl([0.024, 0.024, 0.06, 16], { at: [0, -0.14, 0], kind: "brass" })
    )
  );
}

export const Component = Magnifier;
export default Magnifier;

/* @component hemocytometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function Hemocytometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grid = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.76, 0.012, 0.26], { at: [0, 0.006, 0], kind: "glass" }),
    P.box([0.24, 0.004, 0.24], { at: [-0.02, 0.014, 0], kind: "glass", opacity: 0.5 }),
    grid && Array.from({ length: 9 }, (_, i) =>
      P.box([0.004, 0.002, 0.2], { key: "gv" + i, at: [-0.14 + i * 0.03, 0.017, 0], kind: "black", opacity: 0.65 })
    ),
    grid && Array.from({ length: 9 }, (_, i) =>
      P.box([0.2, 0.002, 0.004], { key: "gh" + i, at: [-0.02, 0.017, -0.1 + i * 0.025], kind: "black", opacity: 0.65 })
    ),
    P.box([0.24, 0.004, 0.24], { at: [0.2, 0.016, 0], kind: "glass", opacity: 0.45 }),
    P.cyl([0.05, 0.05, 0.006, 28], { at: [-0.02, 0.019, 0], kind: "water", color: "#cfe6d0", opacity: 0.55 }),
    P.cap([0.011, 0.26, 8, 14], { at: [0.28, 0.12, 0.14], rot: [0, 0, 0.9], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [0.34, 0.2, 0.14], kind: "rubber" })
  );
}

export const Component = Hemocytometer;
export default Hemocytometer;

/* @component water-bath */
import { P, grp } from "../../_shared/lab-kit.js";

export function WaterBath({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, temperature = 60, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.28, 0.24, 40, 1, true], { at: [0, 0.16, 0], kind: "steel" }),
    P.disc([0.28, 40], { at: [0, 0.042, 0], rot: [-Math.PI / 2, 0, 0], kind: "steel" }),
    P.tor([0.3, 0.016, 8, 40], { at: [0, 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
    P.cyl([0.275, 0.275, 0.16, 40], { at: [0, 0.12, 0], kind: "water", opacity: 0.6 }),
    P.cyl([0.29, 0.29, 0.02, 40], { at: [0, 0.29, 0], kind: "chrome" }),
    Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2;
      return grp(
        { key: "hole" + i, position: [Math.sin(a) * 0.16, 0.295, Math.cos(a) * 0.16] },
        P.cyl([0.04, 0.04, 0.02, 20], { kind: "black" }),
        P.cyl([0.035, 0.035, 0.18, 20, 1, true], { at: [0, 0.09, 0], kind: "glass" }),
        P.tor([0.035, 0.006, 6, 20], { at: [0, 0.18, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
        P.cyl([0.031, 0.031, 0.06, 18], { at: [0, 0.04, 0], kind: "water", color: "#e8c04a", opacity: 0.7 })
      );
    }),
    P.box([0.16, 0.1, 0.06], { at: [0.32, 0.09, 0.18], rot: [0, -0.5, 0], kind: "darkIron" }),
    P.cyl([0.028, 0.028, 0.03, 18], { at: [0.33, 0.11, 0.24], rot: [Math.PI / 2, 0.5, 0], kind: "brass" }),
    P.box([0.06, 0.02, 0.005], { at: [0.32, 0.12, 0.215], rot: [0, -0.5, 0], kind: "green" }),
    P.cyl([0.01, 0.01, 0.26, 10], { at: [-0.3, 0.4, 0.06], kind: "glass" }),
    P.sph([0.016, 14, 10], { at: [-0.3, 0.28, 0.06], kind: "red" }),
    temperature > 80 && P.sph([0.02, 10, 8], { at: [0.1, 0.34, 0.1], kind: "white", opacity: 0.4 })
  );
}

export const Component = WaterBath;
export default WaterBath;

/* @component incubator */
import { P, grp } from "../../_shared/lab-kit.js";

export function Incubator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, open = false, shelves = 2, ...rest }) {
  const n = Math.max(1, Math.min(4, Math.round(shelves)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.64, 0.72, 0.5], { at: [0, 0.38, 0], kind: "white" }),
    P.box([0.6, 0.62, 0.02], { at: [0, 0.4, 0.25], kind: "black" }),
    open
      ? grp(
          { position: [-0.3, 0.4, 0.24], rotation: [0, -1.2, 0] },
          P.box([0.58, 0.62, 0.03], { at: [0.29, 0, 0], kind: "steel" }),
          P.box([0.42, 0.44, 0.012], { at: [0.29, 0, 0.022], kind: "frostedGlass", opacity: 0.5 }),
          P.cyl([0.012, 0.012, 0.16, 10], { at: [0.54, 0, 0.05], rot: [0, 0, Math.PI / 2], kind: "steel" })
        )
      : grp(
          { position: [0, 0.4, 0.252] },
          P.box([0.58, 0.62, 0.03], { kind: "steel" }),
          P.box([0.42, 0.44, 0.012], { at: [0, 0, 0.022], kind: "frostedGlass", opacity: 0.55 }),
          P.cyl([0.012, 0.012, 0.16, 10], { at: [0.26, 0, 0.05], rot: [0, 0, Math.PI / 2], kind: "steel" })
        ),
    Array.from({ length: n }, (_, i) =>
      P.box([0.54, 0.02, 0.42], { key: "shelf" + i, at: [0, 0.2 + i * 0.2, 0], kind: "aluminum" })
    ),
    Array.from({ length: n }, (_, i) =>
      P.box([0.14, 0.05, 0.14], { key: "dish" + i, at: [-0.12 + i * 0.2, 0.23 + i * 0.2, 0.04], kind: "glass", opacity: 0.5 })
    ),
    P.box([0.26, 0.12, 0.02], { at: [0.14, 0.66, 0.252], kind: "darkIron" }),
    P.box([0.16, 0.05, 0.006], { at: [0.14, 0.68, 0.265], kind: "green" }),
    Array.from({ length: 3 }, (_, i) =>
      P.cyl([0.014, 0.014, 0.014, 12], { key: "btn" + i, at: [0.02 + i * 0.05, 0.63, 0.265], rot: [Math.PI / 2, 0, 0], kind: "black" })
    ),
    [0, 1, 2, 3].map((k) =>
      P.cyl([0.02, 0.024, 0.05, 12], {
        key: "foot" + k,
        at: [(k % 2 === 0 ? -0.24 : 0.24), 0.025, k < 2 ? -0.18 : 0.18],
        kind: "rubber",
      })
    )
  );
}

export const Component = Incubator;
export default Incubator;
