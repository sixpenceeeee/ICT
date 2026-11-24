// 仿真模型与实验配置：从大陆架到深海：海底地形 (geo-ocean)
import { Lc, Ua, Xs, _m, ll, tn, vt } from "../../../_shared/runtime.js";

function wd(e) {
  const s = (e + 1) / 2;
  return s < .115 ? "沿岸陆地" : s < .33 ? "大陆架" : s < .64 ? "大陆坡与坡脚" : s < .88 ? "深海盆地" : s < .978 ? "海沟示意" : "深海盆地";
}
const Tm = Lc("sea");
export const experimentConfig = {
  ...Ua,
  ..._m,
  camera: [3.2, 6.55, 11.75],
  target: [0, 1.07, 0],
  id: "geo-ocean",
  model: "海底地形舱 · 水深与纵剖面",
  defaults: {
    position: 39,
    section: 10,
    water: 1
  },
  fields: [Xs("position", "从岸向海位置", 0, 100, 1, "%"), Xs("section", "剖面位置", -80, 80, 1, "%"), ll("water", "海面参照", ["隐藏", "显示"])],
  presets: [{
    label: "大陆架",
    values: {
      position: 24
    }
  }, {
    label: "大陆坡",
    values: {
      position: 45
    }
  }, {
    label: "深海盆地",
    values: {
      position: 72
    }
  }, {
    label: "海沟位置",
    values: {
      position: 94
    }
  }],
  goal: "沿岸到深海测深，比较大陆架、大陆坡、深海盆地和海沟的起伏。",
  steps: ["拖动金色探头，观察海底深度随离岸位置变化。", "移动青色剖面线，比较同一位置在不同剖面上的水深。", "隐藏海面，旋转观察后再与纵剖面图对照。"],
  principle: "水深以海面为基准。同一水深的海底点可以连成等深线，纵剖面则显示从岸向海方向的海底起伏。",
  limitation: "海底是合成地形，不对应真实测绘海域。水深为模型值，垂直比例夸大以便观察。",
  headers: ["从岸向海位置/%", "剖面位置/%", "相对海面高程/m", "模型区域"],
  result: e => {
    const s = e.position / 50 - 1,
      r = tn(Tm, s, e.section / 100);
    return {
      title: wd(s),
      value: `${Math.round(Math.abs(r))} m`,
      details: [r < 0 ? "读数为海面以下的模型水深。" : "探头落在海面以上的岸边地形。"]
    };
  },
  record: e => {
    const s = e.position / 50 - 1;
    return [String(e.position), String(e.section), String(Math.round(tn(Tm, s, e.section / 100))), wd(s)];
  },
  demonstration: vt({
    position: 1
  }, [{
    seconds: 4,
    from: {
      position: 12,
      section: 10,
      water: 1
    },
    to: {
      position: 24
    },
    caption: "从岸边出发，大陆架相对平缓，水深缓慢增加。"
  }, {
    seconds: 5,
    from: {
      position: 24,
      section: 10,
      water: 1
    },
    to: {
      position: 48
    },
    caption: "探头经过大陆坡，对照剖面上快速下切的地形。"
  }, {
    seconds: 4,
    from: {
      position: 48,
      section: 10,
      water: 1
    },
    to: {
      position: 72
    },
    caption: "进入深海盆地，水深较大，纵剖面相对平缓。"
  }, {
    seconds: 5,
    from: {
      position: 72,
      section: 10,
      water: 1
    },
    to: {
      position: 94
    },
    caption: "继续向外海移动，剖面在海沟位置再次明显下切。"
  }])
};

export { wd, Tm };
