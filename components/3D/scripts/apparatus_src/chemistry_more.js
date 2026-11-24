/* @component flat-bottom-flask */
import { P, grp } from "../../_shared/lab-kit.js";

export function FlatBottomFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.45, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.16, 0.17, 0.24, 40, 1, true], { at: [0, 0.13, 0], kind: "glass" }),
    P.disc([0.16, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.sph([0.16, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.25, 0], kind: "glass" }),
    P.cyl([0.045, 0.05, 0.1, 28], { at: [0, 0.36, 0], kind: "glass" }),
    P.tor([0.045, 0.008, 6, 28], { at: [0, 0.41, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.155, 0.165, lv * 0.24, 36], { at: [0, 0.015 + (lv * 0.24) / 2, 0], kind: "water", color: "#8fd0e8", opacity: 0.7 }),
    P.box([0.08, 0.02, 0.06], { at: [0.18, 0.02, 0], kind: "ivory" })
  );
}

export const Component = FlatBottomFlask;
export default FlatBottomFlask;

/* @component three-neck-flask */
import { P, grp } from "../../_shared/lab-kit.js";

export function ThreeNeckFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.4, ...rest }) {
  const lv = Math.max(0, Math.min(0.7, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.18, 40, 28], { at: [0, 0.21, 0], kind: "glass" }),
    P.cyl([0.18, 0.1, 0.1, 40, 1, true], { at: [0, 0.07, 0], kind: "glass" }),
    P.disc([0.1, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.04, 0.045, 0.16, 26], { at: [0, 0.42, 0], kind: "glass" }),
    P.tor([0.04, 0.007, 6, 26], { at: [0, 0.5, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    grp(
      { position: [-0.11, 0.36, 0], rotation: [0, 0, 0.7] },
      P.cyl([0.032, 0.036, 0.16, 22], { at: [0, 0.06, 0], kind: "glass" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0, 0.14, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
    ),
    grp(
      { position: [0.11, 0.36, 0], rotation: [0, 0, -0.7] },
      P.cyl([0.032, 0.036, 0.16, 22], { at: [0, 0.06, 0], kind: "glass" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0, 0.14, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
    ),
    lv > 0 && P.sph([0.165, 36, 22], { at: [0, 0.2, 0], scl: [1, 0.9, 1], kind: "water", color: "#e8b84a", opacity: 0.65 }),
    P.cyl([0.03, 0.03, 0.05, 18], { at: [0, 0.5, 0], kind: "rubber" })
  );
}

export const Component = ThreeNeckFlask;
export default ThreeNeckFlask;

/* @component wide-mouth-bottle */
import { P, grp } from "../../_shared/lab-kit.js";

export function WideMouthBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.17, 0.32, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.17, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.17, 0.13, 0.05, 40, 1, true], { at: [0, 0.365, 0], kind: "glass" }),
    P.cyl([0.13, 0.13, 0.05, 36], { at: [0, 0.4, 0], kind: "glass" }),
    P.cyl([0.125, 0.125, 0.035, 36], { at: [0, 0.435, 0], kind: "frostedGlass", opacity: 0.5 }),
    P.cyl([0.06, 0.06, 0.02, 24], { at: [0, 0.46, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.16, 0.16, lv * 0.3, 36], { at: [0, 0.015 + (lv * 0.3) / 2, 0], kind: "sand", opacity: 0.85 }),
    P.box([0.16, 0.07, 0.006], { at: [0, 0.24, 0.171], kind: "ivory" })
  );
}

export const Component = WideMouthBottle;
export default WideMouthBottle;

/* @component dropping-bottle */
import { P, grp } from "../../_shared/lab-kit.js";

export function DroppingBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.6, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.09, 0.09, 0.22, 32, 1, true], { at: [0, 0.12, 0], kind: "glass" }),
    P.disc([0.09, 32], { at: [0, 0.008, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.055, 0.07, 0.04, 28], { at: [0, 0.25, 0], kind: "glass" }),
    P.cyl([0.055, 0.055, 0.04, 28], { at: [0, 0.29, 0], kind: "black" }),
    P.cyl([0.018, 0.018, 0.16, 14], { at: [0, 0.38, 0], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [0, 0.49, 0], kind: "rubber" }),
    lv > 0 && P.cyl([0.085, 0.085, lv * 0.2, 30], { at: [0, 0.01 + (lv * 0.2) / 2, 0], kind: "water", color: "#d98fb0", opacity: 0.7 }),
    P.box([0.12, 0.06, 0.006], { at: [0, 0.15, 0.091], kind: "ivory" })
  );
}

export const Component = DroppingBottle;
export default DroppingBottle;

/* @component kipp-generator */
import { P, grp } from "../../_shared/lab-kit.js";

export function KippGenerator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, valve = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.19, 0.04, 36], { at: [0, 0.02, 0], kind: "ivory" }),
    P.sph([0.17, 36, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, 0.1, 0], kind: "glass" }),
    P.cyl([0.17, 0.17, 0.16, 36, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.sph([0.17, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.26, 0], kind: "glass" }),
    P.cyl([0.035, 0.04, 0.46, 20], { at: [0, 0.5, 0], kind: "glass" }),
    P.sph([0.075, 28, 18], { at: [0, 0.74, 0], kind: "glass" }),
    P.cyl([0.075, 0.06, 0.04, 24], { at: [0, 0.79, 0], kind: "glass" }),
    P.tor([0.075, 0.008, 6, 24], { at: [0, 0.79, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.12, 12], { at: [0.17, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.032, 0.032, 0.05, 16], { at: [0.24, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    P.cyl([0.01, 0.01, 0.14, 8], { at: [0.32, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.01, 0.01, 0.12, 8], { at: [0.38, 0.26, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.04, 16], { at: [0.38, 0.33, 0], kind: "glass" }),
    Array.from({ length: 7 }, (_, i) =>
      P.sph([0.022, 10, 8], { key: "zn" + i, at: [-0.06 + (i % 3) * 0.05, 0.05 + Math.floor(i / 3) * 0.03, -0.04 + (i % 2) * 0.06], kind: "zinc" })
    ),
    valve > 0 && P.cyl([0.012, 0.012, 0.3, 8], { at: [0, 0.055, 0], kind: "water", opacity: 0.5 }),
    P.box([0.08, 0.02, 0.06], { at: [0, 0.05, 0.18], kind: "ivory" })
  );
}

export const Component = KippGenerator;
export default KippGenerator;

/* @component alcohol-blowtorch */
import { P, grp } from "../../_shared/lab-kit.js";

export function AlcoholBlowtorch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = true, flameSize = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.18, 0.2, 0.14, 36], { at: [0, 0.07, 0], kind: "brass" }),
    P.cyl([0.16, 0.16, 0.02, 36], { at: [0, 0.145, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.06, 24], { at: [0, 0.18, 0], kind: "brass" }),
    P.cyl([0.032, 0.045, 0.2, 20], { at: [0, 0.31, 0], kind: "brass" }),
    P.tor([0.045, 0.012, 8, 24], { at: [0, 0.21, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.05, 0.05, 0.02, 20], { at: [0, 0.42, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.1, 10], { at: [0.14, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.04, 16], { at: [0.2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "bakelite" }),
    P.cyl([0.01, 0.01, 0.14, 8], { at: [-0.2, 0.24, 0], kind: "brass" }),
    on && P.cone([0.05 * flameSize, 0.2 * flameSize, 20], { at: [0, 0.52 + 0.09 * flameSize, 0], kind: "orange", opacity: 0.55 }),
    on && P.cone([0.026 * flameSize, 0.13 * flameSize, 16], { at: [0, 0.55 + 0.055 * flameSize, 0], kind: "bulbOn", opacity: 0.8 }),
    P.disc([0.24, 36], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.3 })
  );
}

export const Component = AlcoholBlowtorch;
export default AlcoholBlowtorch;

/* @component buchner-funnel */
import { P, grp } from "../../_shared/lab-kit.js";

export function BuchnerFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.2, 0.2, 0.1, 40, 1, true], { at: [0, 0.32, 0], kind: "porcelain" }),
    P.cyl([0.2, 0.12, 0.1, 40, 1, true], { at: [0, 0.22, 0], kind: "porcelain" }),
    P.disc([0.19, 40], { at: [0, 0.27, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return P.cyl([0.012, 0.012, 0.008, 10], { key: "hole" + i, at: [Math.sin(a) * 0.12, 0.275, Math.cos(a) * 0.12], kind: "black" });
    }),
    P.cyl([0.035, 0.035, 0.16, 20], { at: [0, 0.12, 0], kind: "porcelain" }),
    P.tor([0.2, 0.012, 6, 40], { at: [0, 0.37, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.16, 0.16, 0.02, 36], { at: [0, 0.34, 0], kind: "ivory", opacity: 0.85 })
  );
}

export const Component = BuchnerFunnel;
export default BuchnerFunnel;

/* @component suction-flask */
import { P, grp } from "../../_shared/lab-kit.js";

export function SuctionFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.3, ...rest }) {
  const lv = Math.max(0, Math.min(0.7, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.06, 0.22, 0.34, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.06, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.06, 0.06, 0.12, 30], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.06, 0.008, 6, 30], { at: [0, 0.46, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.04, 20], { at: [0, 0.47, 0], kind: "rubber" }),
    P.cyl([0.014, 0.014, 0.14, 10], { at: [0.2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [0.28, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    lv > 0 && P.cyl([0.055, 0.14, lv * 0.3, 32], { at: [0, 0.02 + (lv * 0.3) / 2, 0], kind: "water", color: "#cfe0c8", opacity: 0.65 }),
    P.cyl([0.05, 0.04, 0.08, 24], { at: [0, 0.53, 0], kind: "porcelain" })
  );
}

export const Component = SuctionFlask;
export default SuctionFlask;

/* @component desiccator */
import { P, grp } from "../../_shared/lab-kit.js";

export function Desiccator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.26, 0.05, 44], { at: [0, 0.025, 0], kind: "glass" }),
    P.cyl([0.24, 0.24, 0.18, 44, 1, true], { at: [0, 0.14, 0], kind: "glass" }),
    P.disc([0.24, 44], { at: [0, 0.045, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.2, 0.2, 0.012, 40], { at: [0, 0.16, 0], kind: "porcelain" }),
    Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const rr = i % 2 === 0 ? 0.08 : 0.15;
      return P.cyl([0.012, 0.012, 0.02, 8], { key: "dh" + i, at: [Math.sin(a) * rr, 0.163, Math.cos(a) * rr], kind: "black" });
    }),
    P.cyl([0.22, 0.22, 0.02, 44], { at: [0, 0.075, 0], kind: "sand" }),
    covered && P.cyl([0.25, 0.25, 0.12, 44, 1, true], { at: [0, 0.29, 0], kind: "glass" }),
    covered && P.sph([0.25, 44, 16, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.35, 0], kind: "glass" }),
    covered && P.tor([0.25, 0.01, 6, 44], { at: [0, 0.35, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    covered && P.sph([0.045, 20, 14], { at: [0, 0.6, 0], kind: "glass" }),
    covered && P.tor([0.25, 0.01, 6, 44], { at: [0, 0.23, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = Desiccator;
export default Desiccator;

/* @component salt-bridge */
import { P, grp } from "../../_shared/lab-kit.js";

export function SaltBridge({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.035, 0.035, 0.3, 24], { at: [-0.12, 0.18, 0], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.3, 24], { at: [0.12, 0.18, 0], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.2, 24], { at: [0, 0.03, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [-0.12, 0.03, 0], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [0.12, 0.03, 0], kind: "glass" }),
    P.cyl([0.028, 0.028, 0.28, 20], { at: [-0.12, 0.17, 0], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.028, 0.028, 0.28, 20], { at: [0.12, 0.17, 0], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.028, 0.028, 0.2, 20], { at: [0, 0.03, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.038, 0.038, 0.03, 20], { at: [-0.12, 0.34, 0], kind: "ivory" }),
    P.cyl([0.038, 0.038, 0.03, 20], { at: [0.12, 0.34, 0], kind: "ivory" }),
    P.box([0.34, 0.02, 0.1], { at: [0, 0.005, 0], kind: "ivory", opacity: 0.4 })
  );
}

export const Component = SaltBridge;
export default SaltBridge;

/* @component electrolysis-cell */
import { P, grp } from "../../_shared/lab-kit.js";

export function ElectrolysisCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, level = 0.55, ...rest }) {
  const lv = Math.max(0, Math.min(0.75, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.22, 0.34, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.22, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.228, 0.214, lv * 0.32, 36], { at: [0, 0.012 + (lv * 0.32) / 2, 0], kind: "water", color: "#a8d8e8", opacity: 0.65 }),
    P.box([0.03, 0.34, 0.12], { at: [-0.1, 0.22, 0], kind: "black" }),
    P.box([0.03, 0.34, 0.12], { at: [0.1, 0.22, 0], kind: "black" }),
    P.cyl([0.01, 0.01, 0.1, 8], { at: [-0.1, 0.42, 0], kind: "copper" }),
    P.cyl([0.01, 0.01, 0.1, 8], { at: [0.1, 0.42, 0], kind: "copper" }),
    P.sph([0.02, 12, 10], { at: [-0.1, 0.48, 0], kind: "red" }),
    P.sph([0.02, 12, 10], { at: [0.1, 0.48, 0], kind: "black" }),
    powered && Array.from({ length: 6 }, (_, i) =>
      P.sph([0.012 + (i % 3) * 0.004, 10, 8], { key: "bub" + i, at: [-0.1 + (i % 2) * 0.02, 0.12 + i * 0.03, 0.05 - (i % 3) * 0.04], kind: "white", opacity: 0.55 })
    ),
    powered && Array.from({ length: 5 }, (_, i) =>
      P.sph([0.012, 10, 8], { key: "bub2" + i, at: [0.1 + (i % 2) * 0.02, 0.1 + i * 0.035, -0.04 + (i % 3) * 0.04], kind: "white", opacity: 0.5 })
    ),
    powered && P.box([0.05, 0.012, 0.02], { at: [0, 0.1, 0.2], kind: "green" })
  );
}

export const Component = ElectrolysisCell;
export default ElectrolysisCell;

/* @component galvanic-cell */
import { P, grp } from "../../_shared/lab-kit.js";

export function GalvanicCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, connected = true, ...rest }) {
  const beaker = (x, plateKind, liquidColor) =>
    grp(
      { position: [x, 0, 0] },
      P.cyl([0.13, 0.13, 0.2, 36, 1, true], { at: [0, 0.14, 0], kind: "clear" }),
      P.disc([0.13, 36], { at: [0, 0.042, 0], rot: [-Math.PI / 2, 0, 0], kind: "clear" }),
      P.cyl([0.124, 0.124, 0.12, 32], { at: [0, 0.1, 0], kind: "water", color: liquidColor, opacity: 0.55 }),
      P.box([0.018, 0.22, 0.08], { at: [0, 0.2, 0], kind: plateKind }),
      P.box([0.05, 0.02, 0.1], { at: [0, 0.31, 0], kind: "copper" })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.035, 0.36], { at: [0, 0.017, 0], kind: "darkWood" }),
    beaker(-0.22, "zinc", "#bfe3f2"),
    beaker(0.22, "copper", "#9fc7e8"),
    grp(
      { position: [0, 0, -0.08] },
      P.cyl([0.018, 0.018, 0.2, 16], { at: [-0.22, 0.24, 0], kind: "clear" }),
      P.cyl([0.018, 0.018, 0.2, 16], { at: [0.22, 0.24, 0], kind: "clear" }),
      P.cyl([0.018, 0.018, 0.38, 16], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "clear" }),
      P.sph([0.018, 14, 10], { at: [-0.22, 0.34, 0], kind: "clear" }),
      P.sph([0.018, 14, 10], { at: [0.22, 0.34, 0], kind: "clear" }),
      P.cyl([0.015, 0.015, 0.18, 14], { at: [-0.22, 0.23, 0], kind: "water", color: "#e8d27a", opacity: 0.9 }),
      P.cyl([0.015, 0.015, 0.18, 14], { at: [0.22, 0.23, 0], kind: "water", color: "#e8d27a", opacity: 0.9 }),
      P.cyl([0.015, 0.015, 0.34, 14], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#e8d27a", opacity: 0.9 })
    ),
    connected && P.cyl([0.008, 0.008, 0.44, 8], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    connected && P.cyl([0.008, 0.008, 0.12, 8], { at: [-0.22, 0.38, 0], kind: "copper" }),
    connected && P.cyl([0.008, 0.008, 0.12, 8], { at: [0.22, 0.38, 0], kind: "copper" }),
    connected && P.cyl([0.055, 0.055, 0.075, 24], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "glass", opacity: 0.4 }),
    connected && P.sph([0.032, 16, 12], { at: [0, 0.44, 0], kind: "bulbOn", opacity: 0.75 })
  );
}

export const Component = GalvanicCell;
export default GalvanicCell;

/* @component test-tube-brush */
import { P, grp } from "../../_shared/lab-kit.js";

export function TestTubeBrush({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.006, 0.006, 0.34, 8], { at: [0, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.006, 0.006, 0.1, 8], { at: [-0.2, 0.14, 0], rot: [0, 0, 0.6], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.04, 16], { at: [0.2, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "darkWood" }),
    Array.from({ length: 10 }, (_, i) =>
      P.tor([0.05, 0.006, 6, 20], { key: "bristle" + i, at: [0.06 + i * 0.016, 0.06, 0], rot: [0, Math.PI / 2, 0], kind: i % 2 ? "ivory" : "steel" })
    ),
    P.sph([0.045, 16, 12], { at: [0.22, 0.06, 0], kind: "ivory" })
  );
}

export const Component = TestTubeBrush;
export default TestTubeBrush;

/* @component spot-plate */
import { P, grp } from "../../_shared/lab-kit.js";

export function SpotPlate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, drops = 3, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.32], { at: [0, 0.02, 0], kind: "porcelain" }),
    Array.from({ length: 6 }, (_, i) =>
      P.cyl([0.045, 0.045, 0.012, 24], { key: "well" + i, at: [-0.15 + (i % 3) * 0.15, 0.042, -0.07 + Math.floor(i / 3) * 0.14], kind: "ivory" })
    ),
    Array.from({ length: Math.min(6, Math.max(0, Math.round(drops))) }, (_, i) =>
      P.cyl([0.035, 0.035, 0.01, 20], {
        key: "drop" + i,
        at: [-0.15 + (i % 3) * 0.15, 0.048, -0.07 + Math.floor(i / 3) * 0.14],
        kind: "water",
        color: i % 2 === 0 ? "#e8b84a" : "#d98fb0",
        opacity: 0.8,
      })
    ),
    P.box([0.12, 0.006, 0.06], { at: [0.16, 0.045, 0.12], kind: "ivory" })
  );
}

export const Component = SpotPlate;
export default SpotPlate;

/* @component iron-ring */
import { P, grp } from "../../_shared/lab-kit.js";

export function IronRing({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.14, ...rest }) {
  const r = Math.max(0.08, Math.min(0.22, radius));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([r, 0.012, 8, 44], { at: [0, 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.box([0.03, 0.03, r + 0.1], { at: [0, 0.3, -(r + 0.05) / 2 - 0.02], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [0, 0.3, -r - 0.08], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.box([0.06, 0.06, 0.06], { at: [0, 0.3, -r - 0.14], kind: "bakelite" }),
    P.box([0.04, 0.02, 0.1], { at: [0, 0.28, 0], kind: "steel" })
  );
}

export const Component = IronRing;
export default IronRing;

/* @component pipette-pump */
import { P, grp } from "../../_shared/lab-kit.js";

export function PipettePump({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.1, 28, 20], { at: [0, 0.16, 0], scl: [1, 1.1, 1], kind: "rubber" }),
    P.cyl([0.03, 0.045, 0.08, 20], { at: [0, 0.05, 0], kind: "rubber" }),
    P.cyl([0.018, 0.018, 0.05, 14], { at: [0, 0.01, 0], kind: "rubber" }),
    P.cyl([0.012, 0.012, 0.12, 10], { at: [0.12, 0.24, 0], rot: [0, 0, -0.7], kind: "rubber" }),
    P.sph([0.03, 16, 12], { at: [0.18, 0.3, 0], kind: "rubber" }),
    P.disc([0.11, 24], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.25 })
  );
}

export const Component = PipettePump;
export default PipettePump;

/* @component funnel-rack */
import { P, grp } from "../../_shared/lab-kit.js";

export function FunnelRack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rings = 2, ...rest }) {
  const n = Math.max(1, Math.min(3, Math.round(rings)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.04, 0.3], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.box([0.06, 0.8, 0.06], { at: [-0.16, 0.42, 0], kind: "darkWood" }),
    Array.from({ length: n }, (_, i) =>
      grp(
        { key: "ring" + i, position: [0, 0.3 + i * 0.26, 0] },
        P.tor([0.1, 0.01, 8, 32], { at: [0.03, 0, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
        P.box([0.16, 0.02, 0.02], { at: [-0.02, 0, 0], kind: "steel" })
      )
    ),
    P.cyl([0.07, 0.05, 0.14, 24], { at: [0.03, 0.4, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.12, 12], { at: [0.03, 0.3, 0], kind: "glass" })
  );
}

export const Component = FunnelRack;
export default FunnelRack;

/* @component cork-borer */
import { P, grp } from "../../_shared/lab-kit.js";

export function CorkBorer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.4, 0.03, 0.16], { at: [0, 0.015, 0], kind: "darkWood" }),
    [0.028, 0.022, 0.016].map((r, i) =>
      grp(
        { key: "borer" + i, position: [-0.12 + i * 0.1, 0.06, 0], rotation: [0, 0, Math.PI / 2 + (i - 1) * 0.04] },
        P.cyl([r, r, 0.36, 18, 1, true], { at: [0, 0.14, 0], kind: "steel" }),
        P.tor([r, 0.003, 6, 18], { at: [0, 0.32, 0], rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
        P.cyl([r * 0.9, r * 0.9, 0.005, 16], { at: [0, 0.31, 0], kind: "black" })
      )
    ),
    P.cyl([0.05, 0.05, 0.1, 20], { at: [0.16, 0.08, 0], kind: "steel" }),
    P.box([0.12, 0.02, 0.06], { at: [0.16, 0.14, 0], kind: "darkWood" })
  );
}

export const Component = CorkBorer;
export default CorkBorer;
