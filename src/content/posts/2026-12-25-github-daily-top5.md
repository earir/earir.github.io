---
title: "GitHub 日榜精选（12月25日）：5 个值得一看的开源项目"
date: 2026-12-25T08:04:00+08:00
description: "圣诞节的日榜：自托管 AI 新闻雷达、Anthropic 官方技能库、可自托管的提示词图书馆、一个接口调百家模型的网关，还有给 AI 编程助手的设计大脑。"
category: tools
image: "https://opengraph.githubassets.com/1/Thysrael/Horizon"
source: "https://github.com/trending"
---

以下 5 个项目选自 2026 年 12 月 25 日 GitHub Trending 日榜，优先挑普通人能用上、能自托管、和本地 AI 相关的，star 数为当天仓库主页显示值。

## Thysrael/Horizon：给自己搭一个 AI 新闻雷达

好内容散落在 RSS、Hacker News、Reddit、Telegram、X、GitHub 各个信息流里，每天刷不完还容易漏。Horizon 是自托管的 AI 每日简报生成器：按你定的「编辑规则」给每条内容 0–10 分打分、设门槛、合并重复报道，再补背景和社区讨论，最后生成中英双语 Markdown 日报。可以推送到飞书、钉钉、邮件等，有 Docker，适合放 NAS 上定时跑；模型可选云端 API，也支持 Ollama 本地模型。提醒一句：每跑一次要花模型调用费用，来源越多成本越高，X 来源走第三方服务。适合想每天只看一份「为自己定制的日报」的人。约 1.7 万 star，MIT 许可证，12 月 24 日刚发布 v2.0.0。


GitHub：https://github.com/Thysrael/Horizon

## anthropics/skills：Anthropic 官方的 Agent 技能库

这是 Anthropic 官方公开的技能仓库：技能就是一个文件夹，里面装着说明、脚本和资源，AI 加载后就能按固定套路完成专门任务，比如按公司模板做文档、按你的流程分析数据。仓库里有创意设计、开发技术、企业沟通和文档处理等示例技能，还有做 Word、PDF、PPT、Excel 的文档技能源码（Apache 2.0 开源），也附了技能规范和模板，想自己写技能可以照着学。适合在用 AI 编程助手、想把重复活儿沉淀成固定流程的人；官方也提醒，技能先在自己环境里测好再上生产。约 21.2 万 star，多数技能为 Apache 2.0。

![anthropics/skills](https://opengraph.githubassets.com/1/anthropics/skills)

GitHub：https://github.com/anthropics/skills

## f/prompts.chat：可以自托管的提示词图书馆

它前身是大名鼎鼎的 Awesome ChatGPT Prompts，现在升级成可自托管的开源提示词库：收集、搜索、收藏社区提示词，ChatGPT、Claude、Gemini、本地模型都能用，解决「好提示词散落在聊天记录里找不到」的问题。亮点是能自己部署私有库（Docker 或一条命令，支持自定义品牌和登录），还有命令行工具和免费的互动提示词书。只想找提示词的普通人直接用官网就行；想给自己或小团队在 NAS 上建私有库的，这个正合适。约 18.1 万 star，源代码 MIT、提示词内容 CC0。

![f/prompts.chat](https://opengraph.githubassets.com/1/f/prompts.chat)

GitHub：https://github.com/f/prompts.chat

## BerriAI/litellm：一个接口调 100 多家大模型 API 的网关

家里同时有 Ollama、vLLM 本地模型和几家云端 API 时，每个工具都要分别配接口和密钥，烦得很。LiteLLM 是开源 AI 网关加 Python SDK，用 OpenAI 格式统一调用 100 多家模型服务商：在 NAS 上架一个入口，各应用只连它一个地址，还带虚拟密钥、花费统计、限流和负载均衡。适合已经在跑本地模型、想把入口收拢到一处的人，纯普通用户用不上。重要提醒：它 12 月 17–18 日刚修复 5 个代理层安全漏洞（最严重 CVSS 9.9），部署务必用修复后的版本，且不要把网关裸奔暴露到公网。约 6.6 万 star，主体 MIT、企业目录为商业许可。

![BerriAI/litellm](https://opengraph.githubassets.com/1/BerriAI/litellm)

GitHub：https://github.com/BerriAI/litellm

## nextlevelbuilder/ui-ux-pro-max-skill：给 AI 编程助手的设计大脑

AI 随手做的网页常有一股「AI 味」：配色怪、排版挤。这个 Skill 给 Claude Code、Codex、Cursor 等编程助手装上设计知识库，内置行业推理规则、UI 风格、配色和字体搭配，动手写页面前先生成一整套设计系统（版式、风格、配色、字体、避坑清单）。有简体中文说明，装法有命令行和插件两种。适合用 AI 做网站、想让页面好看一点的人。两个提醒：它示例里会推荐 Google Fonts，国内站点记得换系统字体或自托管字体；设计建议仍要人工把关，不是审美保证。约 17.0 万 star，MIT 许可证。

![nextlevelbuilder/ui-ux-pro-max-skill](https://opengraph.githubassets.com/1/nextlevelbuilder/ui-ux-pro-max-skill)

GitHub：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
