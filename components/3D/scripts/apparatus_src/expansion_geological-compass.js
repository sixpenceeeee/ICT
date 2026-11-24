/* @component geological-compass */
// 地质罗盘:方形黄铜翻盖壳,盖内衬镜面,盘面方位刻度圈 + 磁针 + 角部水准泡 + 侧倾角仪,lidOpen 控翻盖、needle 控磁针
import { P, grp } from "../../_shared/lab-kit.js";

export function GeologicalCompass({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lidOpen = 1.8, needle = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 黄铜底壳 + 折边 + 盘面
    P.box([0.095, 0.02, 0.095], { at: [0, 0.012, 0], kind: "brass" }),
    P.box([0.099, 0.006, 0.099], { at: [0, 0.025, 0], kind: "brass" }),
    P.disc([0.038, 48], { at: [0, 0.0285, 0], rot: [-Math.PI / 2, 0, 0], kind: "ivory" }),
    // 方位刻度圈:12 刻度 + 北向红标
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return P.box([0.007, 0.0015, 0.002], { key: "tk" + i, at: [Math.cos(a) * 0.031, 0.0295, Math.sin(a) * 0.031], rot: [0, -a, 0], kind: "black" });
    }),
    P.box([0.004, 0.0015, 0.011], { at: [0, 0.0295, 0.031], kind: "deepRed" }),
    // 磁针:红指北、钢指南,绕轴转至 needle 方位
    grp(
      { position: [0, 0.03, 0], rotation: [0, needle, 0] },
      P.cone([0.006, 0.026, 4], { at: [0.012, 0, 0], rot: [0, 0, -Math.PI / 2], kind: "deepRed" }),
      P.cone([0.006, 0.026, 4], { at: [-0.012, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.0035, 0.0035, 0.007, 10], { at: [0, 0.001, 0], kind: "brass" })
    ),
    // 角部水准泡:透明泡室 + 居中气泡
    P.cyl([0.008, 0.008, 0.006, 14], { at: [0.03, 0.028, -0.03], kind: "clear" }),
    P.sph([0.0025, 8, 6], { at: [0.03, 0.031, -0.03], kind: "white" }),
    // 侧倾角仪:左缘竖直半圆刻度盘 + 指针 + 轴钉
    P.disc([0.02, 24, 0, Math.PI], { at: [-0.048, 0.021, 0], rot: [0, -Math.PI / 2, 0], kind: "ivory" }),
    P.box([0.0015, 0.016, 0.003], { at: [-0.051, 0.028, 0], rot: [0, 0, 0.35], kind: "black" }),
    P.cyl([0.004, 0.004, 0.006, 10], { at: [-0.05, 0.021, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    // 翻盖:后缘合页,开角 lidOpen;盖内衬镜面、外缘照门
    P.cyl([0.004, 0.004, 0.092, 10], { at: [0, 0.028, -0.0475], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    grp(
      { position: [0, 0.028, -0.0475], rotation: [-lidOpen, 0, 0] },
      P.box([0.095, 0.006, 0.095], { at: [0, 0.004, 0.0475], kind: "brass" }),
      P.box([0.068, 0.002, 0.068], { at: [0, 0.0085, 0.0475], kind: "chrome" }),
      P.box([0.012, 0.005, 0.006], { at: [0, 0.005, 0.092], kind: "black" })
    ),
    // 前端铜锁扣
    P.box([0.016, 0.008, 0.01], { at: [0, 0.026, 0.049], kind: "brass" })
  );
}

export const Component = GeologicalCompass;
export default GeologicalCompass;
