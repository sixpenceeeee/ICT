// 仿真模型与实验配置：观察桃花的结构 (bio-flower)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-flower",
  resource: "2015",
  phase: 2,
  topic: "植物的生殖",
  name: "桃花纵切与花部",
  parts: [["花萼", "萼片在外层，保护花蕾。"], ["花冠", "桃花通常有五片花瓣；栽培重瓣品种不在此例范围。"], ["雄蕊", "雄蕊由花丝和花药组成，花药内形成花粉。"], ["雌蕊", "桃花通常一枚雌蕊，包含柱头、花柱和子房。"], ["子房与胚珠", "剖开子房观察胚珠；受精后子房发育为果实，胚珠发育为种子。"]],
  principle: "以单瓣桃花为例，从外至内为花萼、花冠、雄蕊和雌蕊。子房位于花托上部、与周围花托不愈合；本模型示意上位子房。子房中示意两个胚珠，不据此保证成熟果实有两粒种子。",
  source: "https://openstax.org/books/biology-2e/pages/32-1-reproductive-development-and-structure"
}, null, null);
