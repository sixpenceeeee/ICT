// 仿真模型与实验配置：探究凸透镜成像的规律 (lens)
import { Fi, vu } from "../../../_shared/runtime.js";

export const experimentConfig = {
  id: "lens",
  defaults: {
    object: 30,
    screen: 30,
    focal: 15
  },
  camera: [-4.5, 3.2, 10.5],
  target: [0, 1.65, 0],
  model: "凸透镜 · 近轴薄透镜模型",
  goal: "移动蜡烛和光屏，观察五种物距下的成像规律",
  fields: [{
    key: "object",
    label: "物距 u",
    min: 5,
    max: 60,
    step: 1,
    unit: "cm"
  }, {
    key: "screen",
    label: "光屏到透镜",
    min: 5,
    max: 60,
    step: 1,
    unit: "cm"
  }, {
    key: "focal",
    label: "焦距 f",
    min: 8,
    max: 15,
    step: 1,
    unit: "cm"
  }],
  presets: [{
    label: "u > 2f",
    values: {
      object: 30,
      focal: 10,
      screen: 15
    }
  }, {
    label: "u = 2f",
    values: {
      object: 20,
      focal: 10,
      screen: 20
    }
  }, {
    label: "f < u < 2f",
    values: {
      object: 15,
      focal: 10,
      screen: 30
    }
  }, {
    label: "u = f",
    values: {
      object: 10,
      focal: 10,
      screen: 30
    }
  }, {
    label: "u < f",
    values: {
      object: 7,
      focal: 10,
      screen: 20
    }
  }],
  steps: ["透镜固定在 60 cm 刻度；物距、屏距均从透镜量起", "拖动蜡烛改变物距，再移动光屏寻找清晰像", "依次试验五种物距，记录像的正倒、大小与虚实", "打开辅助线，观察折射光线及虚像的反向延长线"],
  principle: "1/f = 1/u + 1/v，放大率 m = −v/u。u>f 时可形成倒立实像；u<f 时形成正立放大虚像，光屏不能承接；u=f 时出射光平行。",
  limitation: "使用近轴薄透镜模型，不模拟像差、衍射或真实光能分布。光屏模糊是离焦示意；清晰容差为 0.3 cm。屏幕行程 5–60 cm，超出范围的像以数值说明。",
  source: "https://openstax.org/books/physics/pages/16-3-lenses",
  result: e => {
    const s = Fi(e.object / 100, e.focal / 100),
      r = vu(e.object / 100, e.focal / 100, e.screen / 100);
    return {
      title: "成像观察",
      value: s.description,
      details: [s.imageDistance === null ? "像距趋于无穷大" : `理论像距 v = ${(s.imageDistance * 100).toFixed(1)} cm`, s.kind === "real" ? s.imageDistance > .6 ? "实像超出光屏行程" : r.focused ? "光屏上成清晰像" : `移动光屏调焦 · 距清晰位置 ${(r.error * 100).toFixed(1)} cm` : "光屏上不能承接清晰像"]
    };
  },
  headers: ["物距/cm", "焦距/cm", "光屏/cm", "理论像距/cm", "放大率", "像的性质", "光屏"],
  record: e => {
    const s = Fi(e.object / 100, e.focal / 100),
      r = vu(e.object / 100, e.focal / 100, e.screen / 100);
    return [String(e.object), String(e.focal), String(e.screen), s.imageDistance === null ? "无穷大" : (s.imageDistance * 100).toFixed(1), s.magnification === null ? "—" : s.magnification.toFixed(2), s.description, r.focused ? "清晰" : s.kind === "real" ? "离焦" : "不能承接"];
  }
};
