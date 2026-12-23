---
title: "GitHub 日榜精选（12月23日）：5 个值得一看的开源项目"
date: 2026-12-23T08:12:00+08:00
description: "今天的日榜以智能体和开发者工具为主：英伟达的电脑操作智能体、DeepSeek 的分布式文件系统、网站逆向 API、阿里代码审查和极简编程智能体。"
category: tools
image: "https://opengraph.githubassets.com/1/NVIDIA/NOCA"
source: "https://github.com/trending"
---

今天的榜单来自 GitHub 官方 Trending 日榜（12月23日）。今天上榜的以智能体和开发者工具为主，没有真正面向普通用户的生活类应用，所以每个项目我都把边界写清楚了：哪些能折腾、哪些先观望，别误装。

## NVIDIA/NOCA：让 AI 在隔离机器上操作电脑的工具包

![NVIDIA/NOCA](https://opengraph.githubassets.com/1/NVIDIA/NOCA)

英伟达开源的电脑操作智能体（Computer Use Agent）工具包，让 AI 操作桌面、浏览器和终端，但被控的不是你的主机，而是一台隔离的目标机器。

**亮点：**它把智能体跑在沙箱里，被控的是另一台隔离虚拟机，凭据不进沙箱，每一步操作都有记录可查。一个终端可以并行跑多台桌面任务，规划和执行还能用不同模型，带工具审批和动作录制。

**适合谁：**研究智能体安全、想在家里虚拟机上试验电脑自动化的人。注意官方定位是实验性研究工具，不是开箱即用的日常助手，普通用户先观望。

星数约 8,667，许可证 Apache-2.0。GitHub：https://github.com/NVIDIA/NOCA

## deepseek-ai/3FS：为大模型训练和推理造的分布式文件系统

![deepseek-ai/3FS](https://opengraph.githubassets.com/1/deepseek-ai/3FS)

DeepSeek 的高性能分布式文件系统，专为 AI 训练和推理的存储瓶颈而造。

**亮点：**大模型训练时数据喂不饱显卡、推理时 KV 缓存占内存，3FS 用大量 SSD 加高速网络做共享存储层，应用不用关心数据在哪台机器。新版加了纠删码和专用 KVCache 客户端，README 给出的生产集群数据是 240 节点平均读带宽约 0.96 TiB/s（官方自报）。

**适合谁：**做 AI 基础设施、存储系统的人。它不是家用 NAS 软件，需要集群和 RDMA 网络，普通读者当行业风向看即可，别往家里 NAS 上装。

星数约 12,116，许可证 MIT。GitHub：https://github.com/deepseek-ai/3FS

## kalil0321/reverse-api-engineer：把任意网站逆向成 API 客户端

![kalil0321/reverse-api-engineer](https://opengraph.githubassets.com/1/kalil0321/reverse-api-engineer)

把任意网站逆向成带类型定义的 API 客户端，配合 Claude Code、Codex、Cursor 等编程智能体使用。

**亮点：**很多网站没有公开 API，想拿数据只能手动开开发者工具抓请求、复制 cURL 再拼代码。它自动录制浏览器网络流量，让模型直接写出可用的客户端代码，能生成 Python、TypeScript、Go 等 10 种语言，还支持通过 OpenCode 接本地 Ollama 模型。

**适合谁：**想把网页数据接入自己脚本或自托管服务的折腾者。提醒一句：抓取要遵守目标网站的条款和频率，别拿去绕过付费墙或批量爬取。

星数约 7,762，许可证 MIT。GitHub：https://github.com/kalil0321/reverse-api-engineer

## alibaba/open-code-review：阿里内部用了两年的 AI 代码审查工具

![alibaba/open-code-review](https://opengraph.githubassets.com/1/alibaba/open-code-review)

阿里内部用了两年的 AI 代码审查工具开源版，读 Git diff 给出行级精确的审查意见。

**亮点：**通用智能体审代码容易漏文件、行号对不上、质量忽高忽低。它用确定性流水线管住选文件和定位，模型只负责判断；内置多语言规则（空指针、线程安全、XSS、SQL 注入等），兼容 OpenAI 与 Anthropic 接口，可接自有模型端点，README 有中文版。

**适合谁：**自己写代码、维护开源项目或小团队的人。原生模式需要自备模型 API，会产生调用费用。

星数约 59,974，许可证 Apache-2.0。GitHub：https://github.com/alibaba/open-code-review

## earendil-works/pi：极简可扩展的终端编程智能体工具包

![earendil-works/pi](https://opengraph.githubassets.com/1/earendil-works/pi)

极简可扩展的终端编程智能体工具包，含统一多厂商 LLM 接口、智能体运行时和终端界面。

**亮点：**主流编程智能体功能塞满、难改，Pi 只给最小核心，子智能体、计划模式等靠扩展、技能和主题自己拼。一个接口接 OpenAI、Anthropic、Google 等多家模型，可以交互用、脚本调用、RPC 控制，或当 SDK 嵌入自己的应用。

**适合谁：**想自建编程智能体工作流、给家里服务接 AI 的开发者。注意它没有内置权限系统，默认以你的账号权限运行，官方建议放进容器或沙箱里用。

星数约 128,514，许可证 MIT。GitHub：https://github.com/earendil-works/pi

今天这 5 个里，普通折腾者最值得先看的是 reverse-api-engineer 和 open-code-review：一个把网页变接口，一个帮你审代码，都能接本地或自有模型。其余三个更偏研究和基础设施，先收藏看风向就好。
