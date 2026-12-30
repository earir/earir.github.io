---
title: "Navidrome：把 NAS 里的歌变成自家音乐 App，手机电脑随时听"
date: 2026-12-30T21:03:00+08:00
description: "轻量开源音乐服务器，扫描你的音乐文件夹，生成能跨设备播放、建歌单、收藏的私人流媒体。"
category: tools
image: "https://opengraph.githubassets.com/1/navidrome/navidrome"
source: "https://github.com/navidrome/navidrome"
---

硬盘里存了几千首歌，却只能坐在电脑前听，或者靠拷文件到手机？Navidrome 专门解决这个老问题：它是一个开源自托管音乐服务器，GitHub 上约 25,662 个 star（2026-12-30 数据），GPL-3.0 许可证，最新版 v0.66.0 于 2026-12-22 发布，一直在活跃更新。

## 它解决什么问题

流媒体平台方便，但曲库不是你的：下架、版权、会员到期，说没就没。Navidrome 把你 NAS 或电脑里的音乐文件夹扫描成一个私人音乐库，自带网页播放器，手机上也能通过兼容 Subsonic 协议的 App 连接。歌还是那些歌，但变成了随时能点、能搜、能建歌单的流媒体体验，而且不花月费。

![戴上耳机，听的是自己收藏了多年的歌](https://images.pexels.com/photos/6799976/pexels-photo-6799976.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 几个实用的亮点

- **特别轻量**：Go 语言写的单个程序，资源占用小，老 NAS、小主机、树莓派都能跑，不像全功能影音服务器那么吃性能。
- **客户端生态好**：兼容 Subsonic/OpenSubsonic 接口，iOS、安卓、桌面端都有现成的第三方 App 可选，不用等官方出客户端。
- **歌单和收藏齐全**：智能歌单、多用户、收藏、播放记录都有，全家人可以各听各的。
- **无损友好**：支持常见音频格式，网络不好时还能自动转码，省流量。

![黑胶和数字收藏不冲突，重要的是歌在自己手里](https://images.pexels.com/photos/36767607/pexels-photo-36767607.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，部署难不难

适合已经有本地音乐收藏、家里有 NAS 的人；如果你只有几十首歌，流媒体可能更省事。部署难度低：Docker 一条命令起容器，把音乐目录挂载进去，打开网页建个管理员账号，等它扫完库就能听。唯一要花心思的是整理音乐文件的标签——歌名、歌手、专辑信息越全，界面里看起来越像正经音乐 App。

提醒一句：它只做音乐，不做电影电视剧；想要影音一体可以看之前介绍过的 Jellyfin。两个也可以共存，Navidrome 管歌，Jellyfin 管片，各司其职。

项目仓库是 navidrome/navidrome，GitHub 链接：https://github.com/navidrome/navidrome
