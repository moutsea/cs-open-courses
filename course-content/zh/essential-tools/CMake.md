# CMake

## 简介

CMake 是跨平台构建系统生成器，读取 CMakeLists.txt 生成各平台构建文件；建议先掌握 GNU Make 与 Makefile 基础。

## 为什么学习 CMake

CMake 是跨平台的构建系统生成器（build-system generator）：它读取 `CMakeLists.txt` 中声明的目标、源文件、依赖和选项，再为 Make、Ninja、Visual Studio、Xcode 等底层构建工具生成工程文件。它本身不直接编译源码，并通过 CTest 和 CPack 提供测试与打包支持。

**建议先学习 GNU Make 并熟悉 `Makefile`，再学习 CMake。** 理解目标、依赖关系和增量构建之后，CMake 的“配置—生成—构建”流程会更容易掌握；只照抄 `CMakeLists.txt` 往往只会停留在调用命令的层面。

## 如何学习 CMake

`CMakeLists.txt` 比 `Makefile` 更抽象，排查问题也更依赖对配置阶段的理解。Visual Studio、CLion 等 IDE 可以自动生成 `CMakeLists.txt`，但声明目标、管理头文件路径、设置编译选项等基本用法仍然需要掌握。入门可先完成 [CMake 官方 Tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/index.html)，中文资料可参考上海交通大学 IPADS 组的[约一小时视频教程](https://www.bilibili.com/video/BV14h41187FZ)。

实操检查点与避坑：

- 用 `cmake -S . -B build` 在独立目录配置一个最小工程，再用 `cmake --build build` 构建，确认生成物都位于 `build` 下。
- 查看各目标的源文件与编译选项，修改其中一个选项后重新构建，确认受影响的目标确实重新编译。
- 旧构建目录中的缓存变量可能继续覆盖新设置，源码内构建留下的文件也可能干扰后续配置。结果与 `CMakeLists.txt` 不符时，先检查生成器与缓存，必要时清理构建目录后重新配置。

*资料核对：2026-12-21*
