// 仿真模型与实验配置：观察种子的结构 (bio-seed)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-seed",
  resource: "1951",
  phase: 2,
  topic: "植物的生殖",
  name: "菜豆与玉米种子",
  parts: [["保护结构", "菜豆外层为种皮；玉米为颖果，果皮与种皮紧密结合。"], ["储藏结构", "菜豆营养主要储存在两片子叶；玉米主要在胚乳，一片子叶为盾片。"], ["胚", "胚包括胚芽、胚轴、胚根和子叶，能发育成新植株。"]],
  principle: "菜豆胚有两片子叶，成熟种子胚乳多被吸收；玉米胚有一片盾状子叶，保留发达胚乳。胚根、胚芽在胚轴两端，切开观察不意味着这些部分自然分离。",
  source: "https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization"
}, null, null);
