---
title: "GitHub 日榜精选（12月26日）：5 个值得一看的开源项目"
date: 2026-12-26T08:04:00+08:00
description: "今天的日榜主题很集中：让编程 Agent 离开工位也能干活、给 AI 应用加上追踪和沙箱，还有把旧 Echo 改成本地语音卫星的玩法。"
category: tools
image: "https://opengraph.githubassets.com/1/Gamer92000/echo-dot-assist"
source: "https://github.com/trending"
---

以下 5 个项目选自 2026 年 12 月 26 日 GitHub Trending 日榜，优先挑普通人能用上、能自托管、和本地 AI 相关的，star 数为当天仓库主页显示值。

## Gamer92000/echo-dot-assist：旧 Echo 变成本地语音卫星

家里吃灰的旧 Echo 只能连亚马逊云，隐私和可用性都受制于人。这个项目把 Echo Dot 2/3、Echo 2 等旧设备改造成 Home Assistant 的本地语音卫星：保留亚马逊的麦克风处理和唤醒词引擎，去掉 Alexa，换成一个小守护进程，以 ESPHome 或 Wyoming 协议接入 HA，全程不走亚马逊云。还能当多房间音乐播放器、蓝牙音箱和蓝牙代理，多台设备只有离你最近的一台应答。适合已经在用 Home Assistant、家里有闲置 Echo 的人。**提醒：作者明确标注代码未经审计，安装要解锁 bootloader 写系统分区，有变砖风险，部分型号还要开壳焊线——只适合拿闲置设备练手，别动主力设备。**约 3,749 star，MIT 许可证，12 月 25 日刚发布新 beta，更新很勤。

![Gamer92000/echo-dot-assist](https://opengraph.githubassets.com/1/Gamer92000/echo-dot-assist)

GitHub：https://github.com/Gamer92000/echo-dot-assist

## ccch1mneyyy/dsh-Go：把多个编程 Agent 装进口袋

编程 Agent 平时绑在电脑终端前，人一离开工位就断线。dsh-Go 是 DeepSeek Harness 及其他编程 Agent 的社区客户端，覆盖安卓、iOS、鸿蒙和桌面系统，一个 App 里能切换 Claude Code、Codex、Gemini CLI、OpenCode 等多个 Agent。它支持手机本机运行，也能通过 SSH 或局域网网关遥控电脑、Mac、服务器上的 Agent；还有「蜂窝地图」让多台设备上的 Agent 分工协作、统一审批，API Key 填一次多 Agent 共用，带简体中文界面。适合同时用多个编程 Agent、想在手机上派活和审批的人。注意它是非官方社区客户端，模型费用按自己配置的服务商计，安卓需侧载 APK、iOS 需自签。约 7.8 万 star，AGPL-3.0 许可证，12 月 23 日发布 v2.3.3。

![ccch1mneyyy/dsh-Go](https://opengraph.githubassets.com/1/ccch1mneyyy/dsh-Go)

GitHub：https://github.com/ccch1mneyyy/dsh-Go

## pingdotgg/t3code：编程 Agent 的统一控制面

和上一个方向相近但分工不同：t3code 让 Agent 跑在你自己的电脑上，它负责统一的遥控与审批界面，桌面、Web、手机三端看到同一批会话。支持 Claude Code、Codex、OpenCode、GitHub Copilot 等多种 Agent，同一会话中途能换模型、能让一个 Agent 把任务交给另一个；可通过局域网、Tailscale 连接任意机器；Git 整合很深，每个会话独立 worktree，审查 diff、提交、开 PR 一键完成。它不转售 token，直接驱动你已登录的订阅。适合重度使用编程 Agent、想多设备接管会话的开发者。约 11.2 万 star，MIT 许可证（商标不在授权内），版本号还在 0.1.x，迭代很快。

![pingdotgg/t3code](https://opengraph.githubassets.com/1/pingdotgg/t3code)

GitHub：https://github.com/pingdotgg/t3code

## mlflow/mlflow：可自托管的 AI 工程平台

自己跑本地模型和 Agent 时，「它到底干了什么、花了多少钱、改完提示词变好还是变坏」往往只能靠日志硬看。MLflow 是老牌开源 AI 工程平台：全链路追踪、系统化评估、提示词版本管理、AI Gateway（统一路由、限流、故障转移、成本控制），全套可以用 Docker 跑在自有基础设施上，支持 Ollama、DeepSeek、Qwen 等模型，一行命令就能在本地起服务。适合在 NAS 或家里服务器上自托管 AI 应用、想给它加上追踪与评估的人；做量化回测的实验管理也能复用。提醒：功能全意味着体量大，家庭场景先只用追踪和评估子集。约 3 万 star，Apache-2.0 许可证，12 月 21 日发布 3.19.0。

![mlflow/mlflow](https://opengraph.githubassets.com/1/mlflow/mlflow)

GitHub：https://github.com/mlflow/mlflow

## pydantic/monty：给 AI 写的代码准备的极速沙箱

让 Agent 执行自己生成的代码，用容器沙箱又慢又贵，直接在本机跑又怕它乱动文件、读环境变量、联网。Monty 是 Pydantic 团队用 Rust 写的 Python 沙箱，沙箱内不存在文件系统、环境变量和网络，只能通过你显式传入的函数与宿主交互；官方数据是取一个新沙箱不到 1 毫秒。它是 Pydantic AI 中 Code Mode 的执行引擎，有 Python、JS/TS、Rust 三种包。适合自己写 Agent 或自动化脚本、需要安全执行模型生成代码的开发者。注意它运行的是 Python 子集，不是完整 CPython，复杂代码和第三方库未必能跑。约 1 万 star，MIT 许可证。

![pydantic/monty](https://opengraph.githubassets.com/1/pydantic/monty)

GitHub：https://github.com/pydantic/monty
