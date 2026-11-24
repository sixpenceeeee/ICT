/* @component digital-globe */
// 多媒体球幕投影演示仪:立柱托举深色球幕(大陆色块+经纬网格),底座控制面板带指示灯,displayMode 切换地形/气候/夜光三种球面着色
import { P, grp } from "../../_shared/lab-kit.js";

const LAND = [
  [0.16, 0.14, 0.21], [0.22, 0.05, -0.12], [-0.24, 0.1, 0.1], [-0.14, -0.18, 0.16],
  [0.05, 0.24, -0.14], [0.1, -0.22, 0.18], [-0.2, -0.06, -0.16], [-0.05, 0.08, -0.24], [0.18, -0.05, 0.1],
];
const CITY = [
  [0.14, 0.12, 0.18], [0.2, 0.02, -0.14], [-0.2, 0.08, 0.12], [-0.12, -0.16, 0.14],
  [0.04, 0.22, -0.12], [-0.18, -0.04, -0.18], [0.12, -0.2, 0.1], [-0.06, 0.16, -0.2],
];

export function DigitalGlobe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, displayMode = "terrain", ...rest }) {
  const mode = displayMode === "climate" || displayMode === "night" ? displayMode : "terrain";
  const R = 0.3;
  const ocean = mode === "night" ? "#10151f" : mode === "climate" ? "#2a5d8f" : "#27548c";
  const grid = mode === "night" ? "brass" : "ivory";
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座 + 控制面板(液晶条、旋钮、指示灯)
    P.box([0.56, 0.14, 0.44], { at: [0, 0.07, 0], kind: "darkIron" }),
    P.box([0.44, 0.16, 0.03], { at: [0, 0.15, 0.22], kind: "bakelite" }),
    P.box([0.2, 0.09, 0.01], { at: [-0.09, 0.155, 0.24], kind: "black" }),
    P.box([0.16, 0.02, 0.004], { at: [-0.09, 0.16, 0.248], kind: "green" }),
    P.cyl([0.02, 0.02, 0.02, 14], { at: [0.08, 0.155, 0.245], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.sph([0.011, 10, 8], { at: [0.16, 0.16, 0.237], kind: "green" }),
    P.sph([0.011, 10, 8], { at: [0.2, 0.16, 0.237], kind: mode === "night" ? "yellow" : "red" }),
    // 地脚垫
    [[0.14, 0.14], [-0.14, 0.14], [0.14, -0.14], [-0.14, -0.14]].map(([x, z], i) =>
      P.cyl([0.05, 0.05, 0.012, 16], { key: "foot" + i, at: [x, 0.006, z], kind: "rubber" })
    ),
    // 立柱托举
    P.cyl([0.045, 0.06, 0.56, 20], { at: [0, 0.42, 0], kind: "steel" }),
    P.cyl([0.07, 0.07, 0.03, 20], { at: [0, 0.71, 0], kind: "darkIron" }),
    // 球幕
    grp({ position: [0, 1, 0] },
      P.sph([R, 40, 28], { kind: "water", color: ocean }),
      mode !== "night" && LAND.map(([x, y, z], i) =>
        P.sph([0.06 + (i % 3) * 0.018, 14, 10], {
          key: "land" + i,
          at: [x, y, z],
          scl: [1, 0.55, 1],
          rot: [0, -Math.atan2(z, x), Math.asin(y / R) - Math.PI / 2],
          kind: mode === "climate" ? (i % 2 ? "green" : "yellow") : i % 3 === 0 ? "sand" : "green",
        })
      ),
      // 经纬网格线:3 条纬圈 + 4 条经圈
      [-0.18, 0, 0.18].map((y, i) =>
        P.tor([Math.sqrt(Math.max(0.01, R * R - y * y)) + 0.004, 0.0025, 6, 64], {
          key: "lat" + i, at: [0, y, 0], rot: [Math.PI / 2, 0, 0], kind: grid, opacity: 0.5,
        })
      ),
      [0, 1, 2, 3].map((i) =>
        P.tor([R + 0.004, 0.0025, 6, 64], { key: "lon" + i, rot: [0, (i / 4) * Math.PI * 2, 0], kind: grid, opacity: 0.5 })
      ),
      // 气候模式:三条气压带色环
      mode === "climate" && [-0.1, 0, 0.1].map((y, i) =>
        P.tor([Math.sqrt(R * R - y * y) - 0.01, 0.035, 8, 48], {
          key: "band" + i, at: [0, y, 0], rot: [Math.PI / 2, 0, 0], kind: ["red", "green", "blue"][i], opacity: 0.85,
        })
      ),
      // 夜光模式:城市灯点
      mode === "night" && CITY.map(([x, y, z], i) =>
        P.sph([0.013, 8, 6], { key: "city" + i, at: [x, y, z], kind: "bulbOn", color: "#ffd76b" })
      )
    )
  );
}

export const Component = DigitalGlobe;
export default DigitalGlobe;
