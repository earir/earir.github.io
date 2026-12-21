---
title: "GitHub 日榜精选（12月21日）：5 个值得一看的开源项目"
date: 2026-12-21T08:12:00+08:00
description: "从 GitHub 官方 Trending 日榜精选 5 个项目：本地语音工作室、代理界面协议、高速编程代理、谷歌数字人模型与代理自进化框架。"
category: tools
image: "https://opengraph.githubassets.com/1/debpalash/VoiceStudio"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 21 日榜单）。这一期 AI 味很浓，但方向很实在：有能在自己电脑上跑的语音工具，也有让代理更好用的协议和框架。

## debpalash / VoiceStudio —— 在自己设备上跑的 AI 语音工作室

号称开源版 ElevenLabs，而且完全本地运行：声音克隆、声音设计、视频配音、听写转录、有声书制作，支持 646 种语言。数据不出自己的电脑，对在意隐私、又想给视频配音或把文章读成有声书的人很友好。约 13.1 万 star，AGPL-3.0 许可证，更新活跃。提醒：克隆声音请只用自己或已获授权的声音，默认模型权重是非商业授权，商用前先看清。

GitHub：https://github.com/debpalash/VoiceStudio

## ag-ui-protocol / ag-ui —— 让 AI 代理接进任何应用的开放协议

![ag-ui](https://opengraph.githubassets.com/1/ag-ui-protocol/ag-ui)

代理和普通接口不一样：它要流式输出、中途调工具、暂停等人工确认。AG-UI 把这些统一成一套事件协议，同一个代理可以同时驱动网页、手机应用和终端，不用每个前端各写一套对接。约 2.3 万 star，MIT 许可证，1.0 规范已经稳定。适合正在把代理做进自家产品的人；普通用户知道有这么个「统一插头」就行。

GitHub：https://github.com/ag-ui-protocol/ag-ui

## 1jehuang / jcode —— 用 Rust 写的高速编程代理

![jcode](https://opengraph.githubassets.com/1/1jehuang/jcode)

主打快和省内存：多个代理会话共用一个后台进程并行干活，还能互相发消息协作。作者给出的测试里，多开会话的额外内存占用只有几 MB 量级，启动也很快。约 2.3 万 star，MIT 许可证。适合同时开好几个 AI 编程会话、又嫌现有工具吃内存的人；它更新非常快，尝鲜前建议先看版本说明。

GitHub：https://github.com/1jehuang/jcode

## google / GNM —— 谷歌开源的参数化数字人模型

![GNM](https://opengraph.githubassets.com/1/google/GNM)

GNM 是一套开源的 3D 参数化人体模型生态，目前先放出了高精度的人头模型和配套的感知工具：给一张普通照片或一段单目视频，就能拟合出带表情和姿态的 3D 头部网格，连眼球、牙齿、舌头都有。约 4179 star，Apache-2.0 许可证，12 月 17 日刚更新了感知部分。偏研究和图形开发，适合做数字人、虚拟试戴、动画的人收藏跟进。

GitHub：https://github.com/google/GNM

## google-research / harness2 —— 让代理自己改进自己的框架

![harness2](https://opengraph.githubassets.com/1/google-research/harness2)

模型不动，只优化模型外面那层「脚手架」：提示词、工具、记忆、技能等八个部件。Harness² 让代理在做任务的同时对比不同做法、把经验沉淀下来，下次做得更好。约 3.1 万 star，Apache-2.0 许可证。偏研究向，适合在玩多代理、想理解「代理为什么越用越顺手」的人，普通用户先观望即可。

GitHub：https://github.com/google-research/harness2
