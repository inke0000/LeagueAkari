# League Akari 大乱斗评级 · Windows x64

基于 [LeagueAkari/LeagueAkari v1.5.1](https://github.com/LeagueAkari/LeagueAkari/releases/tag/v1.5.1) 的非官方社区分支，原作者 Hanxven，沿用 MIT 许可。

在极地大乱斗、海克斯大乱斗选人阶段，给备选英雄头像叠加 T 级标签。沿用 Akari 的客户端连接和 OP.GG 接口。普通模式使用全球全段位数据，海克斯模式使用独立评级。数据缺失时显示问号，接口不可用时可能不显示。浮层不接收鼠标点击。

## 运行

退出其他 Akari 实例，完整解压 Windows 压缩包，打开 LeagueAkari.exe。遇到 GPU 启动问题可试 Start-Akari.cmd。请保留原版备份。更新到官方版本后可能失去本分支功能。

已模拟测试换人、模式切换与窗口隐藏。不同缩放、分辨率及多显示器下的位置尚未全面验证。第三方工具的使用请遵守所在区服规则。

## 复现发布包

从上述上游页面下载 league-akari-win-x64.7z。在干净的仓库根目录使用 Windows PowerShell、Windows tar 和 Node.js 22 或更高版本运行：

```powershell
.\community\aram-tiers\build.ps1 -Archive .\league-akari-win-x64.7z
```

脚本核对官方压缩包和应用归档的 SHA-256，只适用 1.5.1。它把源码中的浮层函数加入上游已构建的主进程，重新生成 Electron 完整性清单，运行模拟测试，再打包。常规源码构建也通过 auto-select 模块加载浮层。发布包未签名。
