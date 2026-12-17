# earir.com · 梦想启航（Astro 版）

earir.com 的 Astro 源码。由原来的纯 HTML 站（`earir-site/`）迁移而来，视觉和网址保持不变，
文章改用 Markdown 写。图片、视频、音乐全部外链（Pexels / media.earir.com / incompetech），
仓库里没有任何二进制文件。

## 本地运行

需要 Node.js（建议 22 以上，开发用的是 v24）。

```bash
npm install     # 第一次先装依赖
npm run dev     # 本地预览，浏览器打开终端里显示的地址（默认 http://localhost:4321）
npm run build   # 构建，产物在 dist/
npm run preview # 预览构建产物
```

## 怎么加一篇新文章（Markdown）

在 `src/content/posts/` 里新建一个 `.md` 文件，文件名就是网址：
例如 `src/content/posts/my-new-post.md` 会生成 `/posts/my-new-post.html`。

文件开头写 frontmatter（标题、日期、简介），下面用 Markdown 写正文：

```markdown
---
title: "文章标题"
date: 2026-12-18
description: "一句话简介，会显示在文章列表和搜索结果里"
category: tools
image: "https://图片地址/头图.jpg"
source: "https://来源链接"
---

开头一段。

## 小标题

正文，可以 **加粗**、[加链接](https://example.com)、插图片 ![说明](https://图片地址)。

- 列表项一
- 列表项二
```

注意：

- 文件名用英文小写加连字符（slug），不要用中文和空格。
- `category` 必填，决定文章进哪个栏目：`life` 生活 / `tools` 开源工具 /
  `nas` 飞牛 NAS / `ai` 本地 AI / `notes` 折腾笔记。
- **生活和开源工具栏目会自动上新**：`category: life` 的文章自动出现在生活页
  「🗓️ 每日更新」区块，`category: tools` 的自动出现在开源工具页文章列表，
  都按日期倒序、带头图，不用改页面代码。每日自动更新就是往
  `src/content/posts/` 里加带 `category` 的 Markdown 文件。
- `image` 可选：头图外链 URL，显示在文章开头和栏目卡片上（圆角全宽）。
- `source` 可选：来源链接，整理自网络内容时填，文末会小字标注「来源：链接」。
- 其他栏目（nas/ai/notes）的新文章暂时不会自动进列表，需要在对应主题页
  加一条文章链接，链接格式 `/posts/my-new-post.html`。
- 图片和视频不要放进仓库：图片用外链，视频先传到 NAS 的 `website/media/videos/`，
  再用 `https://media.earir.com/videos/文件名` 引用。

## 页面结构

- `src/layouts/Layout.astro`：全站共用外壳——head、全部共用 CSS、20 张背景图轮播、
  毛玻璃遮罩、页脚、背景音乐播放器（单碟片按钮）、鼠标星光脚本，只写这一份。
- `src/pages/index.astro`：主页（大标题、跑马灯、计数器动画是它自己的样式和脚本）。
- `src/pages/<主题>/index.astro`：主题页 life / nas / ai / tools / notes / yoga / video，
  网址是 `/life/`、`/nas/` 这样的目录式。
- `src/pages/posts/[slug].astro`：文章动态路由，渲染 `src/content/posts/*.md`，
  网址保持旧站的 `/posts/<slug>.html`。
- 网址不变靠 `astro.config.mjs` 里的 `build.format: 'preserve'`：
  输出文件和 `src/pages` 结构一致，所以不需要任何重定向规则。

## 上线到 Cloudflare Pages 时的设置

把本项目推到 GitHub 仓库后，在 Cloudflare Pages 项目里改构建设置：

- Framework preset：Astro（或 None，下面两项填对即可）
- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：`/`（仓库根目录就是本项目时）
- 环境变量如需指定 Node 版本：`NODE_VERSION=22`（或更高）

改完后每次 push 到 main，Cloudflare 会自动构建部署，域名 earir.com / www 不用动。
上线前建议先在 Cloudflare Pages 里用预览部署（preview）确认 13 个页面都正常，再切生产。
