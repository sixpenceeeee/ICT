/* @component rock-mineral-specimens */
// 岩石矿物标本:木盒六格分放花岗岩(斑晶)、玄武岩(深色)、石灰岩(白)、石英晶簇、云母片、方解石菱面体,格前白标签
import { P, grp } from "../../_shared/lab-kit.js";

const XS = [-0.115, 0, 0.115];
const ZS = [-0.055, 0.055];

export function RockMineralSpecimens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 盒体:底板 + 四壁 + 隔板
    P.box([0.36, 0.012, 0.24], { at: [0, 0.006, 0], kind: "darkWood" }),
    P.box([0.36, 0.05, 0.012], { at: [0, 0.031, 0.114], kind: "darkWood" }),
    P.box([0.36, 0.05, 0.012], { at: [0, 0.031, -0.114], kind: "darkWood" }),
    P.box([0.012, 0.05, 0.24], { at: [-0.174, 0.031, 0], kind: "darkWood" }),
    P.box([0.012, 0.05, 0.24], { at: [0.174, 0.031, 0], kind: "darkWood" }),
    P.box([0.008, 0.05, 0.216], { at: [-0.058, 0.031, 0], kind: "darkWood" }),
    P.box([0.008, 0.05, 0.216], { at: [0.058, 0.031, 0], kind: "darkWood" }),
    P.box([0.336, 0.05, 0.008], { at: [0, 0.031, 0], kind: "darkWood" }),
    ...XS.flatMap((x, i) =>
      ZS.map((z, k) => P.box([0.1, 0.006, 0.1], { key: "pad" + i + k, at: [x, 0.015, z], kind: "wax", color: "#e8e0d0" }))
    ),
    // 花岗岩:灰白岩块 + 黑白斑晶
    grp(
      { position: [XS[0], 0.032, ZS[0]] },
      P.box([0.07, 0.03, 0.06], { kind: "sand", color: "#b0a89c" }),
      ...[[-0.02, 0.01, 1], [0.01, 0.015, 0], [0.02, -0.01, 1], [-0.01, -0.018, 0], [0.025, 0.008, 0], [-0.025, -0.005, 1]].map(([x, z, w], i) =>
        P.sph([0.0035, 6, 5], { key: "sp" + i, at: [x, 0.016, z], kind: w ? "white" : "black" })
      )
    ),
    // 玄武岩:深色致密岩块
    P.box([0.07, 0.028, 0.06], { at: [XS[1], 0.031, ZS[0]], rot: [0, 0.2, 0], kind: "sand", color: "#3c3c40" }),
    // 石灰岩:浅白层状岩块
    grp(
      { position: [XS[2], 0.03, ZS[0]] },
      P.box([0.066, 0.014, 0.058], { kind: "porcelain" }),
      P.box([0.058, 0.014, 0.05], { at: [0.004, 0.014, 0.004], kind: "sand", color: "#ddd8c8" })
    ),
    // 石英晶簇:数支六棱晶头簇生
    grp(
      { position: [XS[0], 0.026, ZS[1]] },
      P.cone([0.008, 0.036, 6], { at: [0, 0.018, 0], kind: "frostedGlass" }),
      P.cone([0.007, 0.028, 6], { at: [0.013, 0.013, 0.005], rot: [0, 0, 0.22], kind: "white" }),
      P.cone([0.007, 0.026, 6], { at: [-0.012, 0.012, 0.004], rot: [0, 0, -0.26], kind: "white" }),
      P.cone([0.006, 0.022, 6], { at: [0.004, 0.011, -0.012], rot: [0.2, 0, 0], kind: "frostedGlass" })
    ),
    // 云母:叠置暗色半透明薄片
    grp(
      { position: [XS[1], 0.03, ZS[1]] },
      P.box([0.05, 0.0025, 0.04], { at: [0, 0, 0], rot: [0, 0.15, 0], kind: "film", color: "#5a4a3a" }),
      P.box([0.05, 0.0025, 0.04], { at: [0.002, 0.004, 0.002], rot: [0, -0.1, 0], kind: "film", color: "#5a4a3a" }),
      P.box([0.05, 0.0025, 0.04], { at: [-0.002, 0.008, -0.002], rot: [0, 0.05, 0], kind: "film", color: "#5a4a3a" })
    ),
    // 方解石:倾斜菱面体
    P.box([0.042, 0.03, 0.034], { at: [XS[2], 0.032, ZS[1]], rot: [0.35, 0.6, 0.15], kind: "wax", color: "#e8dcc0" }),
    // 六格白标签
    ...XS.flatMap((x, i) =>
      ZS.map((z, k) => P.box([0.055, 0.014, 0.003], { key: "lb" + i + k, at: [x, 0.02, z + 0.049], kind: "porcelain" }))
    ),
    // 玻璃面盖
    P.box([0.348, 0.004, 0.228], { at: [0, 0.06, 0], kind: "glass" })
  );
}

export const Component = RockMineralSpecimens;
export default RockMineralSpecimens;
