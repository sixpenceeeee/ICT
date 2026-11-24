# 与现有 ICT 项目的对应关系

该 Skill 是对现有项目的抽象规范，实际代码仍位于项目根目录。

| Skill 能力 | 项目代码位置 |
|---|---|
| 流水线入口 | `run_pipeline.py` |
| 页面生成 Agent | `03_generator_agent/` |
| 学科求解器 | `03_generator_agent/solvers/` |
| 场景库 | `03_generator_agent/scene_registry.py` 及相关模板 |
| 页面组件 | `03_generator_agent/page_components.py`、各学科页面模板 |
| 质量审查 | `04_review_agent/` |
| 运行产物 | `runs/<运行编号>/` |

## 真实生成示例

在项目根目录执行：

```powershell
python run_pipeline.py "生成一个欧姆定律实验页面，支持调整电压和电阻，并显示电流、公式和动态电路图" --max-rounds 2 --verbose
```

生成后应检查对应运行目录中的：

- `运行报告.md`
- 每轮 `审查报告.json`
- 最终 HTML 页面
- 求解器和动态验证记录

## 解释边界

该 Skill 不把示例场景宣称为六科全部覆盖。当前可直接复用的求解器主要集中在物理、数学和化学。生物、地理、信息科技按照相同契约继续接入即可。
