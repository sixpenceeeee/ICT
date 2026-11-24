// 仿真模型与实验配置：力的作用是相互的 (action-reaction)
import { Rt } from "../../../_shared/runtime.js";

function hu(e, s) {
  return {
    onA: e,
    onB: -e,
    leftClamp: -e,
    rightClamp: e,
    readingA: e,
    readingB: e,
    ratioA: e / 10,
    ratioB: e / s
  };
}
export const experimentConfig = {
  id: "action-reaction",
  defaults: {
    tension: 4,
    rangeB: 10,
    position: 0
  },
  camera: [3.6, 3.1, 8.2],
  target: [.4, 1.6, 0],
  model: "相互作用力 · 两只测力计对拉",
  goal: "比较相连测力计的读数与方向，区分相互作用力和平衡力",
  fields: [Rt("tension", "两端保持拉伸的张力", 0, 10, .1, "N"), {
    ...Rt("rangeB", "B 测力计量程", 10, 20, 10, "N"),
    options: [{
      value: 10,
      label: "0–10 N"
    }, {
      value: 20,
      label: "0–20 N"
    }]
  }, Rt("position", "共同连接位置", -15, 15, 1, "cm")],
  presets: [{
    label: "两表4N",
    values: {
      tension: 4,
      rangeB: 10,
      position: 0
    }
  }, {
    label: "B量程增大",
    values: {
      tension: 4,
      rangeB: 20,
      position: 0
    }
  }, {
    label: "张力增至8N",
    values: {
      tension: 8,
      rangeB: 20,
      position: 0
    }
  }, {
    label: "位置改变、力不变",
    values: {
      tension: 4,
      rangeB: 10,
      position: 15
    }
  }],
  steps: ["确认A、B的挂环直接相扣，两外端由夹持器保持", "改变张力，比较A和B的实际数字读数", "切换B量程，观察刻度比例改变而同一张力读数不变", "拖动共同连接位置；分别指出作用在A上的右向力和B上的左向力"],
  principle: "A、B挂环直接接触，B对A的右向拉力与A对B的左向拉力是作用于不同器材的相互作用力，大小相等、方向相反。每只表还受外端夹持力，它与该表内端受力组成同一器材上的平衡力；不能把两只表的力相加成单表读数。",
  limitation: "准静态水平对拉，忽略测力计质量、挂环摩擦及外部挂点位移；只绘内部弹簧与读数示意，不以相同外壳长度声称不同量程有相同弹性系数。没有模拟突然释放、弹开小车或弹簧动力学。0N表示挂环接触但无张力；两端夹持器支撑器材。",
  source: "https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law",
  result: e => {
    const s = hu(e.tension, e.rangeB);
    return {
      title: "A、B 两表读数相同",
      value: `${s.readingA.toFixed(2)} N`,
      details: [`A内端受力向右 ${s.onA.toFixed(2)} N；B内端向左 ${(-s.onB).toFixed(2)} N`, `A量程10N；B量程${e.rangeB}N，量程不改变张力`, "这两个力作用于不同器材，不能在单个器材上直接抵消"]
    };
  },
  headers: ["张力/N", "B量程/N", "连接位置/cm", "A读数/N", "B读数/N", "A内端向右为正/N", "B内端向右为正/N"],
  record: e => {
    const s = hu(e.tension, e.rangeB);
    return [e.tension, e.rangeB, e.position, s.readingA, s.readingB, s.onA, s.onB].map(String);
  }
};

export { hu };
