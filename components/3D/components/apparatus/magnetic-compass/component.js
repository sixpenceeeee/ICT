import { es, j, k, oe, t, zt } from "../../_shared/runtime.js";

export function MagneticCompass({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4 }) {
  const needleRef = j.useRef(null);
  const dialMap = j.useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ece9d9";
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = "#4b5a60";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "24px Arial";
    [["0°", 440, 256], ["90°", 256, 440], ["180°", 72, 256], ["270°", 256, 72]].forEach(([txt, x, y]) =>
      ctx.fillText(String(txt), x, y)
    );
    const tex = new es(c);
    tex.colorSpace = zt;
    return tex;
  }, []);
  j.useEffect(() => () => dialMap.dispose(), [dialMap]);
  oe((_, dt) => {
    if (needleRef.current) {
      const diff = Math.atan2(Math.sin(-angle - needleRef.current.rotation.y), Math.cos(-angle - needleRef.current.rotation.y));
      needleRef.current.rotation.y += diff * (1 - Math.exp(-dt * 8));
    }
  });
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("mesh", { position: [0, 0.07, 0], castShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.32, 0.35, 0.14, 48] }), t.jsx("meshStandardMaterial", { color: "#303b40", roughness: 0.8 })] }),
      t.jsxs("mesh", { position: [0, 0.2, 0], castShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.4, 0.4, 0.13, 48] }), t.jsx("meshStandardMaterial", { color: "#c9af74", metalness: 0.8, roughness: 0.25 })] }),
      t.jsxs("mesh", { position: [0, 0.276, 0], rotation: [-Math.PI / 2, 0, 0], children: [t.jsx("circleGeometry", { args: [0.35, 64] }), t.jsx("meshBasicMaterial", { map: dialMap, toneMapped: false })] }),
      Array.from({ length: 36 }, (_, idx) =>
        t.jsx("group", {
          rotation: [0, (idx / 36) * Math.PI * 2, 0],
          children: t.jsx(k, { from: [0.29, 0.28, 0], to: [0.34, 0.28, 0], radius: idx % 9 ? 0.004 : 0.01, color: "#465960" }),
        }, idx)
      ),
      t.jsx("group", {
        ref: needleRef,
        position: [0, 0.3, 0],
        children: [-1, 1].map((dir) =>
          t.jsxs("mesh", {
            position: [dir * 0.13, 0, 0],
            rotation: [0, 0, (-dir * Math.PI) / 2],
            children: [t.jsx("coneGeometry", { args: [0.055, 0.32, 4] }), t.jsx("meshStandardMaterial", { color: dir > 0 ? "#c64d42" : "#567b9e", metalness: 0.3, roughness: 0.3 })],
          }, dir)
        ),
      }),
      t.jsxs("mesh", { position: [0, 0.33, 0], children: [t.jsx("sphereGeometry", { args: [0.035, 16, 12] }), t.jsx("meshStandardMaterial", { color: "#b2a37b" })] }),
      t.jsxs("mesh", { position: [0, 0.38, 0], children: [t.jsx("cylinderGeometry", { args: [0.36, 0.36, 0.012, 64] }), t.jsx("meshPhysicalMaterial", { color: "#d4e6e8", transmission: 0.65, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false })] }),
    ],
  });
}

export const Component = MagneticCompass;
export default MagneticCompass;
