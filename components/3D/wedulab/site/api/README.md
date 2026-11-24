# api — 离线 API 快照

- `lab-keys.json`：源站 `GET /api/v1/lab-key/<pid>` 的离线副本，60 个加密实验的 AES-GCM 密钥，形如 `{"Page-XXXXXXXX": {"key": "base64..."}}`。

## 与上下层的关系

上层 [`../README.md`](../README.md) 说明加密加载链；`../../start.py` 启动时会加载本文件，对 `/api/v1/lab-key/<pid>` 请求返回对应密钥，使加密实验能在本地用 `crypto.subtle` 解密并加载。

## 已知的坑与纪律

- 密钥与 `assets/Page-XXXXXXXX.enc` 必须成对匹配；缺失任一都会让对应实验报 `key 404` 或 `lab 404`。`verify.py` 会校验齐全性。
- 2 个明文实验（`Page-DcsziTJp`/`Page-DlYTO27o`）无 `.enc` 也无密钥，属正常。
