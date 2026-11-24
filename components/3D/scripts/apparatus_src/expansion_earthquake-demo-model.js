/* @component earthquake-demo-model */
// 地震演示模型:木质底板上两侧地块沿斜断层错动(上盘抬升、下盘下降),断层两盘一小屋倾斜一小屋完好,offset 驱动垂直错距
import { P, grp } from "../../_shared/lab-kit.js";

function house(tilt) {
  return grp(
    { rotation: [0, 0.5, tilt] },
    P.box([0.11, 0.09, 0.09], { at: [0, 0.045, 0], kind: "ivory" }),
    P.cone([0.092, 0.075, 4], { at: [0, 0.13, 0], rot: [0, Math.PI / 4, 0], kind: "deepRed" }),
    P.box([0.03, 0.048, 0.012], { at: [0, 0.028, 0.046], kind: "darkWood" })
  );
}

function arrow(len) {
  return grp(
    {},
    P.cyl([0.007, 0.007, len - 0.03, 8], { at: [0, 0, (len - 0.03) / 2], rot: [Math.PI / 2, 0, 0], kind: "red", opacity: 0.7 }),
    P.cone([0.02, 0.032, 10], { at: [0, 0, len - 0.015], rot: [Math.PI / 2, 0, 0], kind: "red", opacity: 0.7 })
  );
}

export function EarthquakeDemoModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, offset = 0.12, ...rest }) {
  const s = Math.max(0, Math.min(0.22, offset));
  const topL = 0.3 + s;
  const topR = 0.3;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木质底板与铭牌
    P.box([1.3, 0.16, 0.85], { at: [0, 0.08, 0], kind: "darkWood" }),
    P.box([0.24, 0.018, 0.07], { at: [-0.5, 0.17, 0.35], kind: "ivory" }),
    // 下盘(右侧下降盘)与上盘(左侧抬升盘),草皮顶
    P.box([0.52, 0.14, 0.7], { at: [0.3, 0.23, 0], kind: "soil" }),
    P.box([0.52, 0.02, 0.7], { at: [0.3, topR + 0.01, 0], kind: "leaf" }),
    P.box([0.56, 0.14 + s, 0.7], { at: [-0.28, 0.23 + s / 2, 0], kind: "soil" }),
    P.box([0.56, 0.02, 0.7], { at: [-0.28, topL + 0.01, 0], kind: "leaf" }),
    // 斜断层断面与断层线露头
    P.box([0.026, 0.14 + s, 0.71], { at: [0.013, 0.23 + s / 2, 0], rot: [0, 0, 0.12], kind: "castIron" }),
    ...[0, 1, 2, 3].map((i) =>
      P.sph([0.011, 8, 6], { key: "ft" + i, at: [0.045, topR + 0.012, -0.24 + i * 0.16], kind: "darkIron" })
    ),
    // 房屋:上盘一座倾斜、下盘一座完好
    grp({ position: [0.3, topR + 0.02, 0.18] }, house(0)),
    grp({ position: [-0.28, topL + 0.02, 0.12], rotation: [0, 0.5, 0.14] }, house(0.14)),
    // 震动箭头:两盘水平挤压 + 上盘升、下盘降
    grp({ position: [0.62, 0.2, 0.44], rotation: [0, -Math.PI / 2, 0] }, arrow(0.16)),
    grp({ position: [-0.62, 0.2, 0.44], rotation: [0, Math.PI / 2, 0] }, arrow(0.16)),
    grp({ position: [-0.28, topL + 0.06, -0.28], rotation: [-Math.PI / 2, 0, 0] }, arrow(0.14)),
    grp({ position: [0.3, topR + 0.2, -0.28], rotation: [Math.PI / 2, 0, 0] }, arrow(0.14))
  );
}

export const Component = EarthquakeDemoModel;
export default EarthquakeDemoModel;
