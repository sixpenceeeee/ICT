/**
 * lab-kit.js — 手写器材组件共用的 Three.js 几何与材质原语
 *
 * 只依赖 `runtime.js` 导出的 React 绑定（`j`）与 React Three Fiber 内建元素，
 * 不引用任何压缩符号；新增器材的 component.js 统一从这里取原语，保证
 * 材质口径（钢、黄铜、玻璃、木、橡胶、陶瓷……）在 80 个手写组件间一致。
 */
import { j } from "./runtime.js";

/** 材质预设：数值为 PBR 参数，`physical: true` 的走 meshPhysicalMaterial（玻璃类） */
export const MAT = {
  steel: { color: "#c9d0d8", metalness: 0.92, roughness: 0.26 },
  chrome: { color: "#e8eef4", metalness: 1.0, roughness: 0.12 },
  iron: { color: "#6e747c", metalness: 0.85, roughness: 0.42 },
  darkIron: { color: "#3b4046", metalness: 0.8, roughness: 0.5 },
  castIron: { color: "#4a4f55", metalness: 0.6, roughness: 0.62 },
  brass: { color: "#d6b25e", metalness: 0.9, roughness: 0.28 },
  copper: { color: "#c87a4a", metalness: 0.9, roughness: 0.3 },
  aluminum: { color: "#d9dde2", metalness: 0.95, roughness: 0.34 },
  zinc: { color: "#b9c0c7", metalness: 0.8, roughness: 0.42 },
  wood: { color: "#a9784b", metalness: 0.05, roughness: 0.78 },
  darkWood: { color: "#6b4a2f", metalness: 0.04, roughness: 0.82 },
  cork: { color: "#c8a06a", metalness: 0.02, roughness: 0.9 },
  rubber: { color: "#24272b", metalness: 0.05, roughness: 0.92 },
  ceramic: { color: "#f2f1ec", metalness: 0.02, roughness: 0.55 },
  porcelain: { color: "#fbfaf6", metalness: 0.0, roughness: 0.4 },
  plastic: { color: "#cfd6dd", metalness: 0.02, roughness: 0.6 },
  ivory: { color: "#efe6d2", metalness: 0.02, roughness: 0.5 },
  bakelite: { color: "#2f3134", metalness: 0.08, roughness: 0.55 },
  black: { color: "#1b1d20", metalness: 0.2, roughness: 0.55 },
  white: { color: "#f5f6f7", metalness: 0.02, roughness: 0.6 },
  red: { color: "#d23b34", metalness: 0.15, roughness: 0.45 },
  deepRed: { color: "#9e2a24", metalness: 0.1, roughness: 0.5 },
  blue: { color: "#2f6fb5", metalness: 0.15, roughness: 0.45 },
  green: { color: "#3f8f5a", metalness: 0.1, roughness: 0.5 },
  yellow: { color: "#e0b93c", metalness: 0.1, roughness: 0.5 },
  orange: { color: "#e07a2c", metalness: 0.1, roughness: 0.5 },
  wax: { color: "#f0e6d2", metalness: 0.0, roughness: 0.7 },
  sand: { color: "#d8c9a0", metalness: 0.0, roughness: 0.95 },
  soil: { color: "#7c5c3e", metalness: 0.0, roughness: 0.95 },
  leaf: { color: "#4f8f3f", metalness: 0.0, roughness: 0.8 },
  water: { color: "#7cc6e8", metalness: 0.0, roughness: 0.18, transparent: true, opacity: 0.72 },
  mercury: { color: "#b8bec4", metalness: 1.0, roughness: 0.06 },
  magma: { color: "#ff7a24", emissive: "#ff3d00", emissiveIntensity: 1.3, roughness: 0.55 },
  bulbOn: { color: "#ffe9a8", emissive: "#ffd66b", emissiveIntensity: 1.6, roughness: 0.3 },
  glass: {
    physical: true,
    color: "#d9eff9",
    metalness: 0.0,
    roughness: 0.04,
    transmission: 0.93,
    thickness: 0.28,
    ior: 1.5,
    clearcoat: 1,
    attenuationColor: "#8fd3ee",
    attenuationDistance: 4,
  },
  frostedGlass: {
    physical: true,
    color: "#e8f4f8",
    metalness: 0.0,
    roughness: 0.42,
    transmission: 0.6,
    thickness: 0.4,
    ior: 1.45,
  },
  film: { color: "#2b3a4a", metalness: 0.1, roughness: 0.25, transparent: true, opacity: 0.55 },
  // 轻薄透明件（烧杯壁、盐桥、棱镜）：不用 transmission，暗场里也不会发黑
  clear: { color: "#d4ecf7", metalness: 0.0, roughness: 0.1, transparent: true, opacity: 0.3 },
};

/** 生成材质元素：`kind` 取 MAT 的键，`extra` 覆盖任意 PBR 参数 */
export function mat(kind = "steel", extra = {}) {
  const { physical, ...base } = MAT[kind] || MAT.steel;
  const props = { ...base, ...extra };
  return j.createElement(physical ? "meshPhysicalMaterial" : "meshStandardMaterial", props);
}

function part(geometry, args, opts = {}) {
  const { at = [0, 0, 0], rot = [0, 0, 0], scl, kind = "steel", color, opacity, material, key, ...rest } = opts;
  const overrides = {};
  if (color) overrides.color = color;
  if (opacity !== undefined) {
    overrides.transparent = true;
    overrides.opacity = opacity;
  }
  return j.createElement(
    "mesh",
    { key, position: at, rotation: rot, scale: scl, castShadow: true, receiveShadow: true, ...rest },
    j.createElement(geometry, { args }),
    material || mat(kind, overrides)
  );
}

/**
 * 几何原语。数组参数与 Three.js 构造函数一致：
 *   box([x,y,z])            cyl([rTop,rBottom,h,seg,heightSeg,openEnded])
 *   sph([r,wSeg,hSeg,...])  tor([r,tube,radSeg,tubSeg,arc])
 *   cone([r,h,seg])         plane([w,h])      disc([r,seg])      cap([r,len,capSeg,radSeg])
 */
export const P = {
  box: (size, o) => part("boxGeometry", size, o),
  cyl: (args, o) => part("cylinderGeometry", args, o),
  sph: (args, o) => part("sphereGeometry", args, o),
  tor: (args, o) => part("torusGeometry", args, o),
  cone: (args, o) => part("coneGeometry", args, o),
  plane: (args, o) => part("planeGeometry", args, o),
  disc: (args, o) => part("circleGeometry", args, o),
  cap: (args, o) => part("capsuleGeometry", args, o),
};

/** 组节点快捷方式：grp({ position, rotation, scale }, child, child, ...) */
export function grp(props, ...children) {
  return j.createElement("group", props, ...children);
}

/** 均匀排布的角度辅助：把 [0,1] 映射到 [from,to] */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
