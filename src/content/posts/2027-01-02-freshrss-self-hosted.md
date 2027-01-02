---
title: "FreshRSS：把新闻订阅搬回自家 NAS，不再被算法牵着走"
date: 2027-01-02T21:02:00+08:00
description: "老牌开源 RSS 阅读器，16,900 多 star，装在 NAS 上，博客、新闻、播客更新一处看完。"
category: tools
image: "https://opengraph.githubassets.com/1/FreshRSS/FreshRSS"
source: "https://github.com/FreshRSS/FreshRSS"
---

刷新闻刷到停不下来，又总觉得看的都是平台想让你看的？RSS 这个老办法其实一直没死：你订阅什么，就看什么，按时间排，不插广告、不玩推荐算法。FreshRSS 就是把这套搬回自己家的开源阅读器，装在 NAS 上，手机电脑都能同步看。

## 它解决什么问题

博客、新闻站、论坛、播客、视频频道，很多都提供 RSS 订阅源。FreshRSS 把这些源集中到一个网页里自动抓取更新，你打开就是一份自己定的「报纸」。读过、收藏、打标签都行，历史记录留在自己服务器上，不用注册任何云服务账号，也不用担心某天服务关停订阅全丢。

![自己定的订阅，自己决定看什么](https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 亮点在哪

第一，轻量。PHP 写的，数据库用 SQLite 就够，NAS、树莓派甚至老电脑都能跑，几乎不占资源。第二，手机端生态好：它支持 Google Reader 和 Fever 两套同步接口，iOS、安卓上很多 RSS App 都能直接连。第三，功能全：多用户、分类标签、OPML 导入导出、扩展插件都有；有些网站不提供 RSS，它还能用 XPath 规则把网页内容抓成订阅。项目 2012 年就开始了，到现在约 16,900 star，2026 年 12 月 24 日刚发布 1.31.1 版，维护很活跃，许可证是 AGPL-3.0。

## 适合谁、部署难度

适合已经有 NAS、想把信息源收拢到一处的人，尤其适合每天看固定几个博客和新闻站、不想被信息流绑架的用户。部署难度低到中等：官方有 Docker 镜像，一条 compose 就能起来；不用 Docker 的话，PHP 加 SQLite 的传统装法也行。第一次用建议先从浏览器导出现有订阅的 OPML 文件一键导入，再慢慢增删。

![装在 NAS 上，手机电脑同步阅读进度](https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 一句话总结

FreshRSS 不花哨，但把「看什么」的主动权还给了你。NAS 上多跑一个小服务，换来一份干净、按时间走的自制报纸。项目地址：https://github.com/FreshRSS/FreshRSS
