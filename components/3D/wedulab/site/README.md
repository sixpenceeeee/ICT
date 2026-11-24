# site — WeduLab 完整构建产物

从 `https://wedulab.com` 递归镜像的 Vite 构建产物，保持原始路径结构，`assets/` 下 1046 个文件（84.3 MB）。

## 内容

- `index.html`：SPA 入口。已移除原站的 Cloudflare 统计脚本标签（`beacon.min.js`），其余结构与原站一致。
- `assets/`：全部 JS/CSS 分包、字体（woff2/woff/ttf）、webp/jpg 图片、38 个 glb 3D 模型、7 个 hdr 环境贴图、60 个 `.enc` 加密实验数据、json 数据。文件名含内容哈希，不可随意改名。
- `api/lab-keys.json`：60 个加密实验的 AES-GCM 解密密钥（源站 `/api/v1/lab-key/<pid>` 的离线快照），由 `start.py` 按 pid 返回。
- `LICENSE.txt`：原站使用声明（免费使用，未授权商业应用）。

## 与上下层的关系

上层 [`../README.md`](../README.md) 说明启动与验证；`start.py` 以本目录为静态根，做 SPA 路由回退与 API 本地化。

## 已知的坑与纪律

- `index-Ch3WoReZ.js` 曾被局部改动以绕过域名守卫（见上层 README 纪律第 1 条），这是本目录唯一被修改的 bundle。
- 所有资源引用均为相对 `/assets/...`，`verify.py` 可校验零缺失；新增文件须保持哈希文件名原样。
