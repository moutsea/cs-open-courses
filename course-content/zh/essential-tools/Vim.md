# Vim

## 简介

Vim 是模态文本编辑器，可在终端、SSH 会话和图形界面中使用，通过模式切换与插件生态提高编辑效率。

## 为什么学习 Vim

Vim 是模态文本编辑器，通过普通模式、插入模式和可视模式把光标移动与文本输入分开。常用编辑操作可以不离主键区完成，配合计数、寄存器、宏、分屏和缓冲区，重复性修改更高效。Vim 通常预装在类 Unix 系统上，既能在终端和 `ssh` 会话中使用，也有图形界面版本；不少 IDE 提供 Vim 按键插件。

丰富的插件生态补充了文件跳转、补全、语法检查和语言支持，使 Vim 在保持键盘操作的同时适应不同开发场景。

## 如何学习 Vim

Vim 入门曲线较陡，靠死记高级技巧效果有限，更有效的方式是把它用于日常编辑。可以按以下顺序练习：

- 先阅读 [Missing Semester 的编辑器教程](https://missing.csail.mit.edu/2020/editors/)，不习惯英文可看[这份 Vim 中文教程](https://github.com/wsdjeg/vim-galore-zh_cn)。
- 安装 Vim 后直接运行命令行程序 `vimtutor`，练习移动、文本对象和基本编辑命令。
- 在真实项目中坚持使用 Vim，或在 IDE 中安装 Vim 插件；初期只积累少量可靠命令。
- 熟悉之后按需修改 `.vimrc` 配置，[_Learn Vim Script the Hard Way_](https://learnvimscriptthehardway.stevelosh.com/) 可帮助理解 Vim 脚本与插件配置。

实操检查点与避坑：

- 用 `vimtutor` 水平完成一次完整编辑：打开文件、搜索、修改、删除、撤销、分屏和保存退出，并熟悉 `:help`。
- 不要一开始就照搬大型配置；插件或选项与 Vim 版本不兼容时，先用最小配置启动排查。
- 区分 `:wq` 与 `:q!`：后者会丢弃未保存修改，执行前确认缓冲区状态。

## 关于键位映射

编辑代码时 ESC 和 CTRL 使用频繁，两者离主键区较远，容易疲劳。可以把 CapsLock 映射为 Esc 或 Ctrl，也可以设置为“点按为 Esc、按住为 Ctrl”。

Windows 可用 [PowerToys](https://learn.microsoft.com/en-us/windows/powertoys/) 或 [AutoHotkey](https://www.autohotkey.com/) 重映射键位；macOS 可使用系统设置（参考[说明](https://vim.fandom.com/wiki/Map_caps_lock_to_escape_in_macOS)）或 [Karabiner-Elements](https://karabiner-elements.pqrs.org/)；Linux 可使用 [xremap](https://github.com/xremap/xremap)，同时支持 Wayland 与 X11，并可分别映射点按和按住。

同时映射 Ctrl 与 Esc 的实现方式：

- [Windows](https://gist.github.com/sedm0784/4443120)
- [macOS](https://ke-complex-modifications.pqrs.org/#caps_lock_tapped_escape_held_left_control)
- [Linux](https://www.jianshu.com/p/6fdc0e0fb266)

## 推荐参考资料

- Neil, Drew. *Practical Vim: Edit Text at the Speed of Thought*. Pragmatic Bookshelf, 2015.
- Neil, Drew. *Modern Vim: Craft Your Development Environment with Vim 8 and Neovim*. Pragmatic Bookshelf.

*资料核对：2026-12-21*
