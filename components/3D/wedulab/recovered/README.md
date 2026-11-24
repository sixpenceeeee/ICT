# recovered — REA 逆向侦察证据

记录本次复刻的侦察过程与可复核证据。

## 内容

- `routes.json`：从主 bundle 解析出的 62 条 `/labs/*` 路由 → `Page-*.js` 分包映射，以及首页 `Home-*.js`。供 `verify.py`、`smoke_test.py` 逐路由校验。
- `rea-home-capture.json`：REA `capture-browser-scenario` 对**源站首页**的真实浏览器捕获（140 KB），确认首页实际加载的 `/assets/` 清单与动态加载行为。
- `mirror-manifest.json`：递归镜像下载的轮次/文件数/字节数/失败清单（4 轮、970 文件、73 MB、零失败；后续补抓见上层 README）。
- `rea-local-home-capture.json`：REA 对**本地镜像首页**的实测 DOM，确认前端 JS 执行、实验卡片全部渲染。
- `rea-local-lab-capture.json`：REA 对**本地 `/labs/machine`**（明文实验）的实测 DOM，确认实验内容（杠杆/滑轮/力臂/机械效率）渲染、零外网请求。
- `rea-local-encrypted-lab-capture.json`：REA 对**本地 `/labs/volt`**（加密实验）的实测 DOM，确认 AES-GCM 解密后实验真正渲染（电流表/电压表/电阻/开关/canvas），零解密错误。
- `access-crawl.log`：headless Chrome 逐页加载全部 62 个实验的访问日志（1448 请求），据此发现并补抓 `.enc` 与 HDR 等运行时资源。
- `rea-components-gallery-capture.json`：REA 对组件库 gallery（`http://127.0.0.1:8900/components/gallery.html`）的实测 DOM，确认 62 个实验列表、学科筛选、catalog 加载正常，零 JS 错误。

## 与上下层的关系

证据由 REA CLI `rea@6.5.0` 的 `capture-browser-scenario`（自启动 Chrome）产生；上层 [`README.md`](../README.md) 的结论以这些证据为依据。

## 已知的坑与纪律

- REA 捕获 JSON 体积较大且含渲染 DOM，仅作本地证据，不外发。
- 静态清单曾漏抓含 `-` 哈希的分包，补抓已收敛；证据中的初始 manifest 数字（970）小于最终实数（1046），差异来自补抓，属正常迭代留痕。
