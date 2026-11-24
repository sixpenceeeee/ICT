// 仿真模型与实验配置：探究液体压强与哪些因素有关 (pressure)
import { ft, io, kc, lo } from "../../../_shared/runtime.js";

export const experimentConfig = lo({
  id: "pressure",
  defaults: {
    depth: 20,
    density: 1e3,
    orientation: 0
  },
  camera: [4.2, 4.1, 8.6],
  target: [-.4, 1.9, 0],
  model: "液体压强 · 深度与密度",
  goal: "移动探头，比较不同深度、密度和探头方向的读数",
  fields: [ft("depth", "探头距液面深度", 0, 40, 1, "cm"), ft("density", "液体密度", 800, 1300, 50, "kg/m³"), {
    ...ft("orientation", "探头朝向", 0, 270, 90, "°"),
    options: [0, 90, 180, 270].map(e => ({
      value: e,
      label: `${e}°`
    }))
  }],
  presets: [{
    label: "水中 10 cm",
    values: {
      depth: 10,
      density: 1e3,
      orientation: 0
    }
  }, {
    label: "水中 30 cm",
    values: {
      depth: 30,
      density: 1e3,
      orientation: 0
    }
  }, {
    label: "盐水 30 cm",
    values: {
      depth: 30,
      density: 1200,
      orientation: 0
    }
  }, {
    label: "同深度转向",
    values: {
      depth: 20,
      density: 1e3,
      orientation: 90
    }
  }],
  steps: ["将探头移至液面，检查液体表压为零", "拖动探头向下移动，比较不同深度读数", "固定深度，改变密度，再转动探头", "记录三组以上数据，比较 p/(ρh)"],
  principle: "静止液体的表压 p=ρgh，深度从自由液面竖直向下量起。同一深度、同种液体中，各方向压强相等；绝对压强还要加大气压。",
  limitation: "理想静止、不可压缩液体，g=9.81 m/s²；仪表显示表压，不含大气压。探头按膜片中心深度采样；管路仅示意连接，不模拟气体压缩、动态响应或毛细现象。",
  source: io("11-4-variation-of-pressure-with-depth-in-a-fluid"),
  result: e => ({
    title: "探头处液体表压",
    value: `${(kc(e.density, e.depth / 100) / 1e3).toFixed(3)} kPa`,
    details: [`深度 ${e.depth} cm · 密度 ${e.density} kg/m³`, "同深度转动探头，读数保持不变"]
  }),
  observations: [{
    label: "液体表压/Pa",
    read: e => kc(e.density, e.depth / 100).toFixed(2)
  }]
});
