# Scoop

## Description

Scoop is a command-line package manager for Windows that installs portable applications and dependencies into a user-owned directory.

## Why Use Scoop

Windows software often ships with installers that modify the registry, require UAC prompts, and add entries to `PATH`. [Scoop](https://github.com/ScoopInstaller/Scoop) is a command-line package manager that installs portable applications into a user-owned directory, resolves dependencies, and manages shims for commands. Tools such as Python and Node.js can be installed and updated from manifests instead of manual downloads:

```powershell
scoop install python
scoop install nodejs
```

## Installing Scoop

Scoop requires PowerShell 5.1 or later (Windows PowerShell or current PowerShell), with the PowerShell language mode set to `FullLanguage` and an execution policy such as `RemoteSigned`. Windows 10 and Windows Server 2016 or newer include a suitable Windows PowerShell; older supported systems can install Windows Management Framework 5.1. Check the official [installation prerequisites](https://github.com/ScoopInstaller/Install#prerequisites) before installing.

> If the Windows user profile has a non-ASCII or space-containing path, tools installed under the default user directory may fail. Installing Scoop to an ASCII custom directory such as `C:\Scoop` avoids many path-related issues. See [ScoopInstaller/Install](https://github.com/ScoopInstaller/Install) for other options.

```powershell
# Allow local scripts for the current user
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# Download the installer
irm get.scoop.sh -outfile 'install.ps1'
# Install to a custom directory with -ScoopDir
.\install.ps1 -ScoopDir 'C:\Scoop'
```

## Using Scoop

The [official documentation](https://github.com/ScoopInstaller/Scoop) and [Quick Start guide](https://github.com/ScoopInstaller/Scoop/wiki/Quick-Start) describe daily commands. A useful first check is to confirm `scoop --version` works, install a simple package, and inspect its manifest under the bucket directory; `scoop checkup` reports common environment problems.

## Q&A

### Can Scoop Configure Mirror Sources?

No. Scoop community buckets are manifests that describe how to install software; downloads come from the upstream URLs specified in each manifest, so the project does not maintain a central mirror. If downloads fail, check the network connection, proxy settings, and whether the manifest URL is still reachable before retrying.

### Why is Java 8 Unavailable?

Upstream Java 8 downloads are no longer offered from the previous source. The [ojdkbuild8 manifest](https://github.com/ScoopInstaller/Java/blob/master/bucket/ojdkbuild8.json) in the Java bucket provides an alternative build based on an earlier release; check its maintenance status before using it for new projects.

### How to Install Python 2?

Outdated software is moved from [ScoopInstaller/Main](https://github.com/ScoopInstaller/Main) to [ScoopInstaller/Versions](https://github.com/ScoopInstaller/Versions). If Git is not installed, run `scoop install git` first. Then add the versions bucket and install the specific version.

```powershell
scoop bucket add versions
scoop install python27
```

*Resource check: 2026-12-21*
