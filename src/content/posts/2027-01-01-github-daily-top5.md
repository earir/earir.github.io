---
title: "GitHub 日榜精选（1月1日）：5 个值得一看的开源项目"
date: 2027-01-01T08:10:00+08:00
description: "新年第一天的日榜：字节的长任务 Agent、能边看边聊的多模态模型、AI 安全测试、自托管任务编排，还有一个给老显卡松绑的工具。"
category: tools
image: "https://opengraph.githubassets.com/1/bytedance/deer-flow"
source: "https://github.com/trending"
---

数据来自 GitHub 官方 Trending 日榜（2027 年 1 月 1 日榜单）。今天榜单里前排有不少是近几天刚介绍过的老面孔，避开重复后精选 5 个：两个 Agent 相关、一个多模态模型、一个自托管编排引擎，和一个玩老显卡的人会感兴趣的解锁工具。

## 1. bytedance/deer-flow——字节开源的长任务 Agent，能研究、写代码、做成品

DeerFlow 是字节跳动开源的「超级 Agent 框架」，2.0 版是完全重写的。它要解决的问题是：普通对话式 AI 问一句答一句，遇到要查资料、拆步骤、跑几十分钟的活儿就容易半途而废。DeerFlow 把子 Agent、记忆、沙箱、技能（Skills）和消息网关打包成一个开箱可用的运行时，让 Agent 能自己规划、派活给子 Agent、在沙箱里执行命令和读写文件，最后交出研究报告、幻灯片、看板这类成品。模型不绑定厂商，任何 OpenAI 兼容接口都能接，官方建议用长上下文、工具调用强的模型；部署推荐 Docker，也可以本地跑。提醒一句：它能执行命令和改文件，官方明确说只适合本地可信环境，对外暴露前务必先读安全说明，别把管理账号开到公网。

- 适合谁：想在自己机器上搭一个能干长活的 Agent 的人；做深度研究、内容流水线、数据处理的创作者和开发者。
- Star 数：88,260（2027-01-01 核查）｜许可证：MIT
- 链接：https://github.com/bytedance/deer-flow

## 2. OpenBMB/MiniCPM-o——边看、边听、边说、边干活的多模态模型

![OpenBMB/MiniCPM-o](https://opengraph.githubassets.com/1/OpenBMB/MiniCPM-o)

MiniCPM-o 是面壁智能和清华 THUNLP 开源的多模态模型系列，12 月 29 日刚开源 5.5 版。它和普通「你说完它再答」的语音助手不同：主打全双工——持续看着视频、听着声音的同时就能说话、思考和调用工具，你中途插话它也能立刻调整。5.5 是 35B-A3B 的 MoE 架构（总参数大、每次实际激活的少），官方称在 M4 iPad 上就能本地实时运行，量化后内存占用约 7.58GiB；权重有 BF16、GGUF、AWQ、GPTQ 多种格式，支持 vLLM、llama.cpp 等主流推理框架，代码和权重都是 Apache-2.0。普通读者不用自己部署也能先在官方平台试；想本地跑的，Mac 和带显卡的机器可以从量化版小试，纯 CPU 的低配 NAS 就别硬扛了。

- 适合谁：对本地多模态、实时语音交互感兴趣的人；想给家里设备加一个「能看能听」的本地大脑的玩家。
- Star 数：28,030（2027-01-01 核查）｜许可证：Apache-2.0
- 链接：https://github.com/OpenBMB/MiniCPM-o

## 3. KeygraphHQ/shannon——AI 渗透测试员，只报能真实打穿的漏洞

![KeygraphHQ/shannon](https://opengraph.githubassets.com/1/KeygraphHQ/shannon)

自己写了个网站或小应用，最怕上线后被人钻空子；请人做渗透测试一年一次又太贵。Shannon 是个开源的 AI 渗透测试 Agent：它先读你的源码，找出可能的攻击路径，再用浏览器自动化和命令行工具对运行中的应用发起真实攻击，只有能复现出攻击证明的漏洞才写进报告——官方口号是「打不穿就不报」，避免扫描器那种一堆误报。报告有 PDF、Markdown 和 SARIF 格式，能接 GitHub Actions 在每次发布前自动测；模型自带 Key，支持多家厂商，也能接 Ollama、vLLM 等本地模型，数据留在自己环境里。需要 Docker 和 Node.js 22+。特别提醒：它会真实执行攻击，只能测自己拥有或已获书面授权的应用，不要对生产环境和别人的站点使用。

- 适合谁：独立开发者、自己维护网站和小应用的人；想在发布前给自家服务做一次安全体检的团队。
- Star 数：55,990（2027-01-01 核查）｜许可证：AGPL-3.0
- 链接：https://github.com/KeygraphHQ/shannon

## 4. hatchet-dev/hatchet——可自托管的任务编排引擎，后台活儿不再丢

![hatchet-dev/hatchet](https://opengraph.githubassets.com/1/hatchet-dev/hatchet)

定时抓取、批量处理、Agent 长任务这类后台活儿，写个脚本用 cron 跑起来容易，难的是失败重试、进度查看、任务之间排队和限流。Hatchet 是个开源的编排引擎，把队列、自动重试、定时任务、事件触发、实时监控面板打包在一起，支持 Python、TypeScript、Go、Ruby。它的一个实在之处是只用 Postgres 做持久化，不用再维护 Redis、RabbitMQ 一堆组件，自托管相对省心，仓库带 docker-compose；也有官方云版可以先试再决定。功能偏「工程级」，个人小脚本用它有点重，但如果你在 NAS 或小服务器上跑着好几个自动化任务、开始被「任务到底跑没跑」困扰，它值得看一眼。

- 适合谁：在自家服务器上跑多个自动化/Agent 任务、需要可靠重试和监控的人；小团队做后台任务系统选型时也可参考。
- Star 数：8,747（2027-01-01 核查）｜许可证：MIT
- 链接：https://github.com/hatchet-dev/hatchet

## 5. physicsdolphin/nv-uefi-unlocker——给 GTX 16 到 RTX 40 老显卡「松绑」的工具

![physicsdolphin/nv-uefi-unlocker](https://opengraph.githubassets.com/1/physicsdolphin/nv-uefi-unlocker)

这是今天榜单里最「民间高手」的一个：一个 UEFI 预驱动工具，从 U 盘启动、在显卡驱动加载前动手，解除 GTX 16、RTX 20/30/40 系消费卡在张量计算上被限制的性能，部分型号还能回收被屏蔽的计算单元。项目给出了大量逐卡实测记录，称 FP16/BF16/TF32 张量吞吐最高约 2.6 倍，图像/视频生成也有可观提升；不刷 VBIOS，断电即恢复原状。家里有 3060 这类卡跑本地 AI 绘图、视频生成的，看了很难不心动。但必须把丑话说前面：这是动硬件底层状态的工具，兼容性逐卡不同，睡眠唤醒、Secure Boot 等都有坑，操作前务必通读项目的 FAQ 和兼容性矩阵，重要机器先别拿来练手，增益也受功耗墙限制，别指望老卡变新卡。

- 适合谁：手里有 GTX 16–RTX 40 系显卡、跑本地 AI 想榨干性能的玩家；纯办公和游戏用户没必要折腾。
- Star 数：7,742（2027-01-01 核查）｜许可证：GPL-2.0
- 链接：https://github.com/physicsdolphin/nv-uefi-unlocker

新年第一天，先祝大家 2027 年顺顺利利。榜单天天有，工具挑适合自己的用就好，不必个个都装。
