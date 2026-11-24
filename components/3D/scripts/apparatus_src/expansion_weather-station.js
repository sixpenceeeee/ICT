/* @component weather-station */
// 校园自动气象观测系统:混凝土基座+立杆集成站,顶部风向标+三杯风速杯,中部太阳能板+百叶辐射罩,下部主机盒(液晶屏+状态灯),online 参数驱动屏幕内容与指示灯
import { P, grp } from "../../_shared/lab-kit.js";

// 三杯风杯组(复用形状):横臂三根 + 曲柄 + 半球风杯,spin 驱动旋转
function cupRotor(y, spin, r) {
  const parts = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2;
    return [
      P.box([r, 0.01, 0.012], { key: "arm" + i, at: [Math.cos(a) * r * 0.5, 0, Math.sin(a) * r * 0.5], rot: [0, -a, 0], kind: "steel" }),
      grp(
        { key: "cup" + i, position: [Math.cos(a) * r, 0, Math.sin(a) * r], rotation: [0, Math.PI - a, 0] },
        P.cyl([0.005, 0.005, 0.045, 8], { at: [0, 0, 0.026], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
        P.sph([0.034, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, -0.005, 0.052], rot: [Math.PI / 2, 0, 0], kind: "aluminum" })
      ),
    ];
  });
  return grp(
    { position: [0, y, 0], rotation: [0, spin, 0] },
    P.cyl([0.016, 0.016, 0.03, 14], { kind: "brass" }),
    ...parts.flat()
  );
}

export function WeatherStation({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, online = true, windSpeed = 0.4, windDir = 0.2, ...rest }) {
  const spin = Math.max(0, Math.min(1.5, windSpeed)) * 9.4;
  const vaneYaw = Math.max(0, Math.min(1, windDir)) * Math.PI * 2;
  // 液晶屏内容:屏显与数据条凸出面板前表面(面板前脸 z=0.102),online 显示绿色数据条,离线黑屏+红条
  const lcd = online
    ? grp({ key: "lcd" },
        P.box([0.1, 0.038, 0.004], { at: [0, 0, 0.005], kind: "green", color: "#9fe6b0" }),
        P.box([0.07, 0.006, 0.002], { at: [0, 0.008, 0.0075], kind: "black" }),
        P.box([0.05, 0.006, 0.002], { at: [-0.01, -0.006, 0.0075], kind: "black" })
      )
    : grp({ key: "lcd" },
        P.box([0.1, 0.038, 0.004], { at: [0, 0, 0.005], kind: "black" }),
        P.box([0.07, 0.008, 0.002], { at: [0, 0, 0.0075], kind: "red", opacity: 0.6 })
      );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 混凝土基座 + 铁底板 + 地脚螺栓
    P.box([0.34, 0.05, 0.34], { at: [0, 0.025, 0], kind: "sand" }),
    P.box([0.26, 0.024, 0.26], { at: [0, 0.062, 0], kind: "castIron" }),
    [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].map(([x, z], i) =>
      P.cyl([0.008, 0.008, 0.03, 10], { key: "bolt" + i, at: [x, 0.08, z], kind: "steel" })
    ),
    // 主立杆 + 抱箍
    P.cyl([0.02, 0.028, 1.34, 16], { at: [0, 0.74, 0], kind: "steel" }),
    P.tor([0.026, 0.008, 8, 24], { at: [0, 0.95, 0], kind: "darkIron" }),
    // 中部:太阳能板(南倾)+ 支臂 + 电池片栅线
    P.cyl([0.01, 0.01, 0.18, 10], { at: [0.08, 1.06, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    grp({ position: [0.17, 1.06, 0], rotation: [0, 0, -0.5] },
      P.box([0.26, 0.016, 0.18], { kind: "darkIron" }),
      P.box([0.24, 0.007, 0.16], { at: [0, 0.011, 0], kind: "blue" }),
      [-0.04, 0.04].map((x, i) => P.box([0.004, 0.003, 0.16], { key: "cv" + i, at: [x, 0.016, 0], kind: "darkIron" })),
      [-0.027, 0.027].map((z, i) => P.box([0.24, 0.003, 0.004], { key: "ch" + i, at: [0, 0.016, z], kind: "darkIron" }))
    ),
    // 中部:百叶辐射罩(叠层白盘 + 黑色芯轴)
    P.cyl([0.008, 0.008, 0.1, 8], { at: [-0.045, 0.9, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.13, 12], { at: [-0.09, 0.9, 0], kind: "black" }),
    Array.from({ length: 6 }, (_, i) =>
      P.cyl([0.05, 0.05, 0.014, 20], { key: "sh" + i, at: [-0.09, 0.842 + i * 0.022, 0], kind: "white" })
    ),
    P.cyl([0.055, 0.055, 0.01, 20], { at: [-0.09, 0.962, 0], kind: "white" }),
    // 下部主机盒:液晶屏 + 状态灯 + 键盘 + 锁孔
    P.box([0.16, 0.24, 0.08], { at: [0, 0.55, 0.055], kind: "bakelite" }),
    grp({ position: [0, 0.62, 0.098] },
      P.box([0.12, 0.06, 0.008], { kind: "black" }),
      lcd
    ),
    P.sph([0.009, 12, 10], { at: [-0.05, 0.555, 0.097], kind: online ? "bulbOn" : "red", color: online ? "#7ce68c" : undefined }),
    P.sph([0.009, 12, 10], { at: [-0.028, 0.555, 0.097], kind: online ? "green" : "darkIron" }),
    [-0.03, 0, 0.03].map((x, i) => P.box([0.02, 0.014, 0.006], { key: "key" + i, at: [x, 0.5, 0.097], kind: "black" })),
    P.cyl([0.012, 0.012, 0.02, 10], { at: [0.055, 0.5, 0.098], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.tor([0.032, 0.006, 8, 24], { at: [0, 0.46, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.tor([0.032, 0.006, 8, 24], { at: [0, 0.64, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    // 顶部:风向标(箭头+尾翼)+ 三杯风速杯 + 残影环 + 顶帽
    P.cyl([0.024, 0.024, 0.04, 14], { at: [0, 1.425, 0], kind: "brass" }),
    grp({ position: [0, 1.47, 0], rotation: [0, vaneYaw, 0] },
      P.box([0.3, 0.012, 0.014], { kind: "steel" }),
      P.cone([0.022, 0.07, 12], { at: [0.16, 0, 0], rot: [0, 0, -Math.PI / 2], kind: "red" }),
      P.box([0.012, 0.02, 0.02], { at: [0.06, 0, 0], kind: "brass" }),
      P.box([0.008, 0.085, 0.055], { at: [-0.12, 0.02, 0], kind: "red" })
    ),
    P.cyl([0.008, 0.008, 0.18, 10], { at: [0, 1.5, 0], kind: "steel" }),
    cupRotor(1.57, spin, 0.1),
    P.tor([0.125, 0.003, 6, 40], {
      at: [0, 1.57, 0],
      rot: [Math.PI / 2, 0, 0],
      kind: "steel",
      opacity: Math.min(0.5, Math.max(0, windSpeed) * 0.3),
    }),
    P.sph([0.012, 12, 10], { at: [0, 1.6, 0], kind: "brass" })
  );
}

export const Component = WeatherStation;
export default WeatherStation;
