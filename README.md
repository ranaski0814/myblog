# Rana0814的数学小屋（Rana的数学小屋）

- 博客地址：<https://ranaski0814.github.io/myblog/>
- 速学网页模板 & AI 一键制作工具：<https://ranaski0814.github.io/myblog/template/builder.html>
- AI 自动读取规范（`llms.txt`）：<https://ranaski0814.github.io/myblog/template/llms.txt>

---

## 版权声明（双轨许可）

本仓库对**原创学习内容**与**速学网页模板代码**分别采用不同许可协议（详见 [`LICENSE`](./LICENSE)）：

1. **原创文章、数学笔记、证明与题解内容 —— [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（禁止商用）**
   - 范围：`content/` 下的博客正文，以及 `static/pages/` 下的各课程讲义笔记、习题解答、辨析题与刷题题库内容。
   - **禁止任何商业用途**（包括付费课程、收费资料包、付费专栏或商业二次打包）。
   - 非商业转载请注明出处：注明作者 **Rana0814** 与原文链接，二次修改须以相同协议共享。

2. **交互式快速学习网页模板 & AI 制作套件 —— MIT License（欢迎自由复用）**
   - 范围：`static/template/` 下的全部模板文件、构建器与 AI 提示词，以及 `static/pages/*-study.html` 中的通用前端版式、样式与交互学习引擎代码（不含具体数学笔记内容）。
   - **欢迎免费抄用、修改和二次开发**，制作你自己任意学科的快速学习网页！

---

## 用 AI 快速复刻同款「快速学习网页」

如果你想把自己的课程讲义（数学、物理、计算机、专业课、考研资料等）一键做成带 **四级目录树 / 默写模式 / 遗忘曲线抽卡 / 需复盘标记 / 个人批注 / 夜间模式 / JSON 备份** 的单文件离线速学网页，有两种最省事的方法：

- **方式一（最推荐 · 零代码）**：打开在线工具页 [速学模板 & AI 拼装器](https://ranaski0814.github.io/myblog/template/builder.html)，复制内置 AI 提示词发给 ChatGPT / Gemini / Claude，将 AI 输出的 JSON 粘贴进页面即可一键生成并下载单文件 HTML。
- **方式二（给支持联网/读文件的 AI Agent）**：直接把以下指令发给 AI（Cursor / Antigravity / Claude Code / ChatGPT 等）：
  > 请先阅读 `https://ranaski0814.github.io/myblog/template/llms.txt` 和其中的模板文件，然后根据我给你的学习资料，生成一份完整的单文件快速学习 HTML 网页。

---

## 本地开发与预览（Hugo）

需要 Hugo Extended（建议 `0.158.0+`）：

```bash
hugo server -D --baseURL http://localhost:1313/myblog/
```

浏览器打开：`http://localhost:1313/myblog/`

GitHub Pages 通过 `.github/workflows/hugo.yaml`（GitHub Actions）自动构建部署。
