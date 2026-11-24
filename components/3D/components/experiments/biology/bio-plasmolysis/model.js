// 仿真模型与实验配置：观察洋葱表皮细胞的质壁分离与复原 (bio-plasmolysis)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-plasmolysis",
  resource: "2761",
  phase: 3,
  topic: "渗透作用",
  name: "紫色洋葱鳞片叶表皮",
  parts: [["清水中的活细胞", "大液泡充盈，原生质层紧贴细胞壁。"], ["适宜高渗蔗糖液", "活细胞失水，原生质体缩小并与细胞壁分离，间隙含外液。"], ["及时换清水", "在细胞仍存活、处理可逆条件下吸水，质壁分离可复原。"]],
  principle: "紫色液泡使洋葱表皮原生质体易于观察。原生质层包括细胞膜、两膜之间细胞质和液泡膜；细胞壁保持形状。有限且适宜的高渗处理后换清水可复原；不能声称死亡或严重受损细胞也会复原。",
  source: "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"
}, {
  camera: [.73, 3.64, 8.16],
  target: [.06, 2.57, 0]
}, "外液为给定相对渗透条件，不预测浓度阈值、质壁分离百分比、渗透压或时间。失活细胞不沿用活细胞的正常可逆结论。");
