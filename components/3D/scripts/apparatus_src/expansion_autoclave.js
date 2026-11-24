/* @component autoclave */
// 立式高压蒸汽灭菌锅:三足圆罐+穹顶门盖周圈紧固螺栓+压力表+安全阀+控制面板+底部排水嘴,pressure 驱动表针与指示灯
import { P, grp } from "../../_shared/lab-kit.js";

export function Autoclave({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, pressure = 0.6, ...rest }) {
  const p = Math.max(0, Math.min(1, pressure));
  const angle = -1.1 + p * 2.2; // 表针扫角:0 → -1.1,满压 → +1.1
  // 门盖周圈八只紧固螺栓:螺杆+六角压紧螺母
  const bolts = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return grp({ key: "bolt" + i, position: [Math.cos(a) * 0.185, 0.6, Math.sin(a) * 0.185] },
      P.cyl([0.007, 0.007, 0.05, 8], { kind: "darkIron" }),
      P.cyl([0.015, 0.015, 0.012, 6], { at: [0, 0.032, 0], kind: "steel" })
    );
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 三只支腿与脚垫 + 罐体(下封头+直筒)+ 环焊缝
    ...[[0.16, 0.09], [-0.16, 0.09], [0, -0.19]].map(([x, z], i) =>
      grp({ key: "leg" + i, position: [x, 0, z] },
        P.cyl([0.016, 0.022, 0.1, 10], { at: [0, 0.05, 0], kind: "castIron" }),
        P.cyl([0.026, 0.026, 0.008, 12], { at: [0, 0.004, 0], kind: "rubber" })
      )
    ),
    P.sph([0.23, 40, 16], { at: [0, 0.1, 0], scl: [1, 0.35, 1], kind: "steel" }),
    P.cyl([0.23, 0.23, 0.42, 40], { at: [0, 0.31, 0], kind: "steel" }),
    P.tor([0.235, 0.008, 8, 44], { at: [0, 0.185, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    // 穹顶门盖 + 压圈 + 周圈紧固螺栓
    P.tor([0.21, 0.014, 8, 40], { at: [0, 0.52, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.sph([0.225, 40, 18], { at: [0, 0.54, 0], scl: [1, 0.42, 1], kind: "steel" }),
    bolts,
    // 压力表:黄铜壳白盘,表针随 pressure 扫动,高压区红色刻度,玻璃面盖
    grp(
      { key: "gauge", position: [0.19, 0.44, 0.13], rotation: [0, 0.97, 0] },
      P.cyl([0.052, 0.052, 0.024, 28], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.045, 0.045, 0.006, 28], { at: [0, 0, 0.014], rot: [Math.PI / 2, 0, 0], kind: "white" }),
      ...[-0.9, -0.45, 0, 0.45, 0.9].map((a, i) =>
        P.box([0.005, 0.014, 0.002], {
          key: "gt" + i,
          at: [Math.sin(a) * 0.032, Math.cos(a) * 0.032, 0.018],
          rot: [0, 0, -a],
          kind: Math.abs(a) > 0.8 ? "red" : "black",
        })
      ),
      grp({ position: [0, 0, 0.02], rotation: [0, 0, angle] },
        P.box([0.006, 0.038, 0.002], { at: [0, 0.013, 0], kind: "deepRed" }),
        P.cyl([0.007, 0.007, 0.006, 10], { rot: [Math.PI / 2, 0, 0], kind: "black" })
      ),
      P.disc([0.048, 28], { at: [0, 0, 0.022], kind: "clear", opacity: 0.3 })
    ),
    // 安全阀:黄铜阀体+红色阀帽,超压(p>0.9)排气冒汽
    P.cyl([0.016, 0.016, 0.045, 12], { at: [0.09, 0.6, 0.14], rot: [0.45, 0, 0], kind: "brass" }),
    P.cyl([0.013, 0.01, 0.02, 12], { at: [0.099, 0.622, 0.155], rot: [0.45, 0, 0], kind: "red" }),
    p > 0.9 && P.sph([0.018, 12, 8], { key: "steam1", at: [0.12, 0.65, 0.19], kind: "white", opacity: 0.35 }),
    p > 0.9 && P.sph([0.026, 12, 8], { key: "steam2", at: [0.16, 0.7, 0.24], kind: "white", opacity: 0.25 }),
    // 控制面板:斜装面板盒+调压旋钮+运行灯(>0.1 亮)与超压红灯(>0.85 亮)
    grp(
      { key: "panel", position: [0.16, 0.2, 0.18], rotation: [0, 0.72, 0] },
      P.box([0.2, 0.14, 0.05], { kind: "bakelite" }),
      P.box([0.18, 0.12, 0.008], { at: [0, 0, 0.026], kind: "ivory" }),
      P.cyl([0.018, 0.018, 0.02, 16], { at: [-0.05, -0.022, 0.034], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.004, 0.013, 0.004], { at: [-0.05, -0.006, 0.046], kind: "white" }),
      P.sph([0.011, 12, 8], { at: [0.03, 0.03, 0.031], kind: p > 0.1 ? "bulbOn" : "darkIron" }),
      P.sph([0.011, 12, 8], { at: [0.068, 0.03, 0.031], kind: p > 0.85 ? "red" : "deepRed" }),
      P.box([0.05, 0.016, 0.004], { at: [0.049, -0.032, 0.03], kind: "black" })
    ),
    // 黄铜铭牌 + 底部排水嘴(带阀轮)
    P.box([0.1, 0.032, 0.004], { at: [-0.1, 0.3, 0.212], rot: [0, -0.42, 0], kind: "brass" }),
    grp(
      { key: "drain", position: [-0.15, 0.14, 0.15], rotation: [0, -0.785, 0] },
      P.cyl([0.012, 0.012, 0.07, 10], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.tor([0.016, 0.003, 6, 16], { at: [0, 0, 0.04], kind: "brass" })
    )
  );
}

export const Component = Autoclave;
export default Autoclave;
