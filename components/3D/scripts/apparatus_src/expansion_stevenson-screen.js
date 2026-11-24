/* @component stevenson-screen */
// 百叶箱:白色双层错缝百叶条四壁 + 可开双层门盖 + 四条支腿 + 顶部双层盖与烟囱帽,doorOpen 参数驱动门盖开合
import { P, grp } from "../../_shared/lab-kit.js";

// 一面百叶墙:两层错缝板条微倾,局部坐标 XY 为墙面、法向 +Z 朝外
function louvreWall(w, h, n) {
  const slats = [];
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < n; i++) {
      const pitch = h / n;
      slats.push(
        P.box([w - 0.02, 0.028, 0.009], {
          key: "lv" + layer + i,
          at: [(layer ? 1 : -1) * pitch * 0.4, -h / 2 + pitch * 0.35 + i * pitch, 0.002 + layer * 0.01],
          rot: [0.55, 0, 0],
          kind: "white",
        })
      );
    }
  }
  return slats;
}

export function StevensonScreen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, doorOpen = false, ...rest }) {
  const bodyY = 0.718; // 箱体中心高
  const sides = [
    { pos: [0, bodyY, -0.21], rot: [0, Math.PI, 0] },
    { pos: [-0.21, bodyY, 0], rot: [0, -Math.PI / 2, 0] },
    { pos: [0.21, bodyY, 0], rot: [0, Math.PI / 2, 0] },
    { pos: [0, bodyY, 0.21], rot: [0, 0, 0] },
  ];
  return grp(
    { position: at, rotation, scale, ...rest },
    // 四条支腿 + 地脚垫
    [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]].map(([x, z], i) =>
      grp({ key: "leg" + i },
        P.box([0.03, 0.5, 0.03], { at: [x, 0.25, z], kind: "white" }),
        P.cyl([0.026, 0.03, 0.02, 12], { at: [x, 0.01, z], kind: "darkIron" })
      )
    ),
    // 箱底板 + 四角立柱
    P.box([0.42, 0.018, 0.42], { at: [0, 0.509, 0], kind: "white" }),
    [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].map(([x, z], i) =>
      P.box([0.018, 0.4, 0.018], { key: "post" + i, at: [x, bodyY, z], kind: "white" })
    ),
    // 背板 + 箱内小仪器(开门可见)
    P.box([0.36, 0.34, 0.01], { at: [0, bodyY, -0.185], kind: "white" }),
    P.box([0.05, 0.13, 0.03], { at: [0.07, bodyY - 0.02, 0], kind: "ivory" }),
    P.cyl([0.006, 0.006, 0.09, 8], { at: [0.07, bodyY + 0.01, 0.018], kind: "steel" }),
    // 四壁百叶(前墙百叶在门盖之后,开门可见)
    sides.map((s, k) =>
      grp({ key: "wall" + k, position: s.pos, rotation: s.rot }, louvreWall(0.42, 0.4, 4))
    ),
    // 双层门盖:铰链在左缘,doorOpen 时向外翻开
    grp({ position: [-0.19, bodyY, 0.235], rotation: [0, doorOpen ? -1.9 : 0, 0] },
      P.box([0.37, 0.37, 0.014], { at: [0.185, 0, 0], kind: "white" }),
      [-0.1, 0, 0.1].map((y, i) =>
        P.box([0.3, 0.024, 0.008], {
          key: "dslat" + i,
          at: [0.185 + (i % 2 ? 0.03 : -0.03), y, 0.012],
          rot: [0.55, 0, 0],
          kind: "white",
        })
      ),
      P.cyl([0.01, 0.01, 0.02, 10], { at: [0.33, 0, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.006, 0.006, 0.05, 8], { at: [0.01, 0.15, 0], kind: "brass" }),
      P.cyl([0.006, 0.006, 0.05, 8], { at: [0.01, -0.15, 0], kind: "brass" })
    ),
    // 双层箱盖 + 烟囱帽
    P.box([0.48, 0.02, 0.48], { at: [0, 0.932, 0], kind: "white" }),
    P.box([0.4, 0.018, 0.4], { at: [0, 0.962, 0], kind: "white" }),
    P.cyl([0.028, 0.032, 0.045, 14], { at: [0, 0.995, 0], kind: "white" }),
    P.cone([0.06, 0.035, 20], { at: [0, 1.03, 0], kind: "darkIron" })
  );
}

export const Component = StevensonScreen;
export default StevensonScreen;
