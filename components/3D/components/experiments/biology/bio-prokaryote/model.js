// 仿真模型与实验配置：原核细胞的结构 (bio-prokaryote)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-prokaryote",
  resource: "1940",
  phase: 3,
  topic: "细胞结构",
  name: "具鞭毛杆菌示例",
  parts: [["细胞包被", "示例细菌有细胞膜、细胞壁和荚膜；并非所有原核生物都有荚膜或相同细胞壁。"], ["拟核", "拟核中的DNA没有核膜包围，不能画成真核细胞核。"], ["核糖体", "核糖体无膜，参与蛋白质合成。"], ["鞭毛与菌毛", "图示细菌具有一根鞭毛与多根菌毛；不代表所有细菌都具有这些附属结构。"]],
  principle: "原核细胞缺少核膜包围的细胞核与膜包被细胞器，但具有细胞膜、细胞质、DNA和核糖体。这里选用带荚膜和鞭毛的杆菌作为结构示例，不示意内膜内陷的所谓间体。",
  source: "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells"
}, null, null);
