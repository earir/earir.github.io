---
title: "LibreChat：把所有大模型收进一个自家聊天窗口，数据留在自己服务器"
date: 2026-12-30T21:02:00+08:00
description: "开源自托管 AI 平台，一个界面接 OpenAI、Claude、Gemini 和本地模型，还能给全家开账号。"
category: tools
image: "https://opengraph.githubassets.com/1/LibreChat-AI/LibreChat"
source: "https://github.com/LibreChat-AI/LibreChat"
---

昨天介绍了本地跑模型的 Ollama，今天这个正好接上：模型跑起来了，用什么界面聊天？LibreChat 是目前最热门的开源自托管 AI 聊天平台之一，GitHub 上约 48,751 个 star（2026-12-30 数据），MIT 许可证，12 月底刚发布 v0.9.0 系列版本，更新很勤。

## 它解决什么问题

很多人同时在用好几个 AI：一个写东西、一个查资料、本地还跑着一个小模型，来回切换网页、聊天记录散在各处。LibreChat 把它们收进一个自己部署的窗口：OpenAI、Claude、Gemini、DeepSeek 的接口能接，本地 Ollama 这类 OpenAI 兼容接口也能接。对话、文件、账号都存在自己的服务器或 NAS 上，不用把聊天记录交给各个平台。

![一个窗口切换多个模型，不用再开一排标签页](https://images.pexels.com/photos/16094043/pexels-photo-16094043.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 几个实用的亮点

- **多模型统一入口**：同一场对话里切换模型，对比回答很方便；也能预设好不同用途的助手。
- **智能体和工具**：支持 Agents、MCP 工具接入、文件对话、联网搜索、代码执行等进阶玩法，不只是聊天框。
- **多用户**：可以给家人各开一个账号，权限分开，适合装在家里 NAS 上全家共用。
- **真开源**：MIT 许可证，没有品牌限制这类附加条款，自己改、自己用都放心。

![界面接近主流聊天产品，家里人上手没门槛](https://images.pexels.com/photos/16094046/pexels-photo-16094046.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，部署难不难

适合已经有 NAS 或小主机、想把本地模型和云端模型统一管理的人，也适合想给家里搭一个「自家 AI 入口」的人。部署用 Docker Compose，官方文档写得比较全，但它比单个小工具复杂：要配数据库、填各家 API 密钥、设好登录安全，第一次装预留半小时到一小时比较稳妥。硬件要求不高，瓶颈在模型本身，不在这个界面。

两个提醒：一是 LibreChat 本身不产生模型费用，但接云端 API 时用量费照付，接本地模型才完全免费；二是装好后记得关掉公开注册、设强密码，别把自家 AI 入口裸奔在公网上。

项目仓库是 LibreChat-AI/LibreChat，GitHub 链接：https://github.com/LibreChat-AI/LibreChat
