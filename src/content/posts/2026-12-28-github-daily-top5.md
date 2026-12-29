---
title: "GitHub 日榜精选（12月28日）：5 个值得一看的开源项目"
date: 2026-12-28T08:06:00+08:00
description: "跨年前最后一个周一的日榜：给 Agent 装眼睛的多平台采集、本地语音转文字、开源软件大合集、Google 优化求解器和 LinkedIn 技能包。"
category: tools
image: "https://opengraph.githubassets.com/1/Panniantong/Agent-Reach"
source: "https://github.com/trending"
---

今天的榜单来自 GitHub 官方 Trending 日榜（2026 年 12 月 28 日）。精选 5 个偏本地 AI、自托管和效率方向的项目，star 数和许可证都已核实。

## Agent-Reach：给 AI Agent 装上「眼睛」的多平台采集 CLI

本地 Agent 最大的短板是看不到外面的世界：X、Reddit、YouTube、GitHub、Bilibili、小红书的内容，一个个接 API 又贵又麻烦。Agent-Reach 把这些平台的读取和搜索收进一条命令行工具，主打零 API 费用，Python 实现，可以装在 NAS 或 Mac 上，给自己的本地 Agent 当信息入口，做选题调研、查资料、看舆情都方便。提醒一句：它本质是抓取类工具，使用时注意各平台的服务条款和账号风险，只读、低频为宜。

适合谁：玩本地 Agent、想让 Agent 自己查资料的人。Star 约 12.7 万，MIT 许可证。

GitHub：https://github.com/Panniantong/Agent-Reach

## whisper：OpenAI 开源的本地语音转文字，离线转录的事实标准

录音转文字要么上传云端、要么按分钟付费，隐私和费用都是问题。Whisper 是 OpenAI 开源的多语言语音识别模型，可以完全在自己电脑或 NAS 上运行，会议录音、播客、视频字幕、语音笔记都能离线转成文字，数据不出门。生态极成熟，大量字幕生成、会议纪要工具都以它为底座，中文识别可用。仓库本身是命令行和库，普通用户配合现成的图形界面工具会更顺手。

适合谁：想给家里电脑加离线转录、做字幕、整理语音笔记的人。Star 约 11.6 万，MIT 许可证。

![whisper 项目预览图](https://opengraph.githubassets.com/1/openai/whisper)

GitHub：https://github.com/openai/whisper

## everything：把主流商业软件逐个重做成开源替代品

Puter 团队这个单仓库项目的野心写在名字里：从零重建并开源全世界的软件。已经包含电子表格、文档、演示、白板、PDF、笔记、会议、团队聊天、邮箱、日历、图片和视频编辑、CAD、任务、CRM、记账等一大批应用，每个都有在线体验站，也有源码可自行部署，契合自托管思路，还有简体中文 README。项目 2026 年 10 月才创建，各子应用成熟度参差，重要文档使用前先自行验证兼容性。

适合谁：喜欢自托管、想找免费替代软件的 NAS 玩家和普通办公用户。Star 约 1.44 万，MIT 许可证。

![everything 项目预览图](https://opengraph.githubassets.com/1/HeyPuter/everything)

GitHub：https://github.com/HeyPuter/everything

## or-tools：Google 开源的优化求解器，排班路径难题的经典解法

有些问题靠人排不出来：几十辆车的配送路线、几百人的轮班表、仓库装箱、生产排程，约束一多就爆炸。or-tools 是 Google 长期维护的组合优化与线性规划工具库，专门解这类题，有 Python 接口，普通开发者也能上手，Apache 2.0 可商用，至今仍在高频更新。普通人未必直接用它，但很多「AI 排班」「智能调度」工具背后的引擎就是它，认识一下不亏。

适合谁：做排班、配送、库存优化的开发者、小商家和数据分析爱好者。Star 约 1.59 万，Apache-2.0 许可证。

![or-tools 项目预览图](https://opengraph.githubassets.com/1/google/or-tools)

GitHub：https://github.com/google/or-tools

## linkedin-skills：12 个给编程 Agent 用的 LinkedIn 运营技能包

做个人品牌最耗时间的是想选题和把文字写得像真人。linkedin-skills 是一组 Agent Skills，帮写更像真人的 LinkedIn 帖子、生成能引发互动的评论、分析信息流、规划发布节奏，全部在终端里完成，即装即用，思路还能迁移到其他平台的内容运营。涉及平台自动化时注意 LinkedIn 服务条款，建议只用于辅助写作、人工发布。

适合谁：做个人品牌、出海业务、经营 LinkedIn 的创作者和职场人。Star 约 8030，MIT 许可证。

![linkedin-skills 项目预览图](https://opengraph.githubassets.com/1/sergebulaev/linkedin-skills)

GitHub：https://github.com/sergebulaev/linkedin-skills
