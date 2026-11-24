/* @component ecosystem-bottle */
// 生态缸:密封玻璃小缸,底铺泥土/沙石摊/小水洼/鹅卵石,苔藓草皮与小型植物株,sealed 控制顶盖扣合(软木密封条)或向后掀开
import { P, grp } from "../../_shared/lab-kit.js";

export function EcosystemBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, sealed = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 玻璃缸体:底 + 四壁 + 顶部四条加强边
    P.box([0.24, 0.006, 0.16], { at: [0, 0.003, 0], kind: "glass" }),
    P.box([0.24, 0.17, 0.005], { at: [0, 0.088, 0.0775], kind: "glass" }),
    P.box([0.24, 0.17, 0.005], { at: [0, 0.088, -0.0775], kind: "glass" }),
    P.box([0.005, 0.17, 0.15], { at: [0.1175, 0.088, 0], kind: "glass" }),
    P.box([0.005, 0.17, 0.15], { at: [-0.1175, 0.088, 0], kind: "glass" }),
    P.box([0.25, 0.008, 0.008], { at: [0, 0.172, 0.0775], kind: "glass" }),
    P.box([0.25, 0.008, 0.008], { at: [0, 0.172, -0.0775], kind: "glass" }),
    P.box([0.008, 0.008, 0.155], { at: [0.121, 0.172, 0], kind: "glass" }),
    P.box([0.008, 0.008, 0.155], { at: [-0.121, 0.172, 0], kind: "glass" }),
    // 底土层 + 沙石摊 + 鹅卵石 + 小水洼
    P.box([0.228, 0.045, 0.148], { at: [0, 0.034, 0], kind: "soil" }),
    P.box([0.1, 0.018, 0.07], { at: [-0.05, 0.06, 0.03], kind: "sand" }),
    ...[[-0.02, 0.075, -0.04, 0.014], [0.09, 0.055, 0.04, 0.011], [-0.085, 0.058, -0.045, 0.012]].map(([x, y, z, r], i) =>
      P.sph([r, 12, 8], { key: "peb" + i, at: [x, y, z], kind: "sand", color: "#9a9187" })
    ),
    P.disc([0.032, 22], { at: [-0.05, 0.071, 0.03], rot: [-Math.PI / 2, 0, 0], kind: "water", opacity: 0.75 }),
    // 苔藓草皮:五团低矮绿丘,其间冒出草茎
    ...[[-0.075, -0.03], [0.02, -0.045], [0.09, -0.02], [-0.02, 0.045], [0.06, 0.05]].map(([x, z], i) =>
      grp({ key: "moss" + i, position: [x, 0.062, z] },
        P.sph([0.026 + (i % 3) * 0.004, 12, 8], { scl: [1, 0.35, 1], kind: "leaf" }),
        P.cone([0.006, 0.03, 6], { at: [0.012, 0.02, 0.008], kind: "leaf", color: "#6da84e" })
      )
    ),
    // 小型植物株:绿茎 + 四片披针叶 + 顶端小红花
    grp(
      { key: "plant", position: [0.055, 0.058, -0.028] },
      P.cyl([0.0035, 0.005, 0.095, 8], { at: [0, 0.05, 0], rot: [0, 0, 0.06], kind: "leaf" }),
      ...[[0.03, 0.06, 0.008, 0.35], [0.024, 0.038, -0.008, -0.4], [-0.02, 0.048, 0.01, 2.7], [-0.015, 0.03, -0.01, 2.3]].map(([x, y, z, rz], i) =>
        P.sph([0.016, 10, 8], { key: "pl" + i, at: [x, y, z], scl: [1.3, 0.25, 0.55], rot: [0, 0, rz], kind: "leaf" })
      ),
      P.sph([0.007, 10, 8], { at: [0.008, 0.104, 0], kind: "red" })
    ),
    // 顶盖:hinge 在后沿,sealed 扣合(四周软木密封条)否则绕铰链向上掀开
    grp(
      { key: "lid", position: [0, 0.176, -0.0775], rotation: sealed ? [0, 0, 0] : [-1.05, 0, 0] },
      P.box([0.235, 0.006, 0.152], { at: [0, 0.005, 0.076], kind: "glass" }),
      P.cyl([0.012, 0.014, 0.016, 12], { at: [0, 0.018, 0.076], kind: "cork" }),
      sealed && P.box([0.23, 0.01, 0.008], { at: [0, 0.005, 0.148], kind: "cork" }),
      sealed && P.box([0.23, 0.01, 0.008], { at: [0, 0.005, 0.004], kind: "cork" }),
      sealed && P.box([0.008, 0.01, 0.14], { at: [0.111, 0.005, 0.076], kind: "cork" }),
      sealed && P.box([0.008, 0.01, 0.14], { at: [-0.111, 0.005, 0.076], kind: "cork" })
    )
  );
}

export const Component = EcosystemBottle;
export default EcosystemBottle;
