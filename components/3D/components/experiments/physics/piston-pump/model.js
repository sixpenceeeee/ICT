// 仿真模型与实验配置：活塞式抽水机 (piston-pump)
const Pf = .006;
const kf = .04;
function gg(e, s, r, o, a = r * o) {
  const n = r * o,
    i = Math.max(0, Math.min(a, n)),
    l = i >= n - 1e-10,
    c = l ? r : i / o,
    d = Math.min(r, Math.floor(c)),
    u = l ? 0 : c - d,
    h = Math.PI * e ** 2 / 4,
    m = s * (1 - Math.cos(2 * Math.PI * u)) / 2,
    f = l ? 0 : s * Math.PI / o * Math.sin(2 * Math.PI * u),
    x = l || Math.abs(f) < 1e-10,
    p = !x && f > 0,
    g = !x && f < 0,
    b = u <= .5 ? m : s,
    v = h * (d * s + b);
  return {
    duration: n,
    time: i,
    area: h,
    lift: m,
    velocity: f,
    completed: d,
    phase: u,
    volume: v,
    perCycle: h * s,
    sourceVolume: Pf - v,
    receiverVolume: v,
    sourceLevel: (Pf - v) / kf,
    receiverLevel: v / kf,
    inletOpen: p,
    pistonOpen: g,
    outflow: p ? h * f : 0,
    ended: l,
    stage: l ? "已完成" : x ? "换向停点" : p ? "上提 · 吸水与排水" : "下压 · 水通过活塞阀"
  };
}
const jg = (e, s) => gg(e.diameter / 100, e.stroke / 100, e.cycles, e.period, s);
const If = (e, s) => {
  const r = jg(e, s);
  return {
    title: "累计理想排水量",
    value: `${(r.volume * 1e6).toFixed(1)} mL`,
    details: [r.stage, `单次上提排量 ${(r.perCycle * 1e6).toFixed(1)} mL`, `底阀${r.inletOpen ? "开启" : "关闭"} · 活塞阀${r.pistonOpen ? "开启" : "关闭"}`, `储水 ${(r.sourceVolume * 1e3).toFixed(3)} L · 接水 ${(r.receiverVolume * 1e3).toFixed(3)} L`]
  };
};
const Ef = (e, s) => {
  const r = jg(e, s);
  return [String(e.diameter), String(e.stroke), String(e.cycles), String(e.period), (r.volume * 1e6).toFixed(1), (r.sourceVolume * 1e3).toFixed(3), (r.receiverVolume * 1e3).toFixed(3), r.stage];
};
export const experimentConfig = {
  id: "piston-pump",
  defaults: {
    diameter: 6,
    stroke: 10,
    cycles: 2,
    period: 4
  },
  camera: [7.8, 5.4, 11.5],
  target: [.2, 3.1, 0],
  model: "已灌水活塞式抽水机 · 单作用理想排量",
  goal: "提压活塞，观察两只单向阀如何交替工作，比较缸径、行程与排水量",
  fields: [{
    key: "diameter",
    label: "泵筒内径",
    min: 4,
    max: 8,
    step: 1,
    unit: "cm"
  }, {
    key: "stroke",
    label: "活塞行程",
    min: 5,
    max: 12,
    step: 1,
    unit: "cm"
  }, {
    key: "cycles",
    label: "完整提压次数",
    min: 1,
    max: 3,
    step: 1,
    unit: "次"
  }, {
    key: "period",
    label: "每次提压用时",
    min: 2,
    max: 6,
    step: 1,
    unit: "s"
  }],
  presets: [{
    label: "一次提压",
    values: {
      diameter: 6,
      stroke: 10,
      cycles: 1,
      period: 4
    }
  }, {
    label: "标准两次",
    values: {
      diameter: 6,
      stroke: 10,
      cycles: 2,
      period: 4
    }
  }, {
    label: "短行程比较",
    values: {
      diameter: 6,
      stroke: 5,
      cycles: 2,
      period: 4
    }
  }, {
    label: "大缸径",
    values: {
      diameter: 8,
      stroke: 10,
      cycles: 2,
      period: 4
    }
  }],
  steps: ["泵筒和进水管已灌满水，储水槽为 6 L；先选定内径、行程和次数", "点击手柄或提压按钮，观察上提时底阀打开、活塞阀关闭，水流入并排出", "观察下压时底阀关闭、活塞阀打开，筒内水转到活塞上方", "完成后记录排量，仅改变一个参数重做；比较排量与缸径平方、行程和次数的关系"],
  principle: "大气压推动储水经进水管进入上提活塞下方；活塞上方的水同时从侧口排出。下压时底阀阻止回流，水经活塞阀转到上方。在已灌水、无泄漏且忽略细活塞杆排量时，每次排量 V=πd²s/4，n 次排量为 nV。",
  limitation: "透明剖视教学装置；从已灌水状态开始，不模拟首次排气和灌泵。6 L 为两槽中的初始水量，泵筒与吸水管已有定量存水。忽略活塞杆和阀片体积、阀门延迟、管阻、惯性及水在溢流口和空中的暂存；细水流只标示排水阶段。规定平滑往复行程，换向停点两阀关闭；储水减少与接水增加同源，未模拟真实流场或手柄用力。",
  source: "https://www.fao.org/4/ah810e/AH810E06.htm",
  result: e => If(e),
  headers: ["泵筒内径/cm", "行程/cm", "完整次数", "单次用时/s", "累计排量/mL", "储水/L", "接水/L", "阶段"],
  record: e => Ef(e),
  simulation: {
    duration: e => e.cycles * e.period,
    label: "开始提压",
    result: (e, s) => If(e, s),
    record: (e, s) => Ef(e, s)
  }
};

export { Pf, kf, gg, jg, If, Ef };
