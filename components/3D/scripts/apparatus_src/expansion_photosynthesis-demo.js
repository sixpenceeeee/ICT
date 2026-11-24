/* @component photosynthesis-demo */
// 光合作用演示器:玻璃钟罩罩住水槽与金鱼藻,倒扣漏斗收集氧气泡入倒置集气管,台灯从上方照射;lightOn 开关灯,oxygenRate 控制气泡串与集气量
import { P, grp } from "../../_shared/lab-kit.js";

export function PhotosynthesisDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lightOn = true, oxygenRate = 0.6, ...rest }) {
  const rate = Math.max(0, Math.min(1, oxygenRate));
  const gasH = 0.006 + rate * 0.04;
  // 气泡串:从植物顶端穿过漏斗口进入集气管,数量随 oxygenRate 增减
  const bubbles = rate > 0.05
    ? Array.from({ length: Math.max(1, Math.round(rate * 6)) }, (_, i) =>
        P.sph([0.005 + (i % 3) * 0.0012, 10, 8], {
          key: "bub" + i,
          at: [-0.05 + Math.sin(i * 2.3) * 0.008, 0.152 + i * 0.021, 0.01 + Math.cos(i * 1.7) * 0.008],
          kind: "clear",
          opacity: 0.85,
        })
      )
    : [];
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木质台座 + 玻璃水槽(底+四壁)+ 底沙与水体
    P.box([0.64, 0.02, 0.32], { at: [0, 0.01, 0], kind: "darkWood" }),
    P.box([0.26, 0.008, 0.18], { at: [0, 0.026, 0], kind: "glass" }),
    P.box([0.26, 0.15, 0.006], { at: [0, 0.105, 0.087], kind: "glass" }),
    P.box([0.26, 0.15, 0.006], { at: [0, 0.105, -0.087], kind: "glass" }),
    P.box([0.006, 0.15, 0.168], { at: [0.127, 0.105, 0], kind: "glass" }),
    P.box([0.006, 0.15, 0.168], { at: [-0.127, 0.105, 0], kind: "glass" }),
    P.box([0.24, 0.02, 0.16], { at: [0, 0.04, 0], kind: "sand" }),
    P.box([0.25, 0.12, 0.17], { at: [0, 0.105, 0], kind: "water", opacity: 0.6 }),
    // 金鱼藻:五株带弧度的绿色茎叶
    ...[-0.06, -0.03, -0.045, -0.02, -0.065].map((x, i) =>
      P.cap([0.004, 0.08 + (i % 3) * 0.02, 6, 8], {
        key: "weed" + i,
        at: [x, 0.09 + (i % 3) * 0.012, i % 2 ? 0.025 : -0.02],
        rot: [Math.sin(i * 1.2) * 0.14, 0, Math.cos(i * 0.9) * 0.14],
        kind: "leaf",
      })
    ),
    bubbles,
    // 倒扣漏斗(口朝下罩住植株)+ 倒置集气管(管内水柱 + 顶部随速率增长的集气段)
    grp(
      { key: "funnel", position: [-0.05, 0, 0.01] },
      P.cone([0.042, 0.04, 24], { at: [0, 0.19, 0], kind: "glass" }),
      P.tor([0.042, 0.003, 8, 28], { at: [0, 0.17, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
      P.cyl([0.007, 0.007, 0.05, 12], { at: [0, 0.225, 0], kind: "glass" })
    ),
    grp(
      { key: "collect", position: [-0.05, 0, 0.01] },
      P.cyl([0.017, 0.017, 0.11, 20, 1, true], { at: [0, 0.292, 0], kind: "glass" }),
      P.sph([0.017, 20, 12], { at: [0, 0.347, 0], scl: [1, 0.45, 1], kind: "glass" }),
      P.cyl([0.0135, 0.0135, 0.085, 16], { at: [0, 0.2755, 0], kind: "water", opacity: 0.65 }),
      rate > 0.2 && P.cyl([0.0125, 0.0125, gasH, 14], { at: [0, 0.334 - gasH / 2, 0], kind: "white", opacity: 0.55 })
    ),
    // 玻璃钟罩:直筒壁 + 穹顶 + 底沿
    P.cyl([0.17, 0.17, 0.25, 40, 1, true], { at: [0, 0.15, 0], kind: "glass" }),
    P.sph([0.17, 40, 20], { at: [0, 0.275, 0], scl: [1, 0.55, 1], kind: "glass" }),
    P.tor([0.17, 0.006, 8, 40], { at: [0, 0.027, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    // 台灯:底盘立杆 + 横臂 + 下照灯罩,lightOn 点亮灯泡、光斑与杆上指示
    P.cyl([0.055, 0.07, 0.02, 28], { at: [0.26, 0.03, 0], kind: "castIron" }),
    P.cyl([0.011, 0.011, 0.44, 14], { at: [0.26, 0.24, 0], kind: "darkIron" }),
    P.sph([0.016, 14, 10], { at: [0.26, 0.462, 0], kind: "darkIron" }),
    P.cyl([0.011, 0.011, 0.2, 10], { at: [0.16, 0.45, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    grp(
      { key: "head", position: [0.06, 0.44, 0] },
      P.cone([0.05, 0.08, 24, 1, true], { kind: "green" }),
      P.cyl([0.016, 0.016, 0.02, 14], { at: [0, -0.045, 0], kind: lightOn ? "bulbOn" : "black" }),
      lightOn && P.disc([0.04, 20], { at: [0, -0.058, 0], rot: [Math.PI / 2, 0, 0], kind: "bulbOn", opacity: 0.4 })
    ),
    P.cyl([0.02, 0.02, 0.026, 12], { at: [0.26, 0.36, 0.02], rot: [Math.PI / 2, 0, 0], kind: "bakelite" }),
    lightOn && P.sph([0.006, 10, 8], { key: "led", at: [0.26, 0.36, 0.034], kind: "bulbOn" })
  );
}

export const Component = PhotosynthesisDemo;
export default PhotosynthesisDemo;
