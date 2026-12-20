# Git

## 简介

Git 是分布式版本控制系统，用于管理源码历史、分支与协作；学习时先理解暂存区、分支和提交模型，再使用高级命令。

## 为什么使用 Git

Git 是分布式版本控制系统，由 Linux 内核的创建者 Linus Torvalds 于 2005 年发起，用于管理 Linux 内核源码。默认克隆包含源仓库中可用的完整历史，浅克隆（如 `--depth 1`）只保留指定深度的历史。提交、分支和合并可以先在本地完成，再与远程仓库同步。

Git 的设计清晰，但初学者如果不了解暂存区、分支指针和提交历史的关系，容易在误用命令后丢失工作。理解内部模型之后再使用图形界面或高级命令，排查问题会更从容。

## 如何学习 Git

可参考以下顺序：

1. 先阅读 [MIT Missing Semester 的版本控制教程](https://missing.csail.mit.edu/2020/version-control/)，或观看[尚硅谷 Git 教程](https://www.bilibili.com/video/BV1vy4y1s7k6)。
2. 阅读开源书籍 [Pro Git](https://git-scm.com/book/en/v2) 第 1 至第 5 章。
3. 用交互式网站 [Learn Git Branching](https://learngitbranching.js.org/) 练习分支与合并。
4. 掌握基本操作后，在真实项目中反复实践，并阅读[如何写好 Commit Message](https://chris.beams.io/git-commit)。
5. 想理解内部实现时，可跟随[从零实现 Git 的教程](https://wyag.thb.lt/)动手练习。
6. 对编辑器、虚拟机、Docker、TCP 等更多“造轮子”主题感兴趣，可查阅 [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) 与 [project-based-learning](https://github.com/practical-tutorials/project-based-learning)。

实操检查点与避坑：

- 在临时仓库中依次练习暂存、提交、创建和切换分支、合并，并用 `git log --oneline --graph` 检查历史。
- 备份分支只保留已提交的历史。执行 `git reset --hard` 或 `git clean -fd` 前，先用 `git status` 检查工作区，将未提交的改动和未跟踪的文件另存到仓库外。用 `git clean -nd` 预览清理范围，确认后再清理。执行 `git push --force` 前，保留即将被改写的历史的备份分支或远程副本。
- 初学阶段不必急于使用复杂 rebase，先分清工作区、暂存区和仓库三个区域。

*资料核对：2026-12-21*
