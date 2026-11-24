// 仿真模型与实验配置：测量滑动摩擦力 (friction-measure)
import { Fl, J1, K1, Rt } from "../../../_shared/runtime.js";

export const experimentConfig = {
  id: "friction-measure",
  defaults: {
    mass: 500,
    mu: .3,
    distance: 20
  },
  camera: [4.4, 3.9, 10.2],
  target: [.3, 1.3, 0],
  model: "滑动摩擦力 · 水平匀速牵引",
  goal: "保持水平匀速牵引，由二力平衡读出木盒受到的滑动摩擦力",
  fields: [Rt("mass", "木盒与配重总质量", 200, 1e3, 100, "g"), Rt("mu", "滑动摩擦系数（给定）", .15, .5, .01, ""), Rt("distance", "向右牵引取样行程", 0, 40, 1, "cm")],
  presets: [{
    label: "基准牵引",
    values: {
      mass: 500,
      mu: .3,
      distance: 20
    }
  }, {
    label: "总质量加倍",
    values: {
      mass: 1e3,
      mu: .3,
      distance: 20
    }
  }, {
    label: "较小摩擦系数",
    values: {
      mass: 500,
      mu: .15,
      distance: 20
    }
  }, {
    label: "行程加倍",
    values: {
      mass: 500,
      mu: .3,
      distance: 40
    }
  }],
  steps: ["确认木盒200g及所加配重，总质量由两者相加", "拖动木盒或红色牵引滑座，沿水平方向向右取样", "读测力计；木盒匀速时右拉力等于左摩擦力", "分别改变质量、给定摩擦系数或行程，比较力与接触面耗散"],
  principle: "水平牵引时N=mg，滑动摩擦力f=μkN。匀速阶段合力为零，所以测力计示数T=f。摩擦力与相对滑动方向相反；滑行距离s内接触耗散为fs，不能把距离增加解释成摩擦力增大。",
  limitation: K1 + "木盒外形及配重只用于辨认，质量独立给定，不从空心木盒体积推算密度。μk为教学给定值，不是具体材料实测数据。1m=4场景单位。",
  source: J1,
  result: e => {
    const s = Fl(e);
    return {
      title: "匀速牵引测得的摩擦力",
      value: `${s.friction.toFixed(3)} N`,
      details: [`拉力向右、摩擦力向左；N=${s.normal.toFixed(3)} N`, `取样行程 ${e.distance} cm；接触耗散 ${s.heat.toFixed(4)} J`, "相同质量与μk下，行程改变不改变该模型的读数"]
    };
  },
  headers: ["总质量/g", "μk", "行程/cm", "法向力/N", "牵引力/N", "摩擦力大小/N", "耗散/J"],
  record: e => {
    const s = Fl(e);
    return [e.mass, e.mu, e.distance, s.normal.toFixed(4), s.tension.toFixed(4), s.friction.toFixed(4), s.heat.toFixed(5)].map(String);
  }
};
