---
title: "GitHub 日榜精选（12月22日）：5 个值得一看的开源项目"
date: 2026-12-22T08:12:00+08:00
description: "从 GitHub 官方 Trending 日榜精选 5 个项目：旧 Echo 本地语音终端、AI 交易研究 Agent、大模型漏洞扫描器、编程 Agent 工程化套装与设计技能库。"
category: tools
image: "https://opengraph.githubassets.com/1/HuskerMinion/techo5"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 22 日榜单）。这一期很对自托管和本地 AI 的胃口：有把旧设备救活的固件，有能在自家机器上跑的研究工具，也有给大模型和编程 Agent 上保险的套装。

## HuskerMinion / techo5 —— 把旧 Echo 刷成本地 Home Assistant 语音终端

抽屉里吃灰的 Echo Show 有救了。techo5 是一套开放固件，用 Alpine Linux 替代原系统和 Alexa，语音发给自家的 Home Assistant，本地语音流水线可用时断网也能控制。触摸屏还能显示时钟、天气、HA 仪表盘、摄像头和日历，支持 Music Assistant、AirPlay 2、蓝牙和网络电台；签名 OTA 采用 A/B 双槽，更新失败自动回退。约 1707 star，MIT 许可证，今天刚更新。提醒：作者说这是业余项目不是成熟产品，刷机前先核对具体型号并做好备份。

GitHub：https://github.com/HuskerMinion/techo5

## HKUDS / Vibe-Trading —— 可自托管的个人 AI 交易研究 Agent

![Vibe-Trading](https://opengraph.githubassets.com/1/HKUDS/Vibe-Trading)

把一句话的金融问题变成研究报告、可运行回测和模拟组合：行情获取、策略编写、因子检验、回测、组合风险分析串成一条自然语言工作流，有 Web 界面、CLI、API 和 MCP 接入，带 Docker 配置，支持 A 股、港股、美股等数据链路，还有中文 README。约 4.2 万 star，MIT 许可证，更新非常频繁。适合做量化研究、先用回测和模拟盘验证的人；它能接实盘不等于策略可靠，实盘前务必只用只读或模拟模式验证。

GitHub：https://github.com/HKUDS/Vibe-Trading

## NVIDIA / garak —— 给大模型做漏洞扫描的红队工具

![garak](https://opengraph.githubassets.com/1/NVIDIA/garak)

定位类似安全领域的 nmap，只不过扫描对象是大模型。README 说它有 190 多个探针，覆盖提示注入、越狱、数据泄露、幻觉等，支持 Ollama、llama.cpp 的 gguf 本地模型，也支持 OpenAI 兼容接口等云端服务，输出 JSONL 报告。约 1.2 万 star，Apache-2.0 许可证。家里跑着本地模型、又准备开放给家人或访客用的人，值得先给自己的模型扫一遍；它是命令行工具，全量扫描耗时，先挑少量探针试。

GitHub：https://github.com/NVIDIA/garak

## affaan-m / ECC —— 给编程 Agent 套上工程化工作流

![ECC](https://opengraph.githubassets.com/1/affaan-m/ECC)

给 Claude Code、Codex、Cursor 等编程 Agent 用的一整套技能、规则、Hooks、记忆和安全扫描，把「先规划、写测试、实现、审查、验证、记住经验」沉淀成固定流程，不用每次重复交代。README 列出 72 个专用 Agent、329 个 Skills，有简体中文 README，还带 AgentShield 扫描提示词与 MCP 配置风险。约 32.6 万 star，MIT 许可证，今天刚更新。体量很大，别未经审查整包启用全部 Hooks；开源版免费，托管版 ECC Pro 是付费服务，别混淆。

GitHub：https://github.com/affaan-m/ECC

## MengTo / Skills —— 专治 AI 做页面「不好看」的设计技能库

![Skills](https://opengraph.githubassets.com/1/MengTo/Skills)

DesignCode 作者 Meng To 开源的 Agent Skills 集合，把落地页、游戏、3D 效果里的具体做法拆成可复用的 SKILL.md，交给 Codex、Claude Code 等工具就能用。README 目录里 Web design 117 项、Game development 52 项、3D rendering 51 项，还有「Image to Code」「No AI Design Slop」这类直击痛点的技能。约 1.2 万 star，MIT 许可证。适合用 AI 做个人网站、学习小游戏、互动页面的人；按单个项目挑技能，别一次把整个库塞进上下文。

GitHub：https://github.com/MengTo/Skills
