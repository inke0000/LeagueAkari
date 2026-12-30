# League Akari 大乱斗备选英雄评级

[下载 Windows x64 版](https://github.com/inke0000/LeagueAkari/releases/latest/download/Akari-Tier-1.5.1-win-x64.zip) · [查看发布说明](https://github.com/inke0000/LeagueAkari/releases/latest) · [构建与测试](community/aram-tiers/README.md)

这是 inke0000 基于 [LeagueAkari/LeagueAkari v1.5.1](https://github.com/LeagueAkari/LeagueAkari/tree/v1.5.1) 维护的非官方分支。选人时，直接看备选席英雄头像上的彩色 T 级标签，就能比较可换英雄的强度。标签不拦截鼠标点击，仍可直接点击头像换人。

## 这个分支改了什么

- **按模式显示评级**。极地大乱斗使用 OP.GG 全球全段位数据，海克斯大乱斗使用该模式的独立评级。两套数据分别缓存 30 分钟。
- **跟随备选席刷新**。队友换走英雄后，标签跟着新的头像顺序更新。备选席为空、离开选人阶段或切出客户端时，浮层会隐藏。
- **区分缺失数据和请求失败**。单个英雄缺少评级时显示问号。请求失败时暂时隐藏标签，5 秒后可重试。

### 选人界面实拍

![备选席两位英雄的头像分别显示 T3 和 T2 评级](pictures/aram-bench-tiers.webp)

## 怎么用

1. 退出正在运行的 Akari，下载并完整解压上方的 ZIP 包。
2. 运行 LeagueAkari.exe。遇到显卡加速相关的启动问题，可试用 Start-Akari.cmd。
3. 进入大乱斗选人界面，备选席有英雄时即可查看评级。

此版本未签名。已通过换人、模式切换和浮层隐藏的模拟测试，不同分辨率、缩放和多屏环境下的定位仍需实测。更新到上游官方版会覆盖本分支的改动。

---

## 原项目说明

<div align="center">
  <div>
    <img
    src="https://github.com/LeagueAkari/LeagueAkari/raw/HEAD/pictures/logo.png"
    width="128"
    height="128"
    />
  </div>
  A League of Legends client toolkit based on the LCU API
</div>

<p align="center">
    <a href="https://github.com/LeagueAkari/LeagueAkari/releases"><img src="https://img.shields.io/github/release/LeagueAkari/LeagueAkari.svg?style=flat-square&maxAge=600" alt="Downloads"></a>
    <a href="https://github.com/LeagueAkari/LeagueAkari/releases">
    <img src="https://img.shields.io/github/downloads/LeagueAkari/LeagueAkari/total?style=flat&label=Downloads"></a>
    <a href="https://github.com/LeagueAkari/LeagueAkari/stargazers">
    <img src="https://img.shields.io/github/stars/LeagueAkari/LeagueAkari?style=flat&label=Stars">
  </a>
</p>

# 1. League Akari

A League of Legends client toolkit based on the LCU API.

## 1.2 Usage Instructions

Admin privileges are not required to run, but they enable additional features.

Supports most of the riot servers (not including Tencent).

## 1.3 Feedback Group

Fun places for casual chats, party setups, bug reports, and suggestions.

QQ Group 2: [543703181](https://qm.qq.com/q/3V9pqYEspq) (Passcode: akari)
QQ Group 3: [1097069247](https://qm.qq.com/q/F5GG8l9HY6) (Passcode: akari)

Telegram Group: [@KawaiiAkari](https://t.me/KawaiiAkari)

## 1.4 Beta Versions (.rabi)

"rabi" versions with features slated for the next release are periodically shared in the group chat.

# 2. Contributing to Development

Issues are inevitable; as a user, you can:

## 2.1 GitHub Issues

GitHub Issues is the primary channel for feedback. Please clearly describe your requirements, issues, or suggestions.

## 2.2 Contribute Code

Interested in the project? Feel free to contribute by submitting PRs and adding new features.

# 3. Build & Run

This section describes how to build League Akari from the source code.

## 3.1 Electron Main Program

```bash
yarn install
yarn dev
yarn build:win
```

## Private Packages

A valid GitHub PAT is required to install private packages.

`NODE_AUTH_TOKEN` must be set to the PAT value.

## 4. References

The development of **League Akari** has been greatly inspired by several outstanding open-source projects. These projects provided valuable insights and guidance for various modules of the software. We would like to extend our sincere appreciation to the authors and maintainers of the following resources:

| Project                                                                                            | Description                                                                          |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [Pengu Loader](https://github.com/PenguLoader/PenguLoader)                                         | The ultimate JavaScript plugin loader, build your unmatched LoL Client.              |
| [League of Legends LCU and Riot Client API Docs](https://github.com/KebsCS/lcu-and-riotclient-api) | League of Legends LCU and Riot Client API Docs                                       |
| [Community Dragon](https://www.communitydragon.org/documentation/assets)                           | Resource management and asset documentation reference.                               |
| [Seraphine](https://github.com/Zzaphkiel/Seraphine)                                                | Provided integration approaches and insights into combining multiple tools.          |
| [fix-lcu-window](https://github.com/LeagueTavern/fix-lcu-window)                                   | Resolved the issue with abnormal window size of the League of Legends client.        |
| [Joi](https://github.com/watchingfun/Joi)                                                          | A League of Legends assistant. tool                                                  |
| [vscode-league-respawn-timer](https://github.com/Coooookies/vscode-league-respawn-timer)           | An extension to display League of Legends player respawn time in Visual Studio Code. |
| [LeaguePrank](https://github.com/LeagueTavern/LeaguePrank)                                         | Provided inspiration for playful and humorous features.                              |

# 5. Disclaimer

This software is a tool developed based on Riot's League Client Update (LCU) API. It does not use intrusive techniques and theoretically does not directly interfere with or modify game data. However, please be aware of potential compatibility issues or risks associated with game updates or anti-cheat systems.

The developer is not responsible for any consequences, such as account bans or data loss, resulting from the use of this software. Users are advised to fully understand the risks and take responsibility for their actions.

Additionally, **this application is not officially supported or endorsed by Riot Games**, all right reserved by Riot Games. Use it at your own risk, as it may violate the game's terms of service.

This disclaimer is intended to provide transparency and enable users to make informed decisions. Thank you for your understanding, and please ensure fair play in the gaming environment.

[![Star History Chart](https://api.star-history.com/svg?repos=LeagueAkari/LeagueAkari&type=Date)](https://star-history.com/#LeagueAkari/LeagueAkari&Date)
