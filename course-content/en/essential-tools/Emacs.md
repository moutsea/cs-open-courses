# Emacs

## Description

Emacs is a keyboard-driven, extensible editor built around Emacs Lisp, with graphical and terminal versions and a large package ecosystem.

## Why Emacs

Emacs is a keyboard-driven, extensible text editor available in both graphical and terminal versions. Many commands and extensions are written in Emacs Lisp, and some basic commands are implemented in C. The built-in Lisp interpreter lets users customize and extend Emacs without leaving the editor. That design supports a wide package ecosystem covering programming, project management, document reading, and other workflows beyond basic text editing.

Vim users can keep modal editing through [Evil](https://github.com/emacs-evil/evil), a Vim emulation layer. The two editors are not strict substitutes: Emacs has its own default keybindings, configuration language, and extension model, and productivity depends on learning its built-in help system and Emacs Lisp configuration.

## How to learn Emacs

Emacs has a steep initial learning curve, and available tutorials serve different purposes. Practical starting points include:

- [A Beginner's Guide to Emacs](https://www.masteringemacs.org/article/beginners-guide-to-emacs) introduces basic concepts and navigation.
- [Awesome Emacs](https://github.com/emacs-tw/awesome-emacs) collects packages, utilities, and libraries for further exploration.
- Chinese-speaking learners can read the [《专业 Emacs 入门》](https://www.zhihu.com/column/c_1440829147212279808) column, which explains basic usage and recommends a set of packages.

Practical checkpoints and pitfalls:

- Run `emacs` and complete the built-in tutorial with `C-h t`; practice opening files, switching buffers, saving, and exiting with `C-x C-c`, and use `C-g` to cancel an unfinished command.
- Add one small setting or install one package, restart Emacs, and confirm that it loads without errors. Check version requirements when a package fails to load.
- Common problems include copying a large configuration without understanding its settings, ignoring compatibility between Emacs versions and packages, and excessive strain from the default Ctrl bindings. Change configuration gradually and verify each addition.

## Keyboard remapping

Emacs relies heavily on the Ctrl key, and repeated reaches from the home row can strain the left little finger. Remapping CapsLock to Ctrl, or making a tap send Esc and a hold act as Ctrl, is a common ergonomic adjustment. The system-level tools described in the [Vim guide](Vim.en.md) apply here as well: PowerToys or AutoHotkey on Windows, system settings or Karabiner-Elements on macOS, and xremap or similar tools on Linux. Verify that the mapping behaves consistently in both the graphical and terminal versions.

*Resource check: 2026-12-21*
