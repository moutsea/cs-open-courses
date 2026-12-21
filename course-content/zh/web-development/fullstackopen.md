# University of Helsinki: Full Stack open

## 课程简介

- 所属大学：University of Helsinki
- 先修要求：具备良好的编程技能、基本的网络编程与数据库知识，并掌握 Git 版本控制基础
- 编程语言：JavaScript/HTML/CSS/NoSQL/SQL
- 课程难度：🌟🌟
- 预计学时：因人而异

赫尔辛基大学 Full Stack open 免费全栈课程：Part 0–14 涵盖 React、Node.js、GraphQL、TypeScript、React Native、CI/CD、容器、SQL 与 Next.js。

### 概述

2026-12-22 核对。英文主站 fullstackopen.com/en/ 持续更新，不再按年份发布独立版本；每个部分每年修订一至两次，已提交练习仍然有效。当前目录从 Part 0 排到 Part 14。2026 年的主要变化包括：4 月 25 日新增 Part 14 Next.js；Part 10 更新 Expo；Part 7 改用 esbuild 并补充错误边界与前后端同仓库；Part 6 用 Zustand 取代 Redux；Part 5 纳入 React Router 与样式库；Part 8 升级到 Apollo Server 5 与 Apollo Client 4；Part 9 与 Part 11–13 于 2026 年 3 月迁到 courses.mooc.fi 平台；Part 4 已于 2025 年 8 月更新为 Express 5。

About 页面写明课程完全免费，结业证书免费，赫尔辛基大学 ECTS 学分同样免费；页面标注课程价值 5–14 学分，另有 1–10 学分的配套项目，并说明内容与 2023 年春季校本全栈课程一致。Part 0 给出更细的划分：Part 0–5 组成 5 学分核心课（CSM141081），学分与等级按完成练习数计算（72 题对应 1 级，116 题对应 5 级）。Part 6–14 是 MOOC.fi 平台上的独立课程。官方指南注明 Part 6–9 和 Part 11–13 各 1 学分，Part 10 为 2 学分。可选项目通过开放大学注册，约每学分 17.5 小时，采用通过/不通过评分。

学习者应具备良好的编程能力、基本 Web 编程与数据库知识以及 Git 基础，不要求事先学过 JavaScript。课程建议按顺序阅读，每个部分投入约 15–20 小时，完成前一阶段练习后再进入下一部分。练习通过 GitHub 提交，并在提交系统中标记完成；系统启用抄袭检测，且每个部分需单独提交。达到及格题数后，可在提交系统免费下载证书。若需赫尔辛基大学 ECTS 学分，还须通过开放大学注册并参加 120 分钟在线考试，考试覆盖 Part 1–5，不计入练习成绩等级。Part 0 说明，5–15 学分适用同一场考试。

材料作者：Part 0–8 与 Part 13 为 Matti Luukkainen；Part 9 由 Terveystalo 开发者编写；Part 10 为 Kalle Ilves；Part 11 由 Smartly 开发者编写；Part 12 为 Jami Kousa；网站由 Houston Inc 设计并审核。内容采用 CC BY-NC-SA 3.0 许可。站点提供官方中文翻译，但中文页面仍停留在较早版本（部分数量与学分说明落后），学分与 Part 14 等最新信息应以英文 about 与 Part 0 页面为准。

## 每周自学计划

以下十二周路线按公开的 Part 0–14 自拟，供自学者安排进度。

### 第 1 周：Web 应用基础与 React

- **主题：** Part 0 Web 应用基础与 Part 1 React 入门。
- **练习：** 完成 Part 0 导览，用 props、state、事件与条件渲染完成 Part 1 的 React 组件练习。
- **可检查产出：** 可运行的 React 应用，以及带本地提交记录的练习完成清单。

### 第 2 周：与服务端通信

- **主题：** Part 2 Promise、Fetch/axios、REST 数据、表单与错误处理。
- **练习：** 构建从 REST API 读取并更新数据的笔记式单页面应用，补齐加载与失败状态。
- **可检查产出：** 接入公开或本地 API 的单页面应用、网络流程说明和错误路径检查。

### 第 3 周：Node.js 与 Express 后端

- **主题：** Part 3 HTTP 服务、Express 路由、中间件、REST 规范与部署配置。
- **练习：** 实现带增删改查路由、请求日志与环境变量配置的 REST API。
- **可检查产出：** 可运行的 Express API、请求示例和部署说明。

### 第 4 周：Express 测试与用户管理

- **主题：** Part 4 集成测试、async/await、输入校验、用户与令牌认证。
- **练习：** 为 REST API 编写集成测试，加入用户创建与登录，并用令牌保护写操作。
- **可检查产出：** 通过的后端测试套件和带认证的请求记录。

### 第 5 周：前端测试与路由

- **主题：** Part 5 React 测试、组件测试、React Router 与样式库。
- **练习：** 补充 React 组件测试，为笔记应用加入多路由页面，并按要求迁移样式库。
- **可检查产出：** 通过的前端测试和路由结构图。

### 第 6 周：高级状态管理

- **主题：** Part 6 使用 Zustand 管理状态与异步操作。
- **练习：** 把共享状态移入 Zustand store，处理异步更新或乐观更新，并测试 store 行为。
- **可检查产出：** 重构后的状态层和修改前后的测试结果。

### 第 7 周：自定义 Hook、esbuild 与错误边界

- **主题：** Part 7 自定义 Hook、esbuild 构建、错误边界以及前后端单仓库结构。
- **练习：** 抽取自定义 Hook，配置 esbuild 构建，并在易出错的界面分支外包裹错误边界。
- **可检查产出：** 单仓库构建脚本、前后端部署方案与错误状态演示。

### 第 8 周：GraphQL

- **主题：** Part 8 GraphQL 服务端、模式、解析器、Apollo Server/Client、查询、变更与订阅。
- **练习：** 为图书或笔记实现小型 GraphQL API，并用 Apollo 客户端查询。
- **可检查产出：** 模式定义、解析器测试，以及带加载和错误状态的客户端查询。

### 第 9 周：TypeScript

- **主题：** Part 9 TypeScript 类型系统、工具链、React 与 Express 类型化。
- **练习：** 把一个小型全栈切片迁移为 TypeScript，并修复前后端的严格类型错误。
- **可检查产出：** 无错误的类型检查输出，以及共享或重复类型的简短说明。

### 第 10 周：React Native

- **主题：** Part 10 React Native、Expo、导航与原生界面模式。
- **练习：** 用 Expo 构建小型移动应用，完成对现有 API 的读取与提交。
- **可检查产出：** 在模拟器或真机上运行的 Expo 应用及人工测试清单。

### 第 11 周：CI/CD 与容器

- **主题：** Part 11 持续集成与交付、Part 12 容器与部署流水线。
- **练习：** 配置 GitHub Actions 运行测试与构建，再编写 Dockerfile 容器化后端或整个应用。
- **可检查产出：** 通过的 CI 记录、镜像构建结果，以及启动与健康检查说明。

### 第 12 周：关系型数据库与 Next.js

- **主题：** Part 13 关系型数据库与 Part 14 Next.js。
- **练习：** 用 SQL 数据库替换或扩展现有数据层，再加入使用同一数据层的 Next.js 页面或路由。
- **可检查产出：** SQL 模式、迁移或种子脚本、可运行的 Next.js 功能，以及最终复习清单。

## 项目与练习

### 官方课程练习

Part 0–5 构成可计学分的核心课。核心课提交系统记录练习完成情况，用于证书与学分。

- **步骤：** 按顺序阅读每个部分，完成示例应用与练习，通过 GitHub 和提交系统逐部分提交，并在系统中登记完成题数。
- **完成判据：** Part 0–5 的练习数决定等级与学分（72 题对应 1 级，116 题对应 5 级，带星号题也计入）；达到及格线后可在提交系统免费下载证书。若需 ECTS 学分，还须注册开放大学并通过覆盖 Part 1–5 的 120 分钟在线考试。
- **易错点：** Part 1–4 中带星号的练习计入成绩，但不是进入下一部分的必要条件；Part 5 没有这种区分。某个部分提交后不能继续补交该部分练习；私有仓库需把 mattiluukkainen 加为协作者。系统有抄袭检测，必须独立完成。

Part 6–14 在 MOOC.fi 上设有独立课程，各课程页说明练习、提交与学分要求。

- [Part 6 状态管理](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management)
- [Part 7 核心课程扩展](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension)
- [Part 8 GraphQL](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-graphql)
- [Part 9 TypeScript](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-typescript)
- [Part 10 React Native](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-react-native)
- [Part 11 CI/CD](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-continuous-integration)
- [Part 12 容器](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers)
- [Part 13 关系数据库](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-relational-databases)
- [Part 14 Next.js](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs)

### 官方 Full stack 项目

开放大学提供可选的 Full stack 项目，可计 1–10 学分（Part 0 提到 5、7 或 10 学分）；应用使用 React 和/或 Node 实现，也可以做成 React Native 移动应用，可个人或组队完成。

- **步骤：** 确定应用范围，完成前后端实现，记录功能与工时，并通过 Part 0 链接的项目页面提交。
- **完成判据：** 按记录的工时计学分（约每学分 17.5 小时），项目采用通过/不通过评分。
- **易错点：** 该项目与课程练习分离，需要单独注册开放大学；范围要控制到能完成，并持续记录工作时段。

### 自拟练习

- **综合全栈项目：** 构建一个同时使用 React、Node/Express、GraphQL、TypeScript、SQL、CI 工作流、容器，以及 React Native 客户端或 Next.js 路由的应用。**完成判据：** 本地可复现启动、前后端测试通过、CI 绿色、容器健康检查通过，并附简短架构说明。**易错点：** 一次接入全部技术会难以定位故障；每周增加一层，并用测试固定 API 约定。

## 课程资源

- 课程网站：<https://fullstackopen.com/en/>、<https://fullstackopen.com/zh/>
- 课程信息：[关于课程](https://fullstackopen.com/en/about)、[Part 0 一般说明](https://fullstackopen.com/en/part0/general_info)、[mooc.fi 扩展平台](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension)
- 课程教材：无指定教材，在线课程材料即教材。
- 课程作业：参见课程网站；练习通过 GitHub 提交，并在站点提交系统中登记。
- 社区：[Discord 群组](https://study.cs.helsinki.fi/discord/join/fullstack/)、[Telegram 群组](https://t.me/fullstackcourse/)

## 开放情况

2026-12-22 核对。课程材料、提交系统、结业证书与 Discord 讨论区全部免费公开。赫尔辛基大学 ECTS 学分同样免费，但需注册开放大学并通过在线考试；仅领取证书无需注册开放大学。课程不设年度版本，中文翻译目前落后于英文材料。
