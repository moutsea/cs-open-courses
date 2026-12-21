# SEEDLabs

## 课程简介

- 所属大学：雪城大学
- 先修要求：无
- 编程语言：C，汇编
- 课程难度：🌟🌟🌟🌟
- 预计学时：150 小时

雪城大学 SEED Labs 提供 40 多个可复现的安全实验，配套 Ubuntu 20.04 虚拟机/容器环境、教材与约 50 小时讲座视频。

### 概述

2026-12-21 核对。雪城大学的 SEED 项目自 2002 年起开发动手型网络安全实验，累计获得 NSF 130 万美元资助；官网当前显示全球有 1180 家机构使用。SEED Labs 2.0 是当前版本，以 64 位 Ubuntu 20.04 虚拟机为基础，并用容器简化多数实验的搭建；Apple Silicon 用户按官网说明使用 VMware Fusion 与 Ubuntu 22.04，ARM 移植仍在推进。网站列出 40 多个实验，分为七类：软件安全 9 个、网络安全 12 个、Web 安全 5 个、系统安全 2 个、密码学 8 个、区块链 3 个、移动安全 2 个，共 41 个实验页面；其中少数标注 beta 测试或需要旧的 Ubuntu 12.04 虚拟机。配套教材《Computer & Internet Security: A Hands-on Approach》第 3 版于 2022 年 5 月出版，分为三卷；网站还提供实验指导、样章与四门 Udemy 讲座课程，合计约 50 小时，覆盖 35 个实验与 25 章内容。实验环境与源码托管在公开的 seed-labs GitHub 组织下。

## 每周自学计划

以下周计划基于公开实验自拟，并非雪城大学官方教学安排。

### 第 1 周：实验环境与访问控制

- **主题：** Ubuntu 20.04 虚拟机或容器环境、账户、权限与 Set-UID 风险。
- **练习：** 安装 SEED 虚拟机或容器环境并保存干净快照，完成 Environment Variable and Set-UID 实验。
- **可检查产出：** 环境搭建日志、快照名称，以及 Set-UID 行为的权限与风险报告。

### 第 2 周：软件安全与缓冲区溢出防护

- **主题：** 缓冲区溢出、栈布局、不可执行栈与防护评估。
- **练习：** 在课程虚拟机中运行 Buffer Overflow Attack Lab（Set-UID 版本），记录讲义要求的防护对比实验。
- **可检查产出：** 防护核对表，说明每项受测保护如何改变实验观察结果；不整理独立的攻击教程。

### 第 3 周：Web 安全防护

- **主题：** XSS、CSRF、SQL 注入与点击劫持的缓解措施。
- **练习：** 在隔离的本地容器中运行对应 Web 实验，从应用代码与浏览器策略两层验证修复。
- **可检查产出：** 漏洞类别与修复对照表，附修复前后的测试证据。

### 第 4 周：隔离网络中的网络安全

- **主题：** 数据包嗅探与伪造、ARP 缓存投毒与本地网络防护。
- **练习：** 完全在仅主机虚拟网络中完成一个网络实验，并检查抓取到的流量。
- **可检查产出：** 标注完整的抓包记录，以及检测或阻断措施清单。

### 第 5 周：防火墙、VPN 与 TLS/PKI

- **主题：** 防火墙配置、VPN 隧道、TLS、PKI 与证书校验。
- **练习：** 完成本地防火墙/VPN 实验，并用本地证书颁发机构完成 PKI/TLS 练习。
- **可检查产出：** 配置文件、连通与阻断测试矩阵，以及证书链复核记录。

### 第 6 周：密码学实现检查

- **主题：** 对称加密工作模式、哈希长度扩展、填充预言与随机数生成。
- **练习：** 完成对称加密与哈希实验，再编写测试，检测示例代码中的 nonce 重用与填充处理缺陷。
- **可检查产出：** 密码学误用检查表，以及能够发现相关失效模式的测试。

### 第 7 周：系统与移动安全

- **主题：** Meltdown 与 Spectre 概念、内核缓解与 Android 平台安全。
- **练习：** 在干净虚拟机中阅读系统安全实验，检查受支持的内核缓解设置，并把 Android 重打包/提权实验作为防御案例阅读。
- **可检查产出：** 缓解配置报告与移动威胁模型摘要。

### 第 8 周：区块链实验与阶段总结

- **主题：** 智能合约重入问题与累计实验回顾。
- **练习：** 在本地测试链上完成 Smart Contract Reentrancy 实验，修复合约并补充回归测试；整理八周实验记录。
- **可检查产出：** 修复后的合约、测试输出，以及把每个实验对应到防御与验证方法的汇总报告。

## 项目与练习

### SEED Labs 2.0 官方实验

项目共发布 41 个实验页面，分为七类：软件安全 9 个、网络安全 12 个、Web 安全 5 个、系统安全 2 个、密码学 8 个、区块链 3 个、移动安全 2 个。实验指导、环境附件及建议时长以各实验的官方页面为准。第 1 周的 [Environment Variable and Set-UID 实验](https://seedsecuritylabs.org/Labs_20.04/Software/Environment_Variable_and_SetUID/)列出 `Labsetup.zip`，建议有指导实验用时 3 小时。[缓冲区溢出实验](https://seedsecuritylabs.org/Labs_20.04/Software/Buffer_Overflow_Setuid/)也列出 `Labsetup.zip`，建议有指导实验用时 2 小时。该实验是[软件安全主题](https://seedsecuritylabs.org/Labs_20.04/Software/)的代表，配套[实验指导](https://seedsecuritylabs.org/Labs_20.04/Files/Buffer_Overflow_Setuid/Buffer_Overflow_Setuid.pdf)与[教材内容](https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf)。

- **环境步骤：** 安装预构建 Ubuntu 20.04 虚拟机或容器环境并保存快照，按所选实验的环境说明准备文件。如实验提供压缩包，将它复制到虚拟机内部的本地目录后解压。完成判据：容器或虚拟机成功构建，实验起始命令可运行。易错点：在共享文件夹解压会导致权限与构建失败。
- **实验步骤：** 阅读 PDF 概述，运行提供任务与防护对比实验，回答实验问题。完成判据：实验所述现象能够复现，报告能解释哪项防御改变了结果。易错点：把 Ubuntu 20.04 实验文件与已退役的 12.04 虚拟机混用，或把 beta 区块链实验当作稳定内容。
- **兼容性：** Apple Silicon 机器因 VirtualBox 不支持预构建 20.04 镜像，改用 VMware Fusion 与 Ubuntu 22.04；ARM 移植仍在进行，部分实验不受支持。Heartbleed 实验需要旧版 Ubuntu 12.04 虚拟机。

### 自拟防御练习

- **修复验证报告：** 步骤：选择一个 Web 或软件实验，在示例应用中加固，再重跑实验检查。完成判据：防御阻断失效模式且正常功能仍然通过。易错点：通过破坏应用来让失效现象消失。
- **配置审计：** 步骤：检查第 5–7 周涉及的内核、服务与证书配置并记入清单。完成判据：每项都写明期望值、实际值与理由。易错点：在隔离虚拟机之外修改宿主机配置。

## 课程资源

- 课程网站：<https://seedsecuritylabs.org/index.html>
- 实验环境搭建：<https://seedsecuritylabs.org/labsetup.html>
- 实验列表：<https://seedsecuritylabs.org/labs.html>
- 课程视频：<https://www.handsonsecurity.net/video.html>
- 课程教材：<https://www.handsonsecurity.net/index.html>
- 课程作业：四十多个安全领域的 lab，实验环境可按课程提供的 [快速搭建](https://seedsecuritylabs.org/labsetup.html) 说明配置，并提供原理讲解与实验指导。以 [缓冲区溢出实验](https://seedsecuritylabs.org/Labs_20.04/Software/Buffer_Overflow_Setuid/) 为例，该实验属于 [软件安全主题](https://seedsecuritylabs.org/Labs_20.04/Software/) ，配套 [实验指导](https://seedsecuritylabs.org/Labs_20.04/Files/Buffer_Overflow_Setuid/Buffer_Overflow_Setuid.pdf) 与 [教材内容](https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf)

## 开放情况

2026-12-21 核对。SEED 网站、实验列表、实验指导、环境搭建手册、样章与 GitHub 仓库均可公开访问。4 GB 的 Ubuntu 20.04 虚拟机与云主机搭建说明免费提供（云主机可能产生费用）。教材在 Amazon 销售纸质版与电子书，约 50 小时讲座视频以四门 Udemy 课程发布，网站标注为付费平台课程。部分区块链实验标注 beta 测试，ARM 支持尚不完整。

## 资源汇总

- SEED Labs 源码与指导：[seed-labs/seed-labs - GitHub](https://github.com/seed-labs/seed-labs)
- @LaPhilosophie 在学习这门课中用到的所有资源和作业实现都汇总在 [LaPhilosophie/seedlab - GitHub](https://github.com/LaPhilosophie/seedlab) 中。
