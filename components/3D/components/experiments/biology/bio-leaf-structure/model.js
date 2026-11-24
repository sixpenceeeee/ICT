// 仿真模型与实验配置：叶片结构 (bio-leaf-structure)
const pd = [{
  name: "完整横切面",
  function: "表皮保护，叶肉进行光合作用，叶脉运输物质；气孔联系内部气隙与外界。"
}, {
  name: "上表皮",
  function: "表皮和表面的角质层减少水分散失并保护内部组织。普通表皮细胞在本例中不画叶绿体。"
}, {
  name: "栅栏组织",
  function: "靠近上表皮，细胞较紧密、呈柱状，含较多叶绿体。"
}, {
  name: "海绵组织",
  function: "细胞排列疏松，细胞间隙与气孔相通；细胞也含叶绿体。"
}, {
  name: "叶脉",
  function: "本例双子叶植物中，木质部在近上表皮一侧，韧皮部在近下表皮一侧。"
}, {
  name: "下表皮与气孔",
  function: "两个保卫细胞围成气孔；气孔下方的气室与海绵组织间隙相通。保卫细胞含叶绿体。"
}];
function gd(e) {
  const s = Math.max(0, Math.min(5, Math.round(e.part))),
    r = Math.max(0, Math.min(1, e.spread / 100)),
    o = r * .9;
  return {
    selected: s,
    spread: r,
    layerY: {
      upper: 2.95 + o * 1.7,
      palisade: 2.3 + o * .8,
      spongy: 1.37,
      lower: .58 - o * .2
    },
    name: pd[s].name,
    details: [pd[s].function, "典型双子叶植物背腹型叶的放大示意；非所有植物叶片均为此结构。", "层间距离为观察展开量，不是组织真实间距。"]
  };
}
export const experimentConfig = {
  id: "bio-leaf-structure",
  defaults: {
    part: 0,
    spread: 35
  },
  fields: [{
    key: "part",
    label: "选择观察组织",
    min: 0,
    max: 5,
    step: 1,
    unit: "",
    options: pd.map((e, s) => ({
      value: s,
      label: e.name
    }))
  }, {
    key: "spread",
    label: "层间展开",
    min: 0,
    max: 100,
    step: 5,
    unit: "%"
  }],
  camera: [6, 5.3, 10.5],
  target: [.5, 2.4, 0],
  guideInitiallyExpanded: !1,
  model: "叶片横切 · 组织与结构功能",
  goal: "点选组织并展开横切面，比较表皮、叶肉、叶脉与气孔的位置和作用",
  steps: ["先观察完整横切面，认清近上表皮和近下表皮方向", "点击组织实体或右侧名称，单独观察其结构", "调整层间展开，比较紧密栅栏组织与疏松海绵组织", "观察叶脉上木质部、下韧皮部，以及下表皮的保卫细胞与气孔"],
  principle: "典型双子叶植物背腹型叶具有上、下表皮和中间叶肉。栅栏组织较紧密，海绵组织保留气隙，两者均有叶绿体。叶脉包含输水的木质部和运输有机物的韧皮部。两个保卫细胞围成气孔。",
  limitation: "放大的组织示意，不是显微切片重建或物种测量。组织厚度、细胞数及层间展开量不代表真实比例；透明细胞用于显示叶绿体。这里只示意下表皮的一处气孔，不表示所有植物仅下表面有气孔；叶绿体、气孔数量不可据图统计。",
  source: "https://openstax.org/books/biology-2e/pages/30-4-leaves",
  presets: [{
    label: "完整横切",
    values: {
      part: 0,
      spread: 0
    }
  }, {
    label: "逐层展开",
    values: {
      part: 0,
      spread: 65
    }
  }, {
    label: "叶肉对比",
    values: {
      part: 2,
      spread: 35
    }
  }, {
    label: "观察气孔",
    values: {
      part: 5,
      spread: 0
    }
  }],
  result: e => {
    const s = gd(e);
    return {
      title: "组织观察",
      value: s.name,
      details: s.details
    };
  },
  headers: ["观察组织", "展开量/%", "结构功能"],
  record: e => {
    const s = gd(e);
    return [s.name, String(e.spread), s.details[0]];
  }
};

export { pd, gd };
