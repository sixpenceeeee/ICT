import { P, grp } from "../../_shared/lab-kit.js";

export function AirTrack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0, gliderAt = 0.55, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, 0, tilt] },
      P.box([1.9, 0.09, 0.2], { at: [0, 0.34, 0], kind: "aluminum" }),
      P.box([1.86, 0.02, 0.16], { at: [0, 0.39, 0], kind: "steel" }),
      Array.from({ length: 13 }, (_, i) =>
        P.cyl([0.008, 0.008, 0.012, 10], { key: "hole" + i, at: [-0.78 + i * 0.13, 0.4, 0], kind: "darkIron" })
      ),
      P.box([0.03, 0.1, 0.18], { at: [0.94, 0.4, 0], kind: "rubber" }),
      P.box([0.03, 0.1, 0.18], { at: [-0.94, 0.4, 0], kind: "rubber" }),
      grp(
        { position: [gliderAt, 0.46, 0] },
        P.box([0.16, 0.07, 0.19], { at: [0, 0, 0], kind: "steel" }),
        P.box([0.04, 0.1, 0.2], { at: [0.08, 0.03, 0], kind: "steel" }),
        P.box([0.04, 0.1, 0.2], { at: [-0.08, 0.03, 0], kind: "steel" }),
        P.box([0.015, 0.12, 0.2], { at: [0, 0.08, 0], kind: "red" })
      ),
      P.cyl([0.03, 0.03, 0.32, 16], { at: [-0.7, 0.2, 0], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.32, 16], { at: [0.7, 0.2, 0], kind: "steel" }),
      P.cyl([0.045, 0.045, 0.03, 16], { at: [-0.7, 0.03, 0], kind: "rubber" }),
      P.cyl([0.045, 0.045, 0.03, 16], { at: [0.7, 0.03, 0], kind: "rubber" })
    )
  );
}

export const Component = AirTrack;
export default AirTrack;
