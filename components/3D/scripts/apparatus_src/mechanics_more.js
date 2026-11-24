/* @component physical-balance */
import { P, grp } from "../../_shared/lab-kit.js";

export function PhysicalBalance({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, mass = 35.4, balanced = true, ...rest }) {
  const tilt = balanced ? 0 : 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.06, 0.4], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.cyl([0.05, 0.06, 0.42, 20], { at: [0, 0.27, 0], kind: "brass" }),
    grp(
      { position: [0, 0.5, 0], rotation: [0, 0, tilt] },
      P.box([0.86, 0.035, 0.06], { at: [0, 0, 0], kind: "brass" }),
      P.sph([0.035, 16, 12], { at: [0, 0, 0], kind: "brass" }),
      P.box([0.012, 0.22, 0.012], { at: [0, -0.11, 0.03], kind: "steel" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [-0.4, -0.07, 0], kind: "brass" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [0.4, -0.07, 0], kind: "brass" }),
      grp(
        { position: [-0.4, -0.16, 0] },
        P.cyl([0.15, 0.15, 0.015, 32], { at: [0, 0, 0], kind: "brass" }),
        P.tor([0.15, 0.008, 6, 32], { at: [0, 0.008, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
        P.cyl([0.06, 0.06, 0.03, 20], { at: [0, 0.02, 0], kind: "steel" })
      ),
      grp(
        { position: [0.4, -0.16, 0] },
        P.cyl([0.15, 0.15, 0.015, 32], { at: [0, 0, 0], kind: "brass" }),
        P.tor([0.15, 0.008, 6, 32], { at: [0, 0.008, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
        P.box([0.07, 0.05, 0.07], { at: [0, 0.04, 0], kind: "brass" }),
        P.box([0.05, 0.03, 0.05], { at: [0.04, 0.08, 0.02], kind: "brass" })
      )
    ),
    P.box([0.16, 0.12, 0.02], { at: [0, 0.36, 0.2], kind: "ivory" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.02, 0.004, 0.006], { key: "sc" + i, at: [-0.06 + i * 0.02, 0.36, 0.212], kind: "black" })
    ),
    mass > 0 && P.box([0.06, 0.02, 0.06], { at: [-0.4, 0.02, 0.12], kind: "ivory" })
  );
}

export const Component = PhysicalBalance;
export default PhysicalBalance;

/* @component calorimeter */
import { P, grp } from "../../_shared/lab-kit.js";

export function Calorimeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 0.6, temperature = 42, ...rest }) {
  const lv = Math.max(0, Math.min(0.8, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.26, 0.26, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.24, 0.24, 0.3, 44, 1, true], { at: [0, 0.19, 0], kind: "chrome" }),
    P.disc([0.24, 44], { at: [0, 0.045, 0], rot: [-Math.PI / 2, 0, 0], kind: "chrome" }),
    P.cyl([0.21, 0.21, 0.26, 40, 1, true], { at: [0, 0.19, 0], kind: "chrome" }),
    P.disc([0.21, 40], { at: [0, 0.065, 0], rot: [-Math.PI / 2, 0, 0], kind: "chrome" }),
    lv > 0 && P.cyl([0.2, 0.2, lv * 0.24, 38], { at: [0, 0.07 + (lv * 0.24) / 2, 0], kind: "water", opacity: 0.65 }),
    P.cyl([0.255, 0.255, 0.03, 44], { at: [0, 0.35, 0], kind: "bakelite" }),
    P.cyl([0.03, 0.03, 0.05, 18], { at: [0.09, 0.38, 0], kind: "bakelite" }),
    P.cyl([0.02, 0.02, 0.05, 16], { at: [-0.09, 0.38, 0], kind: "bakelite" }),
    P.cyl([0.008, 0.008, 0.34, 10], { at: [-0.09, 0.42, 0], kind: "glass" }),
    P.sph([0.016, 14, 10], { at: [-0.09, 0.26, 0], kind: "red" }),
    P.tor([0.04, 0.005, 6, 24], { at: [0.09, 0.36, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.006, 0.006, 0.3, 8], { at: [0.09, 0.48, 0], kind: "steel" }),
    P.tor([0.05, 0.006, 6, 24, Math.PI * 1.4], { at: [0.09, 0.2, 0], rot: [Math.PI / 2, 0, 0.3], kind: "steel" }),
    temperature > 60 && P.sph([0.02, 10, 8], { at: [0.16, 0.4, 0.08], kind: "white", opacity: 0.3 })
  );
}

export const Component = Calorimeter;
export default Calorimeter;

/* @component fire-syringe */
import { P, grp } from "../../_shared/lab-kit.js";

export function FireSyringe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, compressed = 0.7, fired = true, ...rest }) {
  const push = Math.max(0, Math.min(1, compressed));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.24], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.09, 0.09, 0.34, 36, 1, true], { at: [0, 0.2, 0], kind: "glass" }),
    P.disc([0.09, 36], { at: [0, 0.035, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.09, 0.01, 6, 36], { at: [0, 0.37, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    grp(
      { position: [0, 0.33 - push * 0.16, 0] },
      P.cyl([0.085, 0.085, 0.05, 32], { at: [0, 0, 0], kind: "rubber" }),
      P.cyl([0.008, 0.008, 0.26, 10], { at: [0, 0.16, 0], kind: "steel" }),
      P.cyl([0.05, 0.05, 0.03, 24], { at: [0, 0.3, 0], kind: "darkWood" }),
      P.box([0.14, 0.02, 0.05], { at: [0.06, 0.32, 0], kind: "darkWood" })
    ),
    fired && P.sph([0.03, 12, 10], { at: [0, 0.07, 0], kind: "magma", opacity: 0.9 }),
    fired && P.sph([0.05, 10, 8], { at: [0, 0.1, 0], kind: "orange", opacity: 0.3 })
  );
}

export const Component = FireSyringe;
export default FireSyringe;

/* @component combustion-engine-model */
import { P, grp } from "../../_shared/lab-kit.js";

export function CombustionEngineModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.6, running = true, ...rest }) {
  const py = 0.24 + Math.sin(angle) * 0.05;
  const pinX = Math.sin(angle) * 0.055;
  const pinY = 0.13 + Math.cos(angle) * 0.055;
  const rodLen = Math.hypot(pinX, py - pinY);
  const rodAng = Math.atan2(pinX, py - pinY);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.7, 0.045, 0.34], { at: [0, 0.022, 0], kind: "castIron" }),
    grp(
      { position: [-0.16, 0, 0] },
      P.tor([0.12, 0.012, 8, 36], { at: [0, 0.078, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
      P.cyl([0.125, 0.125, 0.018, 36], { at: [0, 0.375, 0], kind: "darkIron" }),
      [0.5, 1.6, 2.7, 3.8].map((a, i) =>
        P.cyl([0.008, 0.008, 0.3, 8], {
          key: "wall" + i,
          at: [Math.sin(a) * 0.12, 0.22, Math.cos(a) * 0.12],
          kind: "steel",
        })
      ),
      P.cyl([0.03, 0.03, 0.035, 16], { at: [0, 0.4, 0], kind: "steel" }),
      P.box([0.02, 0.055, 0.02], { at: [-0.075, 0.4, 0], kind: "red" }),
      P.box([0.02, 0.055, 0.02], { at: [0.075, 0.4, 0], kind: "steel" }),
      P.cyl([0.108, 0.108, 0.08, 36], { at: [0, py, 0], kind: "aluminum" }),
      P.cyl([0.03, 0.03, 0.02, 16], { at: [0, py - 0.01, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.16, (py + pinY) / 2, 0.01], rotation: [0, 0, -rodAng] },
      P.box([0.03, rodLen, 0.03], { at: [0, 0, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.16, 0.13, 0.03], rotation: [0, 0, -angle] },
      P.box([0.045, 0.045, 0.035], { at: [0, 0.08, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.06, 12], { at: [0, 0.08, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.cyl([0.055, 0.055, 0.035, 28], { at: [-0.16, 0.13, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    grp(
      { position: [-0.16, 0.13, 0.1], rotation: [0, 0, -angle] },
      P.cyl([0.1, 0.1, 0.022, 36], { rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.tor([0.1, 0.014, 8, 36], { kind: "darkIron" }),
      P.cyl([0.055, 0.055, 0.03, 20], { at: [0, 0.055, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.box([0.1, 0.04, 0.08], { at: [0.14, 0.33, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.12, 8], { at: [0.06, 0.35, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.045, 0.02, 0.05], { at: [0.17, 0.36, 0.02], kind: "red" }),
    P.cyl([0.02, 0.02, 0.12, 12], { at: [0.14, 0.28, 0], kind: "steel" }),
    running && P.box([0.045, 0.01, 0.01], { at: [-0.16, 0.345, 0.055], kind: "orange", opacity: 0.7 })
  );
}

export const Component = CombustionEngineModel;
export default CombustionEngineModel;

/* @component wheel-axle */
import { P, grp } from "../../_shared/lab-kit.js";

export function WheelAxle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ratio = 3, load = 2, ...rest }) {
  const r = 0.06 + (Math.max(1, Math.min(5, ratio)) / 5) * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.6, 0.05, 0.3], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.06, 0.5, 0.06], { at: [-0.18, 0.29, 0], kind: "castIron" }),
    P.cyl([0.018, 0.018, 0.24, 12], { at: [-0.05, 0.4, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0.03, 0.4, 0] },
      P.cyl([r, r, 0.04, 40], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "wood" }),
      P.tor([r, 0.016, 8, 44], { at: [0, 0, 0], rot: [0, Math.PI / 2, 0], kind: "darkWood" }),
      Array.from({ length: 6 }, (_, i) =>
        P.box([0.02, r * 2, 0.02], { key: "spoke" + i, at: [0, 0, 0], rot: [(i / 6) * Math.PI, 0, Math.PI / 2], kind: "darkWood" })
      ),
      P.cyl([0.045, 0.045, 0.14, 20], { at: [0.09, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
    ),
    P.cyl([0.004, 0.004, 0.24, 8], { at: [0.13, 0.3, 0], kind: "ivory" }),
    P.box([0.07, 0.07, 0.07], { at: [0.13, 0.16, 0], kind: "brass" }),
    P.cyl([0.004, 0.004, 0.2, 8], { at: [-0.16, 0.3, 0], kind: "ivory" }),
    P.box([0.06, 0.06, 0.06], { at: [-0.16, 0.18, 0], kind: "steel" }),
    load > 3 && P.box([0.08, 0.08, 0.08], { at: [-0.16, 0.1, 0], kind: "steel" })
  );
}

export const Component = WheelAxle;
export default WheelAxle;

/* @component suction-cup */
import { P, grp } from "../../_shared/lab-kit.js";

export function SuctionCup({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, attached = true, load = 2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.42], { at: [0, 0.02, 0], kind: "glass", opacity: 0.35 }),
    P.box([0.54, 0.02, 0.46], { at: [0, 0.005, 0], kind: "ivory" }),
    grp(
      { position: [0, attached ? 0.055 : 0.12, 0] },
      P.sph([0.16, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0, 0], scl: [1, 0.35, 1], kind: "rubber" }),
      P.cyl([0.03, 0.03, 0.04, 20], { at: [0, 0.06, 0], kind: "steel" }),
      P.tor([0.045, 0.009, 8, 24, Math.PI], { at: [0, 0.09, 0], rot: [0, 0, 0], kind: "steel" }),
      P.cyl([0.006, 0.006, 0.06, 8], { at: [0, 0.13, 0], kind: "steel" }),
      P.box([0.1, 0.1, 0.1], { at: [0, 0.2, 0], kind: "brass" }),
      load > 3 && P.box([0.1, 0.06, 0.1], { at: [0, 0.28, 0], kind: "steel" })
    )
  );
}

export const Component = SuctionCup;
export default SuctionCup;

/* @component centripetal-force-demo */
import { P, grp } from "../../_shared/lab-kit.js";

export function CentripetalForceDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, speed = 0.6, radius = 0.26, ...rest }) {
  const spin = Math.max(0, Math.min(1, speed)) * Math.PI * 0.8;
  const r = Math.max(0.14, Math.min(0.34, radius));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.66, 0.08, 0.42], { at: [0, 0.04, 0], kind: "castIron" }),
    P.cyl([0.09, 0.11, 0.12, 28], { at: [0, 0.12, 0], kind: "darkIron" }),
    P.cyl([0.03, 0.03, 0.22, 16], { at: [0, 0.28, 0], kind: "steel" }),
    grp(
      { position: [0, 0.4, 0], rotation: [0, spin, 0] },
      P.box([r * 2, 0.025, 0.05], { at: [0, 0, 0], kind: "steel" }),
      grp(
        { position: [r, 0.03, 0] },
        P.sph([0.06, 24, 18], { kind: "chrome" }),
        P.cyl([0.012, 0.012, 0.16, 10], { at: [0, 0.08, 0], kind: "steel" }),
        P.tor([0.03, 0.006, 6, 20], { at: [0, 0.16, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
      ),
      grp(
        { position: [-r, 0.03, 0] },
        P.sph([0.045, 20, 16], { kind: "steel" }),
        P.cyl([0.01, 0.01, 0.16, 10], { at: [0, 0.08, 0], kind: "steel" })
      )
    ),
    P.tor([0.36, 0.014, 8, 48], { at: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.4 }),
    P.box([0.1, 0.08, 0.02], { at: [0, 0.12, 0.22], kind: "ivory" }),
    P.cyl([0.025, 0.025, 0.03, 16], { at: [0.1, 0.1, 0.2], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = CentripetalForceDemo;
export default CentripetalForceDemo;

/* @component projectile-ramp */
import { P, grp } from "../../_shared/lab-kit.js";

export function ProjectileRamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 0.5, ballAt = 0.65, ...rest }) {
  const h = Math.max(0.28, Math.min(0.66, height));
  const x0 = -0.42;
  const y0 = h + 0.1;
  const x1 = -0.05;
  const y1 = 0.18;
  const len = Math.hypot(x1 - x0, y0 - y1);
  const ang = Math.atan2(y0 - y1, x1 - x0);
  const bx = x0 + (x1 - x0) * ballAt;
  const by = y0 + (y1 - y0) * ballAt;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.02, 0.05, 0.5], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.92, 0.72, 0.02], { at: [0.04, 0.4, -0.21], kind: "steel" }),
    P.box([0.88, 0.68, 0.006], { at: [0.04, 0.4, -0.198], kind: "ivory" }),
    Array.from({ length: 9 }, (_, i) =>
      P.box([0.86, 0.003, 0.002], { key: "gh" + i, at: [0.04, 0.08 + i * 0.08, -0.194], kind: "black", opacity: 0.45 })
    ),
    Array.from({ length: 9 }, (_, i) =>
      P.box([0.003, 0.66, 0.002], { key: "gv" + i, at: [-0.37 + i * 0.103, 0.4, -0.194], kind: "black", opacity: 0.45 })
    ),
    grp(
      { position: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rotation: [0, 0, ang] },
      P.box([len, 0.025, 0.12], { at: [0, 0, 0], kind: "aluminum" }),
      P.box([len, 0.05, 0.012], { at: [0, 0.03, 0.062], kind: "steel" }),
      P.box([len, 0.05, 0.012], { at: [0, 0.03, -0.062], kind: "steel" })
    ),
    P.box([0.05, h, 0.05], { at: [x0 - 0.03, h / 2 + 0.05, 0], kind: "steel" }),
    P.box([0.18, 0.03, 0.22], { at: [x0 - 0.03, 0.06, 0], kind: "castIron" }),
    P.box([0.1, 0.02, 0.13], { at: [x1 + 0.04, y1, 0], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.03, 20], { at: [bx, by + 0.045, 0], kind: "chrome" }),
    P.cyl([0.003, 0.003, 0.3, 6], { at: [x1 + 0.04, y1 - 0.15, 0], kind: "ivory" }),
    P.cone([0.018, 0.05, 10], { at: [x1 + 0.04, y1 - 0.32, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.05, 20], { at: [x0 - 0.03, 0.06, 0.16], kind: "brass" })
  );
}

export const Component = ProjectileRamp;
export default ProjectileRamp;

/* @component submarine-model */
import { P, grp } from "../../_shared/lab-kit.js";

export function SubmarineModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, depth = 0.5, blowing = false, ...rest }) {
  const y = 0.2 + Math.max(0, Math.min(1, depth)) * 0.18;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.04, 0.5], { at: [0, 0.02, 0], kind: "glass", opacity: 0.3 }),
    P.cyl([0.3, 0.3, 0.05, 40], { at: [0, 0.005, 0], kind: "water", opacity: 0.15 }),
    grp(
      { position: [0, y, 0] },
      P.cap([0.1, 0.36, 10, 20], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
      P.cyl([0.05, 0.06, 0.1, 20], { at: [-0.02, 0.1, 0], kind: "darkIron" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [-0.02, 0.18, 0], kind: "steel" }),
      P.cyl([0.04, 0.04, 0.16, 20], { at: [-0.16, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.04, 0.04, 0.16, 20], { at: [0.16, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.tor([0.09, 0.008, 6, 24, Math.PI], { at: [0.3, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.box([0.06, 0.02, 0.16], { at: [0.24, 0.02, 0], kind: "steel" }),
      P.sph([0.02, 12, 10], { at: [0.3, 0.05, 0.05], kind: blowing ? "green" : "red" }),
      blowing && P.sph([0.02, 8, 6], { at: [0.16, 0.05, 0.1], kind: "white", opacity: 0.4 })
    ),
    P.cyl([0.03, 0.03, 0.62, 12], { at: [0, 0.34, -0.2], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.3, 10], { at: [0, 0.2, -0.2], kind: "steel" })
  );
}

export const Component = SubmarineModel;
export default SubmarineModel;

/* @component piston-pump */
import { P, grp } from "../../_shared/lab-kit.js";

export function PistonPump({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4, running = true, ...rest }) {
  const lift = Math.sin(angle) * 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.06, 0.42], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.cyl([0.13, 0.13, 0.34, 32, 1, true], { at: [-0.06, 0.22, 0], kind: "brass" }),
    P.disc([0.13, 32], { at: [-0.06, 0.06, 0], rot: [-Math.PI / 2, 0, 0], kind: "brass" }),
    P.cyl([0.12, 0.12, 0.04, 32], { at: [-0.06, 0.24 + lift, 0], kind: "steel" }),
    P.cyl([0.014, 0.014, 0.36, 10], { at: [-0.06, 0.44 + lift, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.3, 12], { at: [-0.06, 0.62, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.025, 0.025, 0.24, 12], { at: [-0.24, 0.5, 0], kind: "steel" }),
    P.sph([0.03, 12, 10], { at: [-0.24, 0.62, 0], kind: "steel" }),
    P.tor([0.07, 0.012, 8, 24, Math.PI], { at: [0.1, 0.4, 0], rot: [0, 0, -Math.PI / 2], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.18, 16], { at: [0.16, 0.32, 0], rot: [0, 0, -Math.PI / 2], kind: "brass" }),
    P.sph([0.03, 16, 12], { at: [0.12, 0.2, 0], kind: "brass" }),
    P.cyl([0.035, 0.035, 0.06, 16], { at: [-0.06, 0.1, 0.12], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.24, 16], { at: [-0.06, 0.02, 0.2], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    running && P.sph([0.014, 8, 6], { at: [0.2, 0.26, 0], kind: "water", opacity: 0.6 })
  );
}

export const Component = PistonPump;
export default PistonPump;

/* @component clinical-thermometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function ClinicalThermometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, temperature = 37.2, ...rest }) {
  const t = Math.max(35, Math.min(42, temperature));
  const x = -0.2 + ((t - 35) / 7) * 0.4;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cap([0.012, 0.42, 8, 14], { at: [0, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.022, 18, 14], { at: [-0.24, 0.014, 0], kind: "mercury" }),
    P.cyl([0.004, 0.004, 0.36, 8], { at: [0, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "mercury" }),
    P.cyl([0.005, 0.005, x + 0.2, 8], { at: [-0.2 + (x + 0.2) / 2, 0.014, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.box([0.44, 0.004, 0.03], { at: [0, 0.028, 0], kind: "ivory" }),
    Array.from({ length: 15 }, (_, i) =>
      P.box([0.003, 0.003, i % 5 === 0 ? 0.03 : 0.018], { key: "tc" + i, at: [-0.2 + (i / 14) * 0.4, 0.03, 0], kind: "black" })
    ),
    P.box([0.5, 0.01, 0.05], { at: [0, 0.004, 0], kind: "ivory", opacity: 0.3 })
  );
}

export const Component = ClinicalThermometer;
export default ClinicalThermometer;

/* @component digital-sensor */
import { P, grp } from "../../_shared/lab-kit.js";

export function DigitalSensor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, kind = "temperature", value = 0.62, ...rest }) {
  const tip = kind === "light" ? "orange" : kind === "sound" ? "blue" : "red";
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0, 0], rotation: [-0.12, 0, 0] },
      P.box([0.2, 0.12, 0.06], { at: [0, 0.09, 0], kind: "darkIron" }),
      P.box([0.13, 0.06, 0.015], { at: [0, 0.1, 0.035], kind: "black" }),
      P.box([0.09, 0.03, 0.005], { at: [0, 0.1, 0.045], kind: "green" }),
      P.cyl([0.014, 0.014, 0.02, 16], { at: [-0.06, 0.03, 0.03], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.014, 0.014, 0.02, 16], { at: [0.06, 0.03, 0.03], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.24, 10], { at: [0.12, 0.0, 0.02], rot: [0, 0, 0.7], kind: "black" })
    ),
    grp(
      { position: [0.26, -0.18, 0.02], rotation: [0, 0, -0.35] },
      P.cap([0.014, 0.18, 8, 14], { kind: "steel" }),
      P.sph([0.018, 16, 12], { at: [0, -0.11, 0], kind: tip }),
      kind === "motion" && P.disc([0.03, 20], { at: [0, 0.1, 0], rot: [-Math.PI / 2, 0, 0], kind: "black" })
    ),
    P.box([0.08, 0.02, 0.08], { at: [0, 0.01, 0], kind: "rubber" }),
    value > 0.8 && P.sph([0.02, 10, 8], { at: [0.2, 0.16, 0.03], kind: "yellow", opacity: 0.6 })
  );
}

export const Component = DigitalSensor;
export default DigitalSensor;
