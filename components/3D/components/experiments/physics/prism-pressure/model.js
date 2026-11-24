// 仿真模型与实验配置：均匀方柱的自重压强 (prism-pressure)
import { Ct, fn, mu } from "../../../_shared/runtime.js";

const cf = e => fn(e.density, e.area / 1e4, e.height / 100);
export const experimentConfig = {
  id: "prism-pressure",
  defaults: {
    density: 2e3,
    area: 100,
    height: 20
  },
  camera: [4.2, 3.8, 8.8],
  target: [.1, 1.85, 0],
  model: "均匀规则方柱 · 自重压强",
  goal: "改变柱体密度、高度和底面积，区别压力 F 与压强 p，并检验 p=ρgh",
  fields: [Ct("density", "均匀材料密度", 800, 4e3, 100, "kg/m³"), Ct("area", "水平底面积", 40, 160, 10, "cm²"), Ct("height", "竖直高度", 10, 30, 1, "cm")],
  presets: [{
    label: "标准方柱",
    values: {
      density: 2e3,
      area: 100,
      height: 20
    }
  }, {
    label: "底面积减半",
    values: {
      density: 2e3,
      area: 50,
      height: 20
    }
  }, {
    label: "高度减半",
    values: {
      density: 2e3,
      area: 100,
      height: 10
    }
  }, {
    label: "密度加倍",
    values: {
      density: 4e3,
      area: 100,
      height: 20
    }
  }],
  steps: ["读取底面积、高度、密度和传感台上的压力", "拖动柱体顶部改变高度，观察质量与压强同步变化", "固定密度与高度，改变底面积，比较压力与压强", "记录 F/A 和 ρgh，检验两种算法是否一致"],
  principle: "均匀竖直方柱 V=Ah、m=ρAh，水平面上压力 F=mg，平均压强 p=F/A=ρgh。同密度同高度时，底面积变大使质量与压力按相同比例增大，底压强不变。",
  limitation: "理想均匀刚性柱体，g=9.81m/s²，无额外载荷；面积是与水平面完整接触的底面积。改变几何代表换用对应尺寸样品，质量由密度和体积重算。仪表显示理论值，不模拟接触应力不均、形变或传感器误差。1m=10场景单位。",
  source: mu,
  result: e => {
    const s = cf(e);
    return {
      title: "柱体底面平均压强",
      value: `${s.pressure.toFixed(1)} Pa`,
      details: [`体积 ${(s.volume * 1e6).toFixed(0)} cm³ · 质量 ${s.mass.toFixed(3)} kg`, `压力 ${s.force.toFixed(3)} N · 面积 ${e.area} cm²`, `ρgh = ${s.pressure.toFixed(1)} Pa`]
    };
  },
  headers: ["密度/(kg/m³)", "面积/cm²", "高度/cm", "体积/cm³", "质量/kg", "压力/N", "平均压强/Pa"],
  record: e => {
    const s = cf(e);
    return [e.density, e.area, e.height, (s.volume * 1e6).toFixed(1), s.mass.toFixed(4), s.force.toFixed(4), s.pressure.toFixed(2)].map(String);
  }
};

export { cf };
