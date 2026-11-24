/* @component glacial-landform-model */
// 冰川地貌模型:山地底板示 U 形谷剖面(陡壁平底)、角峰、冰斗围椅凹地与白色冰川带,谷底两缘布冰碛色点
import { P, grp } from "../../_shared/lab-kit.js";

const ROCK = "#8f8f88";

export function GlacialLandformModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const moraine = Array.from({ length: 10 }, (_, i) =>
    P.sph([0.011 + (i % 3) * 0.004, 8, 6], {
      key: "mo" + i,
      at: [0.11 + (i % 2 ? 0.04 : -0.04), 0.245, -0.3 + i * 0.04],
      kind: i % 3 ? "soil" : "orange"
    })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 基岩底板与后侧山体
    P.box([1.25, 0.18, 0.75], { at: [0, 0.09, 0], kind: "sand", color: ROCK }),
    P.box([1.1, 0.14, 0.3], { at: [0, 0.25, -0.2], kind: "sand", color: ROCK }),
    // U 形谷:陡壁内倾、平底谷槽(谷壁与谷底均下延落到底板顶 0.18)
    P.box([0.2, 0.16, 0.42], { at: [-0.05, 0.28, -0.12], rot: [0, 0, -0.5], kind: "sand", color: ROCK }),
    P.box([0.2, 0.16, 0.42], { at: [0.27, 0.28, -0.12], rot: [0, 0, 0.5], kind: "sand", color: ROCK }),
    P.box([0.16, 0.02, 0.46], { at: [0.11, 0.19, -0.1], kind: "sand", color: "#6e6e68" }),
    // 冰川:谷槽白色冰体坐在谷底上,冰舌平铺谷外并与之搭接
    P.box([0.12, 0.04, 0.44], { at: [0.11, 0.22, -0.1], kind: "white", color: "#eef4f8" }),
    P.box([0.09, 0.02, 0.26], { at: [0.11, 0.19, 0.24], kind: "white", color: "#eef4f8" }),
    // 角峰:削尖四棱锥主峰与次峰
    P.cone([0.12, 0.3, 4], { at: [-0.38, 0.42, -0.22], rot: [0, Math.PI / 4, 0], kind: "sand", color: ROCK }),
    P.cone([0.09, 0.2, 4], { at: [-0.14, 0.37, -0.28], rot: [0, 0.6, 0], kind: "sand", color: ROCK }),
    // 冰斗:围椅状凹地,岩盆内积斗冰,连向主谷
    P.disc([0.072, 20], { at: [-0.238, 0.4, -0.12], rot: [0, -Math.PI / 2, 0], kind: "black" }),
    P.disc([0.062, 20], { at: [-0.228, 0.395, -0.12], rot: [0, -Math.PI / 2, 0], kind: "white", color: "#eef4f8" }),
    P.tor([0.075, 0.016, 10, 24, Math.PI], { at: [-0.22, 0.4, -0.12], rot: [0, Math.PI / 2, 0], kind: "sand", color: ROCK }),
    P.box([0.05, 0.02, 0.12], { at: [-0.19, 0.315, -0.12], rot: [0, 0, -0.4], kind: "white", color: "#eef4f8" }),
    moraine,
    ...[[0.075, 0.33], [0.145, 0.335], [0.11, 0.345]].map(([x, z], i) =>
      P.sph([0.013, 8, 6], { key: "tm" + i, at: [x, 0.198, z], kind: "soil" })
    ),
    // 铭牌
    P.box([0.28, 0.016, 0.06], { at: [0.42, 0.188, 0.32], kind: "ivory" })
  );
}

export const Component = GlacialLandformModel;
export default GlacialLandformModel;
