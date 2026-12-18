---
title: "GitHub 日榜精选（12月18日）：5 个值得一看的开源项目"
date: 2026-12-18T21:46:00+08:00
description: "从 GitHub 官方 Trending 日榜精选 5 个项目：AI 编程技能、本地会议笔记、安全扫描，普通人也能用上。"
category: tools
image: "https://opengraph.githubassets.com/1/mattpocock/skills"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 18 日榜单）。这一期 AI 编程相关的项目占了大半，但也有本地优先的会议笔记和老牌安全扫描工具，挑了 5 个最值得普通人点开看看的。

## mattpocock / skills —— 把资深工程师的 AI 技能包直接拿来用

TypeScript 圈很有名的 Matt Pocock 把自己 `.agents` 目录里的技能文件开源了出来。所谓「技能」，就是给 AI 编程助手的一套工作规范：怎么写代码、怎么拆任务、怎么自查。以前这些经验只存在个人配置里，现在可以直接复制到自己的项目里用。适合正在用 AI 写代码、但总觉得它「不够懂规矩」的人。MIT 许可证，约 35.2 万 star。

GitHub：https://github.com/mattpocock/skills

## Leonxlnx / cinetic —— 用代码和 AI 做电影感的产品发布片

![cinetic](https://opengraph.githubassets.com/1/Leonxlnx/cinetic)

做产品发布视频通常要请人拍、剪辑、做动效，cinetic 的思路是反过来：用代码写动效和镜头，由你的编程 AI 来「导演」，生成电影感的发布短片和动态设计。对独立开发者和小团队很友好，改文案不用重新渲染一整条片子。MIT 许可证，约 3,406 star，今天一天就涨了 812 个。

GitHub：https://github.com/Leonxlnx/cinetic

## fastrepl / anarlog —— 本地优先的 AI 会议笔记，不用机器人进会议室

![anarlog](https://opengraph.githubassets.com/1/fastrepl/anarlog)

很多 AI 会议工具要派一个机器人加入会议、把录音传到云端。anarlog 走的是另一条路：开源、本地优先，笔记存在本地 SQLite 里，模型用你自己的 API Key（BYOK），没有机器人参会。对在意隐私、想把会议记录留在自己电脑（甚至 NAS）上的人，这是目前日榜里最对味的一个。MIT 许可证，约 1.03 万 star。

GitHub：https://github.com/fastrepl/anarlog

## obra / superpowers —— 给 AI 助手一套真正能落地的工作方法

![superpowers](https://opengraph.githubassets.com/1/obra/superpowers)

如果说 mattpocock 的 skills 是个人经验包，superpowers 就是一整套「代理技能框架 + 软件开发方法论」：让 AI 先想清楚再动手、按步骤推进、自己验证结果。适合已经把 AI 当主力开发伙伴、想让它少犯低级错误的人。MIT 许可证，约 34.0 万 star。

GitHub：https://github.com/obra/superpowers

## aquasecurity / trivy —— 一个工具扫遍容器、代码和云的安全问题

![trivy](https://opengraph.githubassets.com/1/aquasecurity/trivy)

老牌但依然能打：Trivy 能扫描容器镜像、Kubernetes、代码仓库和云环境里的漏洞、配置错误、泄露的密钥，还能生成软件物料清单（SBOM）。家里 NAS 上跑着一堆 Docker 的朋友，可以定期拿它扫一遍自己的镜像，心里更有底。Apache-2.0 许可证，约 4.1 万 star。

GitHub：https://github.com/aquasecurity/trivy

---

以上 star 数为 2026 年 12 月 18 日查询时的数据。榜单每天变化，明天再来看新面孔。
