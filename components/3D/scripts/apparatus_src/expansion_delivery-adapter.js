/* @component delivery-adapter */
// 牛角管——长直玻璃管一端弯折出液短嘴(内角 110°~120°),管口斜切,平放台面;
// 未使用时的自然姿态:长管贴地,短嘴上翘
import { P, grp } from "../../_shared/lab-kit.js";

export function DeliveryAdapter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.26, bendAngle = 115, radius = 0.009, ...rest }) {
  const L = Math.max(0.12, Math.min(0.45, length)); // 长直管长(米)
  const r = Math.max(0.006, Math.min(0.02, radius)); // 管外径半径(米)
  const bend = (Math.max(90, Math.min(150, bendAngle)) * Math.PI) / 180; // 弯折内角(弧度)
  const phi = Math.PI - bend; // 短嘴相对长管轴的上翘角
  const H = r + 0.004; // 长管贴地高度
  const S = L * 0.38; // 出液短嘴长
  const joint = { kind: "glass" };
  return grp(
    { position: at, rotation, scale, ...rest },
    // 长直管(开口玻璃管,外端一圈管口沿 + 内孔暗影)
    P.cyl([r, r, L, 20, 1, true], { at: [-L / 2, H, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.tor([r, r * 0.3, 6, 20], { at: [-L, H, 0], rot: [0, Math.PI / 2, 0], kind: "glass" }),
    P.disc([r * 0.8, 14], { at: [-L + 0.002, H, 0], rot: [0, Math.PI / 2, 0], kind: "black", opacity: 0.3 }),
    // 弯折起点一圈烧熔加厚沿
    P.tor([r * 1.15, r * 0.22, 6, 20], { at: [0, H, 0], rot: [0, Math.PI / 2, 0], kind: "glass" }),
    // 弯折处玻璃接头(小球过渡,圆滑弯角)
    P.sph([r * 1.45, 16, 12], { at: [0, H, 0], ...joint }),
    // 出液短嘴:局部 +Y 即嘴的指向,弯角由 bendAngle 折算(内角 115° → 上翘 65°)
    grp(
      { key: "spout", position: [0, H, 0], rotation: [0, 0, phi - Math.PI / 2] },
      P.cyl([r, r, S, 18, 1, true], { at: [0, S / 2, 0], kind: "glass" }),
      // 斜切管口:绕局部 X 轴歪 0.55 rad 的椭圆沿 + 切口断面 + 内孔暗影
      grp(
        { key: "bevel", position: [0, S, 0], rotation: [-0.55, 0, 0] },
        P.tor([r * 1.08, r * 0.32, 6, 20], { rot: [Math.PI / 2, 0, 0], scl: [1.12, 1, 1], kind: "glass" }),
        P.disc([r * 1.05, 20], { at: [0, 0.001, 0], rot: [-Math.PI / 2, 0, 0], scl: [1.12, 1, 1], kind: "glass" }),
        P.disc([r * 0.8, 14], { at: [0, 0.0025, 0], rot: [-Math.PI / 2, 0, 0], scl: [1.12, 1, 1], kind: "black", opacity: 0.3 })
      )
    )
  );
}

export const Component = DeliveryAdapter;
export default DeliveryAdapter;
