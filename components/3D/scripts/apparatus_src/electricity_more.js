/* @component electroscope */
import { P, grp } from "../../_shared/lab-kit.js";

export function Electroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, charge = 0.4, grounded = false, ...rest }) {
  const spread = Math.max(0, Math.min(1, charge)) * 0.55;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.19, 0.04, 36], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.14, 0.14, 0.3, 40, 1, true], { at: [0, 0.21, 0], kind: "glass" }),
    P.disc([0.14, 40], { at: [0, 0.065, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.14, 0.008, 6, 40], { at: [0, 0.36, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.055, 0.055, 0.02, 24], { at: [0, 0.37, 0], kind: "bakelite" }),
    P.cyl([0.008, 0.008, 0.2, 12], { at: [0, 0.47, 0], kind: "brass" }),
    P.sph([0.048, 20, 16], { at: [0, 0.59, 0], kind: "brass" }),
    P.box([0.014, 0.17, 0.003], { at: [0, 0.28, 0], rot: [0, 0, spread], kind: "gold" }),
    P.box([0.014, 0.17, 0.003], { at: [0, 0.28, 0], rot: [0, 0, -spread], kind: "gold" }),
    P.cyl([0.012, 0.012, 0.03, 12], { at: [0, 0.375, 0], kind: "brass" }),
    grounded && P.cyl([0.004, 0.004, 0.34, 8], { at: [0.2, 0.42, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    grounded && P.sph([0.02, 12, 10], { at: [0.37, 0.42, 0], kind: "copper" })
  );
}

export const Component = Electroscope;
export default Electroscope;

/* @component friction-electrification-set */
import { P, grp } from "../../_shared/lab-kit.js";

export function FrictionElectrificationSet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rubbed = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.92, 0.04, 0.5], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.box([0.88, 0.008, 0.46], { at: [0, 0.046, 0], kind: "rubber" }),
    P.cyl([0.028, 0.028, 0.6, 20], { at: [-0.22, 0.08, 0.12], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [-0.52, 0.08, 0.12], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [0.08, 0.08, 0.12], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.58, 20], { at: [-0.22, 0.08, -0.12], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.sph([0.032, 16, 12], { at: [-0.51, 0.08, -0.12], kind: "black" }),
    P.sph([0.032, 16, 12], { at: [0.07, 0.08, -0.12], kind: "black" }),
    P.box([0.2, 0.03, 0.16], { at: [0.26, 0.065, 0.12], kind: "cork" }),
    P.box([0.18, 0.02, 0.14], { at: [0.26, 0.06, -0.12], kind: "ivory" }),
    rubbed && P.sph([0.018, 12, 10], { at: [0.26, 0.1, 0.12], kind: "yellow", opacity: 0.6 }),
    P.cyl([0.004, 0.004, 0.18, 8], { at: [0.26, 0.16, 0.12], kind: "ivory" }),
    P.sph([0.025, 14, 10], { at: [0.26, 0.26, 0.12], kind: "sand" }),
    P.tor([0.05, 0.003, 6, 20], { at: [0.26, 0.26, 0.12], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.5 })
  );
}

export const Component = FrictionElectrificationSet;
export default FrictionElectrificationSet;

/* @component magdeburg-hemispheres */
import { P, grp } from "../../_shared/lab-kit.js";

export function MagdeburgHemispheres({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, separated = 0.15, pumped = true, ...rest }) {
  const gap = Math.max(0, Math.min(0.6, separated));
  const r = 0.22;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    grp(
      { position: [-gap / 2, 0.28, 0] },
      P.sph([r, 40, 26, 0, Math.PI * 2, 0, Math.PI / 2], { rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.tor([r * 0.98, 0.016, 10, 44], { at: [0.02, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.tor([0.06, 0.014, 8, 24], { at: [-0.16, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" })
    ),
    grp(
      { position: [gap / 2, 0.28, 0] },
      P.sph([r, 40, 26, 0, Math.PI * 2, 0, Math.PI / 2], { rot: [0, 0, -Math.PI / 2], kind: "brass" }),
      P.tor([r * 0.98, 0.016, 10, 44], { at: [-0.02, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.tor([0.06, 0.014, 8, 24], { at: [0.16, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" })
    ),
    pumped && P.cyl([0.02, 0.02, 0.1, 12], { at: [0, 0.5, 0], kind: "brass" }),
    pumped && P.tor([0.05, 0.01, 8, 24], { at: [0.06, 0.56, 0], rot: [Math.PI / 2, 0.4, 0], kind: "rubber" }),
    P.cyl([0.024, 0.024, 0.18, 12], { at: [-0.42, 0.18, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
  );
}

export const Component = MagdeburgHemispheres;
export default MagdeburgHemispheres;

/* @component vacuum-bell-jar */
import { P, grp } from "../../_shared/lab-kit.js";

export function VacuumBellJar({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, vacuum = 0.8, ring = true, ...rest }) {
  const level = Math.max(0, Math.min(1, vacuum));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.34, 0.36, 0.05, 44], { at: [0, 0.025, 0], kind: "steel" }),
    P.tor([0.32, 0.012, 8, 44], { at: [0, 0.055, 0], rot: [Math.PI / 2, 0, 0], kind: "rubber" }),
    P.cyl([0.28, 0.28, 0.42, 44, 1, true], { at: [0, 0.26, 0], kind: "glass" }),
    P.sph([0.28, 44, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.47, 0], kind: "glass" }),
    P.tor([0.28, 0.01, 6, 44], { at: [0, 0.47, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    ring && grp(
      { position: [0, 0.06, 0] },
      P.cyl([0.03, 0.03, 0.16, 12], { at: [0, 0.08, 0], kind: "brass" }),
      P.sph([0.06, 20, 16], { at: [0, 0.19, 0], kind: "brass" }),
      P.tor([0.05, 0.008, 6, 24], { at: [0, 0.26, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      level > 0.5 && P.sph([0.07, 16, 12], { at: [0, 0.13, 0], scl: [1, 0.4, 1], kind: "steel" })
    ),
    grp(
      { position: [0.52, 0, 0] },
      P.box([0.3, 0.2, 0.24], { at: [0, 0.1, 0], kind: "castIron" }),
      P.cyl([0.05, 0.05, 0.14, 20], { at: [0, 0.22, 0], kind: "darkIron" }),
      P.cyl([0.014, 0.014, 0.12, 10], { at: [0.16, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.tor([0.11, 0.012, 8, 28, Math.PI], { at: [0.3, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
      P.cyl([0.014, 0.014, 0.16, 10], { at: [0.3, 0.03, 0], kind: "rubber" }),
      P.cyl([0.05, 0.05, 0.02, 20], { at: [0, 0.02, 0], kind: "black" }),
      P.box([0.1, 0.02, 0.06], { at: [0.05, 0.21, 0.09], kind: "red" })
    )
  );
}

export const Component = VacuumBellJar;
export default VacuumBellJar;

/* @component electromagnetic-relay */
import { P, grp } from "../../_shared/lab-kit.js";

export function ElectromagneticRelay({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, energized = true, ...rest }) {
  const pull = energized ? 0.03 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.04, 0.3], { at: [0, 0.02, 0], kind: "bakelite" }),
    P.cyl([0.06, 0.06, 0.18, 24], { at: [-0.1, 0.13, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    P.cyl([0.03, 0.03, 0.22, 16], { at: [-0.1, 0.13, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    P.box([0.1, 0.015, 0.05], { at: [0.03 - pull, 0.2, 0], kind: "steel" }),
    P.box([0.015, 0.1, 0.05], { at: [0.07 - pull, 0.15, 0], kind: "steel" }),
    Array.from({ length: 3 }, (_, i) =>
      P.tor([0.028, 0.004, 6, 16], { key: "spring" + i, at: [0.18, 0.09 + i * 0.02, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
    ),
    P.box([0.02, 0.09, 0.03], { at: [0.16, 0.14, 0.05], kind: "brass" }),
    P.box([0.02, 0.09, 0.03], { at: [0.16, 0.14, -0.05], kind: "brass" }),
    P.box([0.02, 0.06, 0.03], { at: [-0.02, 0.16, 0.06], kind: "brass" }),
    P.box([0.2, 0.008, 0.24], { at: [0.02, 0.24, 0], kind: "glass", opacity: 0.35 }),
    P.cyl([0.016, 0.016, 0.06, 12], { at: [-0.2, 0.06, 0.1], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.016, 0.016, 0.06, 12], { at: [-0.2, 0.06, -0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    energized && P.sph([0.012, 10, 8], { at: [0.22, 0.16, 0.1], kind: "green" })
  );
}

export const Component = ElectromagneticRelay;
export default ElectromagneticRelay;

/* @component demountable-transformer */
import { P, grp } from "../../_shared/lab-kit.js";

export function DemountableTransformer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ratio = 0.6, ac = true, ...rest }) {
  const turnsB = 0.12 + Math.max(0, Math.min(1, ratio)) * 0.16;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.78, 0.05, 0.4], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.12, 0.34, 0.26], { at: [-0.24, 0.22, 0], kind: "darkIron" }),
    P.box([0.12, 0.34, 0.26], { at: [0.24, 0.22, 0], kind: "darkIron" }),
    P.box([0.6, 0.1, 0.26], { at: [0, 0.44, 0], kind: "darkIron" }),
    P.box([0.6, 0.1, 0.26], { at: [0, 0.02, 0], kind: "darkIron" }),
    grp(
      { position: [-0.1, 0.23, 0] },
      P.cyl([0.12, 0.12, 0.3, 28], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: 5 }, (_, i) =>
        P.tor([0.122, 0.006, 6, 28], { key: "ca" + i, at: [0, -0.12 + i * 0.06, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    grp(
      { position: [0.12, 0.23, 0] },
      P.cyl([0.14, 0.14, turnsB, 28], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: 6 }, (_, i) =>
        P.tor([0.142, 0.006, 6, 28], { key: "cb" + i, at: [0, -turnsB / 2 + (i / 5) * turnsB, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.3, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.3, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [0.3, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [0.3, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    ac && P.box([0.14, 0.02, 0.08], { at: [0, 0.06, 0.2], kind: "ivory" })
  );
}

export const Component = DemountableTransformer;
export default DemountableTransformer;

/* @component ampere-force-demo */
import { P, grp } from "../../_shared/lab-kit.js";

export function AmpereForceDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, current = 0.6, field = true, ...rest }) {
  const push = Math.max(0, Math.min(1, current)) * 0.12;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.05, 0.46], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.06, 0.06, 0.4], { at: [-0.3, 0.08, 0], kind: "copper" }),
    P.box([0.06, 0.06, 0.4], { at: [0.3, 0.08, 0], kind: "copper" }),
    P.cyl([0.012, 0.012, 0.62, 12], { at: [0, 0.14 + push, 0], rot: [0, 0, Math.PI / 2], kind: "aluminum" }),
    field && P.box([0.1, 0.26, 0.3], { at: [-0.06, 0.22, 0], kind: "red" }),
    field && P.box([0.1, 0.26, 0.3], { at: [0.18, 0.22, 0], kind: "blue" }),
    field && P.box([0.06, 0.28, 0.1], { at: [0.06, 0.22, 0], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.36, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.36, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    current > 0.05 && P.cone([0.03, 0.1, 14], { at: [0, 0.36 + push, 0], kind: "deepRed", opacity: 0.85 }),
    field && P.box([0.02, 0.02, 0.02], { at: [0.06, 0.42, 0], kind: "ivory" })
  );
}

export const Component = AmpereForceDemo;
export default AmpereForceDemo;

/* @component oscilloscope */
import { P, grp } from "../../_shared/lab-kit.js";

export function Oscilloscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, amplitude = 0.7, waveform = "sine", ...rest }) {
  const amp = Math.max(0, Math.min(1, amplitude)) * 0.075;
  const trace = Array.from({ length: 44 }, (_, i) => {
    const x = -0.19 + i * 0.0085;
    const p = (i / 43) * Math.PI * 3;
    const y = (waveform === "square" ? Math.sign(Math.sin(p)) : Math.sin(p)) * amp;
    return P.box([0.006, 0.006, 0.004], { key: "tr" + i, at: [x, 0.24 + y, 0.196], kind: "green" });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.4, 0.36], { at: [0, 0.22, 0], kind: "castIron" }),
    P.box([0.42, 0.3, 0.02], { at: [-0.04, 0.24, 0.185], kind: "black" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.004, 0.26, 0.003], { key: "gv" + i, at: [-0.21 + i * 0.058, 0.24, 0.196], kind: "green", opacity: 0.22 })
    ),
    Array.from({ length: 5 }, (_, i) =>
      P.box([0.36, 0.004, 0.003], { key: "gh" + i, at: [-0.04, 0.13 + i * 0.055, 0.196], kind: "green", opacity: 0.22 })
    ),
    ...trace,
    P.cyl([0.035, 0.035, 0.05, 24], { at: [0.21, 0.13, 0.19], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.028, 0.028, 0.04, 20], { at: [0.21, 0.26, 0.19], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.018, 0.018, 0.05, 12], { at: [-0.22, 0.05, 0.18], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.005, 0.005, 0.4, 8], { at: [0.08, 0.03, 0.26], rot: [0.5, 0, 0.35], kind: "black" }),
    P.box([0.16, 0.03, 0.08], { at: [0, 0.04, 0.12], kind: "ivory" })
  );
}

export const Component = Oscilloscope;
export default Oscilloscope;

/* @component cathode-ray-tube */
import { P, grp } from "../../_shared/lab-kit.js";

export function CathodeRayTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = true, deflect = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.1, 0.16, 0.24], { at: [-0.3, 0.12, 0], kind: "castIron" }),
    P.cyl([0.1, 0.1, 0.62, 34, 1, true], { at: [0.02, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.1, 30, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0.33, 0.2, 0], rot: [0, 0, -Math.PI / 2], kind: "glass" }),
    P.cyl([0.095, 0.095, 0.02, 30], { at: [0.33, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "green", opacity: on ? 0.75 : 0.35 }),
    P.box([0.03, 0.14, 0.14], { at: [-0.2, 0.2, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.16, 10], { at: [-0.08, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.11, 0.016, 8, 30], { at: [0.08, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
    P.tor([0.11, 0.016, 8, 30], { at: [0.18, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
    on && P.box([0.3, 0.006, 0.006], { at: [0.16, 0.2 + deflect * 0.08, 0], rot: [0, 0, -deflect * 0.25], kind: "green" }),
    on && P.sph([0.02, 12, 10], { at: [0.32, 0.2 + deflect * 0.08, 0], kind: "green", opacity: 0.7 }),
    P.cyl([0.015, 0.015, 0.05, 10], { at: [-0.3, 0.23, 0.1], kind: "red" }),
    P.cyl([0.015, 0.015, 0.05, 10], { at: [-0.3, 0.23, -0.1], kind: "black" })
  );
}

export const Component = CathodeRayTube;
export default CathodeRayTube;

/* @component faraday-cage */
import { P, grp } from "../../_shared/lab-kit.js";

export function FaradayCage({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  const bars = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    bars.push(P.box([0.012, 0.42, 0.012], { key: "bar" + i, at: [Math.sin(a) * 0.22, 0.24, Math.cos(a) * 0.22], kind: "steel" }));
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.04, 40], { at: [0, 0.02, 0], kind: "ivory" }),
    ...bars,
    P.tor([0.22, 0.008, 6, 40], { at: [0, 0.03, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    covered && P.tor([0.22, 0.008, 6, 40], { at: [0, 0.45, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    covered && Array.from({ length: 5 }, (_, i) =>
      P.box([0.44, 0.008, 0.008], { key: "top" + i, at: [0, 0.45, -0.16 + i * 0.08], kind: "steel" })
    ),
    P.cyl([0.06, 0.06, 0.02, 24], { at: [0, 0.03, 0], kind: "brass" }),
    P.cyl([0.006, 0.006, 0.2, 10], { at: [0, 0.13, 0], kind: "brass" }),
    P.sph([0.03, 16, 12], { at: [0, 0.24, 0], kind: "brass" }),
    P.box([0.01, 0.08, 0.002], { at: [0, 0.12, 0], rot: [0, 0, 0.25], kind: "gold" }),
    P.box([0.01, 0.08, 0.002], { at: [0, 0.12, 0], rot: [0, 0, -0.25], kind: "gold" }),
    P.cyl([0.004, 0.004, 0.32, 8], { at: [0.3, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    P.sph([0.018, 12, 10], { at: [0.46, 0.2, 0], kind: "copper" })
  );
}

export const Component = FaradayCage;
export default FaradayCage;
