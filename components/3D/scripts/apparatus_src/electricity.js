/* @component resistance-box */
import { P, grp } from "../../_shared/lab-kit.js";

export function ResistanceBox({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1234, terminals = true, ...rest }) {
  const digits = String(Math.max(0, Math.min(9999, Math.round(value)))).padStart(4, "0").slice(-4).split("").map(Number);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.02, 0.14, 0.66], { at: [0, 0.07, 0], kind: "bakelite" }),
    P.box([0.98, 0.02, 0.62], { at: [0, 0.15, 0], kind: "black" }),
    digits.map((d, i) =>
      grp(
        { key: "dial" + i, position: [-0.36 + i * 0.24, 0.16, 0] },
        P.cyl([0.1, 0.1, 0.04, 40], { at: [0, 0.02, 0], kind: "brass" }),
        P.cyl([0.084, 0.084, 0.05, 40], { at: [0, 0.03, 0], kind: "ivory" }),
        P.box([0.014, 0.012, 0.08], { at: [0, 0.058, 0.032], rot: [0, (d / 10) * Math.PI * 2, 0], kind: "deepRed" }),
        Array.from({ length: 10 }, (_, k) =>
          P.box([0.006, 0.004, 0.018], {
            key: "tick" + k,
            at: [Math.sin((k / 10) * Math.PI * 2) * 0.074, 0.056, Math.cos((k / 10) * Math.PI * 2) * 0.074],
            rot: [0, (k / 10) * Math.PI * 2, 0],
            kind: "black",
          })
        )
      )
    ),
    P.box([0.34, 0.012, 0.09], { at: [0, 0.156, -0.22], kind: "ivory" }),
    terminals && P.cyl([0.035, 0.035, 0.08, 24], { at: [-0.34, 0.19, -0.24], kind: "brass" }),
    terminals && P.cyl([0.035, 0.035, 0.08, 24], { at: [0.34, 0.19, -0.24], kind: "brass" }),
    terminals && P.sph([0.045, 20, 16], { at: [-0.34, 0.24, -0.24], kind: "red" }),
    terminals && P.sph([0.045, 20, 16], { at: [0.34, 0.24, -0.24], kind: "black" })
  );
}

export const Component = ResistanceBox;
export default ResistanceBox;

/* @component multimeter */
import { P, grp } from "../../_shared/lab-kit.js";

export function Multimeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1.5, range = 10, mode = "DCV", ...rest }) {
  const ratio = Math.max(0, Math.min(1, value / range));
  const angle = -Math.PI * 0.42 + ratio * Math.PI * 0.84;
  const ticks = Array.from({ length: 21 }, (_, i) => {
    const a = -Math.PI * 0.42 + (i / 20) * Math.PI * 0.84;
    return P.box([0.008, 0.004, i % 5 === 0 ? 0.045 : 0.026], {
      key: "mt" + i,
      at: [Math.sin(a) * 0.21, 0.011, Math.cos(a) * 0.21],
      rot: [0, a, 0],
      kind: "black",
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [-0.16, 0, 0] },
      P.box([0.66, 0.9, 0.3], { at: [0, 0.45, 0], kind: "bakelite" }),
      P.box([0.6, 0.42, 0.02], { at: [0, 0.66, 0.152], kind: "ivory" }),
      P.cyl([0.04, 0.04, 0.02, 24], { at: [0, 0.44, 0.155], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.01, 0.2, 0.006], { at: [0, 0.53, 0.163], rot: [0, 0, -angle], kind: "deepRed" }),
      P.cyl([0.075, 0.075, 0.05, 32], { at: [0, 0.32, 0.17], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.03, 0.012, 0.09], { at: [0, 0.33, 0.196], rot: [0, 0, Math.PI * 0.25], kind: "ivory" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [-0.18, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [0.0, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [0.18, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      ticks,
      P.box([0.3, 0.05, 0.01], { at: [0, 0.84, 0.152], kind: "ivory" }),
      grp(
        { position: [0, 0.03, 0.2] },
        P.tor([0.12, 0.012, 8, 32, Math.PI * 1.2], { at: [0, 0.05, 0], rot: [Math.PI / 2, 0.4, 0], kind: "red" }),
        P.tor([0.12, 0.012, 8, 32, Math.PI * 1.2], { at: [0, 0.02, 0], rot: [Math.PI / 2, -0.5, 0], kind: "black" })
      ),
      grp({ position: [0.0, 0.88, 0.0] }, P.box([0.66, 0.06, 0.3], { at: [0, 0, 0], kind: "bakelite" }))
    )
  );
}

export const Component = Multimeter;
export default Multimeter;

/* @component dry-cell */
import { P, grp } from "../../_shared/lab-kit.js";

export function DryCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, voltage = 1.5, showLabel = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.16, 0.16, 0.48, 40], { at: [0, 0.24, 0], kind: "zinc" }),
    P.cyl([0.162, 0.162, 0.34, 40], { at: [0, 0.22, 0], kind: "deepRed" }),
    showLabel && P.cyl([0.164, 0.164, 0.09, 40], { at: [0, 0.22, 0], kind: "white" }),
    P.cyl([0.16, 0.16, 0.03, 40], { at: [0, 0.485, 0], kind: "steel" }),
    P.cyl([0.045, 0.045, 0.05, 24], { at: [0, 0.51, 0], kind: "brass" }),
    P.sph([0.045, 20, 16], { at: [0, 0.535, 0], kind: "brass" }),
    P.cyl([0.15, 0.15, 0.02, 40], { at: [0, 0.01, 0], kind: "black" })
  );
}

export const Component = DryCell;
export default DryCell;

/* @component battery-holder */
import { P, grp } from "../../_shared/lab-kit.js";

export function BatteryHolder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, cells = 2, ...rest }) {
  const list = Array.from({ length: Math.max(1, Math.min(4, Math.round(cells))) }, (_, i) => i);
  const width = 0.26 * list.length + 0.16;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([width, 0.08, 0.36], { at: [0, 0.04, 0], kind: "bakelite" }),
    P.box([width - 0.04, 0.03, 0.3], { at: [0, 0.085, 0], kind: "black" }),
    list.map((i) =>
      grp(
        { key: "cell" + i, position: [-width / 2 + 0.21 + i * 0.26, 0.17, 0] },
        P.cyl([0.11, 0.11, 0.3, 32], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "zinc" }),
        P.cyl([0.113, 0.113, 0.2, 32], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "deepRed" }),
        P.cyl([0.035, 0.035, 0.04, 20], { at: [0.17, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" })
      )
    ),
    P.tor([0.09, 0.012, 8, 24], { at: [-width / 2 + 0.08, 0.17, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    P.box([0.05, 0.05, 0.03], { at: [-width / 2, 0.17, 0], kind: "red" }),
    P.box([0.05, 0.05, 0.03], { at: [width / 2, 0.17, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [-width / 2, 0.26, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [width / 2, 0.26, 0], kind: "brass" })
  );
}

export const Component = BatteryHolder;
export default BatteryHolder;

/* @component electromagnet */
import { P, grp } from "../../_shared/lab-kit.js";

export function Electromagnet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, turns = 300, powered = true, ...rest }) {
  const coil = P.cyl([0.13, 0.13, 0.32, 32], { kind: powered ? "copper" : "copper", material: undefined });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.12, 0.5, 0.14], { at: [-0.16, 0.3, 0], kind: "darkIron" }),
    P.box([0.12, 0.5, 0.14], { at: [0.16, 0.3, 0], kind: "darkIron" }),
    P.box([0.44, 0.12, 0.14], { at: [0, 0.08, 0], kind: "darkIron" }),
    grp(
      { position: [-0.16, 0.32, 0] },
      P.cyl([0.135, 0.135, 0.3, 32], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: Math.max(6, Math.min(16, Math.round(turns / 40))) }, (_, i) =>
        P.tor([0.137, 0.008, 6, 24], { key: "cw" + i, at: [0, -0.14 + (i / Math.max(1, Math.min(16, Math.round(turns / 40)) - 1)) * 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    grp(
      { position: [0.16, 0.32, 0] },
      P.cyl([0.135, 0.135, 0.3, 32], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: Math.max(6, Math.min(16, Math.round(turns / 40))) }, (_, i) =>
        P.tor([0.137, 0.008, 6, 24], { key: "cc" + i, at: [0, -0.14 + (i / Math.max(1, Math.min(16, Math.round(turns / 40)) - 1)) * 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    P.box([0.5, 0.07, 0.16], { at: [0, 0.57, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.2, 16], { at: [0, 0.7, 0], kind: "steel" }),
    P.tor([0.06, 0.016, 8, 24, Math.PI], { at: [0, 0.8, 0], rot: [0, 0, 0], kind: "steel" }),
    powered && P.sph([0.03, 12, 10], { at: [-0.5, 0.45, 0], kind: "red" }),
    powered && P.sph([0.03, 12, 10], { at: [0.5, 0.45, 0], kind: "black" })
  );
}

export const Component = Electromagnet;
export default Electromagnet;

/* @component horseshoe-magnet */
import { P, grp } from "../../_shared/lab-kit.js";

export function HorseshoeMagnet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, polarity = 1, showLabels = true, ...rest }) {
  const flip = polarity === 1 ? 1 : -1;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([0.32, 0.095, 20, 48, Math.PI], { at: [0, 0.14, 0], rot: [0, 0, 0], kind: "iron" }),
    P.box([0.19, 0.24, 0.19], { at: [-0.32, 0.14, 0], kind: "red" }),
    P.box([0.19, 0.24, 0.19], { at: [0.32, 0.14, 0], kind: "blue" }),
    showLabels && P.box([0.15, 0.05, 0.2], { at: [-0.32, 0.25, 0], kind: "white" }),
    showLabels && P.box([0.15, 0.05, 0.2], { at: [0.32, 0.25, 0], kind: "white" }),
    P.box([0.2, 0.02, 0.2], { at: [-0.32, 0.02, 0], kind: "darkIron" }),
    P.box([0.2, 0.02, 0.2], { at: [0.32, 0.02, 0], kind: "darkIron" }),
    P.sph([0.02, 10, 8], { at: [-0.32 + flip * 0.02, 0.3, 0.11], kind: "black" })
  );
}

export const Component = HorseshoeMagnet;
export default HorseshoeMagnet;

/* @component electric-motor */
import { P, grp } from "../../_shared/lab-kit.js";

export function ElectricMotor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, running = true, speed = 1, ...rest }) {
  const spin = running ? Math.PI / 6 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.78, 0.06, 0.44], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.box([0.12, 0.42, 0.3], { at: [-0.3, 0.27, 0], kind: "deepRed" }),
    P.box([0.12, 0.42, 0.3], { at: [0.3, 0.27, 0], kind: "blue" }),
    P.box([0.12, 0.1, 0.3], { at: [-0.3, 0.48, 0], kind: "steel" }),
    P.box([0.12, 0.1, 0.3], { at: [0.3, 0.48, 0], kind: "steel" }),
    P.cyl([0.025, 0.025, 0.62, 20], { at: [0, 0.3, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0, 0.3, 0], rotation: [spin, 0, 0] },
      P.tor([0.2, 0.022, 10, 40], { at: [0, 0, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
      P.box([0.02, 0.4, 0.03], { at: [0, 0, 0], kind: "copper" }),
      P.box([0.02, 0.03, 0.4], { at: [0, 0, 0], kind: "copper" }),
      P.cyl([0.075, 0.075, 0.12, 24], { at: [0.34, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.box([0.13, 0.03, 0.02], { at: [0.34, 0.07, 0], kind: "black" }),
      P.box([0.13, 0.03, 0.02], { at: [0.34, -0.07, 0], kind: "black" })
    ),
    P.box([0.05, 0.12, 0.02], { at: [0.34, 0.4, 0.02], kind: "steel" }),
    P.box([0.3, 0.02, 0.24], { at: [0, 0.02, 0.24], kind: "bakelite" }),
    P.cyl([0.025, 0.025, 0.07, 16], { at: [-0.12, 0.09, 0.24], kind: "red" }),
    P.cyl([0.025, 0.025, 0.07, 16], { at: [0.12, 0.09, 0.24], kind: "black" })
  );
}

export const Component = ElectricMotor;
export default ElectricMotor;

/* @component hand-generator */
import { P, grp } from "../../_shared/lab-kit.js";

export function HandGenerator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, running = true, crank = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.86, 0.06, 0.42], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.box([0.34, 0.34, 0.3], { at: [-0.1, 0.23, 0], kind: "castIron" }),
    P.box([0.36, 0.06, 0.32], { at: [-0.1, 0.42, 0], kind: "steel" }),
    P.tor([0.2, 0.028, 10, 40], { at: [0.24, 0.28, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    Array.from({ length: 6 }, (_, i) =>
      P.box([0.016, 0.36, 0.016], { key: "spoke" + i, at: [0.24, 0.28, 0], rot: [(i / 6) * Math.PI, 0, 0], kind: "steel" })
    ),
    P.cyl([0.03, 0.03, 0.16, 16], { at: [0.24, 0.28, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0.34, 0.28, 0], rotation: [0, 0, crank] },
      P.cyl([0.018, 0.018, 0.2, 12], { at: [0.1, 0.1, 0], rot: [0, 0, -Math.PI / 4], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.12, 16], { at: [0.17, 0.17, 0], rot: [Math.PI / 2, 0, 0], kind: "darkWood" })
    ),
    P.tor([0.13, 0.01, 8, 32], { at: [0.06, 0.3, 0], rot: [0, Math.PI / 2, 0], kind: "rubber" }),
    P.cyl([0.05, 0.05, 0.08, 20], { at: [-0.1, 0.48, 0], kind: "brass" }),
    grp(
      { position: [-0.1, 0.56, 0] },
      P.cyl([0.055, 0.055, 0.03, 20], { at: [0, 0, 0], kind: "brass" }),
      P.sph([0.08, 24, 18], { at: [0, 0.09, 0], kind: running ? "bulbOn" : "frostedGlass" })
    ),
    P.cyl([0.02, 0.02, 0.09, 12], { at: [-0.42, 0.1, 0.12], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.09, 12], { at: [-0.42, 0.1, -0.12], rot: [0, 0, Math.PI / 2], kind: "black" })
  );
}

export const Component = HandGenerator;
export default HandGenerator;

/* @component electric-bell */
import { P, grp } from "../../_shared/lab-kit.js";

export function ElectricBell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ringing = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.08, 0.3, 0.08], { at: [-0.2, 0.2, 0], kind: "castIron" }),
    P.cyl([0.11, 0.11, 0.22, 32], { at: [-0.2, 0.34, 0], kind: "copper" }),
    P.cyl([0.05, 0.05, 0.26, 20], { at: [-0.2, 0.36, 0], kind: "darkIron" }),
    P.box([0.3, 0.02, 0.05], { at: [-0.03, 0.5, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.14, 12], { at: [0.1, 0.47, 0], kind: "steel" }),
    P.sph([0.035, 16, 12], { at: [0.1, 0.4, 0], kind: "brass" }),
    P.sph([0.19, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0.12, 0.28, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
    P.tor([0.19, 0.012, 8, 40], { at: [0.12, 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "gold" }),
    P.cyl([0.012, 0.012, 0.18, 12], { at: [0.12, 0.38, 0], kind: "steel" }),
    P.box([0.05, 0.03, 0.05], { at: [0.12, 0.48, 0], kind: "bakelite" }),
    ringing && P.sph([0.02, 8, 6], { at: [0.28, 0.3, 0.12], kind: "yellow" }),
    ringing && P.sph([0.014, 8, 6], { at: [0.34, 0.34, -0.06], kind: "yellow" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [-0.24, 0.06, 0.12], kind: "red" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [-0.24, 0.06, -0.12], kind: "black" })
  );
}

export const Component = ElectricBell;
export default ElectricBell;

/* @component watt-hour-meter */
import { P, grp } from "../../_shared/lab-kit.js";

export function WattHourMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 1234, spinning = true, ...rest }) {
  const digits = String(Math.max(0, Math.round(reading))).padStart(4, "0").slice(-4).split("");
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.62, 0.24], { at: [0, 0.31, 0], kind: "bakelite" }),
    P.box([0.66, 0.03, 0.26], { at: [0, 0.62, 0], kind: "black" }),
    P.box([0.6, 0.34, 0.02], { at: [0, 0.4, 0.13], kind: "frostedGlass" }),
    P.cyl([0.13, 0.13, 0.015, 36], { at: [0, 0.36, 0.05], rot: [0, 0, spinning ? Math.PI / 5 : 0], kind: "aluminum" }),
    P.cyl([0.02, 0.02, 0.14, 12], { at: [0, 0.28, 0.05], kind: "steel" }),
    digits.map((d, i) =>
      P.box([0.075, 0.09, 0.015], { key: "dg" + i, at: [-0.14 + i * 0.09, 0.53, 0.135], kind: "ivory" })
    ),
    P.box([0.3, 0.06, 0.01], { at: [0, 0.2, 0.13], kind: "ivory" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [-0.22, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [0, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [0.22, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.box([0.7, 0.02, 0.24], { at: [0, 0.01, 0], kind: "black" })
  );
}

export const Component = WattHourMeter;
export default WattHourMeter;

/* @component fuse-holder */
import { P, grp } from "../../_shared/lab-kit.js";

export function FuseHolder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, blown = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.2], { at: [0, 0.025, 0], kind: "bakelite" }),
    P.box([0.06, 0.1, 0.12], { at: [-0.19, 0.1, 0], kind: "brass" }),
    P.box([0.06, 0.1, 0.12], { at: [0.19, 0.1, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.36, 24], { at: [0, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.03, 20], { at: [-0.16, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.035, 0.035, 0.03, 20], { at: [0.16, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    !blown && P.cyl([0.004, 0.004, 0.3, 8], { at: [0, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    blown && P.cyl([0.004, 0.004, 0.13, 8], { at: [-0.08, 0.14, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    blown && P.sph([0.014, 10, 8], { at: [0.01, 0.14, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [-0.25, 0.09, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [0.25, 0.09, 0], rot: [0, 0, Math.PI / 2], kind: "black" })
  );
}

export const Component = FuseHolder;
export default FuseHolder;

/* @component test-pencil */
import { P, grp } from "../../_shared/lab-kit.js";

export function TestPencil({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, glowing = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, 0, 0] },
      P.cyl([0.038, 0.038, 0.48, 24], { at: [0, 0.38, 0], kind: "plastic" }),
      P.cyl([0.04, 0.04, 0.1, 24], { at: [0, 0.1, 0], kind: "deepRed" }),
      P.cone([0.03, 0.12, 20], { at: [0, 0.02, 0], rot: [Math.PI, 0, 0], kind: "steel" }),
      P.cyl([0.022, 0.022, 0.06, 16], { at: [0, 0.52, 0], kind: "glass" }),
      P.cyl([0.016, 0.016, 0.05, 12], { at: [0, 0.52, 0], kind: glowing ? "bulbOn" : "frostedGlass" }),
      P.cyl([0.03, 0.03, 0.12, 16], { at: [0, 0.6, 0], kind: "ivory" }),
      Array.from({ length: 6 }, (_, i) =>
        P.tor([0.033, 0.005, 6, 20], { key: "sp" + i, at: [0, 0.56 + i * 0.012, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
      ),
      P.cyl([0.036, 0.036, 0.09, 20], { at: [0, 0.71, 0], kind: "chrome" }),
      P.box([0.012, 0.09, 0.02], { at: [0.045, 0.62, 0], kind: "chrome" })
    )
  );
}

export const Component = TestPencil;
export default TestPencil;

/* @component led-diode */
import { P, grp } from "../../_shared/lab-kit.js";

export function LedDiode({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lit = true, color = "#ff3b30", ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.075, 0.075, 0.1, 24], { at: [0, 0.16, 0], kind: "glass", color }),
    P.sph([0.075, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.21, 0], kind: "glass", color }),
    P.box([0.07, 0.012, 0.05], { at: [0, 0.17, 0.07], kind: "steel" }),
    P.box([0.03, 0.02, 0.02], { at: [0, 0.17, 0], kind: "steel" }),
    P.cyl([0.008, 0.008, 0.16, 10], { at: [-0.03, 0.05, 0], kind: "chrome" }),
    P.cyl([0.008, 0.008, 0.11, 10], { at: [0.03, 0.075, 0], kind: "chrome" }),
    lit && P.sph([0.16, 20, 16], { at: [0, 0.22, 0], kind: "bulbOn", color, opacity: 0.22 }),
    P.disc([0.2, 32], { at: [0, 0.001, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.35 })
  );
}

export const Component = LedDiode;
export default LedDiode;

/* @component parallel-plate-capacitor */
import { P, grp } from "../../_shared/lab-kit.js";

export function ParallelPlateCapacitor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, gap = 0.18, voltage = 0, ...rest }) {
  const x = Math.max(0.05, gap) / 2;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.05, 0.4], { at: [0, 0.025, 0], kind: "ivory" }),
    P.box([0.86, 0.005, 0.03], { at: [0, 0.056, 0], kind: "black" }),
    P.box([0.02, 0.4, 0.34], { at: [-x, 0.25, 0], kind: "aluminum" }),
    P.box([0.02, 0.4, 0.34], { at: [x, 0.25, 0], kind: "aluminum" }),
    P.box([0.03, 0.06, 0.34], { at: [-x - 0.02, 0.06, 0], kind: "bakelite" }),
    P.box([0.03, 0.06, 0.34], { at: [x + 0.02, 0.06, 0], kind: "bakelite" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [-x - 0.14, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [x + 0.14, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.012, 0.006, 0.02], { key: "sc" + i, at: [-0.3 + i * 0.1, 0.058, 0.05], kind: "black" })
    ),
    voltage > 0 && P.box([gap, 0.006, 0.3], { at: [0, 0.45, 0], kind: "bulbOn", opacity: 0.18 })
  );
}

export const Component = ParallelPlateCapacitor;
export default ParallelPlateCapacitor;

/* @component magnetic-field-board */
import { P, grp } from "../../_shared/lab-kit.js";

export function MagneticFieldBoard({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, pattern = "bar", showFilings = true, ...rest }) {
  const arcs = [];
  if (showFilings) {
    const horseshoe = pattern === "horseshoe";
    const seeds = [
      [0.1, 0.055],
      [0.18, 0.07],
      [0.26, 0.085],
      [0.34, 0.1],
    ];
    seeds.forEach(([reach, lift], si) => {
      [-1, 1].forEach((side) => {
        for (let i = 0; i <= 26; i++) {
          const t = i / 26;
          const x = horseshoe ? -0.26 + t * 0.52 : -0.3 + t * 0.6;
          const y = horseshoe ? 0.02 + side * lift * Math.sin(Math.PI * t) : side * (lift + reach * 0.4) * Math.sin(Math.PI * t);
          arcs.push(P.sph([0.008, 6, 5], { key: `f${si}-${side}-${i}`, at: [x, 0.035, y], kind: "darkIron" }));
        }
      });
    });
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.0, 0.03, 0.66], { at: [0, 0.015, 0], kind: "white" }),
    P.box([1.0, 0.012, 0.66], { at: [0, 0.036, 0], kind: "ivory", opacity: 0.5 }),
    ...arcs,
    pattern === "bar"
      ? grp(
          { position: [0, 0.06, 0] },
          P.box([0.34, 0.05, 0.11], { at: [-0.14, 0, 0], kind: "red" }),
          P.box([0.34, 0.05, 0.11], { at: [0.14, 0, 0], kind: "blue" }),
          P.box([0.02, 0.052, 0.112], { at: [0, 0, 0], kind: "white" })
        )
      : grp(
          { position: [0, 0.06, 0] },
          P.tor([0.17, 0.035, 12, 32, Math.PI], { at: [0, 0.03, 0], kind: "iron" }),
          P.box([0.07, 0.06, 0.07], { at: [-0.17, 0.005, 0], kind: "red" }),
          P.box([0.07, 0.06, 0.07], { at: [0.17, 0.005, 0], kind: "blue" })
        )
  );
}

export const Component = MagneticFieldBoard;
export default MagneticFieldBoard;

/* @component dpdt-switch */
import { P, grp } from "../../_shared/lab-kit.js";

export function DpdtSwitch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, position = 0, ...rest }) {
  const swing = position === 0 ? -0.5 : position === 1 ? 0 : 0.5;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.44, 0.06, 0.26], { at: [0, 0.03, 0], kind: "bakelite" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [-0.17, 0.12, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [0.17, 0.12, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.08, 16], { at: [0, 0.11, -0.08], kind: "brass" }),
    P.box([0.3, 0.018, 0.035], { at: [0, 0.16, 0], rot: [0, swing, 0], kind: "copper" }),
    P.cyl([0.035, 0.035, 0.05, 16], { at: [0, 0.2, 0], kind: "ivory" }),
    P.sph([0.035, 16, 12], { at: [0, 0.23, 0], kind: "red" }),
    P.box([0.02, 0.02, 0.06], { at: [-0.13, 0.09, -0.05], kind: "steel" }),
    P.box([0.02, 0.02, 0.06], { at: [0.13, 0.09, -0.05], kind: "steel" })
  );
}

export const Component = DpdtSwitch;
export default DpdtSwitch;

/* @component galvanometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function Galvanometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 0.2, ...rest }) {
  const angle = Math.max(-1, Math.min(1, value)) * Math.PI * 0.38;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.5, 0.22], { at: [0, 0.25, 0], kind: "bakelite" }),
    P.box([0.56, 0.36, 0.02], { at: [0, 0.3, 0.115], kind: "ivory" }),
    P.cyl([0.02, 0.02, 0.02, 12], { at: [0, 0.16, 0.125], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.box([0.008, 0.2, 0.006], { at: [0, 0.26, 0.13], rot: [0, 0, angle], kind: "deepRed" }),
    Array.from({ length: 17 }, (_, i) => {
      const a = -Math.PI * 0.38 + (i / 16) * Math.PI * 0.76;
      return P.box([0.007, 0.004, i === 8 ? 0.05 : 0.03], {
        key: "gt" + i,
        at: [Math.sin(a) * 0.19, 0.16 + Math.cos(a) * 0.19, 0.128],
        rot: [0, 0, -a],
        kind: i === 8 ? "deepRed" : "black",
      });
    }),
    P.box([0.2, 0.05, 0.012], { at: [0, 0.44, 0.12], kind: "white" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [-0.18, 0.05, 0.08], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [0.18, 0.05, 0.08], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = Galvanometer;
export default Galvanometer;
