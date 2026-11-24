// 仿真模型与实验配置：水循环与地下水 (geo-groundwater)
import { C0, P0, Qu, S1, k0, vt } from "../../../_shared/runtime.js";

function ip(e, s) {
  const r = Qu(e / 100),
    o = r * (s === 0 ? .7 : .27);
  return {
    rain: r,
    recharge: o,
    runoff: r - o
  };
}
const Jm = ["较易入渗", "较难入渗"];
export const experimentConfig = {
  ...k0,
  id: "geo-groundwater",
  model: "流域剖面台 · 降雨、下渗与地下水补给",
  camera: [2.06, 5.61, 12.26],
  target: [.08, 1.52, 0],
  defaults: {
    progress: 70,
    soil: 0,
    section: 1
  },
  fields: [C0("progress", "降雨进程", 0, 100, 2, "%"), P0("soil", "地表入渗条件", Jm), P0("section", "含水层显示", ["隐藏", "显示"])],
  presets: [{
    label: "降雨前",
    values: {
      progress: 0
    }
  }, {
    label: "易入渗对照",
    values: {
      progress: 90,
      soil: 0
    }
  }, {
    label: "难入渗对照",
    values: {
      progress: 90,
      soil: 1
    }
  }],
  goal: "追踪降雨分成地表径流和地下补给的路径，在相同降雨进程下比较入渗条件。",
  steps: ["调整降雨进程，观察坡面径流汇入河道。", "打开含水层显示，跟踪入渗和地下水的流向。", "保持降雨进程相同，比较两种入渗条件的地下水位。"],
  principle: "降水可形成径流或入渗，一部分入渗水继续补给饱和带。地下水沿水头降低的方向缓慢移动，在得水河段可补给河流。",
  limitation: "地表水量分配与地下水位曲线为定性教学模型。模拟不含蒸发、抽水或复杂含水层，演示进度不能换算为实际时间。",
  headers: ["降雨进程", "地表条件", "水位变化"],
  result: e => {
    const s = ip(e.progress, e.soil);
    return {
      title: "流域水循环 · 同一降雨条件",
      value: s.rain === 0 ? "降雨前 · 有初始地下水" : e.soil === 0 ? "补给相对较多" : "地表径流相对较多",
      details: [s.rain === 0 ? "河道仍可受到已有地下水补给。" : e.soil === 0 ? "较易入渗，蓝色水位线在坡地一侧上升较明显。" : "较难入渗，更多示意水量沿地表汇入河道。", "这是同一进程下的定性对照。"]
    };
  },
  record: e => [S1(e.progress), Jm[e.soil], e.progress === 0 ? "初始水位" : e.soil === 0 ? "补给相对较多" : "水位抬升相对较小"],
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 7,
    from: {
      progress: 0,
      soil: 0,
      section: 1
    },
    to: {
      progress: 58
    },
    caption: "降雨后，一部分水沿坡面流入河道，另一部分向下渗入。"
  }, {
    seconds: 6,
    from: {
      progress: 58,
      soil: 0,
      section: 1
    },
    to: {
      progress: 92
    },
    caption: "较易入渗时，坡地侧地下水位上升，地下水继续向河道移动。"
  }, {
    seconds: 5,
    from: {
      progress: 92,
      soil: 1,
      section: 1
    },
    to: {},
    caption: "保持相同降雨进程，切换为较难入渗。对比水位和地表径流。"
  }])
};

export { ip, Jm };
