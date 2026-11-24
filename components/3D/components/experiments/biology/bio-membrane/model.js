// 仿真模型与实验配置：生物膜的流动镶嵌模型 (bio-membrane)
import { __createBioSpecimenConfig } from "../../../_shared/runtime.js";

export const experimentConfig = __createBioSpecimenConfig({
  id: "bio-membrane",
  resource: "2760",
  phase: 3,
  topic: "细胞膜",
  name: "流动镶嵌模型",
  parts: [["磷脂双分子层", "亲水头部朝向两侧水相，疏水尾部朝向膜内部。"], ["膜蛋白", "跨膜蛋白嵌入双层中，能在膜平面内侧向移动；不演示任意翻越膜层。"], ["细胞表面糖链", "糖蛋白和糖脂的糖链位于非细胞质侧，体现膜的不对称性。"]],
  principle: "生物膜以磷脂双分子层为基本支架，蛋白质以不同方式分布其中；膜具有一定流动性和不对称性。外侧糖链不会随蛋白侧向移动翻到细胞质侧。图示分子大小与比例为教学放大。",
  source: "https://openstax.org/books/biology-2e/pages/5-1-components-and-structure"
}, {
  camera: [1.45, 4.55, 8.7],
  target: [0, 2.66, 0]
}, null);
