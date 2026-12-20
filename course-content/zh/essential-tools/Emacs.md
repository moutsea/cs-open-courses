# Emacs

## 简介

Emacs 是以 Emacs Lisp 扩展为核心的键盘驱动文本编辑器，提供图形与终端版本以及丰富的插件生态。

## 为什么学习 Emacs

Emacs 是一款以键盘操作为核心、可通过 Emacs Lisp 扩展的文本编辑器，同时提供图形界面和终端版本。内核内置 Emacs Lisp 解释器，编辑命令、模式（major/minor mode）和插件都用 Lisp 实现，用户可以在不离开编辑器的前提下修改或新增功能。经过长期积累，Emacs 的插件生态覆盖了文本编辑之外的项目管理、语言支持、文档阅读等场景。

习惯 Vim 操作方式的用户可以安装 [evil](https://github.com/emacs-evil/evil) 插件，在 Emacs 中使用 Vim 的按键与模式。两者并非简单替代关系：Emacs 的默认快捷键、配置语言和扩展方式都与 Vim 不同，熟悉内置帮助系统和 Lisp 配置才能真正提高效率。

## 如何学习 Emacs

Emacs 入门曲线较陡，资料质量参差不齐。中文资料可先阅读[《专业 Emacs 入门》](https://www.zhihu.com/column/c_1440829147212279808)，该教程从基本使用逻辑讲到成套插件配置；英文资料可看 [A Beginner's Guide to Emacs](https://www.masteringemacs.org/article/beginners-guide-to-emacs) 了解基础概念，并用 [Awesome Emacs](https://github.com/emacs-tw/awesome-emacs) 查找包、工具和库。

实操检查点与避坑：

- 运行 `emacs` 后完成内置教程（`C-h t`），练习打开文件、切换缓冲区、保存和退出（`C-x C-c`）；用 `C-g` 取消未完成的命令。
- 在配置文件中加入一项小设置或安装一个包，重启 Emacs 后确认配置生效；包加载失败时先核对 Emacs 与包的版本要求。
- 常见问题：直接复制庞大的配置文件却不理解各项设置、忽略版本兼容性、长期承担 Ctrl 键的按键负担。建议边用边改配置，每加一项都验证效果。

## 关于键位映射

Emacs 对 Ctrl 键的使用频率很高，小指频繁离开主键区容易疲劳，**建议修改 CapsLock 的映射**：可以映射为 Ctrl 或 Esc，也可以设置为“点按发送 Esc、按住作为 Ctrl”。具体工具与 [Vim 教程](Vim.md)中的系统级映射方法相同（Windows 可用 PowerToys 或 AutoHotkey，macOS 可用系统设置或 Karabiner-Elements，Linux 可用 xremap 等），修改后需确认图形界面与终端中的行为一致。

*资料核对：2026-12-21*
