// 仿真模型与实验配置：抽动木板测量滑动摩擦力 (friction-board)
import { Fl, J1, K1, Rt } from "../../../_shared/runtime.js";

export const experimentConfig = {
  id: "friction-board",
  defaults: {
    mass: 500,
    mu: .3,
    distance: 20
  },
  camera: [4.1, 3.8, 10.5],
  target: [.4, 1.2, 0],
  model: "滑动摩擦力（二）· 固定测力计抽板",
  goal: "木盒和测力计保持不动，抽动下方木板，辨认摩擦方向由相对滑动决定",
  fields: [Rt("mass", "固定木盒与配重总质量", 200, 1e3, 100, "g"), Rt("mu", "木盒—板 μk（给定）", .15, .5, .01, ""), Rt("distance", "木板向右取样行程", 0, 40, 1, "cm")],
  presets: [{
    label: "固定测力计取样",
    values: {
      mass: 500,
      mu: .3,
      distance: 20
    }
  }, {
    label: "增加木盒配重",
    values: {
      mass: 1e3,
      mu: .3,
      distance: 20
    }
  }, {
    label: "减小接触阻力",
    values: {
      mass: 500,
      mu: .15,
      distance: 20
    }
  }, {
    label: "抽板到40cm",
    values: {
      mass: 500,
      mu: .3,
      distance: 40
    }
  }],
  steps: ["确认测力计左端固定在支座，木盒位置不变", "拖动长木板的右端环，向右抽板取样", "木板相对木盒向右运动，所以木盒受摩擦力向右，测力计向左拉", "改变质量或给定μk，比较示数；留意木盒位移为零而相对滑动不为零"],
  principle: "摩擦方向由接触面的相对滑动决定，不由物体相对地面是否运动决定。木盒固定、板向右抽动时，木盒受向右的f=μkmg和向左的T；T=f。木盒不位移不代表接触面没有耗散，相对滑行s仍产生fs的耗散。",
  limitation: K1 + "板与台面的阻力忽略，未测量抽板人的总施力；所报fs仅为木盒—木板界面的耗散，不代表所有实际阻力的总功。支座提供保持木盒静止的外力。μk为教学给定值。1m=4场景单位。",
  source: J1,
  result: e => {
    const s = Fl(e, !0);
    return {
      title: "固定测力计示数",
      value: `${s.tension.toFixed(3)} N`,
      details: ["木盒受摩擦向右、测力计拉力向左", `木盒位移 0 cm；相对滑行 ${e.distance} cm`, `仅木盒—板界面耗散 ${s.heat.toFixed(4)} J`]
    };
  },
  headers: ["木盒总质量/g", "μk", "板行程/cm", "木盒位移/cm", "测力计/N", "木盒摩擦方向", "界面耗散/J"],
  record: e => {
    const s = Fl(e, !0);
    return [e.mass, e.mu, e.distance, 0, s.tension.toFixed(4), "向右", s.heat.toFixed(5)].map(String);
  }
};
