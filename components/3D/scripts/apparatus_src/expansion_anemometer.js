/* @component anemometer */
// 风向风速仪:三脚架底座 + 立杆,杆顶风向标(箭头+尾翼)与三杯式风杯组,windSpeed 参数驱动风杯旋转感,windDir 参数转动风向标
import { P, grp } from "../../_shared/lab-kit.js";

export function Anemometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, windSpeed = 0.5, windDir = 0.3, ...rest }) {
  const spin = Math.max(0, Math.min(1.5, windSpeed)) * 9.4;
  const vaneYaw = Math.max(0, Math.min(1, windDir)) * Math.PI * 2;
  // 三脚架:斜撑腿 + 橡胶脚垫
  const legs = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2;
    return grp(
      { key: "leg" + i, rotation: [0, a, 0] },
      P.cyl([0.011, 0.014, 0.23, 10], { at: [0.076, 0.088, 0], rot: [0, 0, 0.96], kind: "steel" }),
      P.cyl([0.02, 0.024, 0.02, 12], { at: [0.17, 0.012, 0], kind: "rubber" })
    );
  });
  // 风杯组:横臂三根 + 杆端曲柄小杆 + 半球风杯(开口朝切向)
  const arms = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2;
    return P.box([0.13, 0.01, 0.012], {
      key: "arm" + i,
      at: [Math.cos(a) * 0.065, 0, Math.sin(a) * 0.065],
      rot: [0, -a, 0],
      kind: "steel",
    });
  });
  const cups = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2;
    return grp(
      { key: "cup" + i, position: [Math.cos(a) * 0.13, 0, Math.sin(a) * 0.13], rotation: [0, Math.PI - a, 0] },
      P.cyl([0.006, 0.006, 0.05, 8], { at: [0, 0, 0.03], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.sph([0.04, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, -0.006, 0.06], rot: [Math.PI / 2, 0, 0], kind: "aluminum" })
    );
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座轮毂 + 三脚架 + 主立杆(带两道抱箍)
    P.cyl([0.05, 0.062, 0.09, 16], { at: [0, 0.115, 0], kind: "castIron" }),
    legs,
    P.cyl([0.016, 0.021, 1.08, 14], { at: [0, 0.64, 0], kind: "steel" }),
    P.tor([0.023, 0.007, 8, 24], { at: [0, 0.62, 0], kind: "darkIron" }),
    P.tor([0.021, 0.006, 8, 24], { at: [0, 1.05, 0], kind: "darkIron" }),
    // 风向标:平衡臂 + 配重 + 箭头 + 尾翼,windDir 转方位
    P.cyl([0.02, 0.02, 0.05, 12], { at: [0, 1.195, 0], kind: "brass" }),
    grp({ position: [0, 1.24, 0], rotation: [0, vaneYaw, 0] },
      P.box([0.34, 0.012, 0.014], { kind: "steel" }),
      P.cyl([0.014, 0.014, 0.024, 12], { at: [0.06, 0, 0], kind: "brass" }),
      P.cone([0.024, 0.08, 12], { at: [0.17, 0, 0], rot: [0, 0, -Math.PI / 2], kind: "red" }),
      P.box([0.008, 0.09, 0.062], { at: [-0.13, 0.018, 0], kind: "red" })
    ),
    // 三杯式风杯组:windSpeed 旋转 + 动感残影环
    P.cyl([0.008, 0.008, 0.2, 10], { at: [0, 1.34, 0], kind: "steel" }),
    grp({ position: [0, 1.42, 0], rotation: [0, spin, 0] },
      P.cyl([0.018, 0.018, 0.03, 14], { kind: "brass" }),
      ...arms,
      ...cups
    ),
    P.tor([0.15, 0.003, 6, 40], {
      at: [0, 1.42, 0],
      rot: [Math.PI / 2, 0, 0],
      kind: "steel",
      opacity: Math.min(0.5, Math.max(0, windSpeed) * 0.35),
    }),
    P.sph([0.012, 12, 10], { at: [0, 1.455, 0], kind: "brass" })
  );
}

export const Component = Anemometer;
export default Anemometer;
