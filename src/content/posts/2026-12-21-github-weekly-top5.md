---
title: "GitHub 周榜精选（12月15日–12月20日）：本周飙升的 5 个开源项目"
date: 2026-12-21T08:10:00+08:00
description: "从 OpenGithubs 周榜与 GitHub 官方 Trending 周榜精选 5 个项目：开口就能操控电脑的语音代理、安卓里跑 iOS、普通电脑跑大模型的推理引擎、本地写歌的音乐模型和把知识变成游戏的学习工具。"
category: tools
image: "https://opengraph.githubassets.com/1/walidboulanouar/freefall"
source: "https://github.com/OpenGithubs/github-weekly-rank"
---

本期榜单来自 OpenGithubs 周榜（2026 年 12 月 15 日至 12 月 20 日，按一周 Star 增长排名），并对照了 GitHub 官方 Trending 周榜。这一周的主题很集中：让 AI 在自己的设备上干活。我们优先挑了本地 AI、效率工具和普通人能直接用上的项目，共 5 个；上周已经推荐过的 LangBot 等项目这次跳过。文中的「本周增长」为榜单统计值，总 Star 数已在 12 月 21 日逐个核实。

## 1. freefall：你开口说话，它替你点鼠标

本周增长断层第一的项目。freefall 是一个语音加屏幕代理：你说出想做的事，它看着你的屏幕，自己移动光标、点击、打字、滚动，边听边开始动手，不用等你说完。模型不绑定一家，云端的 OpenAI、Anthropic、Gemini 可以接，也可以指向自己机器上跑的 Ollama 等本地模型；简单的「往下滚」「下一个标签页」这类指令甚至不用调用模型，瞬间执行。

它在安全上花了不少心思：默认后台模式不抢你的鼠标，发送、删除、付款、输密码之前会先问你，连按两下 Esc 立刻停，手碰到鼠标键盘它就暂停。语音转文字也可以完全留在本机。需要提醒的是，它目前主要面向 Apple 芯片的 Mac（macOS 14 以上），Windows 和 Linux 版还在预览；应用尚未用苹果开发者证书签名，首次打开要多走一步系统确认；如果接的是云端模型，你的屏幕画面会发给模型服务商，介意的话就用本地模型。

适合想试试「动嘴不动手」操控电脑、又希望模型和数据自己说了算的人。榜单统计时 33.4k Star、本周增长 27,283，12 月 21 日核实已达 36,087 Star，MIT 许可证。项目地址：https://github.com/walidboulanouar/freefall

## 2. iDroid：打开一个安卓 App，里面是 iOS

![iDroid 项目预览图](https://opengraph.githubassets.com/1/tiann/iDroid)

听起来像魔术：iDroid 能在安卓手机上以普通 App 的形式运行未经修改的 iOS，不刷机、不需要 root，也没有 CPU 模拟——安卓和 iPhone 用的是同一种 arm64 架构，所以它只替换了系统内核那一层，iOS 代码直接在你的手机处理器上原生运行，图形走 GPU 加速，最高能到屏幕的 120Hz 刷新率。触摸、手势、声音、联网都有，还能安装未加密的 .ipa 应用。

当然，门槛和限制也不少：需要 6GB 以上内存、约 50GB 空闲存储和受支持的 GPU；首次设置要从苹果服务器下载约 11GB 固件（项目本身不含任何苹果软件，固件许可要自己留意）；App Store 下载的应用是加密的，装不进去；项目自己也标注了「进行中」，会有粗糙和缺失的功能。它甚至还能在 arm64 Linux 或 Apple 芯片 Mac 的 Docker 里跑，浏览器打开就能看。

适合手里有高配安卓机、想亲眼看看 iOS 在安卓上跑起来是什么样的极客和开发者，当主力机用还为时过早。榜单统计时 17k Star、本周增长 7,104，12 月 21 日核实已达 17,675 Star，GPL-3.0 许可证。项目地址：https://github.com/tiann/iDroid

## 3. Magnitude：让普通电脑也跑得动大模型

![Magnitude 项目预览图](https://opengraph.githubassets.com/1/magnitudedev/magnitude)

本地跑大模型最大的拦路虎是显存：模型动不动几十 GB，普通电脑的显卡根本装不下。Magnitude 的思路是把模型拆开分层存放——显卡放最常用的部分，内存放次常用的，剩下的放固态硬盘，运行时提前预测、预取下一步要用的部分。现在很多大模型是稀疏结构，每次真正激活的只有一小部分，这套分层正好对症。它支持 Apple 芯片、NVIDIA、AMD、Intel 显卡，甚至纯 CPU，macOS、Windows、Linux 都有桌面版，也有命令行和 Docker 版。

对普通用户友好的地方在于「不用调参数」：它会先检测你的机器、推荐适合的模型，下载时针对你的芯片自动优化；还能一键接上 Hermes、OpenClaw、Codex、Claude Code 等代理工具，当它们的本地大脑。数据不出本机，没有 token 费用，断网也能用。它同时也出现在 GitHub 官方 Trending 周榜上，热度是双榜验证的。

适合家里有 Mac mini 或带显卡的电脑、想把本地模型真正用起来的人。榜单统计时 22.8k Star、本周增长 3,549，12 月 21 日核实已达 23,387 Star，Apache-2.0 许可证。项目地址：https://github.com/magnitudedev/magnitude

## 4. ACE Music V1 Flash：在自己电脑上写一整首歌

![ACE Music V1 Flash 项目预览图](https://opengraph.githubassets.com/1/ACE-Music/ACE-Music-V1-Flash)

给一句描述、一段歌词，它就在你自己的电脑上生成一首完整的歌：最长 10 分钟、48kHz 立体声，支持 30 种语言演唱，也可以只要伴奏。生成是流式的，边写边播——官方数据里高端显卡上 4 秒多就能听到开头，一首三分多钟的歌不到一分钟写完，速度比播放还快。硬件要求不算夸张，Apple 芯片、NVIDIA、AMD 显卡乃至 CPU 都能跑，8GB 显存的笔记本显卡是下限，磁盘要预留约 13GB。

好玩的不只是「生成」：它可以先写出旋律和和弦谱，你改完它再照着唱；能翻唱你给的歌；能把人声升降八度、整首移调。桌面应用、网页、命令行、HTTP 接口都有。注意代码是 Apache-2.0 许可证，但模型权重用的是社区许可证，商用前要看清条款。

适合想给视频配原创音乐、给家人写首歌，又不想把素材上传到云端服务的人。榜单统计时 5.4k Star、本周增长 2,746，12 月 21 日核实已达 6,260 Star。项目地址：https://github.com/ACE-Music/ACE-Music-V1-Flash

## 5. Game-Anything：把想学的东西变成游戏

![Game-Anything 项目预览图](https://opengraph.githubassets.com/1/HKUDS/Game-Anything)

背概念太枯燥，那就玩着学。Game-Anything 是港大团队的开源项目，仓库里已有 22 个浏览器小游戏，覆盖数学、物理、化学、生物、经济、语言、设计等十个方向：比如在仓库里选排序方法亲身体验算法复杂度，调利率看经济怎么反应，选和弦听乐理怎么运转。知识藏在游戏规则里，选错了立刻看到后果，重玩就能换策略。

更进一步，它还能让 AI 代理帮你把任意主题做成新游戏，做好了可以导出成单个文件发给学生，离线也能玩；社区的 GameHub 里有现成的游戏和素材可以直接玩、直接改。界面有简体中文，对国内家庭和老师比较友好。

适合家里有孩子、想找点不一样的学习材料，或者自己想换个方式理解某个概念的人。榜单统计时 8.5k Star、本周增长 2,063，12 月 21 日核实已达 8,685 Star，MIT 许可证。项目地址：https://github.com/HKUDS/Game-Anything
