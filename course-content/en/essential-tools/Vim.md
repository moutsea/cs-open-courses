# Vim

## Description

Vim is a modal text editor for efficient keyboard editing in terminals, over SSH, and in graphical builds, with a rich plugin ecosystem.

## Why Vim

Vim is a modal text editor whose Normal, Insert, and Visual modes separate cursor movement from text entry. Common editing tasks can be performed without leaving the home row, and counts, registers, macros, windows, and buffers make repeated edits efficient. Vim is available on most Unix-like systems and runs in terminals, over `ssh`, and in graphical builds; many IDEs and editors offer Vim keybinding plugins.

Its plugin ecosystem adds file navigation, completion, linting, and language support while preserving a largely keyboard-driven workflow.

## How to learn Vim

Vim's learning curve is steep at first. Mastering it comes from regular use in real projects rather than memorizing every advanced command. A practical path:

- Read the [Missing Semester editors lecture](https://missing.csail.mit.edu/2020/editors/) (or the [Chinese Vim tutorial](https://github.com/wsdjeg/vim-galore-zh_cn) for a Chinese introduction).
- Run the built-in `vimtutor` program after installing Vim to practice basic motions, text objects, and editing commands.
- Use Vim (or a Vim-mode plugin in an IDE) for daily edits, starting with a small set of reliable commands.
- Once comfortable, customize `.vimrc` gradually. [_Learn Vim Script the Hard Way_](https://learnvimscriptthehardway.stevelosh.com/) explains configuration and plugin scripting.

Practical checkpoints and pitfalls:

- Complete a full edit using `vimtutor`-level commands: open a file, search, change, delete, undo, split windows, and save or quit. Learn to consult `:help`.
- Avoid copying a large configuration at the start. If a plugin or option fails with the installed Vim version, start with a minimal configuration to isolate the cause.
- Distinguish `:wq` from `:q!`: the latter discards unsaved changes, so check the buffer state before using it.

## Remapping Keys

Ctrl and Esc are used constantly in Vim, but both sit far from the home row. Remapping CapsLock to Esc or Ctrl reduces hand movement.

On Windows, use [PowerToys](https://learn.microsoft.com/en-us/windows/powertoys/) or [AutoHotkey](https://www.autohotkey.com/). On macOS, system settings or [Karabiner-Elements](https://karabiner-elements.pqrs.org/) can remap keys; see this [guide](https://vim.fandom.com/wiki/Map_caps_lock_to_escape_in_macOS). On Linux, tools such as [xremap](https://github.com/xremap/xremap) work with both X11 and Wayland and can map tap and hold separately.

A common setup makes CapsLock send Esc when tapped and Ctrl when held. Implementations for different systems:

- [Windows](https://gist.github.com/sedm0784/4443120)
- [macOS](https://ke-complex-modifications.pqrs.org/#caps_lock_tapped_escape_held_left_control)
- [Linux](https://www.jianshu.com/p/6fdc0e0fb266)

## Recommended References

- Neil, Drew. *Practical Vim: Edit Text at the Speed of Thought*. Pragmatic Bookshelf, 2015.
- Neil, Drew. *Modern Vim: Craft Your Development Environment with Vim 8 and Neovim*. Pragmatic Bookshelf.

*Resource check: 2026-12-21*
