<p align="center">
  <img src="docs/paper-journal/cover.png" width="520" alt="Work Review · Paper Journal Edition">
</p>

<h1 align="center">Work Review · Paper Journal Edition</h1>

<p align="center">
  <strong>一款开源纯本地桌面赛博监工 —— 我改了一个更漂亮的外壳。</strong>
</p>

<p align="center">
  <a href="./README.md">中文</a> · <a href="./README.tw.md">繁體中文</a> · <a href="./README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/fork%20of-wm94i%2FWork__Review-blue?style=flat-square" alt="Fork">
  <img src="https://img.shields.io/badge/theme-Paper%20Journal-E8B84B?style=flat-square" alt="Theme">
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue?style=flat-square" alt="Platform">
  <img src="https://img.shields.io/badge/built%20with-Tauri%202%20%2B%20Svelte-orange?style=flat-square" alt="Stack">
</p>

---

## 这是一个「换了脸」的 Work Review

原作者 [@wm94i](https://github.com/wm94i) 把 Work Review 做得足够扎实 —— 纯本地运行，默默记录你每天用过的应用、逛过的网页、每个窗口泡了多久，再把这些片段整理成可回看、可追问、可复盘的工作轨迹。

唯一的问题是：原版是 slate 冷灰蓝 + indigo 深蓝，专业但有点「你又被记录了」的压迫感。

所以我 fork 了一份，只做一件事：**换皮不换骨。**

- 冷色全砍，换焦糖布丁暖色
- 加胶带、硬阴影、纸质底纹
- 4 套主题（焦糖 / 粉雾 / 抹茶 / 咖啡）一键切换
- 骨架一个字没改，原作者的所有功能原样保留

> 致敬原作者。想要冷色专业款，直接用 [wm94i/Work_Review](https://github.com/wm94i/Work_Review) 即可。

---

## 界面一览

### 一屏看完今天

<img src="docs/paper-journal/1.png" alt="概览页" />

概览页就是首屏。今天总活跃多久、办公多久、浏览器泡了多久、开了几个应用，数字大大一屏摆出来。支持今日 / 本周 / 指定日期切换。

### 应用排行 + 24 小时活跃度

<img src="docs/paper-journal/2.png" alt="应用排行 + 活跃度" />

左边是应用使用排行，一眼看出今天 WeChat 吃了多少、VS Code 吃了多少、Finder 就划了一下。右边是 24 小时活跃柱状图。

**左下角那一排焦糖 / 粉 / 薄荷 / 咖啡四个小圆点，就是 Paper Journal 版加的主题切换器。**点一下立刻换色，记住你上次选的。

### 时间线逐段回放

<img src="docs/paper-journal/3.png" alt="时间线" />

像看视频进度条一样，今天的每个活动段按时间顺序列出来。点哪段就看哪段 —— 当时开的啥应用、窗口标题是啥、甚至有截图缩略图。

### 自动生成日报

<img src="docs/paper-journal/4.png" alt="日报" />

默认基础模板：总时长、截图张数、使用应用数、时间分配百分比，全部自动填好。想 AI 加持就开 AI 增强模式。导出 Markdown 一键复制到飞书 / 公众号 / 周报文档。

### 问它今天干了啥

<img src="docs/paper-journal/5.png" alt="工作助手" />

直接打字问："我这周主要做了什么？""把今天的工作按 session 总结一下" —— 基于你真实的活动记录回答，不瞎编。支持 Ollama 本地模型、OpenAI、DeepSeek、Kimi、Claude 等十几家。

### 设置很细

<img src="docs/paper-journal/6.png" alt="设置" />

工作时间自定义、开机自启、启动后显示 / 静默驻留、隐藏 Dock 图标、轻量模式（关主界面只留后台+托盘） —— 桌面工具该有的控制都在。

### 关于页

<img src="docs/paper-journal/7.png" alt="关于页" />

Work Review v1.0.39、一键打开数据目录（SQLite 数据库在那里，可以自己搬）、GitHub / 赞助 / 检查更新。技术栈 Tauri 2 + Svelte + Rust + SQLite。

### 隐私可控到单应用

<img src="docs/paper-journal/8.png" alt="隐私设置" />

敏感应用可以设「完全忽略」—— 比如 1Password、Bitwarden、Keychain 默认就忽略。OCR 识别到的文字里如果包含 bank / login / password / 密码 / 银行 / 支付 这类词，这段文字不会保存。域名黑名单可以精确屏蔽整站。**所有数据仅存本地，不上传任何服务器。**

### 桌面小宠物（Beta）

<img src="docs/paper-journal/9.png" alt="桌宠 Beta" width="520" />

开了这个功能，桌面上会趴一只小猫，根据你当前状态变表情 —— 待机、办公、开会、听歌、看视频、摸鱼。不打扰但有趣。桌宠大小、透明度、休息提醒间隔都能调。

---

## Paper Journal 做了什么

| 层级 | 改造内容 |
|------|---------|
| 配色 token | 冷灰蓝 → 焦糖布丁（宣纸底 #F2EDE3 + 暖琥珀 #E8B84B + 墨绿点缀） |
| 主题切换 | 新增 4 套主题：焦糖 / 粉雾 / 抹茶 / 咖啡，左下角一键切换并持久化 |
| 视觉元素 | 每张卡片顶部加胶带，硬阴影替代柔性阴影，背景加纸质底纹 |
| 排版细节 | 标题字重拉满、数字加粗做大、次级信息走苔灰 |
| 功能改动 | 无 —— 骨架、数据结构、算法、后端逻辑一字不改 |

换句话说：**原作者的所有功能原样保留，只是整个 app 从"专业工具"变成了"温暖手帐"。**

---

## 核心能力（继承原版）

### 自动记录

| 维度 | 说明 |
|------|------|
| 应用追踪 | 自动识别前台应用，记录使用时长、窗口标题、分类 |
| 网站追踪 | 识别浏览器 URL，按浏览器 / 站点 / 页面聚合 |
| 屏幕留痕 | 定时截图 + OCR 文本提取，支持多屏策略切换 |
| 空闲检测 | 键鼠 + 屏幕双重判断，挂机时间不算工作 |
| 历史回看 | 时间线回放当日轨迹，定位具体时段与上下文 |

### 智能分析

| 能力 | 说明 |
|------|------|
| 工作助手 | 基于真实记录做问答 |
| 时间范围识别 | 理解"昨天""本周""最近 3 天" |
| Session 聚合 | 碎片活动整理为连续工作段 |
| 待办提取 | 从访问页面 / 窗口标题 / 上下文提炼后续事项 |
| 日报生成 | 结构化日报 + 按小时活跃度 + AI 附加提示词 + Markdown 导出 |
| 桌面化身 Beta | 独立桌宠反馈 8 种状态 |

### 隐私控制

- 按应用设置 `正常 / 脱敏 / 忽略`
- 敏感关键词自动过滤（bank / login / password / 密码 / 银行 / 支付）
- 域名黑名单
- 锁屏自动暂停 / 手动暂停

### 支持的 AI 提供商

Ollama（本地）/ OpenAI 兼容 / DeepSeek / 通义千问 / 智谱 / Kimi / 豆包 / MiniMax / SiliconFlow / Gemini / Claude

> 不启用 AI 时，记录、概览、时间线、工作助手（基础模式）、基础模板日报全部正常可用。

---

## 安装

### 从源码编译（推荐，拿到最新 Paper Journal 主题）

```bash
git clone https://github.com/OrangeViolin/Work_Review
cd Work_Review
npm install
npm run tauri build
```

首次编译 Rust 要 15–30 分钟，喝杯咖啡的事。产物 `.dmg` 在 `src-tauri/target/release/bundle/dmg/` 下，双击安装。

**首次启动会弹两个权限：**
- 屏幕录制（读窗口标题 / 浏览器标签）
- 辅助功能（检测键鼠活动 → 判断是否空闲）

授权完**完全退出再重开**。macOS 授权刷新的老坑，必须重启进程。

### 想要冷色专业款？

直接用 [wm94i/Work_Review](https://github.com/wm94i/Work_Review) 的 Release 即可。

<details>
<summary>Linux 依赖</summary>

```bash
# 基础
sudo apt install xprintidle tesseract-ocr

# X11
sudo apt install xdotool x11-utils scrot

# Wayland 截图（至少装一个）
grim / gnome-screenshot / spectacle
```

Linux 当前支持 X11 以及主流 Wayland provider 链（GNOME / KDE Plasma / Sway / Hyprland）。
</details>

<details>
<summary>macOS 首次打开提示"已损坏"？</summary>

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Work Review.app"
```

然后到 `系统设置 > 隐私与安全性 > 屏幕录制` 为 Work Review 开启权限。桌宠还需要额外开启 `辅助功能` 权限。
</details>

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 桌面框架 | Tauri 2 |
| 后端 | Rust |
| 前端 | Svelte 4 + Vite |
| 样式 | Tailwind CSS（Paper Journal override 层） |
| 存储 | SQLite（纯本地） |

---

## 开发

```bash
npm install
npm run tauri:dev    # 开发
npm run tauri:build  # 构建
```

要求：Node.js 18+ / Rust stable / Tauri 2 CLI

```text
src/                  Svelte 前端
src/routes/           页面（概览 / 时间线 / 问答 / 日报 / 设置）
src/lib/              组件、store、工具函数
src/lib/themes/       Paper Journal 主题配置 + 4 套主题切换
src-tauri/src/        Rust 后端（监控、数据库、分析、隐私、更新）
```

---

## 致谢

- 原作者 [@wm94i](https://github.com/wm94i) —— 把工具做得足够扎实，Paper Journal 版只是换了张脸
- 桌面化身中的 BongoCat 交互资源与部分视觉素材改编自 [ayangweb/BongoCat](https://github.com/ayangweb/BongoCat)
- 感谢 [linux.do](https://linux.do/) 社区的交流与讨论

相关归属与许可说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## License

MIT

---

## Star History

<a href="https://www.star-history.com/#OrangeViolin/Work_Review&Date">
  <img
    alt="Star History Chart"
    src="https://api.star-history.com/svg?repos=OrangeViolin/Work_Review&type=Date"
  />
</a>
