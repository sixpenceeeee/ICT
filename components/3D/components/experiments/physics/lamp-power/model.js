// 仿真模型与实验配置：测量灯泡的电功率 (lamp-power)
import { $h, T0, _l, da } from "../../../_shared/runtime.js";

const ao = e => $h(e.voltage, e.rheostat, !!e.closed);
export const experimentConfig = _l({
  id: "lamp-power",
  defaults: {
    voltage: 3,
    rheostat: 20,
    closed: 0
  },
  camera: [3.3, 4.7, 10.5],
  target: [-.25, 1.15, 0],
  model: "灯泡电功率 · 伏安测量",
  goal: "调节滑动变阻器，读取灯泡电压和电流，计算 P=UI",
  fields: [da("voltage", "电源电压", 1, 3, .1, "V"), da("rheostat", "变阻器接入电阻", 0, 20, .5, "Ω"), T0("closed", "开关", ["断开", "闭合"])],
  presets: [{
    label: "接线检查",
    values: {
      voltage: 3,
      rheostat: 20,
      closed: 0
    }
  }, {
    label: "低于额定",
    values: {
      voltage: 2,
      rheostat: 0,
      closed: 1
    }
  }, {
    label: "额定工作",
    values: {
      voltage: 2.5,
      rheostat: 0,
      closed: 1
    }
  }, {
    label: "高于额定",
    values: {
      voltage: 3,
      rheostat: 0,
      closed: 1
    }
  }],
  steps: ["开关断开、变阻器接入最大值；电流表串联，电压表并联在灯泡两端", "点击开关闭合，拖动滑片逐渐减少接入电阻", "记录电压表与电流表读数，计算灯泡 P=UI", "比较低于、等于、高于额定电压三种状态，观察亮度与热态电阻"],
  principle: "电压表测灯泡两端电压 U，电流表测灯泡电流 I，电功率 P=UI。变阻器与灯泡串联分压。灯丝温度升高时电阻增大，所以不能用一个固定 R 推算所有电压下的电流。",
  limitation: "教学示例灯泡，标称 2.5 V、0.3 A，在 2700 K 标定为 0.75 W。R∝T^1.2 与辐射/线性散热的热平衡用于定性呈现非欧姆关系，不是特定商品灯泡的测量曲线。理想仪表、静态热平衡；亮度为示意，不模拟烧毁和热惯性。",
  source: "https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy",
  result: e => ({
    title: "灯泡电功率",
    value: `${ao(e).power.toFixed(3)} W`,
    details: [`灯泡 U = ${ao(e).voltage.toFixed(3)} V · I = ${ao(e).current.toFixed(3)} A`, `热态电阻 ${ao(e).resistance.toFixed(2)} Ω`, e.closed ? ao(e).voltage < 2.49 ? "低于额定电压" : ao(e).voltage > 2.51 ? "高于额定电压" : "额定工作状态" : "断电"]
  }),
  observations: [{
    label: "灯泡电压/V",
    read: e => ao(e).voltage.toFixed(4)
  }, {
    label: "电流/A",
    read: e => ao(e).current.toFixed(4)
  }, {
    label: "灯泡功率/W",
    read: e => ao(e).power.toFixed(4)
  }, {
    label: "热态电阻/Ω",
    read: e => ao(e).resistance.toFixed(4)
  }]
});

export { ao };
