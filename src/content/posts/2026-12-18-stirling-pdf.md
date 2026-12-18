---
title: "Stirling PDF：把 PDF 工具箱搬回自己家，文件再也不用上传陌生网站"
date: 2026-12-18T12:57:00+08:00
description: "9.9 万 star 的开源 PDF 工具箱，50 多种功能一条 Docker 命令装好，合同证件从此不出家门。"
category: tools
image: "https://opengraph.githubassets.com/1/Stirling-Tools/Stirling-PDF"
source: "https://github.com/Stirling-Tools/Stirling-PDF"
---

合并两个 PDF、给合同加签名、把扫描件转成可搜索的文字——这些小事，很多人习惯随手搜个在线工具网站，把文件传上去处理。方便是方便，但身份证扫描件、劳动合同、银行流水就这样交给了陌生服务器。Stirling PDF 就是来解决这个问题的：一个可以装在自己 NAS 或电脑上的开源 PDF 工具箱，文件全程不出家门。

## 它是什么

Stirling PDF 是目前 GitHub 上最受欢迎的 PDF 应用，star 数已经接近 9.9 万，项目保持着高频更新。它的定位很直接：把你在各种在线 PDF 网站上用到的功能，全部打包成一个自托管的网页应用。核心功能开源免费，另有面向团队的付费版本，个人和家庭使用免费版完全够。

![Stirling PDF 的工具界面，功能一目了然](https://raw.githubusercontent.com/Stirling-Tools/Stirling-PDF/main/docs/stirling.png)

## 亮点：一个顶五十个

功能数量是它最夸张的地方，50 多种工具塞在一个界面里：

- 基础编辑：合并、拆分、旋转、裁剪、调整页面顺序、添加页码和水印
- 格式转换：PDF 转 Word、图片、PPT，图片和 Office 文档也能转回 PDF
- OCR 文字识别：扫描件、照片版 PDF 一键变成可复制、可搜索的文字，支持多语言
- 安全处理：加密、解密、签名、涂黑敏感信息（比如分享前遮住身份证号）
- 批量与自动化：多个文件一次处理，还提供 API，可以接入自己的脚本和工作流

界面支持 40 多种语言，包括中文，上手没有语言门槛。处理速度取决于你自己的机器，NAS 上跑日常文件毫无压力。

![在家办公处理文件，数据不出门才安心](https://images.pexels.com/photos/5749140/pexels-photo-5749140.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，部署难不难

适合所有经常和 PDF 打交道、又在意文件隐私的人：经常签合同、报税、整理证件扫描件的家庭用户，或者已经有 NAS、想给家里添一个全家人都能用的工具的玩家。装好之后，家里任何设备打开浏览器就能用，不用每台电脑都装软件。

部署难度很低，属于新手友好的那一档。一条 Docker 命令就能跑起来，默认占用 8080 端口；飞牛 NAS、群晖这类带 Docker 的系统，在图形界面里拉镜像、映射端口，几分钟搞定。资源占用也不大，普通 NAS 完全带得动。如果只想在自己电脑上用，项目也提供桌面版安装包。

## 写在最后

在线 PDF 工具的本质，是用隐私换方便。Stirling PDF 把这个交换取消了：同样的功能、同样的浏览器操作，文件却只在你自己的硬盘里流转。家里有 NAS 的朋友，这是那种装完就会被全家人惦记上的应用。项目地址：https://github.com/Stirling-Tools/Stirling-PDF
