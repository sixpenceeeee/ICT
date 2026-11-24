/* @component laminar-flow-cabinet */
// 超净工作台(立式):地脚+下柜体+钢质台面+前斜玻璃窗+侧玻璃+背板灯带+顶部风机腔与滤芯格栅,fanOn 点亮灯带、风机指示并显示层流气幕
import { P, grp } from "../../_shared/lab-kit.js";

export function LaminarFlowCabinet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fanOn = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 四只可调地脚 + 下部柜体(抽屉缝+拉手)+ 钢质台面
    ...[[-0.4, 0.24], [0.4, 0.24], [-0.4, -0.24], [0.4, -0.24]].map(([x, z], i) =>
      P.cyl([0.014, 0.018, 0.05, 10], { key: "ft" + i, at: [x, 0.025, z], kind: "castIron" })
    ),
    P.box([0.9, 0.5, 0.55], { at: [0, 0.3, 0], kind: "white" }),
    P.box([0.7, 0.012, 0.006], { at: [-0.08, 0.3, 0.279], kind: "black" }),
    P.box([0.16, 0.016, 0.02], { at: [0.16, 0.32, 0.278], kind: "ivory" }),
    P.box([0.92, 0.03, 0.58], { at: [0, 0.565, 0], kind: "steel" }),
    // 工作区:背板 + 内嵌照明灯带(fanOn 点亮)+ 左右侧玻璃 + 前倾斜玻璃窗
    P.box([0.9, 0.2, 0.03], { at: [0, 0.68, -0.26], kind: "white" }),
    P.box([0.72, 0.035, 0.02], { at: [0, 0.755, -0.24], kind: fanOn ? "bulbOn" : "white" }),
    P.box([0.02, 0.18, 0.52], { at: [-0.44, 0.67, 0], kind: "clear", opacity: 0.35 }),
    P.box([0.02, 0.18, 0.52], { at: [0.44, 0.67, 0], kind: "clear", opacity: 0.35 }),
    P.box([0.84, 0.22, 0.012], { at: [0, 0.68, 0.24], rot: [-0.22, 0, 0], kind: "frostedGlass", opacity: 0.4 }),
    // 前操作口扶手横杆 + 内部多孔台面
    P.cyl([0.012, 0.012, 0.86, 14], { at: [0, 0.585, 0.29], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.box([0.84, 0.012, 0.5], { at: [0, 0.585, -0.02], kind: "aluminum" }),
    // 顶部风机腔 + 前脸滤芯格栅(六道铝条)+ 顶面散流网板
    P.box([0.9, 0.14, 0.55], { at: [0, 0.85, 0], kind: "white" }),
    ...Array.from({ length: 6 }, (_, i) =>
      P.box([0.8, 0.014, 0.012], { key: "flt" + i, at: [0, 0.8 + i * 0.02, 0.283], kind: "aluminum" })
    ),
    ...Array.from({ length: 4 }, (_, i) =>
      P.box([0.72, 0.012, 0.05], { key: "vent" + i, at: [0, 0.926, -0.18 + i * 0.1], kind: "aluminum" })
    ),
    // 控制面板:风机旋钮×2 + 摇臂开关 + 风机运行指示(fanOn 亮)
    grp(
      { key: "ctrl", position: [0.3, 0.38, 0.278] },
      P.box([0.2, 0.13, 0.035], { kind: "bakelite" }),
      P.cyl([0.018, 0.018, 0.02, 16], { at: [-0.055, -0.02, 0.02], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.004, 0.013, 0.004], { at: [-0.055, -0.004, 0.031], kind: "white" }),
      P.cyl([0.014, 0.014, 0.02, 16], { at: [-0.015, -0.028, 0.02], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.03, 0.02, 0.008], { at: [0.02, 0.03, 0.022], kind: fanOn ? "green" : "black" }),
      P.sph([0.011, 12, 8], { at: [0.06, 0.026, 0.02], kind: fanOn ? "bulbOn" : "darkIron" }),
      P.box([0.05, 0.016, 0.004], { at: [0.06, -0.014, 0.019], kind: "black" })
    ),
    // fanOn:顶部滤芯下行的两片层流气幕(半透明)
    fanOn && P.box([0.82, 0.004, 0.4], { key: "air1", at: [0, 0.72, -0.02], kind: "clear", opacity: 0.14 }),
    fanOn && P.box([0.82, 0.004, 0.4], { key: "air2", at: [0, 0.65, -0.02], kind: "clear", opacity: 0.1 })
  );
}

export const Component = LaminarFlowCabinet;
export default LaminarFlowCabinet;
