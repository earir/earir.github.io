---
title: "iosbackup：让 iPhone 自动备份到自家 NAS，不再交 iCloud 租金"
date: 2026-12-17
description: "连上家里 Wi-Fi 就自动整机备份到 NAS 的开源工具，近期在 NAS 圈走红，已有 693 star。"
category: tools
image: "https://opengraph.githubassets.com/1/razeencheng/iosbackup"
source: "https://github.com/razeencheng/iosbackup"
---

iPhone 用久了，照片、聊天记录、App 数据越攒越多，iCloud 免费的 5GB 早就不够，升级套餐又是一笔年年要交的租金。最近 NAS 圈里有个开源项目火了起来，思路很直接：家里既然有台 24 小时开机的 NAS，为什么不让手机把备份存到自己的硬盘上？它就是 iosbackup。

![iosbackup 项目预览图](https://opengraph.githubassets.com/1/razeencheng/iosbackup)

## 它解决什么问题

iosbackup 是一个跑在 NAS 或 Linux 机器上的 Docker 工具，专门给 iPhone 和 iPad 做整机备份。手机连上家里 Wi-Fi 后，它会自动把整台设备备份到 NAS 的硬盘里，不用插线、不用手动点，也不用把数据交给云端。备份支持加密、定时任务和完成通知，还有一个网页管理界面，备份了几次、占了多少空间，一眼就能看到。

这个项目其实已经在中文 NAS 社区里以闭源镜像的形式跑了将近一年，镜像被拉取了七万多次，2026 年 10 月才正式开源。12 月中旬被一位科技博主转发推荐后，star 数一天涨了两百多，现在已经有 693 star、69 个 fork，昨天还在更新，不是那种写完就弃坑的项目。许可证是 AGPL-3.0，个人使用完全免费。

## 亮点在哪

第一是「无感」：备份发生在你回家连上 Wi-Fi 之后，睡一觉醒来就完成了，体验接近 iCloud，但数据在自己家里。第二是整机备份而不是只备份照片——换新手机时，整机恢复能把设置、App 数据一起搬过去，这是 Immich 这类照片工具替代不了的。第三是底层用的是 libimobiledevice 等成熟的开源库，不是自己造轮子，可靠性有基础。

![把手机数据存回自己的硬盘](https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，难度如何

适合已经有 NAS（飞牛、群晖、威联通都可以）、又不想为 iCloud 持续付费的 iPhone 用户。部署难度中等：需要会用 Docker，容器要开 privileged 权限和 host 网络模式，这是它能发现局域网里手机的前提，作者在 README 里也明确写了这个风险，介意权限的要先想清楚。另外要提醒一句：恢复、解包、删除这类功能目前还标着实验性、默认关闭，所以现阶段更适合把它当作「自动多一份整机备份」的保险，而不是唯一的救命稻草；重要数据该在 iCloud 或电脑上留一份的，还是留一份。

## 总结

iosbackup 补上了家庭 NAS 的一块拼图：照片有 Immich，影音有 Jellyfin，文件有 Syncthing，现在 iPhone 整机备份也有了自托管方案。家里有 NAS 的朋友值得装上试试，今晚回家连上 Wi-Fi，备份就自己跑起来了。

项目地址：[github.com/razeencheng/iosbackup](https://github.com/razeencheng/iosbackup)
