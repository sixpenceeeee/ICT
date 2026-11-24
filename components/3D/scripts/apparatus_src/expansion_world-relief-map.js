/* @component world-relief-map */
// 世界立体地形模型:立式支架承世界浮雕板,七大洲色块起伏+四大洋蓝面+赤道回归线极圈+各大洲小铭牌,highlight 参数高亮大洲
import { P, grp } from "../../_shared/lab-kit.js";

// 七大洲板块:[key, x, y, 宽, 高, 厚, 色, 面内旋转]
const CONT = [
  ["asia", 0.14, 0.2, 0.36, 0.26, 0.032, "#c2a35c", 0.05],
  ["europe", -0.2, 0.29, 0.16, 0.12, 0.026, "#7a9a5c", 0.1],
  ["africa", 0.05, -0.07, 0.19, 0.26, 0.026, "#c89050", -0.06],
  ["northamerica", -0.4, 0.21, 0.26, 0.19, 0.028, "#8aa860", 0.12],
  ["southamerica", -0.36, -0.16, 0.13, 0.22, 0.024, "#4f8a4a", -0.12],
  ["oceania", 0.45, -0.19, 0.13, 0.09, 0.02, "#c89050", 0],
  ["antarctica", 0, -0.42, 1.16, 0.07, 0.02, "#e8ecef", 0],
];
// 岛屿点缀:[x, y, 宽, 高, 旋转]
const ISLES = [
  [-0.24, 0.4, 0.09, 0.05, 0], [-0.27, 0.35, 0.03, 0.04, 0], [0.45, 0.24, 0.025, 0.05, -0.4],
  [0.17, -0.25, 0.025, 0.05, 0.2], [0.33, -0.1, 0.05, 0.025, 0], [0.36, -0.13, 0.04, 0.02, 0.3],
  [0.57, -0.31, 0.02, 0.05, 0.4], [0.12, -0.22, 0.015, 0.025, 0],
];

export function WorldReliefMap({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, highlight = "none", labels = true, ...rest }) {
  const hot = (k) => k === highlight;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座 + 双立柱 + 横撑(从地面长上来)
    P.box([1.24, 0.05, 0.36], { at: [0, 0.025, -0.06], kind: "darkIron" }),
    P.box([1.18, 0.02, 0.3], { at: [0, 0.06, -0.06], kind: "castIron" }),
    ...[-0.56, 0.56].map((x, i) => P.box([0.05, 0.95, 0.05], { key: "col" + i, at: [x, 0.545, -0.06], kind: "darkIron" })),
    P.box([1.18, 0.05, 0.05], { at: [0, 0.3, -0.06], kind: "darkIron" }),
    ...[-0.56, 0.56].map((x, i) => P.box([0.05, 0.06, 0.09], { key: "arm" + i, at: [x, 1.0, -0.022], kind: "darkIron" })),
    // 浮雕板:背板 + 四大洋蓝面
    grp({ position: [0, 1.0, 0.02] },
      P.box([1.3, 0.92, 0.024], { kind: "darkWood" }),
      P.box([1.24, 0.86, 0.006], { at: [0, 0, 0.016], kind: "blue", color: "#2e6aa8" }),
      // 赤道红实线 + 南北回归线 + 南北极圈细线
      P.box([1.2, 0.005, 0.0015], { at: [0, 0, 0.0205], kind: "red" }),
      ...[0.117, -0.117].map((y, i) => P.box([1.2, 0.003, 0.001], { key: "trop" + i, at: [0, y, 0.02], kind: "sand", color: "#c8a86a" })),
      ...[0.26, -0.26].map((y, i) => P.box([1.2, 0.002, 0.001], { key: "polar" + i, at: [0, y, 0.02], kind: "blue", color: "#6a8ab0" })),
      // 七大洲色块起伏,highlight 变红抬升并加红框
      ...CONT.map(([k, x, y, w, h, t, c, rz]) =>
        grp({ key: "ct-" + k },
          P.box([w, h, t], { at: [x, y, 0.019 + t / 2 + (hot(k) ? 0.004 : 0)], rot: [0, 0, rz], kind: "sand", color: hot(k) ? "#d0453a" : c }),
          hot(k) && P.box([w + 0.024, h + 0.024, 0.004], { at: [x, y, 0.019 + t + 0.004], rot: [0, 0, rz], kind: "red" })
        )
      ),
      // 岛屿点缀:格陵兰/冰岛/日本/马达加斯加/印尼群岛/新西兰/斯里兰卡
      ...ISLES.map(([x, y, w, h, rz], i) =>
        P.box([w, h, 0.012], { key: "isl" + i, at: [x, y, 0.025], rot: [0, 0, rz], kind: "leaf", color: "#7a9a5c" })
      ),
      // 山系起伏:喜马拉雅 / 阿尔卑斯 / 安第斯 / 落基
      ...[[0.14, 0.1, 0.058], [-0.19, 0.24, 0.039], [-0.39, -0.12, 0.038], [-0.45, 0.26, 0.04]].map(([x, y, z], i) =>
        P.sph([1, 12, 8], { key: "mt" + i, scl: [0.05, 0.014, 0.03], at: [x, y, z], kind: "soil", color: "#8a7458" })
      ),
      // 大洲铭牌(黄铜针 + 象牙小牌,labels 可关)
      ...(labels ? CONT.map(([k, x, y, w, h, t]) =>
        grp({ key: "lb-" + k },
          P.cyl([0.004, 0.004, 0.006, 8], { at: [x, y, 0.019 + t + 0.003], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
          P.box([0.08, 0.02, 0.003], { at: [x, y, 0.019 + t + 0.007], kind: "ivory" })
        )
      ) : [])
    )
  );
}

export const Component = WorldReliefMap;
export default WorldReliefMap;
