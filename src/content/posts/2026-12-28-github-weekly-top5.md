---
title: "GitHub 周榜精选（12月22日–12月27日）：本周飙升的 5 个开源项目"
date: 2026-12-28T08:08:00+08:00
description: "本周周榜：5 美元芯片跑 LTE、25MB 桌面 Agent、Rust 写的 Windows 面板、开源 3D 角色编辑器和给 Agent 用的 3D 引擎。"
category: tools
image: "https://opengraph.githubassets.com/1/jonathanmuller/NoModem"
source: "https://github.com/OpenGithubs/github-weekly-rank"
---

榜单来源是 OpenGithubs 周榜（2026 年 12 月 22 日至 12 月 27 日，按周 Star 增长排名），并对照了 GitHub 官方 Trending 周榜。精选 5 个偏效率工具和普通人能看懂方向的项目，star 数、本周增长和许可证都已核实。

## NoModem：5 美元的 ESP32-S3 芯片，硬跑出 LTE 蜂窝网络

本周增长第 3 名，硬核得离谱：一块约 5 美元的 ESP32-S3 开发板，没有基带芯片、没有 SIM 卡，作者用它的 Wi-Fi 射频软件定义出一部 LTE 手机，带 SoftSIM、真实 IP、UDP 和 TCP 套接字，还附带一个只接收的基站扫描器。对普通人来说它暂时不是拿来用的产品，但它证明了「通信硬件的门槛正在被软件拆掉」，玩嵌入式和无线电的人看完很难不心动。

适合谁：嵌入式、无线通信爱好者和爱折腾硬件的人。Star 约 1.21 万，本周增长约 9692，AGPL-3.0 许可证。

GitHub：https://github.com/jonathanmuller/NoModem

## DeskDive：≤25MiB 的 Rust 桌面 Agent，语音文字指挥电脑

用语音或文字指挥电脑干活的桌面 Agent 正在扎堆，DeskDive 的卖点是小和快：Rust 原生实现，体积不超过 25MiB，跨 Linux、macOS、Windows，官方称屏幕捕获延迟小于 6 毫秒。可以接 DeepSeek、Gemini Live、Ollama 等任意模型，模型能本地跑；带 MCP 供编程 Agent 调用；随时可以人工接管。提醒：桌面控制类 Agent 权限很高，建议先在非主力机器或虚拟机里试，重要操作保持人工确认。

适合谁：想试 AI 操作桌面、又希望模型可本地跑的效率工具爱好者。Star 约 6685，本周增长约 3381，Apache-2.0 许可证。

![DeskDive 项目预览图](https://opengraph.githubassets.com/1/lymvista/DeskDive)

GitHub：https://github.com/lymvista/DeskDive

## smooth：Rust 写的 Windows 11 状态栏与开始面板

Windows 11 自带的任务栏和开始菜单一直有人嫌慢、嫌不好看。smooth 用 Rust 重做了一套：状态栏、主面板、开始菜单和窗口切换器，一体化替代，追求轻快和顺滑的动画。适合喜欢把桌面折腾成自己顺手样子的 Windows 用户，装之前建议先看仓库的截图和安装说明，确认和自己的使用习惯对得上。

适合谁：Windows 11 用户、桌面美化和效率工具爱好者。Star 约 8693，本周增长约 3223，GPL-3.0 许可证。

![smooth 项目预览图](https://opengraph.githubassets.com/1/fursonek/smooth)

GitHub：https://github.com/fursonek/smooth

## humanoit：开源 3D 角色编辑器，捏脸捏身材做发型

做 3D 角色的专业软件要么贵、要么学习曲线陡。humanoit 是开源的 3D 角色编辑器，支持身体和面部雕刻、基于发丝的发型梳理、服装设计和动画，一站式把角色从捏出来到动起来。适合独立游戏开发者、做虚拟形象和动画短片的创作者，零成本先试手，成熟度再边用边看。

适合谁：独立游戏开发者、虚拟形象和动画创作者。Star 约 8252，本周增长约 4083，MIT 许可证。

![humanoit 项目预览图](https://opengraph.githubassets.com/1/azakhary/humanoit)

GitHub：https://github.com/azakhary/humanoit

## bob：给 AI Agent 用的 3D 建模渲染引擎，一个小文件零依赖

bob 的定位很新：不是给人用的 3D 软件，而是给 AI Agent 用的 3D 建模、灯光和渲染引擎，一个小文件、零依赖。Agent 通过代码描述场景，它负责建模和出图，适合让 Agent 自动生成产品图、场景预览和示意图。配合本地 Agent 玩的人可以留意这个方向：以后「让 AI 画一张 3D 图」可能不再是抽卡，而是可控的建模渲染。

适合谁：玩本地 Agent、想让 Agent 生成 3D 图像和场景的人。Star 约 4392，本周增长约 1905，MIT 许可证。

![bob 项目预览图](https://opengraph.githubassets.com/1/Bndrwe/bob)

GitHub：https://github.com/Bndrwe/bob
