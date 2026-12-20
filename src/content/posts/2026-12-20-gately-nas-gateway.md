---
title: "Gately：一个程序顶掉 nginx、ddns-go、fail2ban，还支持飞牛 fnOS"
date: 2026-12-20T21:05:00+08:00
description: "开源自托管网关 Gately 把反向代理、自动 HTTPS、DDNS、内网穿透和入侵防护装进一个带网页界面的程序，已有 950 star。"
category: tools
image: "https://opengraph.githubassets.com/1/wangwanjie/gately"
source: "https://github.com/wangwanjie/gately"
---

家里 NAS 上跑的服务一多，网络这摊事就开始碎片化：反向代理一个 Nginx Proxy Manager，域名解析一个 ddns-go，证书靠 acme.sh 定时续，怕被扫还要再装 fail2ban，外网访问再叠一层 Tailscale 或 Cloudflare Tunnel。每个工具单独看都不难，合在一起就是五六个配置文件、五六个出问题的地方。最近热度涨得很快的开源项目 Gately，想用一个程序把这摊事全包了。

## 它解决什么问题

Gately 是一个带网页管理界面的自托管网关，站在你家庭网络的入口处：域名 IP 变了它负责更新解析（DDNS 支持 Cloudflare、阿里云、DNSPod 等 30 多家），HTTPS 证书它自动申请和续期，所有服务可以共用一个 443 端口按域名分发，前面还能加登录验证和 WAF 防护，有人扫端口试探，它像 fail2ban 一样直接封 IP。frp、Cloudflare Tunnel、Tailscale 这些穿透工具，它也能统一安装、更新和管理。

项目今年 10 月才创建，两个月已经有 950 star，许可证是宽松的 Apache-2.0，完全免费。最对 NAS 用户胃口的一点是：它原生支持飞牛 fnOS，有专门的安装包，不用自己折腾 Docker 参数；也有 Docker 镜像和 OpenWrt 包，路由器、软路由、云服务器都能跑。

![网关管好入口，后面的服务才省心](https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 亮点在哪

- **全程网页操作**：不用手写 nginx 配置，反向代理、证书、DDNS、封 IP 都在浏览器里点选完成，还能导入现有的 nginx 或 Nginx Proxy Manager 配置。
- **无公网 IP 也能玩**：内置 STUN 打洞，家里宽带没有公网 IPv4 时，也能把服务映射出去，地址变化自动同步到 DNS。
- **配置可回滚**：每次改动都有历史记录和差异对比，改错了点一下就能退回去，配置文件是普通 JSON，可以自己备份。
- **不偷偷联网**：作者明确写了默认不连接项目方的服务器、不上报设备信息，所有对外请求地址都看得见、关得掉；发布包带签名校验。

![在网页界面里管好入口，比改一堆配置文件省心](https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 适合谁，部署难度如何

适合家里已经有 NAS、跑了好几个服务、又被「域名、证书、穿透」折腾过的人。如果你只有一个服务、一直用 Tailscale 就够了，那没必要上它，工具再全也比不上不用。

部署难度中等偏低：fnOS 有安装包，Docker 一条命令也能起，起来后在网页里配置。但要提醒一句，网关是全家的网络入口，权限很高，第一次用建议先在不重要的服务上试，摸清它的登录验证和封 IP 规则，再把正式服务切过去；NAS 管理后台这类敏感界面，依然不要直接暴露到公网，放在它后面的登录验证之后，或者干脆只走 Tailscale。

项目地址：[github.com/wangwanjie/gately](https://github.com/wangwanjie/gately)，中文文档齐全，上手前可以先看官网的快速开始。
