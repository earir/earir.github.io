---
title: "GitHub 日榜精选（12月19日）：5 个值得一看的开源项目"
date: 2026-12-19T08:12:00+08:00
description: "从 GitHub 官方 Trending 日榜精选 5 个项目：AI 插件与技能包、开源驾驶辅助、可自托管的数据目录。"
category: tools
image: "https://opengraph.githubassets.com/1/openai/plugins"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 19 日榜单）。这一期 AI 编程的「插件」和「技能包」占了大半，但也有一个很接地气的开源驾驶辅助系统，和一个能自己搭的数据目录平台，挑了 5 个最值得点开看看的。

## openai / plugins —— OpenAI 官方的 Codex 插件示例合集

OpenAI 官方整理的一套 Codex 插件示例，每个插件自带配置，还能附带技能、MCP 配置、命令和钩子。里面有连接 Figma、Notion 的，也有做 iOS 应用、网页应用、Google Slides 的。普通人能理解的点是：给 AI 编程助手装上插件，它就能直接连上你日常用的工具干活，而不是只在聊天框里出主意。约 1.2 万 star。

GitHub：https://github.com/openai/plugins

## google-gemini / gemini-skills —— 给编程助手补课的 Gemini 技能包

![gemini-skills](https://opengraph.githubassets.com/1/google-gemini/gemini-skills)

新模型 API 更新太快，AI 编程助手经常写出过时的调用代码。这个技能包就是给助手补课的「说明书」：覆盖 Gemini 的文本、图像、音乐生成、语音、RAG 和实时音视频等用法，能装到 Claude Code、Cursor、Codex 等主流助手里。据项目自己的评测，加了技能后生成正确 API 代码的比例明显提升。Apache 2.0 许可证，约 6.6 千 star。注意它声明不是 Google 官方支持产品。

GitHub：https://github.com/google-gemini/gemini-skills

## commaai / openpilot —— 给自家车升级驾驶辅助的开源系统

![openpilot](https://opengraph.githubassets.com/1/commaai/openpilot)

今天榜单里最贴近普通人生活的一个。openpilot 是开源的驾驶辅助系统，支持 300 多款车型，配合 comma 的硬件和对应线束，能给原本只有基础辅助的车升级车道居中、自适应巡航等能力。老牌项目，约 6.6 万 star，MIT 许可证。必须提醒：官方明确说这是研究用途的 Alpha 质量软件，不是成品，上路使用要自己确认当地法规，别把它当成自动驾驶。

GitHub：https://github.com/commaai/openpilot

## shanraisshan / claude-code-best-practice —— 把随手提问变成工程流程的实战手册

![claude-code-best-practice](https://opengraph.githubassets.com/1/shanraisshan/claude-code-best-practice)

用 AI 编程助手的人越来越多，但多数人还停留在「随口问一句」。这份最佳实践合集把子代理、命令、技能、钩子、MCP、插件、记忆和上下文管理这些概念系统讲清，还整理了 84 条技巧和一套从调研、计划、执行、审查到发布的完整工作流。适合正在用 AI 折腾网站、NAS 脚本，想让它干活更靠谱的人。MIT 许可证，约 7.4 万 star，README 标注 12 月 18 日刚更新。

GitHub：https://github.com/shanraisshan/claude-code-best-practice

## unitycatalog / unitycatalog —— 可自托管的数据与 AI 资产目录

![unitycatalog](https://opengraph.githubassets.com/1/unitycatalog/unitycatalog)

进阶向的一个。它是开源的数据与 AI 资产目录平台，一个界面统一管理表格数据、文件、函数、AI 模型和 Agent 资产，兼容 Delta Lake、Iceberg、Parquet 等格式，可以用 Docker Compose 自己搭起来。家里数据和模型越攒越多的人，会懂「有个统一目录」有多省事。Apache 2.0 许可证，约 4 千 star；官方提醒 API 还在演进，不保证稳定，适合尝鲜不适合押注。

GitHub：https://github.com/unitycatalog/unitycatalog
