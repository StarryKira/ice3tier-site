# ice3tier 官网

[ice3tier](https://github.com/fuqiuluo/ice3tier) 的官网包含首页、测试报告和下载页。产品文档由独立站点维护。

```sh
npm ci
npm run dev      # http://localhost:3000
npm run build
```

## 发布到 Cloudflare Pages

Cloudflare Pages 项目 `ice3tier` 通过 GitHub App 连接到 [StarryKira/ice3tier-site](https://github.com/StarryKira/ice3tier-site)。推送到 `main` 或将 PR 合并到 `main` 后，Pages 会自动构建并发布到 [ice3tier.icu](https://ice3tier.icu)。其他分支不触发部署。

Pages 在仓库根目录使用 `.node-version` 指定的 Node.js 24，执行 `npm run lint && npm run build:pages`，发布目录为 `out`。构建失败时，线上保留上一次成功发布的版本。

在本地检查发布产物时，先运行 `npm ci`，然后执行以下命令。

```sh
npm run lint
npm run build:pages
```

`build:pages` 将分享图片的域名设为 `https://ice3tier.icu`，静态页面、字体许可和 Pages 函数都放在 `out/` 中。只有 `/api/release` 会调用函数，其他请求由 Pages 直接提供静态文件。

首页和下载页在构建时读取 GitHub 最新版本。浏览器加载页面后从 `/api/release` 更新版本号，边缘缓存一小时。接口不可用时保留构建时的版本，下载链接始终指向 GitHub 的最新发布。

## 改内容

| 内容 | 位置 |
| --- | --- |
| 首页各段 | `src/home/` |
| 测试报告 | `src/app/benchmarks/page.tsx`、`src/benchmarks.ts` |
| 下载页 | `src/app/download/page.tsx` |
| 站外地址和安装命令 | `src/links.ts`，文档站的地址也在这里 |
| 颜色 | `src/app/globals.css`，和 ice3cloud 的 `web/ui/src/entrance/look.css` 一致，改动要两边同步 |

## 实测数据

首页和 `/benchmarks` 共用 `public/benchmarks/relay-2026-12-28.json`，来自 ice3tier 仓库的 `bench/cgnat/`。该文件可公开下载，只使用脱敏记录。测试日期和版本取自记录，独立于下载页的最新版本。

报告的三网直连和模拟数据分别取自同目录下的 `field-2026-12-28.md`、`telecom-2026-12-28.md` 和 `README.md`。更新数据时请同步核对方向、样本数和统计口径。实测用加密 QUIC 单流，隔离实验用虚拟网卡上的 TCP 单流。

## 标题字体

标题用 [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc)（SIL Open Font License 1.1，见 `src/fonts/OFL.txt`），字重 500，只包含 `art/titles.txt` 里的字。标题里有新字时，写进这个文件再重新生成，否则新字会显示成系统字体：

```sh
sh art/titles.sh 'NotoSerifSC[wght].ttf'
```

## 界面截图

`src/shots/` 里是 ice3tier 0.2.6 的 Web 界面，在一个有五台机器的演示网络里截的，浅色和深色各一张，2 倍分辨率：

| 文件 | 窗口大小 | 截取的部分 |
| --- | --- | --- |
| `topology` | 1200 × 750 | 整个窗口 |
| `topology-phone` | 430 × 900，关掉延迟 | 只有拓扑图 |
| `nodes`、`rules`、`forwards`、`proxies` | 560 × 560 | 去掉顶栏，白色面板的两个圆角补成直角 |

首页首屏使用拓扑图。网络管理和网络扩展两节展示其余四张截图，支持点击放大。更换拓扑图时，请一并核对图片说明和分享预览。部署步骤由文档站维护，首页和下载页都链接到 `deploy/overview`。

分享链接用的预览图是 `art/share.html` 的截图，在仓库根目录用 Chrome 生成：

```sh
chrome --headless --allow-file-access-from-files --hide-scrollbars --window-size=1200,630 --screenshot=share.png art/share.html
sips -s format jpeg -s formatOptions 88 share.png --out src/app/opengraph-image.jpg
```
