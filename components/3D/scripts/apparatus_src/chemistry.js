/* @component test-tube */
import { P, grp } from "../../_shared/lab-kit.js";

export function TestTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = 1, fill = 0.4, color = "#8fd0e8", ...rest }) {
  const r = 0.052 * size;
  const h = 0.3 * size;
  const lv = Math.max(0, Math.min(0.95, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([r, r, h, 28, 1, true], { at: [0, h / 2 + r, 0], kind: "glass" }),
    P.sph([r, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, r, 0], kind: "glass" }),
    P.tor([r, 0.008 * size, 8, 28], { at: [0, h + r, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([r * 0.94, r * 0.94, h * lv, 26], { at: [0, r + (h * lv) / 2 + 0.005, 0], kind: "water", color, opacity: 0.75 }),
    lv > 0 && P.sph([r * 0.94, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, r + 0.005, 0], kind: "water", color, opacity: 0.75 })
  );
}

export const Component = TestTube;
export default TestTube;

/* @component test-tube-rack */
import { P, grp } from "../../_shared/lab-kit.js";

export function TestTubeRack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tubes = 4, ...rest }) {
  const n = Math.max(1, Math.min(6, Math.round(tubes)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.035, 0.18], { at: [0, 0.018, 0], kind: "wood" }),
    P.box([0.62, 0.24, 0.02], { at: [0, 0.15, -0.08], kind: "wood" }),
    P.box([0.62, 0.02, 0.16], { at: [0, 0.27, 0], kind: "darkWood" }),
    Array.from({ length: n }, (_, i) => {
      const x = -0.24 + (i / Math.max(1, n - 1)) * 0.48;
      return grp(
        { key: "hole" + i, position: [x, 0, 0] },
        P.cyl([0.042, 0.042, 0.02, 20], { at: [0, 0.272, 0], kind: "black" }),
        grp(
          { position: [0, 0.1, 0] },
          P.cyl([0.04, 0.04, 0.22, 24, 1, true], { at: [0, 0.14, 0], kind: "glass" }),
          P.sph([0.04, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, 0.04, 0], kind: "glass" }),
          P.tor([0.04, 0.006, 8, 24], { at: [0, 0.25, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
          i % 3 === 0 && P.cyl([0.036, 0.036, 0.1, 22], { at: [0, 0.09, 0], kind: "water", color: "#e8b84a", opacity: 0.8 })
        )
      );
    })
  );
}

export const Component = TestTubeRack;
export default TestTubeRack;

/* @component funnel */
import { P, grp } from "../../_shared/lab-kit.js";

export function Funnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.24, ...rest }) {
  const h = radius * 1.15;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.018, radius, h, 40, 1, true], { at: [0, 0.26 + h / 2, 0], kind: "glass" }),
    P.tor([radius, 0.012, 8, 40], { at: [0, 0.26 + h, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.26, 20, 1, true], { at: [0, 0.13, 0], kind: "glass" }),
    P.tor([0.018, 0.005, 6, 20], { at: [0, 0.255, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.box([0.5, 0.02, 0.3], { at: [0, 0.01, 0], kind: "white", opacity: 0.5 })
  );
}

export const Component = Funnel;
export default Funnel;

/* @component thistle-funnel */
import { P, grp } from "../../_shared/lab-kit.js";

export function ThistleFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.5, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.016, 0.016, length, 20, 1, true], { at: [0, 0.12 + length / 2, 0], kind: "glass" }),
    P.sph([0.085, 28, 20], { at: [0, 0.12 + length + 0.05, 0], kind: "glass" }),
    P.cyl([0.085, 0.2, 0.2, 40, 1, true], { at: [0, 0.12 + length + 0.2, 0], kind: "glass" }),
    P.tor([0.2, 0.012, 8, 40], { at: [0, 0.12 + length + 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 20], { at: [0, 0.06, 0], kind: "glass" }),
    P.box([0.4, 0.02, 0.24], { at: [0, 0.01, 0], kind: "white", opacity: 0.4 })
  );
}

export const Component = ThistleFunnel;
export default ThistleFunnel;

/* @component separatory-funnel */
import { P, grp } from "../../_shared/lab-kit.js";

export function SeparatoryFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, layer = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(1, layer));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.026, 0.026, 0.56, 20], { at: [0, 0.3, 0], kind: "glass" }),
    P.sph([0.16, 32, 22], { at: [0, 0.56, 0], scl: [1, 1.15, 1], kind: "glass" }),
    P.cyl([0.09, 0.15, 0.14, 32, 1, true], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.06, 0.012, 8, 28], { at: [0, 0.8, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cone([0.058, 0.1, 24], { at: [0, 0.83, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.08, 20], { at: [0, 0.19, 0], kind: "glass" }),
    P.cyl([0.042, 0.042, 0.07, 20], { at: [0, 0.115, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.16, 12], { at: [0.1, 0.19, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.06, 16], { at: [0.19, 0.19, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    P.cyl([0.05, 0.05, 0.16, 24], { at: [0, 0.56, 0], kind: "water", color: "#e8c04a", opacity: 0.55 }),
    lv > 0 && P.cyl([0.11, 0.11, 0.1 * lv, 24], { at: [0, 0.3, 0], kind: "water", color: "#7fa8d8", opacity: 0.6 }),
    P.tor([0.17, 0.014, 8, 36], { at: [0, 0.56, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.3, 10], { at: [-0.3, 0.56, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
  );
}

export const Component = SeparatoryFunnel;
export default SeparatoryFunnel;

/* @component evaporating-dish */
import { P, grp } from "../../_shared/lab-kit.js";

export function EvaporatingDish({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.35, ...rest }) {
  const lv = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.36, 0.26, 0.12, 44, 1, true], { at: [0, 0.06, 0], kind: "porcelain" }),
    P.disc([0.26, 44], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.tor([0.36, 0.012, 8, 44], { at: [0, 0.12, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.box([0.07, 0.02, 0.16], { at: [0.35, 0.1, 0], rot: [0, 0, 0.25], kind: "porcelain" }),
    lv > 0 && P.cyl([0.29, 0.26, lv * 0.09, 40], { at: [0, 0.02 + (lv * 0.09) / 2, 0], kind: "water", opacity: 0.7 })
  );
}

export const Component = EvaporatingDish;
export default EvaporatingDish;

/* @component crucible */
import { P, grp } from "../../_shared/lab-kit.js";

export function Crucible({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.22, 0.15, 0.22, 36, 1, true], { at: [0, 0.11, 0], kind: "porcelain" }),
    P.disc([0.15, 36], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.tor([0.22, 0.012, 8, 36], { at: [0, 0.22, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.19, 0.19, 0.05, 36], { at: [0, 0.06, 0], kind: "soil" }),
    covered && P.cyl([0.23, 0.2, 0.05, 36, 1, true], { at: [0, 0.25, 0], kind: "porcelain" }),
    covered && P.cyl([0.03, 0.03, 0.04, 16], { at: [0, 0.29, 0], kind: "porcelain" })
  );
}

export const Component = Crucible;
export default Crucible;

/* @component crucible-tongs */
import { P, grp } from "../../_shared/lab-kit.js";

export function CrucibleTongs({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, open = 0.2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.1, 0], rotation: [0, 0, open * 0.4] },
      P.box([0.5, 0.018, 0.02], { at: [0.14, 0.08, 0], rot: [0, 0, 0.16], kind: "steel" }),
      P.tor([0.06, 0.014, 8, 24, Math.PI * 1.2], { at: [-0.13, 0.16, 0], rot: [0, 0, 0.9], kind: "steel" }),
      P.cyl([0.01, 0.01, 0.14, 10], { at: [-0.02, 0.13, 0], rot: [0, 0, 0.1], kind: "steel" })
    ),
    grp(
      { position: [0, 0.1, 0], rotation: [0, 0, -open * 0.4] },
      P.box([0.5, 0.018, 0.02], { at: [0.14, -0.08, 0], rot: [0, 0, -0.16], kind: "steel" }),
      P.tor([0.06, 0.014, 8, 24, Math.PI * 1.2], { at: [-0.13, -0.16, 0], rot: [0, 0, -0.9], kind: "steel" }),
      P.cyl([0.01, 0.01, 0.14, 10], { at: [-0.02, -0.13, 0], rot: [0, 0, -0.1], kind: "steel" })
    ),
    P.cyl([0.022, 0.022, 0.06, 16], { at: [0, 0.1, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    P.box([0.05, 0.4, 0.02], { at: [-0.3, 0.1, 0], rot: [0, 0, 0], kind: "steel" })
  );
}

export const Component = CrucibleTongs;
export default CrucibleTongs;

/* @component glass-rod */
import { P, grp } from "../../_shared/lab-kit.js";

export function GlassRod({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.7, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cap([0.014, Math.max(0.2, length), 8, 16], { at: [0, 0.016, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.018, 16, 12], { at: [-length / 2, 0.016, 0], kind: "glass" }),
    P.sph([0.018, 16, 12], { at: [length / 2, 0.016, 0], kind: "glass" }),
    P.box([length, 0.004, 0.08], { at: [0, 0.002, 0], kind: "white", opacity: 0.3 })
  );
}

export const Component = GlassRod;
export default GlassRod;

/* @component spatula */
import { P, grp } from "../../_shared/lab-kit.js";

export function Spatula({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.34, 0.012, 0.03], { at: [0, 0.02, 0], kind: "steel" }),
    P.sph([0.045, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [-0.2, 0.02, 0], scl: [1.3, 0.35, 1], rot: [0, 0, Math.PI], kind: "steel" }),
    P.box([0.08, 0.006, 0.045], { at: [0.2, 0.02, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.08, 12], { at: [0, 0.02, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    P.box([0.02, 0.03, 0.02], { at: [0.27, 0.035, 0], kind: "wood" })
  );
}

export const Component = Spatula;
export default Spatula;

/* @component mortar-pestle */
import { P, grp } from "../../_shared/lab-kit.js";

export function MortarPestle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grind = 0.3, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.26, 0.17, 0.2, 40, 1, true], { at: [0, 0.1, 0], kind: "porcelain" }),
    P.disc([0.17, 40], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.23, 0.2, 0.16, 40, 1, true], { at: [0, 0.1, 0], kind: "ivory" }),
    P.tor([0.26, 0.016, 8, 40], { at: [0, 0.2, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.19, 0.19, 0.02, 36], { at: [0, 0.05, 0], kind: "sand" }),
    grp(
      { position: [0.05, 0.2, 0], rotation: [0, 0, -0.36 + grind * 0.2] },
      P.cyl([0.024, 0.03, 0.34, 20], { at: [0, 0.15, 0], kind: "porcelain" }),
      P.sph([0.045, 20, 16], { at: [0, 0.32, 0], kind: "porcelain" }),
      P.sph([0.035, 18, 14], { at: [0, -0.02, 0], kind: "porcelain" })
    )
  );
}

export const Component = MortarPestle;
export default MortarPestle;

/* @component watch-glass */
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

/* @component petri-dish */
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

/* @component volumetric-flask */
import { P, grp } from "../../_shared/lab-kit.js";

export function VolumetricFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, volume = 250, fill = 0.6, ...rest }) {
  const lv = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.17, 40, 28], { at: [0, 0.18, 0], scl: [1, 1.1, 1], kind: "glass" }),
    P.cyl([0.17, 0.09, 0.1, 40, 1, true], { at: [0, 0.06, 0], kind: "glass" }),
    P.cyl([0.032, 0.032, 0.36, 24, 1, true], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.032, 0.007, 6, 24], { at: [0, 0.58, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.034, 0.003, 6, 24], { at: [0, 0.5, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cone([0.03, 0.07, 20], { at: [0, 0.61, 0], kind: "glass" }),
    lv > 0 && P.sph([0.155, 36, 24], { at: [0, 0.18, 0], scl: [1, 1.04, 1], kind: "water", opacity: 0.7 }),
    lv > 0.55 && P.cyl([0.03, 0.03, (lv - 0.55) * 0.4, 20], { at: [0, 0.34 + ((lv - 0.55) * 0.4) / 2, 0], kind: "water", opacity: 0.7 }),
    P.box([0.03, 0.05, 0.02], { at: [0.03, 0.55, 0], kind: "ivory" }),
    volume >= 500 && P.tor([0.05, 0.006, 6, 24], { at: [0, 0.46, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" })
  );
}

export const Component = VolumetricFlask;
export default VolumetricFlask;

/* @component burette */
import { P, grp } from "../../_shared/lab-kit.js";

export function Burette({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 12.5, ...rest }) {
  const lv = Math.max(0, Math.min(1, reading / 50));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.022, 0.022, 0.92, 24, 1, true], { at: [0, 0.5, 0], kind: "glass" }),
    P.cyl([0.02, 0.02, 0.1, 20, 1, true], { at: [0, 0.02, 0], kind: "glass" }),
    P.cone([0.02, 0.06, 18], { at: [0, -0.05, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.tor([0.022, 0.006, 6, 24], { at: [0, 0.96, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 20], { at: [0, 0.1, 0], kind: "glass" }),
    P.cyl([0.012, 0.012, 0.12, 12], { at: [0.08, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 16], { at: [0.16, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    Array.from({ length: 20 }, (_, i) =>
      P.box([0.04, 0.003, 0.004], { key: "bg" + i, at: [i % 2 === 0 ? 0.012 : -0.012, 0.16 + i * 0.038, 0.021], kind: "black" })
    ),
    lv > 0 && P.cyl([0.018, 0.018, lv * 0.86, 20], { at: [0, 0.1 + (lv * 0.86) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.75 }),
    P.box([0.44, 0.04, 0.28], { at: [-0.12, 0.02, 0], kind: "castIron" }),
    P.cyl([0.016, 0.02, 1.02, 16], { at: [-0.3, 0.53, 0], kind: "steel" }),
    P.cyl([0.026, 0.026, 0.05, 16], { at: [-0.3, 0.66, 0], kind: "brass" }),
    P.box([0.28, 0.026, 0.03], { at: [-0.16, 0.66, 0], kind: "steel" }),
    P.box([0.05, 0.05, 0.026], { at: [-0.035, 0.66, 0.028], kind: "steel" }),
    P.box([0.05, 0.05, 0.026], { at: [-0.035, 0.66, -0.028], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.02, 16], { at: [-0.3, 0.2, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
  );
}

export const Component = Burette;
export default Burette;

/* @component pipette */
import { P, grp } from "../../_shared/lab-kit.js";

export function Pipette({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, volume = 10, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.012, 0.012, 0.34, 18, 1, true], { at: [0, 0.17, 0], kind: "glass" }),
    P.sph([0.05, 28, 18], { at: [0, 0.3, 0], scl: [1, 1.5, 1], kind: "glass" }),
    P.cyl([0.012, 0.012, 0.18, 18, 1, true], { at: [0, 0.44, 0], kind: "glass" }),
    P.cone([0.012, 0.05, 14], { at: [0, 0.03, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.tor([0.014, 0.003, 6, 20], { at: [0, 0.52, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cyl([0.011, 0.011, 0.14, 16], { at: [0, 0.13, 0], kind: "water", opacity: 0.7 }),
    P.box([0.12, 0.006, 0.06], { at: [0, 0.004, 0], kind: "white", opacity: 0.4 }),
    volume >= 25 && P.tor([0.052, 0.006, 6, 24], { at: [0, 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" })
  );
}

export const Component = Pipette;
export default Pipette;

/* @component wash-bottle */
import { P, grp } from "../../_shared/lab-kit.js";

export function WashBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.6, squeeze = false, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.1, 0.1, 0.3, 32, 1, true], { at: [0, 0.15, 0], kind: "plastic", opacity: 0.55 }),
    P.disc([0.1, 32], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "plastic", opacity: 0.55 }),
    P.cyl([0.096, 0.096, lv * 0.28, 30], { at: [0, 0.01 + (lv * 0.28) / 2, 0], kind: "water", opacity: 0.7 }),
    P.cyl([0.04, 0.04, 0.06, 24], { at: [0, 0.33, 0], kind: "plastic" }),
    P.cyl([0.012, 0.012, 0.2, 14, 1, true], { at: [0, 0.2, 0], kind: "plastic" }),
    P.tor([0.06, 0.012, 8, 28, Math.PI / 2], { at: [0.06, 0.4, 0], rot: [0, 0, Math.PI], kind: "plastic" }),
    P.cyl([0.012, 0.012, 0.16, 14, 1, true], { at: [0.12, 0.44, 0], rot: [0, 0, -Math.PI / 3], kind: "plastic" }),
    P.cone([0.008, 0.04, 12], { at: [0.18, 0.5, 0], rot: [0, 0, -Math.PI / 3], kind: "plastic" }),
    squeeze && P.sph([0.02, 12, 10], { at: [0.22, 0.53, 0], kind: "water", opacity: 0.6 }),
    P.box([0.12, 0.05, 0.006], { at: [0, 0.18, 0.101], kind: "ivory" })
  );
}

export const Component = WashBottle;
export default WashBottle;

/* @component gas-washing-bottle */
import { P, grp } from "../../_shared/lab-kit.js";

export function GasWashingBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(0.8, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.13, 0.13, 0.36, 36, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.13, 36], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.125, 0.125, lv * 0.34, 32], { at: [0, 0.01 + (lv * 0.34) / 2, 0], kind: "water", opacity: 0.7 }),
    P.cyl([0.125, 0.135, 0.05, 36], { at: [0, 0.38, 0], kind: "rubber" }),
    P.cyl([0.014, 0.014, 0.34, 14, 1, true], { at: [-0.06, 0.22, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.16, 14, 1, true], { at: [0.06, 0.45, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.1, 14], { at: [0.06, 0.53, 0], rot: [0, 0.5, 0], kind: "glass" }),
    P.tor([0.015, 0.005, 6, 18], { at: [-0.06, 0.4, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = GasWashingBottle;
export default GasWashingBottle;

/* @component drying-tube */
import { P, grp } from "../../_shared/lab-kit.js";

export function DryingTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, granules = 14, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.075, 0.075, 0.62, 28, 1, true], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.1, 28, 18], { at: [0, 0.34, 0], scl: [1.5, 1, 1], kind: "glass" }),
    P.cyl([0.045, 0.045, 0.1, 22], { at: [-0.33, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    P.cyl([0.045, 0.045, 0.1, 22], { at: [0.33, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    P.cyl([0.018, 0.018, 0.3, 14], { at: [-0.46, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.24, 14], { at: [0.44, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    Array.from({ length: Math.max(4, Math.min(24, Math.round(granules))) }, (_, i) =>
      P.sph([0.018, 10, 8], {
        key: "gd" + i,
        at: [-0.24 + i * 0.024, 0.34 + Math.sin(i * 2.1) * 0.03, Math.cos(i * 1.7) * 0.03],
        kind: i % 2 === 0 ? "sand" : "ivory",
      })
    )
  );
}

export const Component = DryingTube;
export default DryingTube;

/* @component u-tube */
import { P, grp } from "../../_shared/lab-kit.js";

export function UTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, delta = 0.08, ...rest }) {
  const left = 0.24 - delta;
  const right = 0.24 + delta;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.038, 0.038, 0.5, 24], { at: [-0.1, 0.28, 0], kind: "glass" }),
    P.cyl([0.038, 0.038, 0.5, 24], { at: [0.1, 0.28, 0], kind: "glass" }),
    P.cyl([0.038, 0.038, 0.2, 24], { at: [0, 0.04, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.038, 18, 14], { at: [-0.1, 0.04, 0], kind: "glass" }),
    P.sph([0.038, 18, 14], { at: [0.1, 0.04, 0], kind: "glass" }),
    P.cyl([0.032, 0.032, left * 0.5, 20], { at: [-0.1, 0.03 + (left * 0.5) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.032, 0.032, right * 0.5, 20], { at: [0.1, 0.03 + (right * 0.5) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.032, 0.032, 0.2, 20], { at: [0, 0.04, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.042, 0.042, 0.04, 20], { at: [-0.1, 0.55, 0], kind: "rubber" }),
    P.cyl([0.042, 0.042, 0.04, 20], { at: [0.1, 0.55, 0], kind: "rubber" })
  );
}

export const Component = UTube;
export default UTube;

/* @component tripod */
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

/* @component clay-triangle */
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

/* @component combustion-spoon */
import { P, grp } from "../../_shared/lab-kit.js";

export function CombustionSpoon({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, content = "sulfur", ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.012, 0.012, 0.5, 14], { at: [0, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.07, 0.045, 0.06, 24, 1, true], { at: [0.28, 0.12, 0], kind: "steel" }),
    P.disc([0.045, 24], { at: [0.28, 0.09, 0], rot: [-Math.PI / 2, 0, 0], kind: "steel" }),
    content === "sulfur" && P.cyl([0.055, 0.04, 0.03, 22], { at: [0.28, 0.105, 0], kind: "yellow" }),
    content === "carbon" && P.cyl([0.05, 0.038, 0.028, 22], { at: [0.28, 0.105, 0], kind: "black" }),
    P.cyl([0.016, 0.016, 0.12, 12], { at: [-0.28, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "darkWood" })
  );
}

export const Component = CombustionSpoon;
export default CombustionSpoon;

/* @component ph-meter */
import { P, grp } from "../../_shared/lab-kit.js";

export function PhMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 6.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0, 0], rotation: [-0.12, 0, 0] },
      P.box([0.24, 0.16, 0.12], { at: [0, 0.08, 0], kind: "darkIron" }),
      P.box([0.16, 0.09, 0.02], { at: [0, 0.09, 0.062], kind: "black" }),
      P.box([0.11, 0.05, 0.006], { at: [0, 0.095, 0.075], kind: "green" }),
      P.cyl([0.02, 0.02, 0.02, 16], { at: [-0.07, 0.03, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.02, 16], { at: [0.07, 0.03, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.3, 10], { at: [0.16, 0.02, 0.02], rot: [0, 0, 0.6], kind: "black" }),
      P.cap([0.016, 0.44, 8, 16], { at: [0.36, -0.24, 0.02], kind: "glass" }),
      P.sph([0.02, 16, 12], { at: [0.42, -0.46, 0.02], kind: "frostedGlass" }),
      P.cyl([0.026, 0.026, 0.04, 18], { at: [0.36, -0.02, 0.02], kind: "black" })
    ),
    P.cyl([0.09, 0.09, 0.06, 28], { at: [-0.06, 0.03, 0], kind: "glass" }),
    P.cyl([0.085, 0.085, 0.04, 28], { at: [-0.06, 0.03, 0], kind: "water", opacity: 0.65 }),
    value < 7 && P.box([0.05, 0.02, 0.01], { at: [-0.06, 0.07, 0], kind: "deepRed", opacity: 0.7 })
  );
}

export const Component = PhMeter;
export default PhMeter;
