# Computer Networking: A Top-Down Approach

## 课程简介

- 所属大学：马萨诸塞大学
- 先修要求：有一定的计算机系统基础
- 编程语言：无
- 课程难度：🌟🌟🌟
- 预计学时：40 小时

Kurose 与 Ross 的《计算机网络：自顶向下方法》配套站，提供免费网课、章节测试与 Wireshark 抓包实验。

### 概述

2026-12-21 核对。这是 Jim Kurose 与 Keith Ross（马萨诸塞大学阿默斯特分校）为教材《Computer Networking: A Top-Down Approach》维护的作者配套网站，不是有学分的正式大学课程，也不对应固定学期。第 9 版由 Pearson 于 2025 年夏季出版；首版距今已有 26 年，教材被翻译成 14 种语言。网站按自学组织：在线视频讲座、PowerPoint 课件、交互式章末练习、知识点自测（Knowledge Checks）、交互动画，以及免费的 Wireshark 抓包实验。

在线视频仍基于第 8 版，正在更新到第 9 版：第 1–7 章有讲座链接（第 5、6 章仍缺少数小节，第 7 章之后标注为后续补充），第 8 章网络安全暂时没有对应讲座。知识点自测和交互练习可与视频配套使用。Wireshark 9.0 版实验可免费下载 PDF 与 Word 文档，并附 `wireshark-traces-9e.zip` 抓包文件；主题包括 Getting Started、HTTP、DNS、TCP、UDP、IP、NAT、DHCP、Ethernet 与 ARP、802.11 WiFi（Basic 与 WiFi Radio）、5G（Radio，以及 Finding and Joining）与 TLS。9.0 版与 8.1 版内容基本相同，但使用更新的抓包文件。实验答案仅通过出版社向授课教师提供，公开页面没有答案。

课程要求具备基础计算机系统知识，不指定编程语言。配套站提供公开编程练习，没有统一评分或截止日期，适合建立协议直觉与抓包分析能力；若需要从零实现协议栈，可搭配斯坦福 [CS144](./CS144.md)。9 版站点说明教材可通过在线书、纸质书租赁或购买纸质书获取。

## 每周自学计划

### 第 1 周：计算机网络与互联网

- **主题：** 互联网作为网络的网络、协议分层、服务模型、时延、丢包与吞吐。
- **练习：** 阅读第 1 章并对照知识点自测观看在线讲座；完成 Wireshark 9.0 Getting Started 实验，先看附带的抓包文件，再抓取本地流量。
- **可检查产出：** 一份标注过的 HTTP 或 DNS 报文抓包，显示以太网、IP 与传输层首部，并写出第 1 章知识点自测的答案。

### 第 2 周：应用层

- **主题：** Web 与 HTTP、电子邮件、DNS、P2P 应用、视频流与内容分发网络。
- **练习：** 阅读第 2 章，完成 9.0 版 Wireshark 的 HTTP 与 DNS 实验。打开抓包前先预测 HTTP 与 DNS 的报文往来。另行推演缓存未命中时，本地 DNS 解析器如何沿根域名服务器和顶级域名服务器的转介找到权威域名服务器。
- **可检查产出：** 标注 HTTP 关键首部与响应状态码，并标注客户端与本地解析器之间的 DNS 查询和响应。另附一份上游解析步骤示意图。

### 第 3 周：传输层

- **主题：** 多路复用、UDP、可靠数据传输、TCP 连接管理、流量控制与拥塞控制。
- **练习：** 阅读第 3 章，完成 Wireshark TCP 与 UDP 实验。在 TCP 抓包中找出三次握手和一次接收窗口更新，再判断是否在上传连接中观察到重传。
- **可检查产出：** 一张 TCP 时间线表格，列出序号、确认号和窗口值。说明是否观察到重传，并列出检查过的同一方向上的序号区间作为依据。若这些区间没有重叠，记为「未观察到重传」。

### 第 4 周：网络层数据平面

- **主题：** 路由器内部结构、IPv4 与 IPv6、通用转发、中间盒与分组调度。
- **练习：** 阅读第 4 章，完成 Wireshark IP 实验；还原一个数据报的首部字段，说明路由器如何递减 TTL 并重新计算校验和。
- **可检查产出：** 一份从本地主机经两台路由器转发的完整推演，列出每一跳前后首部字段的变化。

### 第 5 周：网络层控制平面

- **主题：** 路由算法（链路状态与距离向量）、OSPF、BGP 与软件定义网络。
- **练习：** 阅读第 5 章与现有讲座，完成交互式路由练习；用同一个五节点图手工运行 Dijkstra 与距离向量更新。
- **可检查产出：** 该图的最短路径树与距离向量表、每轮收敛过程，以及没有水平分割时为何出现计数到无穷的说明。

### 第 6 周：链路层

- **主题：** 差错检测与纠正、多路访问、以太网、交换机、VLAN 与链路虚拟化。
- **练习：** 阅读第 6 章，完成 Wireshark Ethernet/ARP 实验；在抓包中跟踪一次 ARP 请求与应答，并说明交换机如何学习源 MAC 地址。
- **可检查产出：** 标注过的 ARP 交换过程、根据观察到的源地址整理的交换机转发表，以及一个短帧的手算 CRC。

### 第 7 周：无线与移动网络

- **主题：** 802.11 无线局域网、蜂窝网络、移动性管理与无线链路特征。
- **练习：** 阅读第 7 章，完成 Wireshark 802.11 与 5G 实验；没有无线抓包硬件时使用课程提供的抓包文件。
- **可检查产出：** 对比 802.11 关联、CSMA/CA 与 5G 注册流程的笔记，并从抓包中找出对应的管理帧。

### 第 8 周：网络安全与复习

- **主题：** 对称与公钥密码、认证、报文完整性、TLS、防火墙与入侵检测。
- **练习：** 阅读第 8 章（该章在线讲座尚未发布），完成 Wireshark TLS 9.0 实验，并复习各章交互式章末练习。
- **可检查产出：** 标注 ClientHello、ServerHello、证书与密钥交换报文的 TLS 握手轨迹，以及一页纸总结数据包从发送端到接收端的完整旅程。

## 项目与练习

配套站的[编程作业](https://gaia.cs.umass.edu/kurose_ross/programming.php)包括 Webserver、UDP Pinger、可靠数据传输（RDT）和距离向量路由（Distance Vector）。编程作业和 Wireshark 实验均可自学，答案仅供教师使用。下面的自拟练习不属于官方大纲或评分。

### 官方 Wireshark 实验（9.0 版）

- **步骤：** 在 Wireshark Labs 页面下载 9.0 版实验 PDF 或 Word 以及 9.0 抓包压缩包 `wireshark-traces-9e.zip`。打开抓包前先预测关键首部字段与协议报文，然后依次完成 Getting Started、HTTP、DNS、TCP、UDP、IP、NAT、DHCP、Ethernet/ARP、802.11 WiFi、5G 与 TLS。
- **检查：** 每道题都可以直接对照抓包核实：看到的字段、消息顺序与时延应与推理一致。只有授课教师能通过出版社的 Instructors 页面获得官方答案；自学者没有官方评分或标准答案。
- **易错点：** 浏览器启用 HTTP/3 与 QUIC 后，普通抓包可能看不到 HTTP/1.1 流量；VPN 也会改变观察到的地址与路径，实验导言对这两种情况都有说明。8 版实验使用不同的抓包文件，务必让 9.0 版实验与 9e 抓包压缩包配套。

### 自拟练习（非官方作业）

- **数据包旅程报告：** 抓取一次完整的浏览器页面加载，识别 DNS、TCP、TLS 与 HTTP 各步骤，写一页消息与时延记录。对照第 1–3 章和 Wireshark TLS 实验检查结果；常见误区是没看时间戳就把连接建立时延归因于服务器处理。
- **协议对比笔记：** 用交互练习与知识点自测在同一份抓包上比较 TCP 与 UDP 行为。若想完成连贯的协议栈实现，可搭配 [CS144](./CS144.md)。

## 课程资源

- 课程网站：<https://gaia.cs.umass.edu/kurose_ross/index.php>
- 课程视频：<https://gaia.cs.umass.edu/kurose_ross/lectures.php>
- 课程教材：《Computer Networking: A Top-Down Approach》第 9 版（Pearson，2025）；在线讲座基于第 8 版录制，正在更新到第 9 版
- 课程作业：[Wireshark 实验](https://gaia.cs.umass.edu/kurose_ross/wireshark.php)与[公开编程练习](https://gaia.cs.umass.edu/kurose_ross/programming.php)
- 其他材料：[知识点自测](https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/)、[交互式章末练习](https://gaia.cs.umass.edu/kurose_ross/interactive/)、[交互动画](https://gaia.cs.umass.edu/kurose_ross/animations.php)、[PowerPoint 课件](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- 配套站可用来练习协议分析和单项实现，斯坦福 [CS144](./CS144.md) 提供连贯的 C++ 协议栈实验。

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/Computer-Network-A-Top-Down-Approach - GitHub](https://github.com/PKUFlyingPig/Computer-Network-A-Top-Down-Approach) 中。
