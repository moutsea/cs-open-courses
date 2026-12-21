# Scoop

## 简介

Scoop 是 Windows 下的命令行包管理器，把便携式软件及依赖安装到用户目录，并用 shim 管理命令入口。

## 为什么使用 Scoop

Windows 下搭建开发环境常遇到安装器弹窗、UAC 权限提示、注册表改动以及 `PATH` 污染等问题。[Scoop](https://github.com/ScoopInstaller/Scoop) 是命令行包管理器，把便携式软件安装到当前用户目录，自动解析依赖，并通过 shim 管理命令入口。Python、Node.js 等常用工具可直接通过清单安装与更新：

```powershell
scoop install python
scoop install nodejs
```

## 安装 Scoop

运行 Scoop 需要 PowerShell 5.1 或更高版本（Windows PowerShell 或新版 PowerShell），PowerShell 语言模式为 `FullLanguage`，执行策略允许运行本地脚本（如 `RemoteSigned`）。Windows 10、Windows Server 2016 及更新版本已内置合适的 Windows PowerShell；较旧的受支持系统可安装 Windows Management Framework 5.1。安装前先核对官方[环境要求](https://github.com/ScoopInstaller/Install#prerequisites)。

> 如果 Windows 用户目录包含中文、空格等非 ASCII 路径，默认安装到用户目录下的部分工具可能执行异常。建议通过 `-ScoopDir` 安装到 `C:\Scoop` 这类纯 ASCII 自定义目录；其他安装方式见 [ScoopInstaller/Install](https://github.com/ScoopInstaller/Install)。

```powershell
# 设置 PowerShell 执行策略
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# 下载安装脚本
irm get.scoop.sh -outfile 'install.ps1'
# 执行安装，-ScoopDir 指定 Scoop 安装路径
.\install.ps1 -ScoopDir 'C:\Scoop'
```

## 使用 Scoop

[Scoop 官方文档](https://github.com/ScoopInstaller/Scoop)与[快速入门](https://github.com/ScoopInstaller/Scoop/wiki/Quick-Start)覆盖常用命令。首次使用时可以先执行 `scoop --version` 确认安装成功，再安装一个简单软件并查看对应 bucket 中的清单；`scoop checkup` 可检查常见环境问题。

## Q&A

### Scoop 能配置镜像源吗？

不能由 Scoop 统一提供。Scoop 社区维护的是安装清单（manifest），实际下载地址由各软件的上游链接决定，因此没有集中镜像源。如果多次下载失败，先检查网络、代理设置以及清单中的下载链接是否仍可访问，再重试。

### 为什么找不到 Java 8？

上游已不再提供原 Java 8 版本的官方下载链接。[ScoopInstaller/Java](https://github.com/ScoopInstaller/Java) 中的 [ojdkbuild8 清单](https://github.com/ScoopInstaller/Java/blob/master/bucket/ojdkbuild8.json)提供了替代构建，该版本基于较早的发布，用于新项目前应确认其维护状态。

### 如何安装 Python 2？

已过时或停止维护的软件会从 [ScoopInstaller/Main](https://github.com/ScoopInstaller/Main) 移出，放到 [ScoopInstaller/Versions](https://github.com/ScoopInstaller/Versions)。如果尚未安装 Git，先运行 `scoop install git`。然后添加 versions bucket 并安装旧版本：

```powershell
scoop bucket add versions
scoop install python27
```

*资料核对：2026-12-21*
