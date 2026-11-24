// 仿真模型与实验配置：探究平面镜成像的特点 (mirror)
import { ft, io, lo } from "../../../_shared/runtime.js";

function sS(e, s) {
  return {
    imageDistance: e,
    imageHeight: s,
    separation: 2 * e
  };
}
export const experimentConfig = lo({
  id: "mirror",
  environment: "optical",
  defaults: {
    distance: 30,
    height: 20
  },
  camera: [-5, 4.3, 8],
  target: [-.3, 1.65, 0],
  model: "平面镜 · 几何成像",
  goal: "改变物距与物高，比较物与像的位置、大小和正倒",
  fields: [ft("distance", "物距", 10, 60, 1, "cm"), ft("height", "物高", 10, 25, 1, "cm")],
  presets: [{
    label: "靠近镜面",
    values: {
      distance: 15,
      height: 20
    }
  }, {
    label: "远离镜面",
    values: {
      distance: 50,
      height: 20
    }
  }, {
    label: "改变物高",
    values: {
      distance: 30,
      height: 10
    }
  }],
  steps: ["观察镜前红色物体和镜后蓝色虚像", "拖动物体或输入物距，比较两侧距离", "只改变物高，观察像高是否随之变化", "记录至少三组，检查像距与物距、像高与物高"],
  principle: "平面镜成正立、等大的虚像，像与物关于镜面对称。像距等于物距，反射光线的反向延长线相交于虚像。",
  limitation: "镜面使用半透明示意以同时看见镜后虚像，不是真实透明镜子；蓝色虚像是非实体的几何构造。光线仅取物顶两个观察方向，未模拟完整视野和光强。尺上 60 cm 为镜面位置。",
  source: io("25-7-image-formation-by-mirrors"),
  result: e => ({
    title: "物像关系",
    value: "正立等大虚像",
    details: [`像距 ${e.distance} cm · 像高 ${e.height} cm`, `物像间距 ${sS(e.distance, e.height).separation} cm`]
  }),
  observations: [{
    label: "像距/cm",
    read: e => String(e.distance)
  }, {
    label: "像高/cm",
    read: e => String(e.height)
  }, {
    label: "物像间距/cm",
    read: e => String(2 * e.distance)
  }, {
    label: "性质",
    read: () => "正立等大虚像"
  }]
});

export { sS };
