/* @component fossil-specimens */
// 化石标本:标本盒并排四块含化石石板——三叶虫、菊石螺旋、鱼形、植物叶脉印痕,化石浅浮雕凸出板面,配白标签与玻璃盖
import { P, grp } from "../../_shared/lab-kit.js";

const SLABS = [-0.15, -0.05, 0.05, 0.15];

export function FossilSpecimens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 盒体:底板 + 四壁(框顶 0.048 承托玻璃盖)
    P.box([0.4, 0.014, 0.24], { at: [0, 0.007, 0], kind: "darkWood" }),
    P.box([0.4, 0.034, 0.012], { at: [0, 0.031, 0.114], kind: "darkWood" }),
    P.box([0.4, 0.034, 0.012], { at: [0, 0.031, -0.114], kind: "darkWood" }),
    P.box([0.012, 0.034, 0.24], { at: [-0.194, 0.031, 0], kind: "darkWood" }),
    P.box([0.012, 0.034, 0.24], { at: [0.194, 0.031, 0], kind: "darkWood" }),
    // 四块灰岩石板
    ...SLABS.map((x, i) =>
      P.box([0.085, 0.012, 0.1], { key: "sl" + i, at: [x, 0.02, -0.01], rot: [0, i % 2 ? -0.04 : 0.04, 0], kind: "sand", color: "#c9c0ac" })
    ),
    // 三叶虫:头甲 + 分节体 + 尾板
    grp(
      { position: [SLABS[0], 0.027, -0.01] },
      P.sph([1, 12, 8], { scl: [0.018, 0.004, 0.016], at: [-0.008, 0.004, 0], kind: "sand", color: "#55524c" }),
      ...[0, 1, 2, 3].map((i) =>
        P.box([0.008, 0.003, 0.026], { key: "tg" + i, at: [0.002 + i * 0.008, 0.004, 0], kind: "sand", color: "#55524c" })
      ),
      P.box([0.006, 0.003, 0.012], { at: [0.034, 0.004, 0], kind: "sand", color: "#55524c" })
    ),
    // 菊石:双圈螺旋盘卷
    grp(
      { position: [SLABS[1], 0.026, -0.01] },
      P.tor([0.018, 0.006, 8, 20, 4.9], { rot: [-Math.PI / 2, 0, 0], kind: "sand", color: "#6a5340" }),
      P.tor([0.009, 0.005, 8, 14, 4.2], { at: [0.001, 0.001, -0.001], rot: [-Math.PI / 2, 0, 0], kind: "sand", color: "#7a6350" }),
      P.sph([0.004, 8, 6], { at: [0.002, 0.002, -0.002], kind: "sand", color: "#8a7360" })
    ),
    // 鱼形:扁椭圆躯干 + 展开尾鳍 + 小背鳍
    grp(
      { position: [SLABS[2], 0.027, -0.01] },
      P.sph([1, 14, 8], { scl: [0.026, 0.005, 0.013], kind: "sand", color: "#5c5a52" }),
      P.cone([0.013, 0.02, 3], { at: [-0.03, 0.003, 0], rot: [0, 0, -Math.PI / 2], scl: [0.3, 1, 1], kind: "sand", color: "#5c5a52" }),
      P.box([0.014, 0.003, 0.002], { at: [0, 0.005, 0], kind: "sand", color: "#4c4a44" })
    ),
    // 植物叶脉印痕:叶形 + 主脉 + 侧脉
    grp(
      { position: [SLABS[3], 0.026, -0.008] },
      P.sph([1, 12, 8], { scl: [0.014, 0.003, 0.024], kind: "sand", color: "#4e5c40" }),
      P.box([0.002, 0.002, 0.046], { at: [0, 0.004, 0], kind: "wax", color: "#3c4636" }),
      ...[0, 1, 2].flatMap((i) =>
        [1, -1].map((s) =>
          P.box([0.0015, 0.0015, 0.014], {
            key: "vn" + i + (s > 0 ? "a" : "b"),
            at: [-0.005 + i * 0.005, 0.004, s * 0.007],
            rot: [0, s * 0.55, 0],
            kind: "wax",
            color: "#3c4636"
          })
        )
      )
    ),
    // 白标签与玻璃盖
    ...SLABS.map((x, i) =>
      P.box([0.055, 0.012, 0.004], { key: "lb" + i, at: [x, 0.014, 0.106], kind: "porcelain" })
    ),
    P.box([0.39, 0.004, 0.23], { at: [0, 0.05, 0], kind: "glass" })
  );
}

export const Component = FossilSpecimens;
export default FossilSpecimens;
