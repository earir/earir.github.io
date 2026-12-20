---
title: "GitHub 日榜精选（12月20日）：5 个值得一看的开源项目"
date: 2026-12-20T08:12:00+08:00
description: "从 GitHub 官方 Trending 日榜精选 5 个项目：自托管相册、本地大模型推理、自制定位器、AI 技能库与本地知识框架。"
category: tools
image: "https://opengraph.githubassets.com/1/immich-app/immich"
source: "https://github.com/trending"
---

今天的精选来自 GitHub 官方 Trending 日榜（2026 年 12 月 20 日榜单）。这一期很对自托管和本地 AI 爱好者的胃口：有能装在自家 NAS 上的相册、能在自己电脑上跑大模型的推理引擎，还有一个「自己做 AirTag」的老牌项目。

## immich-app / immich —— 把全家照片搬回自家 NAS 的相册

家里照片越攒越多，手机空间不够、云相册年年续费。Immich 是高性能的自托管照片与视频管理方案，装在自己的 NAS 或小主机上，手机自动备份、按人脸和地点整理、时间线浏览，体验接近大厂云相册，但数据全在自己手里。约 12.2 万 star，AGPL-3.0 许可证，更新非常活跃。适合家里有 NAS、想摆脱云相册订阅的人；提醒一句，照片是大事，自己托管就要自己做好备份。

GitHub：https://github.com/immich-app/immich

## antirez / ds4 —— 在自己电脑上跑 DeepSeek 的本地推理引擎

![ds4](https://opengraph.githubassets.com/1/antirez/ds4)

Redis 作者 antirez 的新项目，专门为 DeepSeek 4 Flash 和 PRO 写的本地推理引擎，支持苹果 Metal、英伟达 CUDA 和 AMD ROCm。说白了，就是让大模型在你自己的机器上跑起来，不用把数据发到云端。约 2.5 万 star，MIT 许可证。适合手里有大内存 Mac 或独立显卡、想试本地大模型的人；普通办公电脑就别硬上了，硬件门槛摆在那里。

GitHub：https://github.com/antirez/ds4

## seemoo-lab / openhaystack —— 自己动手做「AirTag」

![openhaystack](https://opengraph.githubassets.com/1/seemoo-lab/openhaystack)

今天榜单里最有极客趣味的一个。OpenHaystack 让你用便宜的蓝牙硬件自制定位器，借苹果庞大的「查找」网络来定位自己的物品，原理和 AirTag 一样，但完全开源。约 1.5 万 star，AGPL-3.0 许可证。适合爱折腾、想给自行车或行李加个定位的人；它需要一点动手能力，成品体验也别和原厂 AirTag 比。

GitHub：https://github.com/seemoo-lab/openhaystack

## sickn33 / agentic-awesome-skills —— 3823 个 AI 代理技能的大合集

![agentic-awesome-skills](https://opengraph.githubassets.com/1/sickn33/agentic-awesome-skills)

给 Claude Code、Codex、Cursor、Gemini CLI 这些 AI 编程助手准备的技能库，一口气收了 3823 多个可复用的技能，还带本地目录发现和计划预览。约 5.2 万 star，MIT 许可证。适合正在用 AI 助手干活、想给它扩充「本事」的人；技能多不等于都好用，挑之前先看说明，别一股脑全装上。

GitHub：https://github.com/sickn33/agentic-awesome-skills

## HiveForensics-AI / knolo-core —— 让 AI 代理之间共享知识的本地框架

![knolo-core](https://opengraph.githubassets.com/1/HiveForensics-AI/knolo-core)

进阶向的一个。它把知识打包成可移植、可验证的「知识镜像」，通过 MCP 在本地挂载给 AI 代理用，本地优先、不需要向量数据库，还能证明代理到底用了哪份知识。约 446 star，Apache 2.0 许可证，项目还年轻。适合在玩多代理、想让几个 AI 共用一份可信知识库的人尝鲜，普通用户先收藏观望即可。

GitHub：https://github.com/HiveForensics-AI/knolo-core
