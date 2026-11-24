/* @component geological-hammer */
// 地质锤:钢质锤头一端平敲击面、一端尖锥(或扁刃),木柄带皮条缠箍斜放台面,style 参数切换 "pick" 尖头 / "chisel" 扁头
import { P, grp } from "../../_shared/lab-kit.js";

export function GeologicalHammer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, style = "pick", ...rest }) {
  const chisel = style === "chisel";
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, 0.35, 0] },
      // 木柄:锥度柄身 + 加粗握把 + 柄端头
      P.cyl([0.012, 0.016, 0.23, 12], { at: [-0.085, 0.02, 0], rot: [0, 0, Math.PI / 2], kind: "wood" }),
      P.cyl([0.017, 0.017, 0.055, 12], { at: [-0.175, 0.02, 0], rot: [0, 0, Math.PI / 2], kind: "darkWood" }),
      P.sph([0.018, 10, 8], { at: [-0.203, 0.02, 0], kind: "darkWood" }),
      // 柄尾皮条缠箍:三道细环
      ...[0, 1, 2].map((i) =>
        P.tor([0.0175, 0.0022, 6, 16], {
          key: "wrap" + i,
          at: [-0.155 - i * 0.014, 0.02, 0],
          rot: [0, Math.PI / 2, 0],
          kind: "rubber"
        })
      ),
      // 锤头:方钢上块 + 平敲击面 + 接柄箍
      P.box([0.028, 0.05, 0.03], { at: [0.05, 0.062, 0], kind: "steel" }),
      P.box([0.03, 0.012, 0.034], { at: [0.05, 0.092, 0], kind: "chrome" }),
      P.box([0.034, 0.016, 0.036], { at: [0.05, 0.042, 0], kind: "steel" }),
      // 下端工头:尖锥(chisel 时压扁成扁刃),上加过渡楔肩
      P.box([0.024, 0.014, 0.028], { at: [0.05, 0.045, 0], kind: "steel" }),
      chisel
        ? P.cone([0.015, 0.05, 4], { at: [0.05, 0.028, 0], rot: [Math.PI, 0, 0], scl: [1, 1, 0.32], kind: "steel" })
        : P.cone([0.015, 0.05, 4], { at: [0.05, 0.028, 0], rot: [Math.PI, 0, 0], kind: "steel" }),
      // 柄头钢楔与柄眼销钉
      P.box([0.012, 0.008, 0.02], { at: [0.032, 0.062, 0], kind: "iron" }),
      P.cyl([0.003, 0.003, 0.04, 8], { at: [0.05, 0.062, 0], rot: [0, 0, Math.PI / 2], kind: "iron" })
    )
  );
}

export const Component = GeologicalHammer;
export default GeologicalHammer;
