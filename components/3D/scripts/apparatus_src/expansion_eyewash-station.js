/* @component eyewash-station */
// 洗眼器——立式双喷头+绿色手推踏板+进水支管,flowOn 时喷出水柱与积水
import { P, grp } from "../../_shared/lab-kit.js";

export function EyewashStation({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, flowOn = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 铸铁底座 + 立管 + 顶部三通
    P.cyl([0.15, 0.17, 0.03, 32], { at: [0, 0.015, 0], kind: "castIron" }),
    P.cyl([0.02, 0.02, 0.82, 16], { at: [0, 0.44, 0], kind: "steel" }),
    P.cyl([0.024, 0.024, 0.03, 14], { at: [0, 0.862, 0], kind: "steel" }),
    // 进水支管 + 黄铜阀体 + 红色手轮
    P.cyl([0.015, 0.015, 0.16, 12], { at: [0.1, 0.075, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.045, 14], { at: [0.045, 0.075, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.tor([0.032, 0.006, 6, 20], { at: [0.045, 0.105, 0], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    // 绿色手推踏板(阀侧拨杆)
    P.cyl([0.008, 0.008, 0.04, 10], { at: [0.032, 0.5, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.075, 0.016, 0.05], { at: [0.058, 0.522, 0], rot: [0, 0, 0.2], kind: "green" }),
    // 标识牌
    P.box([0.07, 0.05, 0.004], { at: [0, 0.66, 0.022], kind: "green" }),
    // 左右横臂 + 下垂短管 + 绿色喷头(开口朝内上)
    ...[-1, 1].map((s) =>
      grp(
        { key: "side" + s },
        P.cyl([0.016, 0.016, 0.11, 12], { at: [s * 0.06, 0.865, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
        P.cyl([0.014, 0.014, 0.06, 12], { at: [s * 0.115, 0.83, 0], kind: "steel" }),
        grp(
          { key: "head" + s, position: [s * 0.115, 0.805, 0], rotation: [0, 0, s * 0.4] },
          P.cyl([0.032, 0.026, 0.024, 18], { kind: "green" }),
          P.cone([0.036, 0.03, 18], { at: [0, -0.026, 0], rot: [Math.PI, 0, 0], kind: "green" }),
          P.tor([0.032, 0.005, 6, 18], { at: [0, 0.012, 0], rot: [Math.PI / 2, 0, 0], kind: "green" })
        )
      )
    ),
    // flowOn:两股斜向水柱 + 下落水滴 + 地面积水
    ...(flowOn
      ? [-1, 1].map((s) =>
          P.cyl([0.006, 0.011, 0.15, 10], { key: "jet" + s, at: [s * 0.083, 0.88, 0], rot: [0, 0, s * 0.385], kind: "water", opacity: 0.6 })
        )
      : []),
    flowOn && P.disc([0.13, 28], { at: [0, 0.004, 0], rot: [-Math.PI / 2, 0, 0], kind: "water", opacity: 0.45 }),
    ...(flowOn
      ? [[0.07, 0.55, 0.02], [-0.05, 0.45, -0.02], [0.01, 0.28, 0.03]].map((p, i) =>
          P.sph([0.007, 10, 8], { key: "drop" + i, at: p, kind: "water", opacity: 0.7 })
        )
      : [])
  );
}

export const Component = EyewashStation;
export default EyewashStation;
