// 仿真模型与实验配置：化学方程式的配平 (chem-equation-balance)
import { Ds, ca, so } from "../../../_shared/runtime.js";

const hs = (e, s) => ({
  formula: e,
  atoms: s
});
const uu = Object.freeze([{
  name: "甲烷燃烧",
  units: [hs("CH₄", {
    C: 1,
    H: 4
  }), hs("O₂", {
    O: 2
  }), hs("CO₂", {
    C: 1,
    O: 2
  }), hs("H₂O", {
    H: 2,
    O: 1
  })],
  answer: [1, 2, 1, 2]
}, {
  name: "氧化铁还原",
  units: [hs("Fe₂O₃", {
    Fe: 2,
    O: 3
  }), hs("CO", {
    C: 1,
    O: 1
  }), hs("Fe", {
    Fe: 1
  }), hs("CO₂", {
    C: 1,
    O: 2
  })],
  answer: [1, 3, 2, 3]
}, {
  name: "酸碱中和",
  units: [hs("NaOH", {
    Na: 1,
    O: 1,
    H: 1
  }), hs("HCl", {
    H: 1,
    Cl: 1
  }), hs("NaCl", {
    Na: 1,
    Cl: 1
  }), hs("H₂O", {
    H: 2,
    O: 1
  })],
  answer: [1, 1, 1, 1]
}, {
  name: "锌与稀盐酸",
  units: [hs("Zn", {
    Zn: 1
  }), hs("HCl", {
    H: 1,
    Cl: 1
  }), hs("ZnCl₂", {
    Zn: 1,
    Cl: 2
  }), hs("H₂", {
    H: 2
  })],
  answer: [1, 2, 1, 1]
}]);
const N5 = (e, s) => s ? N5(s, e % s) : e;
function Ih(e) {
  const s = uu[e.reaction] ?? uu[0],
    r = [e.a, e.b, e.c, e.d],
    a = [...new Set(s.units.flatMap(d => Object.keys(d.atoms)))].map(d => ({
      element: d,
      left: s.units.slice(0, 2).reduce((u, h, m) => u + (h.atoms[d] || 0) * r[m], 0),
      right: s.units.slice(2).reduce((u, h, m) => u + (h.atoms[d] || 0) * r[m + 2], 0)
    })),
    n = a.every(d => d.left === d.right),
    i = r.reduce(N5),
    l = n && i === 1,
    c = s.units.map((d, u) => `${r[u]}${d.formula}`).join(" + ").replace(/(.*?) \+ (.*?) \+ (.*?) \+ (.*)/, "$1 + $2 → $3 + $4");
  return {
    equation: s,
    coefficients: r,
    counts: a,
    balanced: n,
    minimal: l,
    divisor: i,
    formula: c,
    stage: n ? l ? "已配平 · 最简整数比" : "原子数守恒 · 系数还可同时约简" : "元素原子数尚未守恒"
  };
}
const y7 = e => {
  const s = Ih(e);
  return {
    title: "两侧元素原子数核对",
    value: s.stage,
    details: [s.formula, ...s.counts.map(r => `${r.element}：左 ${r.left} / 右 ${r.right}${r.left === r.right ? " ✓" : "，尚未相等"}`), "只改变系数，不改变物质化学式下标"]
  };
};
const M7 = e => {
  const s = Ih(e);
  return [s.equation.name, s.formula, String(e.a), String(e.b), String(e.c), String(e.d), s.balanced ? "守恒" : "不守恒", s.minimal ? "最简" : s.balanced ? "可约简" : "尚未配平", s.counts.map(r => `${r.element}:${r.left}/${r.right}`).join("；")];
};
export const experimentConfig = {
  ...so,
  camera: [4.3, 4.8, 13],
  target: [0, 2.5, 0],
  id: "chem-equation-balance",
  model: "方程式配平 · 化学式单位与原子守恒",
  goal: "调整四种物质的系数，实时核对每种元素的原子数及最简整数比",
  defaults: {
    reaction: 0,
    a: 1,
    b: 1,
    c: 1,
    d: 1
  },
  fields: [ca("reaction", "反应选择", uu.map((e, s) => [s, e.name])), Ds("a", "反应物 A 系数", 1, 6, 1), Ds("b", "反应物 B 系数", 1, 6, 1), Ds("c", "生成物 C 系数", 1, 6, 1), Ds("d", "生成物 D 系数", 1, 6, 1)],
  presets: [{
    label: "尚未配平",
    values: {
      reaction: 0,
      a: 1,
      b: 1,
      c: 1,
      d: 1
    }
  }, {
    label: "甲烷最简比",
    values: {
      reaction: 0,
      a: 1,
      b: 2,
      c: 1,
      d: 2
    }
  }, {
    label: "甲烷二倍比",
    values: {
      reaction: 0,
      a: 2,
      b: 4,
      c: 2,
      d: 4
    }
  }, {
    label: "还原反应",
    values: {
      reaction: 1,
      a: 1,
      b: 3,
      c: 2,
      d: 3
    }
  }],
  steps: ["选择反应，读出两边四种物质的化学式", "点击台座上的系数按钮，或输入整数系数", "逐一核对每种元素左右原子数是否相等", "对已守恒的倍数比约简，得到最简整数比"],
  principle: "化学反应重新组合原子，反应前后每种元素的原子数必须相等。系数乘以化学式中的原子数；配平不能改变化学式下标。倍数比也守恒，但通常写最简整数比。",
  limitation: "当前含四种指定反应、系数1–6，非任意方程式求解器。球组表示化学式中的原子组成和系数，不是反应路径或真实键角；离子固体的化学式单位不是孤立分子。未增加考试评分或测验流程。",
  source: "https://openstax.org/books/chemistry/pages/4-1-writing-and-balancing-chemical-equations",
  result: y7,
  headers: ["反应", "方程式", "A系数", "B系数", "C系数", "D系数", "原子守恒", "最简比", "逐元素左右数"],
  record: M7
};

export { hs, uu, N5, Ih, y7, M7 };
