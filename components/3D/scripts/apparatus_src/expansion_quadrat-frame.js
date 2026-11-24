/* @component quadrat-frame */
// 样方框:四段铝管方框+四角铸铝直角接头(紧定螺栓+红色六角识别帽),边中点白色胶带标记,size 为边长(米),平放台面/草地
import { P, grp } from "../../_shared/lab-kit.js";

export function QuadratFrame({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = 1, ...rest }) {
  const s = Math.max(0.3, Math.min(1.2, size));
  const half = s / 2;
  const off = half - 0.0275; // 管轴线到中心的偏距
  const tube = s - 0.11;     // 管段长:两端顶进角部接头
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  return grp(
    { position: at, rotation, scale, ...rest },
    // 四段铝管:两横两纵,平放于台面
    P.cyl([0.018, 0.018, tube, 24], { at: [0, 0.022, off], rot: [0, 0, Math.PI / 2], kind: "aluminum" }),
    P.cyl([0.018, 0.018, tube, 24], { at: [0, 0.022, -off], rot: [0, 0, Math.PI / 2], kind: "aluminum" }),
    P.cyl([0.018, 0.018, tube, 24], { at: [off, 0.022, 0], rot: [Math.PI / 2, 0, 0], kind: "aluminum" }),
    P.cyl([0.018, 0.018, tube, 24], { at: [-off, 0.022, 0], rot: [Math.PI / 2, 0, 0], kind: "aluminum" }),
    // 四角直角接头:铸铝方块 + 顶部紧定螺栓 + 红色六角识别帽
    ...corners.map(([cx, cz], i) =>
      grp({ key: "corner" + i, position: [cx * off, 0.022, cz * off] },
        P.box([0.055, 0.05, 0.055], { kind: "castIron" }),
        P.cyl([0.006, 0.006, 0.018, 8], { at: [0, 0.032, 0], kind: "steel" }),
        P.cyl([0.017, 0.017, 0.008, 6], { at: [0, 0.046, 0], kind: "red" })
      )
    ),
    // 四边中点白色胶带标记(读数分段)
    P.tor([0.019, 0.005, 8, 20], { at: [0, 0.022, off], rot: [0, Math.PI / 2, 0], kind: "white" }),
    P.tor([0.019, 0.005, 8, 20], { at: [0, 0.022, -off], rot: [0, Math.PI / 2, 0], kind: "white" }),
    P.tor([0.019, 0.005, 8, 20], { at: [off, 0.022, 0], kind: "white" }),
    P.tor([0.019, 0.005, 8, 20], { at: [-off, 0.022, 0], kind: "white" }),
    // 边长大于 0.5m 时加四条十字分区细绳(生态调查计数用)
    ...(s > 0.5
      ? [
          P.box([tube, 0.002, 0.003], { key: "str1", at: [0, 0.033, s / 6], kind: "white" }),
          P.box([tube, 0.002, 0.003], { key: "str2", at: [0, 0.033, -s / 6], kind: "white" }),
          P.box([0.003, 0.002, tube], { key: "str3", at: [s / 6, 0.033, 0], kind: "white" }),
          P.box([0.003, 0.002, tube], { key: "str4", at: [-s / 6, 0.033, 0], kind: "white" }),
        ]
      : [])
  );
}

export const Component = QuadratFrame;
export default QuadratFrame;
