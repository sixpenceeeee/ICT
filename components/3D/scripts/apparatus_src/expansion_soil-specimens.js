/* @component soil-specimens */
// 土壤标本:五格剖面箱并排砖红壤、红壤、紫色土、黑钙土、水稻土五色土柱,各柱分层色带自表土到底土,格底白标签
import { P, grp } from "../../_shared/lab-kit.js";

const SOILS = [
  { x: -0.16, bands: ["#a24a32", "#b0603e", "#c07a48"] },
  { x: -0.08, bands: ["#b2553a", "#ba6c46", "#c88a52"] },
  { x: 0, bands: ["#7a4458", "#8a5666", "#9a6a74"] },
  { x: 0.08, bands: ["#33302a", "#4a4438", "#5e5646"] },
  { x: 0.16, bands: ["#6e6250", "#7a6a50", "#5a6270"] }
];

export function SoilSpecimens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 剖面箱:底板 + 四壁 + 四道竖隔板
    P.box([0.4, 0.012, 0.22], { at: [0, 0.006, 0], kind: "darkWood" }),
    P.box([0.4, 0.13, 0.012], { at: [0, 0.071, 0.104], kind: "darkWood" }),
    P.box([0.4, 0.13, 0.012], { at: [0, 0.071, -0.104], kind: "darkWood" }),
    P.box([0.012, 0.13, 0.22], { at: [-0.194, 0.071, 0], kind: "darkWood" }),
    P.box([0.012, 0.13, 0.22], { at: [0.194, 0.071, 0], kind: "darkWood" }),
    ...[-0.12, -0.04, 0.04, 0.12].map((x, i) =>
      P.box([0.008, 0.13, 0.2], { key: "dv" + i, at: [x, 0.071, 0], kind: "darkWood" })
    ),
    // 五根分层土柱
    ...SOILS.flatMap((s, i) =>
      s.bands.map((c, k) =>
        P.box([0.062, 0.041, 0.19], {
          key: "sd" + i + k,
          at: [s.x, 0.029 + k * 0.041, 0],
          rot: [0, 0, (i + k) % 2 ? 0.012 : -0.012],
          kind: "soil",
          color: c
        })
      )
    ),
    // 格底白标签
    ...SOILS.map((s, i) =>
      P.box([0.058, 0.014, 0.003], { key: "lb" + i, at: [s.x, 0.016, 0.096], kind: "porcelain" })
    ),
    // 玻璃面盖
    P.box([0.39, 0.004, 0.21], { at: [0, 0.143, 0], kind: "glass" })
  );
}

export const Component = SoilSpecimens;
export default SoilSpecimens;
