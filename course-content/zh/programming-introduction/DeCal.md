# UCB: Sysadmin DeCal

## 课程简介

- 所属大学：UCB
- 先修要求：无（需要对 Linux 系统有兴趣，具备基础计算机背景更易跟上）
- 编程语言：Shell
- 课程难度：🌟🌟🌟
- 预计学时：20 小时

伯克利 OCF Sysadmin DeCal 是一门 12 周、2 学分的 Linux 系统管理课程，以每周动手实验为核心。

### 概述

资料核对：2026-12-21。本页依据 Open Computing Facility 公布的 2026 年秋季课次（第 0–11 周）及课程网站、教学大纲与实验页面核对。课程目标是让学习者能较熟练地使用 GNU/Linux，理解进程、守护进程与文件系统如何协作，掌握基本 Linux 网络与服务维护、系统安全和实际管理操作。2026 年日程包括 UNIX 与 Linux 历史、自由与开源软件、核心 shell 与 Shell 脚本（含 Vim、tmux）、软件包管理、进程与 systemd 服务、网络基础、Web 服务器、GnuPG 安全基础、Git 与备份、Docker、Nix，以及可选的 Kubernetes 实验。课程没有指定教材，每周实验页面提供阅读材料和练习。

2026-12-21 核对访问条件：课程网站、日程、讲义和 Lab 0–11 采用 CC BY-NC-SA 4.0 公开，实验起始文件位于 https://github.com/0xcf/decal-labs 。本课是 2 学分的 DeCal（通过/不通过计分），申请需完成 Lab 0，获得学分需完成 10 个实验。Ed、Gradescope、OCF 账号和伯克利 CalNet 虚拟机需要选课或伯克利身份；校外学习者可在自己的本地或云端 Linux 虚拟机上完成大部分实验。[OverTheWire Bandit](https://overthewire.org/wargames/bandit/) 是独立的免费命令行与权限练习靶场，不属于 DeCal 官方日程。

## 自学周计划

以下 11 周顺序对应 2026 年秋季课程讲授与实验主题；官方课程为同步授课，本计划是自学安排。开始前先准备一台 Linux 虚拟机。

### 第 1 周：UNIX、Linux 与 Shell

- **主题：** UNIX 与 Linux 历史、自由与开源软件、Shell 导航、文件权限和归档格式。
- **练习：** 在 Linux 上完成 Lab 1：用 `ls -l` 查看权限，在大文件中按上下文查找内容，解压 `.tgz` 归档，并给脚本加上执行权限。
- **可检查产出：** 一份终端记录或书面答案，包含对 `pwd` 与权限概念的解释、找回的隐藏信息、可用的 `chmod` 命令及用 Shell 写入的文件。

### 第 2 周：核心 Shell 与脚本

- **主题：** Bash 脚本、管道、重定向、文本处理，以及 Vim 与 tmux 基础。
- **练习：** 完成 Vim 问题，并使用给定骨架完成 [Lab 2 电话簿作业](https://decal.ocf.berkeley.edu/labs/2/#scripting-lab-assignment)。tmux 为选做。
- **可检查产出：** 保存可运行的 `phonebook` 脚本和 Vim 模式问答。用 `new` 为同一姓名添加两个号码，再添加一条不同姓名的记录。检查 `list` 显示全部记录，`lookup` 能查到第一个姓名的两个号码，`remove` 能删除该姓名的全部记录并保留另一条记录。运行 `clear` 后再执行 `list`，确认输出 `phonebook is empty`。

### 第 3 周：软件包与打包

- **主题：** 软件源、安装与查询软件包、构建或打包软件、依赖基础。
- **练习：** 在虚拟机上完成 [Lab 3](https://decal.ocf.berkeley.edu/labs/3/#exercise-1-compiling-and-packaging) 的练习 1–3。
- **可检查产出：** 记录编译 `hellopenguin`、打包并安装 `.deb` 的命令。验证安装后的程序输出 `Hello Penguin!`，并解释安装目录如何影响按名称运行程序。记录安装 `ocfspy` 时缺失的依赖，以及修复后程序输出的口令。下载并解包另一个 Debian 软件包，记录包名、依赖及其声明位置，解释一个额外目录的用途，或说明为何没有额外目录。再记录一项检查中的发现。

### 第 4 周：进程与服务

- **主题：** 进程层级、孤儿进程、`systemd` 单元、服务控制与故障排查。
- **练习：** 在虚拟机上完成 Lab 4。创建并启动 `toy.service`，查看状态，故意让服务崩溃并检查日志。按[第 4–5 题](https://decal.ocf.berkeley.edu/labs/4/#crash-the-service)在 `[Service]` 段加入 `Restart=always` 和 `RestartSec=10`，随后执行 `sudo systemctl daemon-reload`。
- **可检查产出：** 记录使服务崩溃的命令。重载后启动服务，再次触发崩溃，用 `journalctl` 的时间戳和 `systemctl status toy.service` 验证服务约 10 秒后自动恢复为 active。保留最终的 `toy.service` 和验证输出。

### 第 5 周：网络基础

- **主题：** IP 地址、DNS、端口、常用网络工具与 Linux 连通性排错。
- **练习：** 在虚拟机上完成简答题和 [Lab 5 编程练习](https://decal.ocf.berkeley.edu/labs/5/#programming-exercise)。
- **可检查产出：** 简答题答案和两个 Shell 脚本。验证 `is_on.sh` 只对传入的主机执行一次 `ping`，且仅输出 `OK` 或 `Host is not reachable`。检查 `mac.sh` 能从 `ip` 输出中提取 `ens3` 的 MAC 地址。

### 第 6 周：Web 服务器

- **主题：** HTTP 基础、静态与动态 Web 服务器、配置文件和日志检查。
- **练习：** 在虚拟机上按 [Lab 6](https://decal.ocf.berkeley.edu/labs/6/) 检查 Apache 配置，配置 BIND9 本地 DNS 区域，再用 HAProxy 转发请求到实验后端并启用逐台健康检查。
- **可检查产出：** 2a–2d 记录查看 BIND9 服务状态的命令，解释本地服务停止时为何省略 `@localhost` 仍可能查到结果，并保存 `db.example.com` 中新增的记录及对应的 `dig @localhost` 命令和查询结果。3a–3f 保存 HAProxy 新增的前端和后端配置，从多次请求的响应规律判断负载均衡算法，并记录启用健康检查后统计页的颜色。记录一台后端停止后统计页和响应规律的变化，以及全部后端停止后返回的 HTTP 状态码或错误。

### 第 7 周：安全基础

- **主题：** 对称与非对称密码学、哈希、数字签名、GnuPG 密钥管理、文件权限和密钥保护。
- **练习：** 在虚拟机上用指定文件完成 [Lab 7 验收题](https://decal.ocf.berkeley.edu/labs/7/#lab-checkoff)。选课学生在 Gradescope 提交答案，自学者可在本地记录答案。
- **讲解练习：** 跟随[数字签名讲解](https://decal.ocf.berkeley.edu/labs/7/#signatures)为练习文件签名并验签。
- **可检查产出：** 记录 `file1.txt.gpg` 和 `file2.txt.gpg` 的解密结果，回答如何在 GnuPG 中导入、导出和列出密钥。记录 `file3.txt` 的 MD5 和 `SHA1(MD5(file3.txt))`。解释 `file4.txt` 的权限允许哪些操作，保存将 `file5` 设为可执行后运行的输出，并记录以下操作的命令：取得 `file6.txt` 的所有权，让 `file7.txt` 仅自己可读，让 `file8.txt` 仅 root 可读且无写入权限，让自己能读 `file9.txt` 且撤销原所有者的读取权限。

### 第 8 周：版本控制与备份

- **主题：** Git 工作流、历史查看、远程仓库与备份策略。
- **练习：** 完成 Lab 8 的第 1–3 部分。练习 Git 分支与合并冲突处理，从 fork 发起 PR，并完成问答。备份或恢复实操是自拟拓展。
- **可检查产出：** 选课学生在 Gradescope 提交 `git log` 摘录、`git diff` 命令及输出、PR 链接和问答。校外自学者可用自己的练习仓库与答题记录自查同样的产出。

### 第 9 周：Docker 容器

- **主题：** 镜像、容器、交互式容器、Dockerfile 与容器化 Web 服务。
- **练习：** 用 `hello-world` 验证 Docker，尝试 Ubuntu 交互式容器，构建 Missile 和 fortune 镜像，并运行三个 Apache 容器。
- **可检查产出：** fortune 的 Dockerfile、列出两个自建镜像的 `docker images` 输出、4000–4002 端口的 HTTP 检查结果、列出三个服务的 `docker ps` 输出，以及停止其中一个容器的命令。

### 第 10 周：Nix

- **主题：** Nix 表达式语法、声明式配置、NixOS 选项与服务配置。
- **练习：** 在 NixOS 虚拟机上按 [Lab 10 §2.1](https://decal.ocf.berkeley.edu/labs/10/#21-basic-minecraft-configuration) 操作。先阅读 [Minecraft EULA](https://www.minecraft.net/zh-hans/eula)，自行决定是否接受。若接受，取消 `configuration.nix` 中示例 `services.minecraft-server` 配置块的注释，在块内加入 `eula = true`，再用 §1.2 的命令重建并重新启动 NixOS 虚拟机。
- **可检查产出：** 保存包含 [§2.3](https://decal.ocf.berkeley.edu/labs/10/#23-extra-features) 三项改动的 NixOS 配置。将默认游戏模式设为创造模式，启用白名单并加入至少一名玩家，更换 Minecraft 服务端版本。应用这些改动后重建，核对配置，并用 `sudo journalctl -u minecraft-server` 查看启动日志，确认服务正常启动。这些检查无需购买客户端。

### 第 11 周：Kubernetes（可选）

- **主题：** Pod、Service、Ingress、`kind`、Deployment 与 Helm。
- **练习：** 有余力时完成 Lab 11。创建 `kind` 集群并部署容器。按[第 4 题](https://decal.ocf.berkeley.edu/labs/11/#extending-helm-deployments)修改 Helm 部署，在 `mocktail-space` 命名空间中部署 `ocf-mocktail`，至少配置三个副本。按[第 5 题](https://decal.ocf.berkeley.edu/labs/11/#choose-your-own-adventure)自选一个服务并部署、暴露，使其能从本机的集群外访问。
- **可检查产出：** 保留 Service 输出及比较 Kubernetes 与 Docker 的书面回答。第 4 题保存用到的 `values.yaml`（如有）和 Helm 部署命令，用 `kubectl get deployments -A` 确认 `mocktail-space`，用 `kubectl get pods -A` 确认该命名空间有 3 个 `ocf-mocktail` Pod 正在运行。第 5 题记录所选服务、安装和暴露的步骤与命令，附成功截图或说明受阻位置和原因，再写下一项学到的内容。

## 实验与练习项目

Lab 0–11 均为 DeCal 官方材料；课程要求完成 10 个实验，Lab 11 为可选加练。实验按完成度与投入评分，截止后公布助教参考答案；校外学习者可在自己的 Linux 虚拟机上完成相同实验。

### Lab 1：Unix、Shell 与开源软件（官方）

- **步骤与产出：** 准备 Linux 主机或虚拟机，下载指定归档，检查文件与权限，在大文件中定位隐藏文本与秘密，并修改脚本执行权限。
- **检查方法：** 逐项确认 `pwd`、解压、隐藏文件、权限修改与脚本运行均得到预期结果；参考答案发布后对照。
- **易错点：** 不确认当前目录就执行 `rm -rf` 等破坏性命令；用错编辑工具；忘记读权限与执行权限是分开的。

### Lab 4：进程与服务（官方）

- **步骤与产出：** 编写 `toy.service`，用 `systemctl` 控制服务，用 `htop` 或 `ps` 查看进程树。按[第 4–5 题](https://decal.ocf.berkeley.edu/labs/4/#crash-the-service)记录使服务崩溃的命令，在 `[Service]` 段加入 `Restart=always` 和 `RestartSec=10`，执行 `sudo systemctl daemon-reload`。
- **检查方法：** 启动服务，再次触发崩溃。用 `journalctl` 的时间戳和 `systemctl status toy.service` 验证服务约 10 秒后自动恢复为 active。保留最终的 `toy.service` 和验证输出。选课者将单元文件上传至 Gradescope。
- **易错点：** `ExecStart` 路径错误、缺少 `[Install]`、修改单元后忘记 `systemctl daemon-reload`，以及忽略虚拟机只支持 IPv6 或需要 VPN 的条件。

### Lab 9：Docker 容器（官方）

- **验证安装。** 在实验虚拟机上安装 Docker，执行 `docker run hello-world`，看到 `Hello from Docker!` 后再构建镜像。按 [Lab 9 官方题面](https://decal.ocf.berkeley.edu/labs/9/) 完成实验。选课学生需记录问答与输出，供 Gradescope 提交。
- **体验交互式容器。** 运行 `docker run -it ubuntu:latest`，用 `whoami` 查看默认用户，按 Ctrl+D 退出后再次执行同一条运行命令。用 `docker ps -a` 对比两次的容器 ID，确认每次运行都会创建新容器。
- **构建 Missile 镜像。** 将提供的 `b10/missile.py` 和题面给出的 Fedora `Dockerfile` 放进同一个构建目录。Dockerfile 安装 Python 3、`pyfiglet` 和 `termcolor`。在该目录执行 `docker build -t missile:latest .`，然后不加选项执行 `docker run missile:latest`，记录开场动画运行时看到的结果。
- **构建 fortune 镜像。** 另写一份基于 `ubuntu:bionic` 的 `Dockerfile`。先更新 APT 软件包索引，再安装 `fortune`（Bionic 中由 `fortune-mod` 提供）和 `fortunes-min`。将 `/usr/games/fortune` 设为默认命令，并用单独的标签构建。运行时不加 `-it`，确认容器打印一条短语后退出。保存 Dockerfile，并记录 `docker images` 输出，检查两个自建镜像均已列出。
- **运行并停止三个 Apache 容器。** 拉取 `httpd` 镜像，使用 `-d` 在后台启动三个容器，分别用 `-p` 设置 `4000:80`、`4001:80` 和 `4002:80`。在 Docker 宿主机执行 `curl localhost:4000`、`curl localhost:4001` 和 `curl localhost:4002`，确认三个端口都返回 Apache 默认页。三个容器同时运行时记录 `docker ps` 输出，并解释为什么同一镜像的容器有各自的 ID 或名称。按 ID 或名称逐个执行 `docker stop`，记录其中一条停止命令，再执行 `docker ps` 确认三个容器均已停止。
- **易错点。** 如选择加入 `docker` 组，需重新登录再检查权限。两份 Dockerfile 分开放，确保 Missile 构建上下文包含 `missile.py`。端口按 `HOST_PORT:CONTAINER_PORT` 顺序填写，并确认三个宿主机端口均未被占用。在停止前先保存运行列表。

### 自拟练习项目（非官方）

在一台 Linux 虚拟机上自建一个小服务：配置 Web 服务器提供静态页面，用 `systemd` 单元管理，用 Git 做版本管理并验证备份，再用 Dockerfile 或 Nix 配置重建。该项目是自行设计的综合练习，不是 DeCal 官方项目；官方考核是实验集。

## 课程资源

- 课程网站：[OCF Sysadmin DeCal 官网](https://decal.ocf.berkeley.edu/)
- 课程视频：[B站搬运](https://space.bilibili.com/483435468/video)（社区上传；官网说明为选课学生提供每周录播）
- 课程教材：无指定教材，每周实验页面提供阅读材料
- 课程作业：[Lab 1–11](https://decal.ocf.berkeley.edu/) 与 [GitHub 实验起始文件](https://github.com/0xcf/decal-labs)
- 练习靶场：[OverTheWire Bandit](https://overthewire.org/wargames/bandit/)
