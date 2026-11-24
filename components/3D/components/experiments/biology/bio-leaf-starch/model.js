// 仿真模型与实验配置：绿叶在光下制造有机物 (bio-leaf-starch)
import { En } from "../../../_shared/runtime.js";

const Ej = ["遮光与照光", "热水处理", "酒精水浴脱色", "清水漂洗", "滴加碘液检验"];
function mi(e, s = 10) {
  const r = Math.max(0, Math.min(1, s / 10)),
    o = Math.min(4, Math.floor(r * 5)),
    a = r >= .9 && e.iodine === 1,
    n = r >= .6 && e.alcohol === 1,
    i = e.dark === 1,
    l = i ? e.light === 1 ? "有淀粉" : "未检出淀粉" : "原有淀粉未排除",
    c = i ? "未检出淀粉" : "原有淀粉未排除",
    d = o === 2 && e.alcohol !== 1 ? "跳过酒精脱色（对照）" : o === 4 && e.iodine !== 1 ? "不加碘液（对照）" : Ej[o];
  let u = d;
  return r === 1 && (u = a ? i ? n ? e.light === 1 ? "见光区蓝黑，遮光区黄褐" : "两区均不呈蓝黑色" : "绿色背景干扰，需先充分脱色" : "未充分暗处理，结论不确定" : "未加碘液，不能作颜色检验"), {
    progress: r,
    stage: o,
    stageLabel: d,
    tested: a,
    decolored: n,
    known: i,
    exposed: l,
    covered: c,
    positive: a && i && e.light === 1,
    value: u,
    details: [a ? `原未遮光区：${l}；原遮光区：${c}` : "尚未完成碘液检验，需在流程末端比较两区显色。", i ? "已设定充分暗处理，以排除原有淀粉干扰。" : "未排除原有淀粉；不能由显色推断本次新产生的淀粉。", "其余条件：绿色健康叶片，水分及 CO₂ 供应适宜；同一片叶两面遮光。", "10 s 为流程呈现时间；不计算真实光合速率、淀粉含量或处理时长。"]
  };
}
const ym = (e, s = 10) => {
  const r = mi(e, s);
  return {
    title: "同一叶片的两区对照",
    value: r.value,
    details: r.details
  };
};
const Mm = (e, s = 10) => {
  const r = mi(e, s);
  return [e.dark ? "已充分暗处理" : "未充分暗处理", e.light ? "充分照光" : "未照光", String(e.cover), e.alcohol ? "酒精水浴脱色" : "未脱色", e.iodine ? "加入碘液" : "未加碘液", String(Math.round(r.progress * 100)), r.exposed, r.covered, r.value];
};
export const experimentConfig = {
  id: "bio-leaf-starch",
  defaults: {
    dark: 1,
    light: 1,
    cover: 40,
    alcohol: 1,
    iodine: 1
  },
  fields: [En("dark", "已充分暗处理"), En("light", "随后充分照光"), {
    key: "cover",
    label: "两面遮光带宽度",
    min: 20,
    max: 60,
    step: 10,
    unit: "%（叶长）"
  }, En("alcohol", "酒精水浴充分脱色"), En("iodine", "滴加碘液")],
  camera: [4.5, 6.5, 12.2],
  target: [0, 2.1, 0],
  guideInitiallyExpanded: !1,
  model: "绿叶淀粉检验 · 遮光与见光对照",
  goal: "比较同一片叶的原遮光区与见光区，观察暗处理、脱色和碘液各自的作用",
  steps: ["将健康绿叶植物充分暗处理，排除原有淀粉；用不透光纸从两面遮住同一叶片中部", "在其余适宜条件下充分照光，再摘取实验叶并去掉遮光纸", "叶片经热水处理后，放入酒精中隔水加热脱色；本场景使用电热水浴", "用清水漂洗、放在白色培养皿中，滴加碘液，比较两区颜色"],
  principle: "淀粉遇碘液呈蓝黑色。充分暗处理后，在水分和CO₂等条件适宜的同一绿叶上，见光部分可形成淀粉，遮光部分不呈相同显色；该对照支持光是绿叶形成淀粉的必要条件。酒精用于去除叶绿素以便观察，碘液检验淀粉而非直接检验葡萄糖。",
  limitation: "10秒为压缩流程，不是真实照光、加热、脱色或显色时长；不同阶段按可见性缩放叶片，不表示真实大小改变。充分暗处理与充分照光均为给定条件；不预测真实光合速率、淀粉含量或温度。未暗处理时原有淀粉不确定，画面不强行给定显色。未脱色时保留绿色背景并提示干扰，不能误判为未产生淀粉。",
  source: "https://practicalbiology.org/standard-techniques/testing-leaves-for-starch-the-technique.html",
  presets: [{
    label: "标准见光 / 遮光对照",
    values: {
      dark: 1,
      light: 1,
      cover: 40,
      alcohol: 1,
      iodine: 1
    }
  }, {
    label: "不照光",
    values: {
      dark: 1,
      light: 0,
      alcohol: 1,
      iodine: 1
    }
  }, {
    label: "不暗处理",
    values: {
      dark: 0
    }
  }, {
    label: "不脱色",
    values: {
      dark: 1,
      light: 1,
      alcohol: 0
    }
  }, {
    label: "不加碘液",
    values: {
      dark: 1,
      light: 1,
      alcohol: 1,
      iodine: 0
    }
  }],
  result: e => ym(e),
  record: e => Mm(e),
  headers: ["暗处理", "照光", "遮光宽度/%叶长", "脱色", "碘液", "演示进度/%", "原未遮光区淀粉状态", "原遮光区淀粉状态", "观察"],
  simulation: {
    duration: () => 10,
    label: "演示实验流程",
    clockLabel: "压缩流程时钟",
    runningLabel: "流程呈现中",
    endLabel: "流程呈现完成",
    recordPendingLabel: "流程完成后记录",
    result: ym,
    record: Mm
  }
};

export { Ej, mi, ym, Mm };
