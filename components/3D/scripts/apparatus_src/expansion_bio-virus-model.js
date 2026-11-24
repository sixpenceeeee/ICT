/* @component bio-virus-model */
// 病毒模型(T4 噬菌体):多面体头部+螺旋尾鞘+尾管+基盘六尾丝,衣壳小珠列表现粒粒感,立于底座
import { P, grp } from "../../_shared/lab-kit.js";

const CAPSID = { kind: "wax", color: "#8fb4dc" };

export function BioVirusModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  // 头部衣壳粒:5 环纬线逐环收口 + 顶粒
  const caps = Array.from({ length: 26 }, (_, i) => {
    const t = (i % 5) / 4 - 0.5;
    const k = Math.sqrt(1 - t * t);
    const a = Math.floor(i / 5) * 1.05 + (i % 5) * 0.92;
    const rx = 0.046 * k;
    return P.sph([0.0055, 8, 6], { key: "c" + i, at: [Math.sin(a) * rx, 0.248 + 0.056 * t, Math.cos(a) * rx], ...CAPSID });
  });
  // 尾鞘螺旋珠列(3.5 圈)
  const sheath = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    const a = t * Math.PI * 7;
    return P.sph([0.0045, 8, 6], { key: "sb" + i, at: [Math.sin(a) * 0.024, 0.098 + t * 0.078, Math.cos(a) * 0.024], kind: "wax", color: "#5a82b8" });
  });
  // 六根尾丝:两段折杆,末端落在底座盘面
  const fibers = Array.from({ length: 6 }, (_, i) =>
    grp(
      { key: "f" + i, rotation: [0, (i / 6) * Math.PI * 2, 0] },
      P.cyl([0.0028, 0.0028, 0.05, 6], { at: [0.022, 0.062, 0], rot: [0, 0, 0.55], kind: "steel" }),
      P.cyl([0.0028, 0.0028, 0.05, 6], { at: [0.052, 0.034, 0], rot: [0, 0, 1.15], kind: "steel" })
    )
  );
  const pins = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    return P.cyl([0.004, 0.004, 0.018, 6], { key: "p" + i, at: [Math.sin(a) * 0.02, 0.075, Math.cos(a) * 0.02], kind: "wax", color: "#3a5a8c" });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.075, 0.085, 0.02, 28], { at: [0, 0.01, 0], kind: "darkIron" }),
    // 基盘:六棱板 + 六短针
    P.cyl([0.03, 0.034, 0.012, 6], { at: [0, 0.086, 0], kind: "wax", color: "#3a5a8c" }),
    pins,
    fibers,
    // 螺旋尾鞘 + 中心尾管 + 颈环
    P.cyl([0.02, 0.023, 0.09, 18], { at: [0, 0.137, 0], kind: "wax", color: "#2f5a94" }),
    sheath,
    P.cyl([0.007, 0.007, 0.1, 10], { at: [0, 0.14, 0], kind: "steel" }),
    P.tor([0.022, 0.004, 8, 24], { at: [0, 0.185, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    // 多面体头部(低段数棱面感)+ 衣壳粒
    P.sph([1, 10, 8], { scl: [0.048, 0.058, 0.048], at: [0, 0.248, 0], ...CAPSID }),
    caps
  );
}

export const Component = BioVirusModel;
export default BioVirusModel;
