/* @component vertebrate-skeleton-specimen */
// 脊椎动物骨骼标本:兔/鸽简化骨段(脊柱/肋/四肢/头骨)固定于木底座双支杆,animal 参数切换
import { P, grp } from "../../_shared/lab-kit.js";

const BONE = { kind: "ivory" };

function rabbit() {
  const spine = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return P.cyl([0.011, 0.011, 0.014, 10], { key: "v" + i, at: [-0.105 + t * 0.19, 0.105 + Math.sin(t * Math.PI) * 0.012, 0], rot: [0, 0, Math.PI / 2], ...BONE });
  });
  const ribs = Array.from({ length: 5 }, (_, i) =>
    P.tor([0.03 - i * 0.002, 0.0035, 6, 16, Math.PI * 1.3], { key: "r" + i, at: [0.0 - i * 0.018, 0.105, 0], rot: [0.3, Math.PI / 2, 0], ...BONE })
  );
  const legPair = (x, front) =>
    grp(
      { key: front ? "fl" : "hl" },
      [-1, 1].map((s) =>
        grp(
          { key: "p" + s, position: [x, 0, s * 0.02] },
          front
            ? [P.cap([0.0045, 0.03, 4, 8], { at: [0.002, 0.077, 0], rot: [0, 0, -0.12], ...BONE }),
               P.cap([0.004, 0.032, 4, 8], { at: [0.004, 0.045, 0], rot: [0, 0, -0.05], ...BONE }),
               P.box([0.02, 0.008, 0.012], { at: [0.004, 0.019, 0], ...BONE })]
            : [P.cap([0.0055, 0.05, 4, 8], { at: [0.012, 0.081, 0], rot: [0, 0, -0.55], ...BONE }),
               P.cap([0.0045, 0.046, 4, 8], { at: [0.018, 0.049, 0], rot: [0, 0, 0.5], ...BONE }),
               P.box([0.05, 0.01, 0.014], { at: [0.036, 0.02, 0], ...BONE })]
        )
      )
    );
  return grp(
    { key: "rabbit" },
    spine,
    ribs,
    // 头骨 + 吻部 + 双长耳
    grp(
      { key: "skull", position: [0.105, 0.115, 0] },
      P.sph([1, 16, 12], { scl: [0.02, 0.017, 0.016], ...BONE }),
      P.box([0.028, 0.014, 0.014], { at: [0.022, -0.003, 0], ...BONE }),
      P.cap([0.0055, 0.05, 4, 8], { at: [-0.008, 0.032, -0.009], rot: [-0.25, 0, 0.2], ...BONE }),
      P.cap([0.0055, 0.05, 4, 8], { at: [-0.008, 0.032, 0.009], rot: [0.25, 0, 0.2], ...BONE })
    ),
    P.sph([1, 14, 10], { scl: [0.02, 0.018, 0.022], at: [-0.108, 0.108, 0], ...BONE }),
    P.sph([0.008, 10, 8], { at: [-0.128, 0.105, 0], ...BONE }),
    legPair(0.045, true),
    legPair(-0.085, false)
  );
}

function pigeon() {
  const spine = Array.from({ length: 8 }, (_, i) => {
    const t = i / 7;
    return P.cyl([0.006, 0.006, 0.012, 8], { key: "v" + i, at: [-0.03 + t * 0.07, 0.105 + Math.sin(t * Math.PI * 0.9) * 0.02 + t * 0.04, 0], rot: [0, 0, Math.PI / 2 - t * 0.5], ...BONE });
  });
  const neck = Array.from({ length: 4 }, (_, i) => {
    const t = i / 3;
    return P.cyl([0.005, 0.005, 0.016, 8], { key: "n" + i, at: [0.04 + t * 0.03, 0.155 + t * 0.06, 0], rot: [0, 0, Math.PI / 2 - 0.6], ...BONE });
  });
  const ribs = Array.from({ length: 4 }, (_, i) =>
    P.tor([0.022 - i * 0.001, 0.003, 6, 14, Math.PI * 1.2], { key: "r" + i, at: [0.0 - i * 0.008, 0.128 - i * 0.006, 0], rot: [0, Math.PI / 2, 0], ...BONE })
  );
  const wing = (s) =>
    grp(
      { key: "w" + s },
      P.box([0.045, 0.006, 0.008], { at: [0.0, 0.135, s * 0.02], rot: [0, 0, 0.15], ...BONE }),
      P.box([0.03, 0.005, 0.006], { at: [-0.032, 0.122, s * 0.02], rot: [0, 0, -0.1], ...BONE })
    );
  const foot = (s) =>
    grp(
      { key: "ft" + s, position: [-0.02, 0.014, s * 0.014] },
      P.box([0.03, 0.003, 0.005], { at: [-0.014, 0, 0], ...BONE }),
      P.box([0.026, 0.003, 0.005], { at: [-0.011, 0, 0.008], rot: [0, 0.55, 0], ...BONE }),
      P.box([0.026, 0.003, 0.005], { at: [-0.011, 0, -0.008], rot: [0, -0.55, 0], ...BONE })
    );
  return grp(
    { key: "pigeon" },
    spine,
    neck,
    ribs,
    // 胸骨龙骨突
    P.box([0.035, 0.04, 0.003], { at: [0.005, 0.095, 0], rot: [0, 0, 0.25], ...BONE }),
    // 头骨 + 前伸喙
    grp(
      { key: "skull", position: [0.078, 0.225, 0] },
      P.sph([1, 14, 10], { scl: [0.013, 0.012, 0.01], ...BONE }),
      P.cone([0.004, 0.025, 8], { at: [0.017, -0.003, 0], rot: [0, 0, -1.9], ...BONE })
    ),
    // 双腿胫跗节 + 三趾
    P.cyl([0.003, 0.003, 0.055, 8], { at: [-0.02, 0.047, -0.014], ...BONE }),
    P.cyl([0.003, 0.003, 0.055, 8], { at: [-0.02, 0.047, 0.014], ...BONE }),
    P.sph([0.004, 8, 6], { at: [-0.02, 0.077, 0], ...BONE }),
    foot(-1),
    foot(1),
    wing(-1),
    wing(1)
  );
}

export function VertebrateSkeletonSpecimen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, animal = "rabbit", ...rest }) {
  const bird = animal === "pigeon";
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座与双支撑杆:前杆托胸部、后杆托臀/髋,杆顶水平托环贴住身体下缘
    P.box([0.3, 0.014, 0.18], { at: [0, 0.007, 0], kind: "darkWood" }),
    P.cyl([0.005, 0.005, 0.061, 8], { at: [bird ? 0.005 : 0.01, 0.0445, 0], kind: "darkIron" }),
    P.cyl([0.005, 0.005, bird ? 0.095 : 0.078, 8], { at: [bird ? -0.02 : -0.085, bird ? 0.0615 : 0.053, 0], kind: "darkIron" }),
    P.tor([bird ? 0.01 : 0.013, 0.003, 6, 16], { at: [bird ? 0.005 : 0.01, 0.077, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.tor([bird ? 0.01 : 0.015, 0.003, 6, 16], { at: [bird ? -0.02 : -0.085, bird ? 0.111 : 0.094, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    bird ? pigeon() : rabbit()
  );
}

export const Component = VertebrateSkeletonSpecimen;
export default VertebrateSkeletonSpecimen;
