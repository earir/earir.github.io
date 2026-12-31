---
title: "Audiobookshelf：把有声书和播客搬进自家 NAS，进度全设备同步"
date: 2026-12-31T21:03:00+08:00
description: "下载的有声书散落在手机和电脑里，换设备就找不到听到哪了。Audiobookshelf 在 NAS 上建一个专属听书库。"
category: tools
image: "https://opengraph.githubassets.com/1/advplyr/audiobookshelf"
source: "https://github.com/advplyr/audiobookshelf"
---

喜欢听有声书的人都有个烦恼：音频文件下载了一堆，手机里一份、电脑里一份，听到第几章全靠记性，换个设备就得快进半天找位置。Audiobookshelf 就是为这件事生的——一个自托管的有声书和播客服务器，GitHub 上约 15,527 star，GPL-3.0 许可证，2026 年 12 月刚发布 v3.0.1，更新很勤。

## 它解决什么问题

把有声书文件放进 NAS 上的指定文件夹，它会自动整理成书库：封面、作者、章节一目了然。播放进度按用户同步，在手机上听到一半，回家打开电脑网页版，接着听；家里人各有账号，互不干扰。播客也能订阅，自动下载新集数，不用再装一堆播客 App。倍速、睡眠定时、章节跳转这些听书刚需都有，听小说、听课程、给孩子听故事都顺手。

![戴上耳机接着听，进度不用自己记](https://images.pexels.com/photos/6633263/pexels-photo-6633263.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 亮点在哪

- **为听书而生**：不像普通音乐服务器按歌曲组织，它按「书—章节」组织，长音频体验完整。
- **多用户**：全家共用一个书库，每人进度独立，孩子听故事、大人听小说互不影响。
- **手机 App**：安卓和 iOS 都有配套应用，支持下载到本地，出门没网也能听。
- **元数据自动补全**：封面和简介能自动匹配，书库看起来像正经听书平台。

![通勤、散步、做家务，耳朵的时间利用起来](https://images.pexels.com/photos/3764022/pexels-photo-3764022.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，部署难度如何

适合已经囤了不少有声书文件、或想给孩子建一个故事库的家庭；也适合播客重度听众，想把订阅收回自己手里。部署不难：官方推荐 Docker，一条 compose 配置就能跑，映射好书库文件夹和端口即可，NAS 用户基本是十分钟的事。唯一要注意的是文件整理习惯——一本书一个文件夹、章节文件命名带序号，识别最准。先拿两三本书试运行，确认手机 App 连接和进度同步都正常，再把整个书库搬进去。

项目地址：https://github.com/advplyr/audiobookshelf ，官网 audiobookshelf.org 有安装文档和在线演示。家里 NAS 已经跑着音乐、电影服务的话，再加一个听书库，娱乐就齐了。
