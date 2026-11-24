/* @component aeolian-landform-model */
// 风蚀地貌模型:黄土底板布风蚀蘑菇(上大下小)、雅丹平行垄槽、新月形沙丘(两翼),windDir 旋转风矢与沙丘朝向
import { P, grp } from "../../_shared/lab-kit.js";

export function AeolianLandformModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, windDir = 0, ...rest }) {
  const wind = -windDir;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 黄土底板
    P.box([1.2, 0.16, 0.7], { at: [0, 0.08, 0], kind: "sand", color: "#c9a75e" }),
    // 风蚀蘑菇:细柱顶托宽大蕈顶,一大一小
    P.cyl([0.03, 0.048, 0.17, 12], { at: [-0.4, 0.245, 0.02], kind: "sand", color: "#b8935a" }),
    P.sph([1, 20, 14], { scl: [0.09, 0.048, 0.075], at: [-0.4, 0.345, 0.02], kind: "sand", color: "#c9a75e" }),
    P.cyl([0.02, 0.032, 0.11, 10], { at: [-0.58, 0.215, -0.16], kind: "sand", color: "#b8935a" }),
    P.sph([1, 16, 12], { scl: [0.055, 0.03, 0.045], at: [-0.58, 0.278, -0.16], kind: "sand", color: "#c9a75e" }),
    // 雅丹垄槽:顺风的平行土脊,脊间为槽
    grp(
      { position: [0.02, 0, 0], rotation: [0, wind, 0] },
      [-0.19, -0.065, 0.065, 0.19].map((z, i) =>
        P.box([0.3, 0.055, 0.05], {
          key: "yd" + i,
          at: [0, 0.188, z],
          rot: [0, i % 2 ? 0.06 : -0.06, 0],
          kind: "sand",
          color: i % 2 ? "#c9a75e" : "#b8935a"
        })
      )
    ),
    // 新月形沙丘:弧背朝上风、两翼顺风向展开,翼间洼地积沙
    grp(
      { position: [0.42, 0, 0], rotation: [0, wind, 0] },
      P.tor([0.095, 0.024, 12, 28, Math.PI], { at: [0, 0.185, 0], rot: [-Math.PI / 2, 0, Math.PI / 2], kind: "sand", color: "#e0c37e" }),
      P.sph([1, 16, 12], { scl: [0.085, 0.05, 0.07], at: [0.012, 0.182, 0], kind: "sand", color: "#e0c37e" })
    ),
    // 风向箭头:三道红色风矢顺主风吹拂
    grp(
      { position: [0, 0.34, 0], rotation: [0, wind, 0] },
      [-0.18, 0, 0.18].map((z, i) =>
        grp(
          { key: "wa" + i, position: [0, 0, z] },
          P.cyl([0.005, 0.005, 0.09, 6], { at: [-0.03, 0, 0], rot: [0, 0, Math.PI / 2], kind: "red", opacity: 0.55 }),
          P.cone([0.018, 0.05, 10], { at: [0.032, 0, 0], rot: [0, 0, -Math.PI / 2], kind: "red", opacity: 0.55 })
        )
      )
    ),
    // 散落砂砾
    ...[[-0.15, 0.24], [0.18, -0.24], [0.32, 0.2], [-0.3, -0.26], [0.55, -0.12]].map(([x, z], i) =>
      P.sph([0.012 + (i % 3) * 0.004, 8, 6], { key: "peb" + i, at: [x, 0.168, z], kind: "sand", color: "#a8865a" })
    )
  );
}

export const Component = AeolianLandformModel;
export default AeolianLandformModel;
