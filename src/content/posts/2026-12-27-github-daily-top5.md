---
title: "GitHub 日榜精选（12月27日）：5 个值得一看的开源项目"
date: 2026-12-27T08:04:00+08:00
description: "今天的日榜里有本地文档解析、Agent 观测、pi 的网页界面、AI 做游戏素材和生成式 UI，挑 5 个普通人也能看懂的聊聊。"
category: tools
image: "https://opengraph.githubassets.com/1/opendatalab/MinerU"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 27 日），还是老规矩：优先自托管、本地 AI 和普通人能用上的方向，star 数和许可证都核对过。

## MinerU：把 PDF 变成 AI 能读的 Markdown

家里电脑里堆的合同、论文、说明书、扫描件，AI 直接读往往读得乱七八糟。MinerU 专门干这个：把 PDF、扫描件和 Office 文档解析成结构化的 Markdown 或 JSON，文字、表格、公式、图片都能提取出来。它可以在本地 CPU 上跑，有 WebUI 和 Docker 部署方式，放 NAS 或家里电脑上处理自家文档，不用把文件传到别人服务器。最新 4.5 版主打扫描歪斜自动校正和超长文档支持。适合想把一堆 PDF 喂给本地 AI 或知识库的人，普通人也可以先玩在线 demo。star 约 8.6 万，许可证是基于 Apache 2.0 带附加条件的 MinerU Open Source License，使用前看清条款。

GitHub：https://github.com/opendatalab/MinerU

## future-agi：给自家 Agent 装个「行车记录仪」

自己在家里跑 Agent 的人常有个困惑：它为什么答错了？哪一步走偏了？future-agi 是可自托管的 LLM/Agent 观测与评测平台，把追踪、评测、模拟和网关护栏装进一个系统，Docker 就能部署，官方给的最低配置是 2 核 4GB 内存。装好之后，Agent 每一步做了什么、哪次回答出了问题，都能回放查看。偏进阶，普通人看看热闹即可；认真玩本地 Agent 的值得收藏。star 约 6.5 千，Apache-2.0 许可证（企业版部分单独授权）。

![future-agi 项目图](https://opengraph.githubassets.com/1/future-agi/future-agi)

GitHub：https://github.com/future-agi/future-agi

## pi-web：给 pi 编程 Agent 套个浏览器界面

前几天日榜介绍过 pi 这个编程 Agent，今天上榜的是它的网页界面 pi-web：会话、模型配置、项目文件都在浏览器里管，和 pi 共用本地配置与会话文件，有简体中文界面，提供桌面版、npm 和 Docker 镜像。适合已经在用 pi、想在平板或手机上看它干活进度的人。重要提醒：作者明确警告，能访问 Pi Web 的人就能通过 Agent 在你电脑上执行命令，远程访问务必设长密码并走 HTTPS 或 VPN，不要直接暴露到公网。star 约 9.3 千，MIT 许可证。

![pi-web 项目图](https://opengraph.githubassets.com/1/agegr/pi-web)

GitHub：https://github.com/agegr/pi-web

## agent-sprite-forge：一句话让 AI 做游戏素材和小游戏

这是今天日榜里最有意思的一个：让 AI Agent 把一句话需求做成 2D 游戏素材，甚至一个能在浏览器里玩的小游戏。它的流程是先定一张主图，再生成每个动作的帧，打包给 Godot、Aseprite 或网页游戏；1.0 版新增了三种单文件 HTML 小游戏模板，有简体中文说明。适合想给孩子或自己做小游戏、做独立游戏素材的创作者。提醒一句：它需要 Claude Code、Codex 等 Agent 和生图通道，可能产生订阅额度或 API 费用，不是完全免费。star 约 8 千，MIT 许可证（只覆盖代码，生成图片的权利看所用 AI 服务商条款）。

![agent-sprite-forge 项目图](https://opengraph.githubassets.com/1/0x0funky/agent-sprite-forge)

GitHub：https://github.com/0x0funky/agent-sprite-forge

## openui：让 AI 不只会打字，还会画界面

平时问 AI，回答都是文字。openui 想改变这一点：让大模型直接输出可交互的界面——表格、图表、表单，而不是一段纯文本。一套组件定义可以跑在 React、Vue、Svelte 等多种框架上，还能把同一份输出发到 Slack、Telegram 等聊天工具里；官方称它的 OpenUI Lang 比 JSON 省最多 67% 的 token（厂商自测数据）。适合做 AI 产品和网站的开发者；普通人可以简单理解为：AI 回答问题时，顺手把界面也给你画好了。star 约 2.7 万，MIT 许可证。

![openui 项目图](https://opengraph.githubassets.com/1/thesysdev/openui)

GitHub：https://github.com/thesysdev/openui
