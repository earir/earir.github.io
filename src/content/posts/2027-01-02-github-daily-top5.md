---
title: "GitHub 日榜精选（1月2日）：5 个值得一看的开源项目"
date: 2027-01-02T08:02:00+08:00
description: "今日 GitHub Trending 精选：终端工作台 motty、本地模型适配 llmfit、osv-scanner、语音 Agent 与 Ladybird 浏览器。"
category: tools
image: "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1200"
source: "https://github.com/trending"
---

榜单来源：GitHub 官方 Trending 日榜（2027 年 1 月 2 日查看）。今天榜单前排有不少近几天刚介绍过的老面孔，避开重复后精选 5 个，偏自托管、本地 AI 和日常效率。star 数为查看时核查数据。

## 1. t8y2/motty——SSH、SFTP、远程桌面装进一个窗口

家里有 NAS、小主机、云服务器的人，终端窗口总是开一排。motty 把 SSH、SFTP 文件传输、端口转发、VNC/RDP 远程桌面，还有 AI 助手和 MCP 集成放进同一个原生窗口里，不用 WebView，还能用 Docker 在浏览器里跑。适合经常远程管家里几台机器的人，一个窗口全搞定。

- 适合谁：多台机器要远程管理、又不想装一堆客户端的人
- Star 数：6,891（2027-01-02 核查）｜许可证：Apache-2.0
- 链接：https://github.com/t8y2/motty

## 2. AlexsJones/llmfit——一条命令测你的机器能跑哪些大模型

本地跑大模型最头疼的是选型：这个模型我的内存够不够、速度快不快？llmfit 收录了数百个模型和服务商，一条命令按你的硬件给出能跑的清单。想在 Mac 或小主机上试本地模型又怕下错大文件，先跑它摸底，能省很多时间和硬盘。

- 适合谁：想本地跑模型、先想知道自己机器上限的人
- Star 数：42,459（2027-01-02 核查）｜许可证：MIT
- 链接：https://github.com/AlexsJones/llmfit

## 3. google/osv-scanner——给你的项目依赖做漏洞体检

自己写的小工具、家里跑的服务，依赖包里有没有已知漏洞，平时很难知道。osv-scanner 是 Google 开源的扫描工具，读取项目依赖清单，对照 OSV 漏洞数据库，一条命令列出有问题的包和修复版本。适合在 NAS 或小主机上跑自建服务、想定期体检的人。

- 适合谁：自建服务多、关心依赖安全的人
- Star 数：12,623（2027-01-02 核查）｜许可证：Apache-2.0
- 链接：https://github.com/google/osv-scanner

## 4. huggingface/speech-to-speech——用开源模型搭语音 Agent

Hugging Face 官方项目，把语音识别、大模型、语音合成串成能对话的语音助手，全用开源模型，可本地部署。家里想做语音控制、陪聊机器人，或者给老人做语音问答的，可以从它开始搭。

- 适合谁：想自建语音助手、不想把录音送上云的人
- Star 数：14,742（2027-01-02 核查）｜许可证：Apache-2.0
- 链接：https://github.com/huggingface/speech-to-speech

## 5. LadybirdBrowser/ladybird——真正独立的新浏览器

现在主流浏览器内核基本被 Chromium 和 WebKit 包圆，Ladybird 是少数从零写的独立浏览器引擎项目，还在开发中。它暂时替代不了日常浏览器，但代表了「浏览器不该只有一家」的努力，值得关注进度。

- 适合谁：关心浏览器生态、喜欢尝鲜的人
- Star 数：73,602（2027-01-02 核查）｜许可证：BSD-2-Clause
- 链接：https://github.com/LadybirdBrowser/ladybird
