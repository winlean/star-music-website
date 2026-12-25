# star-music-website

Star Music 的官方网站：一个单页介绍站点，介绍 Star Music 这个用 Kotlin 与 Compose 写的开源本地音乐播放器，覆盖下载渠道、功能与设计系统。站点由 Nuxt 4 + Vue 3 + Tailwind CSS 4 构建，可静态托管。

## 平台支持

| 环境 | 状态 |
| --- | --- |
| Node.js | 支持 |
| pnpm | 支持 |
| 静态托管 | 支持 |
| 浏览器 | 支持 |

## 安装

```bash
pnpm install
```

- `postinstall` 会执行 `nuxt prepare`，生成 `.nuxt/` 下的类型与配置，该目录不入库。
- `@star/ui` 从 CNB npm 制品库安装，版本为 `^1.1.0`；仓库内的 `.npmrc` 已把 `@star` 作用域指向该制品库。

关于 `@star/ui`：

- `package.json` 声明 `@star/ui` 为 `^1.1.0`，`.npmrc` 配置 `@star:registry=https://npm.cnb.cool/zxhhyj.com/npm/-/packages/`，安装不再依赖同工作区的 `star-ui` 源码目录。
- `@star/ui` 的 `exports` 指向包内的构建产物（`./dist/index.js`、`./dist/types/index.d.ts`），发布新版本后升级版本号并重新安装即可。
- 如需联调 `star-ui/web` 的本地源码，可临时把依赖改回 `file:../star-ui/web` 并重新安装，验证完成后再恢复发布版本。
- 站点的样式与形状全部来自这个包：`app/assets/css/main.css` 引入令牌和 `style.css`，页面用 `StarShapes` 与 `vStarShape`；`@star/ui/shape-license.txt` 以 `?url&no-inline` 的方式作为静态资源引入，供许可证链接使用。站点使用系统字体栈，不复制或分发 HarmonyOS Sans 字体文件。

## 快速开始

```bash
pnpm dev
```

等价于 `nuxt dev`，默认在 `http://localhost:3000` 提供页面，改动 `app/` 下的文件会热更新。

站点只有一个路由 `app/pages/index.vue`（`/`），由 `app/app.vue` 套上 `SiteHeader` 与 `SiteFooter` 渲染，页面分四个锚点区块，顶栏导航（`app/components/SiteHeader.vue`）直接跳转：

- `#download` 下载：Android、HarmonyOS、Web 三个渠道卡片。
- `#features` 功能：播放页取色、歌词页、曲库来源等分块配图说明。
- `#star-ui` 设计系统：语义色板、字级、`StarShapes` 连续曲率圆角，当前品牌色 `#e41308`。
- `#opensource` 开源：仓库与发布记录入口。

站点截图在 `public/shots/`，站点图标是 `public/icon.png`。文案与 SEO 标题写在 `app/pages/index.vue` 的 `useSeoMeta` 和 `nuxt.config.ts` 的 `app.head` 里。样式入口是 `app/assets/css/main.css`，依次引入 `tailwindcss`、`@star/ui/tokens.tailwind.css`、`@star/ui/tokens.css`、`@star/ui/style.css`；Tailwind 通过 `@tailwindcss/vite` 在 `nuxt.config.ts` 的 `vite.plugins` 中注册。

## 构建与测试

```bash
pnpm build      # nuxt build：服务端构建，产物在 .output/
pnpm generate   # nuxt generate：预渲染静态站点，产物在 .output/public/
pnpm preview    # nuxt preview：本地预览 .output/ 里的构建结果
```

- `pnpm build` 走 Nitro 的 `node-server` 预设（见 `.output/nitro.json`）：`.output/server/` 是服务端入口与依赖，`.output/public/` 是客户端资源。
- `pnpm generate` 只产出可直接托管的静态文件：`.output/public/` 下的 `index.html`、`_nuxt/`、`_payload.json`，以及从 `public/` 复制的 `icon.png` 与 `shots/`。
- `pnpm preview` 要在构建之后用，它读取已有的 `.output/`，不会重新构建。

`package.json` 没有 `test` 或 `lint` 脚本，仓库也不含测试代码，改动后的验证方式就是 `pnpm generate` 能成功产出并打开 `index.html`。

## 字体

站点固定使用文泉驿微米黑（WenQuanYi Micro Hei），不提供切换；Star UI 不参与字体选择。字体以按站点文案裁剪的 WOFF2 放在 `public/fonts/wqy-microhei.woff2`，由 `app/assets/css/main.css` 的 `@font-face` 加载并锁定为 `body` 字体。许可为 Apache-2.0，原文与版权声明在 `public/fonts/LICENSE.txt`。改动站点文案后需要重新生成子集，避免新字符回退到系统字体。

部署，静态托管（站点只有一个预渲染页面，用这种方式最简单）：

```bash
pnpm generate
# 把 .output/public/ 整个复制到静态服务器根目录
```

Node 服务：

```bash
pnpm build
node .output/server/index.mjs
```

`.output/nitro.json` 记录的 `node-server` 预设就是上面这个入口，监听端口与地址用 Nitro 的 `PORT` / `HOST` 环境变量控制。

关于 `dist`：本仓库没有跟踪 `dist/`，`.gitignore` 里也写了 `dist`，但那个模式只匹配目录、不匹配符号链接，所以 `git status` 仍会把符号链接列为未跟踪项。当前工作区里的 `dist` 就是一个指向 `.output/public` 的本地便捷链接，不随仓库分发，也别把构建产物提交进去。

## 许可证

本项目基于 [MIT 许可证](LICENSE)。
