# 3D/data — 实验目录与本地运行态数据

## 职责

存放知了实验室全量实验元数据，以及本地服务运行期间的账号、会话、访问统计与用户建议持久化状态。

## 内容

- [`experiments.json`](experiments.json)：从 `/api/experiments` 捕获的全量 **143** 项实验元数据（物理 60、化学 45、生物 23、地理 15；初中 115、高中 28）。
- `runtime-state.json`（运行期自动生成，不入库）：保存用户账号、Cookie 会话、访问记录（`visits`）、PV/UV 明细、实验访问权限覆盖与反馈建议（`submissions`）。

## 与上下层的关系

- 由上层 [`../server.mjs`](../server.mjs) 读取与写入；也可通过环境变量 `ZHILAO_STATE_FILE` 重定向状态文件路径。

## 已知的坑与纪律

- 不要把 `runtime-state.json` 提交到版本库（已在根 `.gitignore` 排除）；自动化测试应通过 `ZHILAO_STATE_FILE` 使用临时状态文件。
