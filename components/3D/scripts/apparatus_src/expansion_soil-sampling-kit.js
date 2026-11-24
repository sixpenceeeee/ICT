/* @component soil-sampling-kit */
// 土壤采样观察工具:帆布卷袋摊开分格放方头铁锹/手铲/自封采样袋(装土)/pH试纸盒/标签笔/记录卡,layout 参数切换卷起/摊开
import { P, grp } from "../../_shared/lab-kit.js";

const SOILS = ["#7c5c3e", "#9a7a50", "#5c4a36"];
const PH = ["#d24a3a", "#e0a03c", "#8ac05a", "#4a8ad0"];

export function SoilSamplingKit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, layout = "open", ...rest }) {
  if (layout === "rolled") {
    return grp(
      { position: at, rotation, scale, ...rest },
      // 卷起状态:帆布卷筒 + 端面螺旋头 + 两道绑带 + 手提带
      P.cyl([0.065, 0.065, 0.42, 24], { at: [0, 0.065, 0], rot: [0, 0, Math.PI / 2], kind: "sand", color: "#b8a878" }),
      P.disc([0.06, 20], { at: [-0.211, 0.065, 0], rot: [0, -Math.PI / 2, 0], kind: "sand", color: "#a09060" }),
      P.disc([0.06, 20], { at: [0.211, 0.065, 0], rot: [0, Math.PI / 2, 0], kind: "sand", color: "#a09060" }),
      P.sph([0.016, 10, 8], { at: [-0.211, 0.088, 0.026], kind: "sand", color: "#8a7a52" }),
      ...[-0.13, 0.13].map((x, i) =>
        P.tor([0.068, 0.008, 8, 24], { key: "strap" + i, at: [x, 0.065, 0], rot: [0, Math.PI / 2, 0], kind: "darkWood" })
      ),
      P.tor([0.045, 0.006, 8, 20, Math.PI * 1.2], { at: [0, 0.148, 0], rot: [0, 0, -0.6], kind: "darkWood" })
    );
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    // 摊开的帆布垫 + 右侧翻盖 + 卷边 + 采样袋分格条
    P.box([0.72, 0.006, 0.4], { at: [0, 0.003, 0], kind: "sand", color: "#b8a878" }),
    P.box([0.18, 0.005, 0.4], { at: [0.45, 0.006, 0], rot: [0, 0, 0.02], kind: "sand", color: "#a89868" }),
    P.cyl([0.012, 0.012, 0.4, 12], { at: [0.362, 0.012, 0], rot: [Math.PI / 2, 0, 0], kind: "sand", color: "#9a8a5e" }),
    P.box([0.44, 0.004, 0.01], { at: [-0.06, 0.007, 0.07], kind: "sand", color: "#a09060" }),
    ...[-0.14, 0.02].map((x, i) =>
      P.box([0.008, 0.004, 0.095], { key: "div" + i, at: [x, 0.008, 0.125], kind: "sand", color: "#a09060" })
    ),
    // 三只自封采样袋:透明袋 + 土色样块 + 白压条 + 标签
    ...SOILS.map((c, i) =>
      grp({ key: "bag" + i, position: [-0.22 + i * 0.16, 0, 0.125], rotation: [0, 0, (i - 1) * 0.06] },
        P.box([0.13, 0.024, 0.085], { at: [0, 0.014, 0], kind: "clear" }),
        P.box([0.108, 0.02, 0.068], { at: [0, 0.014, 0.004], kind: "soil", color: c }),
        P.box([0.13, 0.008, 0.008], { at: [0, 0.026, 0.04], kind: "porcelain" }),
        P.box([0.034, 0.003, 0.02], { at: [0, 0.027, -0.018], kind: "ivory" })
      )
    ),
    // 方头铁锹:D 字柄 + 木长杆 + 方刃与铬口
    grp({ key: "shovel" },
      P.cyl([0.011, 0.011, 0.42, 10], { at: [-0.1, 0.037, -0.1], rot: [0, 0, Math.PI / 2], kind: "wood", color: "#8a6844" }),
      P.tor([0.022, 0.006, 8, 16, Math.PI * 1.5], { at: [-0.325, 0.054, -0.1], rot: [0, 0, -0.5], kind: "steel" }),
      P.box([0.05, 0.048, 0.022], { at: [0.14, 0.037, -0.1], kind: "steel" }),
      P.box([0.1, 0.008, 0.13], { at: [0.21, 0.033, -0.1], kind: "steel" }),
      P.box([0.016, 0.01, 0.134], { at: [0.266, 0.03, -0.1], kind: "chrome" })
    ),
    // 手铲:木柄 + 黄铜箍 + 铲刃 + 尖头
    grp({ key: "trowel" },
      P.cyl([0.009, 0.009, 0.13, 10], { at: [-0.2, 0.026, 0.03], rot: [0, 0, Math.PI / 2], kind: "wood", color: "#8a6844" }),
      P.cyl([0.011, 0.011, 0.02, 10], { at: [-0.128, 0.026, 0.03], rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.box([0.06, 0.005, 0.045], { at: [-0.09, 0.024, 0.03], kind: "steel" }),
      P.cone([0.024, 0.05, 4], { scl: [1, 1, 1.8], at: [-0.048, 0.024, 0.03], rot: [0, 0, -Math.PI / 2], kind: "steel" })
    ),
    // pH 试纸盒 + 四色试纸
    grp({ key: "ph" },
      P.box([0.1, 0.026, 0.06], { at: [0.24, 0.013, 0.1], kind: "porcelain" }),
      ...PH.map((c, i) =>
        P.box([0.012, 0.002, 0.05], { key: "pp" + i, at: [0.205 + i * 0.017, 0.028, 0.1], rot: [0, (i - 1.5) * 0.03, 0], kind: "plastic", color: c })
      )
    ),
    // 标签笔:黑笔身 + 白标 + 红笔帽 + 笔夹
    grp({ key: "pen" },
      P.cyl([0.008, 0.008, 0.11, 10], { at: [0.25, 0.026, -0.06], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.cyl([0.0085, 0.0085, 0.03, 10], { at: [0.235, 0.026, -0.06], rot: [0, 0, Math.PI / 2], kind: "porcelain" }),
      P.cyl([0.0095, 0.0095, 0.032, 10], { at: [0.323, 0.026, -0.06], rot: [0, 0, Math.PI / 2], kind: "red" }),
      P.box([0.028, 0.003, 0.008], { at: [0.315, 0.037, -0.06], kind: "black" })
    ),
    // 记录卡一叠
    P.box([0.07, 0.005, 0.026], { at: [0.28, 0.005, 0.185], rot: [0, 0, -0.1], kind: "porcelain" }),
    P.box([0.07, 0.004, 0.026], { at: [0.279, 0.009, 0.184], rot: [0, 0, 0.05], kind: "ivory" })
  );
}

export const Component = SoilSamplingKit;
export default SoilSamplingKit;
