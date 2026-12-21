# Docker

## 简介

Docker 把应用及其依赖打包为镜像并以容器运行，让开发环境在不同机器上更容易复现，减少配置环境的时间。

## 为什么使用 Docker

使用他人编写的软件或工具时，环境配置常常是最耗时的一步，也容易打断学习和开发的节奏。虚拟机为每个应用启动完整的客户操作系统，成本和资源占用都较高。[Docker](https://www.docker.com/) 用容器运行应用：应用及其依赖被打包成镜像（image），容器（container）共享宿主操作系统内核，因此同一个镜像可以在不同平台上以较一致的方式运行，减少“换一台机器就跑不起来”的问题。

## 如何学习 Docker

[Docker 官方文档](https://docs.docker.com/)是首选资料。Docker Desktop 在支持的桌面系统上提供图形界面，可用于启停容器、查看镜像和管理数据卷；也可以直接使用命令行和 Docker Engine。

想了解容器原理，可以阅读或动手实现一个小型 Docker 运行时（[rubber-docker](https://github.com/PKUFlyingPig/rubber-docker)）来加深理解。[KodeKloud Docker for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner/) 通过大量配套练习介绍 Docker 基础功能，并提供免费的云练习环境；同一平台的 Kubernetes 等云相关课程需要付费，配有对应的实验环境。

实操检查点与避坑：

- 先确认 Docker 客户端与守护进程工作正常，并拉取、运行一个小镜像，再开始编写自定义 `Dockerfile`。
- 构建镜像并运行容器后，验证删除容器时只有容器可写层中的文件随之消失。普通 `docker rm` 默认保留匿名卷，包括镜像通过 `VOLUME` 声明而自动创建的卷。需要持久化时，使用具名卷或绑定挂载。
- 区分镜像（只读模板）与容器（运行实例）。在 Windows 与 macOS 上挂载宿主机目录时，还要检查文件共享权限，并确认容器镜像架构与宿主机一致。

*资料核对：2026-12-21*
