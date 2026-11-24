/* @component filter-paper */
// 滤纸——圆形滤纸叠(默认 3 张,微卷曲+十字折痕);
// 旁边一张折成四分之一圆锥(扇形开口锥、尖朝下)待用,过滤实验耗材
import { P, grp } from "../../_shared/lab-kit.js";

export function FilterPaper({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, count = 3, folded = true, radius = 0.115, ...rest }) {
  const n = Math.max(1, Math.min(5, Math.round(count))); // 叠放张数 1~5
  const r = Math.max(0.06, Math.min(0.15, radius)); // 滤纸半径(米)
  // 叠放的圆形滤纸:逐张微转、微倾,边缘一圈细环模拟卷曲
  const sheets = Array.from({ length: n }, (_, i) => {
    const tilt = (i % 2 === 0 ? 1 : -1) * (0.02 + 0.012 * i);
    return grp(
      { key: "sheet" + i, position: [0, 0.003 + i * 0.0018, 0], rotation: [tilt, i * 0.7, tilt * 0.6] },
      P.disc([r, 44], { rot: [-Math.PI / 2, 0, 0], kind: "ivory" }),
      P.tor([r * 0.985, 0.0016, 6, 48], { rot: [Math.PI / 2, 0, 0], kind: "ivory", color: "#ded7bd" })
    );
  });
  const ch = r * 0.95; // 折锥:锥高,尖向下、开口朝上
  const cy = 0.003 + n * 0.0018; // 顶张滤纸表面高度
  return grp(
    { position: at, rotation, scale, ...rest },
    sheets,
    // 桌面浅影(随整叠尺寸)
    P.disc([r * 1.08, 32], { at: [0, 0.001, 0], rot: [-Math.PI / 2, 0, 0], kind: "white", opacity: 0.35 }),
    // 顶张滤纸的十字折痕(细条略深于纸色)
    P.box([r * 1.9, 0.0012, 0.005], { at: [0, cy, 0], rot: [0, 0.45, 0], kind: "ivory", color: "#ddd5b8" }),
    P.box([r * 1.9, 0.0012, 0.005], { at: [0, cy, 0], rot: [0, -0.5, 0], kind: "ivory", color: "#ddd5b8" }),
    P.box([r * 1.7, 0.0012, 0.004], { at: [0, cy, 0], rot: [0, 1.2, 0], kind: "ivory", color: "#e0d9c0" }),
    // 折成四分之一圆锥的待用滤纸(扇形开口锥,尖着地)
    folded &&
      grp(
        { key: "folded", position: [r + 0.052, ch / 2 + 0.004, 0.02], rotation: [Math.PI, 0, 0.5] },
        P.cone([r * 0.9, ch, 14, 1, true, 0, Math.PI / 2], { kind: "ivory" }),
        P.tor([r * 0.9, 0.0018, 6, 14, Math.PI / 2], { at: [0, -ch / 2, 0], rot: [Math.PI / 2, 0, 0], kind: "ivory", color: "#ded7bd" })
      )
  );
}

export const Component = FilterPaper;
export default FilterPaper;
