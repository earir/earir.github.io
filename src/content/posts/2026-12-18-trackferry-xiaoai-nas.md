---
title: "TrackFerry：对小爱说一句话，播的是你 NAS 里的歌"
date: 2026-12-18T10:06:00+08:00
description: "住在飞牛 NAS 里的开源点歌服务，小爱音箱优先播自家曲库，已有 439 star、MIT 许可证。"
category: tools
image: "https://opengraph.githubassets.com/1/madrays/trackferry"
source: "https://github.com/madrays/trackferry"
---

家里有 NAS 的人大多攒了一大曲库，可想听歌时对着小爱音箱喊一嗓子，它播的永远是平台曲库里的版本——要么是翻唱，要么听到一半让你开会员。自己硬盘里明明有无损原版，却只能掏手机打开 App 找。最近有个开源项目专门解决这个别扭：TrackFerry，住在你的 NAS 里，让小爱先播你自己的歌。

## 它解决什么问题

TrackFerry 是一个跑在 NAS 上的 Docker 服务。曲库可以接飞牛音乐、Navidrome、Jellyfin、Emby，或者干脆就是一个普通的音乐文件夹，接一家就能用，多家一起接还会把同一首歌合并显示、按你排的顺序优先播放。之后你对小爱说「放一首成都」，它先去自家曲库里找，找到就推流给音箱；家里没有，才去在线音源补；实在找不到，再把话筒还给小爱自己处理。作者实测从开口到出声约 3.1 秒，和直接让小爱播歌体感差不多。

这个项目 2026 年 11 月底才创建，不到一个月已经有 439 star，今天还在更新，许可证是 MIT，个人使用完全免费。它补的正是 NAS 音乐的一个空位：曲库管理有 Navidrome，播放有各种客户端，唯独「语音点歌播自家歌」一直没人做好。

![开口点歌，播的是自己曲库里的版本](https://images.pexels.com/photos/4790266/pexels-photo-4790266.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 亮点在哪

第一是曲库优先，顺序你说了算。无损、老版本、自己整理的歌单，喊一嗓子就能听，不用再迁就平台的版本和会员墙。第二是歌能跟着人走：厨房音箱放到一半，坐到沙发上点一下「切换到」电视，曲目、进度和队列一起搬过去，出门前还能接回手机。第三是出声设备不挑：小爱音箱、Android TV、DLNA 功放、Chromecast 都能接，手机电脑也能直接放，家里没有小爱照样能用。点歌方式也灵活，歌名、歌手、专辑、歌单、收藏都能喊，听错一个字还会按曲库纠正。

![家里的喇叭，听同一个曲库指挥](https://images.pexels.com/photos/4790270/pexels-photo-4790270.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，难度如何

适合已经有 NAS 和本地曲库、家里又有小爱音箱的人，尤其飞牛用户——作者就是冲着飞牛曲库做的，Docker 镜像支持 amd64、arm64 和 armv7，普通 NAS 都能跑。部署难度中等：会用 Docker 就能装，服务端是 Go 加 SQLite，一个容器搞定，网页端打开就能遥控所有音箱。要提醒的是，作者明确标注当前版本是 Beta，安卓和 Windows 原生客户端、多用户功能刚发布，升级前记得备份 data 目录，别把唯一的播放方式全押在它身上。

## 总结

NAS 里攒了几十上百 GB 的歌，却要为听歌再开一个会员，这事想想就不对劲。TrackFerry 把「语音点歌」和「自家曲库」接了起来，家里有飞牛和小爱的朋友，值得装上试试今晚喊一嗓子。

项目地址：[github.com/madrays/trackferry](https://github.com/madrays/trackferry)
