---
title: "Homedroid：抽屉里的旧安卓手机，装个 App 就变家庭服务器"
date: 2026-12-17
description: "不用 root、不用刷机，旧手机一键变 NAS + Jellyfin + 照片备份，近期在 GitHub 涨星很快，已有 3889 star。"
category: tools
image: "https://opengraph.githubassets.com/1/sudiptacmd/homedroid"
source: "https://github.com/sudiptacmd/homedroid"
---

谁家抽屉里没躺着一两台旧安卓手机？屏幕还好、电池不太行，卖二手不值钱，扔了又可惜。最近 GitHub 上有个项目专门收拾这种「电子垃圾」：Homedroid，装一个 APK，旧手机就变成一台 24 小时在线的家庭服务器。它这几天涨星很快，一天能涨一百多 star，现在已经有 3889 star、351 个 fork，今天还在更新。

![Homedroid 项目预览图](https://opengraph.githubassets.com/1/sudiptacmd/homedroid)

## 它解决什么问题

想在家里自托管一点东西——文件共享、影音库、照片备份——通常得有台 NAS 或小主机常开。Homedroid 的思路是：旧手机本身就有 CPU、Wi-Fi、存储和摄像头，功耗还极低，完全可以顶上。它不需要 root，也不用装 Termux 敲命令，装好 App、点启动，浏览器打开网页控制台就能管理。

能跑的服务相当齐全：Jellyfin 影音服务器（还支持硬件转码）、把 U 盘和 microSD 卡变成 NAS 共享、Immich 照片备份、qBittorrent 下载、Home Assistant 智能家居、AdGuard Home 去广告、SSH 和网站托管，甚至还有本地 AI 和定时备份。摆在桌上还能当待机时钟、无线摄像头用。

![Homedroid 网页控制台](https://raw.githubusercontent.com/sudiptacmd/homedroid/main/docs/screenshots/dashboard-overview-dark.png)

## 亮点在哪

- **门槛极低**：Android 8 以上就能装，不 root、不刷机，对新手非常友好；每个敏感权限申请前都会先解释用途。
- **模块化**：想要什么服务就开什么模块，还能设置启动顺序、定时备份和自动更新，越来越像正经的家庭服务器系统。
- **更新很勤**：最近刚发布 2.0 系列，加入了可选的 root 高级功能、模块备份恢复、端口转发等，开发节奏明显在线。
- **真开源**：GPL-3.0 许可证，个人使用完全免费，还有官方网站和视频教程。

## 适合谁，部署难度如何

适合手里有闲置安卓机、想低成本试水自托管的人，也适合已经有 NAS、想再添一台低功耗「副机」跑轻量服务的人。部署难度算很低：下载 APK 安装、启动服务、浏览器打开控制台，基本是点按式操作。要注意的是，旧手机性能和散热终究有限，跑 Jellyfin 转码、Immich 这类重活要看机型；长期插电也要留意电池鼓包，最好开启电池保护或选状态健康的机器。

项目地址：[github.com/sudiptacmd/homedroid](https://github.com/sudiptacmd/homedroid)

与其让旧手机在抽屉里慢慢放坏，不如给它派个新活：当一台安安静静、几乎不耗电的家庭服务器。
