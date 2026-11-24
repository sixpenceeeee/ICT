/* @component gis-teaching-system */
// GIS教学系统:桌面工作站——显示器屏幕叠合底图/等高线/道路三层地图+侧边图层面板三色标,主机箱+键鼠,layer 参数切换图层组合
import { P, grp } from "../../_shared/lab-kit.js";

export function GisTeachingSystem({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, layer = "all", ...rest }) {
  const showContour = layer === "all" || layer === "contour";
  const showRoad = layer === "all" || layer === "road";
  return grp(
    { position: at, rotation, scale, ...rest },
    // 显示器:底座 + 支颈 + 黑边框屏
    P.box([0.24, 0.016, 0.18], { at: [-0.18, 0.008, 0], kind: "black" }),
    P.box([0.05, 0.24, 0.035], { at: [-0.18, 0.12, -0.025], kind: "black" }),
    P.box([0.58, 0.38, 0.03], { at: [-0.18, 0.43, 0], kind: "black" }),
    // 屏幕图层组:暗屏 + 底图层(蓝海面+三块陆地)
    grp({ position: [-0.18, 0.43, 0.017] },
      P.box([0.545, 0.345, 0.008], { at: [0, 0, 0.004], kind: "black", color: "#0d1420" }),
      P.box([0.545, 0.345, 0.002], { at: [0, 0, 0.0085], kind: "blue", color: "#2e6aa8" }),
      P.box([0.2, 0.14, 0.003], { at: [-0.1, 0.06, 0.011], rot: [0, 0, 0.1], kind: "leaf" }),
      P.box([0.24, 0.1, 0.003], { at: [0.05, -0.03, 0.011], rot: [0, 0, -0.08], kind: "sand", color: "#c2a35c" }),
      P.box([0.12, 0.16, 0.003], { at: [0.19, 0.1, 0.011], kind: "leaf", color: "#4f8a4a" }),
      // 等高线层:三层棕色同心环
      ...(showContour ? [0.052, 0.036, 0.021].map((r, i) =>
        P.tor([r, 0.0025, 6, 40], { key: "ct" + i, at: [-0.08, 0.04, 0.0135], kind: "soil", color: "#7a4e2a" })
      ) : []),
      // 道路层:一红主干 + 两黄支线
      ...(showRoad ? [
        P.box([0.5, 0.008, 0.002], { key: "rd0", at: [0, -0.05, 0.0155], rot: [0, 0, -0.06], kind: "red", color: "#d8453a" }),
        P.box([0.008, 0.3, 0.002], { key: "rd1", at: [-0.14, 0.02, 0.0155], rot: [0, 0, 0.12], kind: "yellow" }),
        P.box([0.32, 0.006, 0.002], { key: "rd2", at: [0.1, 0.09, 0.0155], rot: [0, 0, 0.4], kind: "yellow" })
      ] : [])
    ),
    // 侧边图层面板:绿=底图 / 棕=等高线 / 红=道路,点亮状态随 layer
    grp({ position: [0.155, 0.43, 0.02] },
      P.box([0.03, 0.05, 0.012], { at: [-0.04, 0, 0], kind: "black" }),
      P.box([0.07, 0.14, 0.012], { kind: "black", color: "#1a1e24" }),
      ...[["leaf", null, true], ["soil", "#7a4e2a", showContour], ["red", "#d8453a", showRoad]].map(([kind, color, on], i) =>
        grp({ key: "lyr" + i, position: [0, 0.04 - i * 0.04, 0.007] },
          P.box([0.02, 0.02, 0.004], { kind, color: color || undefined }),
          P.box([0.028, 0.006, 0.002], { at: [0.015, 0, 0.001], kind: "ivory", opacity: 0.6 }),
          P.box([0.007, 0.007, 0.003], { at: [0.028, 0.017, 0.001], kind: on ? "bulbOn" : "black" })
        )
      )
    ),
    // 主机箱:塔箱 + 面板 + 电源键 + 指示灯 + 散热栅
    P.box([0.17, 0.42, 0.4], { at: [0.44, 0.21, -0.06], kind: "plastic", color: "#9aa0a8" }),
    P.box([0.15, 0.38, 0.008], { at: [0.44, 0.21, 0.145], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.008, 14], { at: [0.44, 0.36, 0.152], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.box([0.018, 0.006, 0.004], { at: [0.44, 0.33, 0.15], kind: "bulbOn" }),
    ...[0.14, 0.095, 0.05].map((y, i) =>
      P.box([0.1, 0.006, 0.004], { key: "vent" + i, at: [0.44, y, 0.15], kind: "black", color: "#5a6068" })
    ),
    // 键盘:斜放底壳 + 三排键 + 空格条
    grp({ position: [-0.12, 0, 0.3], rotation: [0, 0.05, 0] },
      P.box([0.42, 0.016, 0.15], { at: [0, 0.008, 0], kind: "black", color: "#2a2e33" }),
      ...[-0.05, -0.01, 0.03].map((z, r) =>
        P.box([0.36, 0.008, 0.03], { key: "row" + r, at: [0, 0.02, z], kind: "black", color: "#3a4048" })
      ),
      P.box([0.16, 0.008, 0.02], { at: [0, 0.02, 0.058], kind: "black", color: "#3a4048" })
    ),
    // 鼠标 + 连机线
    grp({ position: [0.16, 0, 0.32] },
      P.sph([1, 14, 10], { scl: [0.032, 0.02, 0.05], at: [0, 0.02, 0], kind: "black", color: "#2a2e33" }),
      P.box([0.006, 0.002, 0.018], { at: [0, 0.041, -0.02], kind: "black", color: "#6a7078" })
    ),
    P.box([0.16, 0.002, 0.003], { at: [0.28, 0.005, 0.3], rot: [0, -0.25, 0], kind: "black" })
  );
}

export const Component = GisTeachingSystem;
export default GisTeachingSystem;
