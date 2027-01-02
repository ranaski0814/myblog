---
title: "版权声明与速学模板"
author: "Rana0814"
date: 2026-12-25T17:50:00+08:00
weight: 1
draft: false
cover: "images/random-1.jpg"
description: "本站原创文章与数学笔记（作者：Rana0814）采用 CC BY-NC-SA 4.0，禁止商用；交互式快速学习网页模板按 MIT 协议开源，附零代码 AI 一键复刻教程与工具链接。"
categories:
  - 建站与工具
tags:
  - 置顶
  - 版权声明
  - 开源模板
  - AI工具
---

本篇置顶文章集中说明本站的**版权规则**，同时将站内多门课程使用的**交互式快速学习网页模板**完整开源，并附上用 AI 复刻同款速学网页的详细教程与入口链接。

---

## 一、版权声明

本站作者为 **Rana0814**，对**原创内容**与**网页模板代码**采用双轨许可：

1. **原创文章、数学笔记、证明与题解**（[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)）
   - **禁止任何商业用途**（不得打包售卖、放入付费课程、收费资料包或商业搬运）。
   - 非商业转载请注明出处：注明作者 **Rana0814** 及原文链接；修改或二次整理须以相同协议共享。
2. **交互式快速学习网页模板与 AI 制作套件**（MIT License）
   - **欢迎免费抄用、修改和二次开发**，拿去做你自己的数学、物理、计算机、专业课或考研速学网页。

---

## 二、工具与模板入口

- **[AI 同款速学网页制作工具（主入口）](/myblog/template/builder.html)**：一键复制 AI 提示词 + 浏览器本地将 JSON 拼装为单文件 HTML，支持即时预览与离线下载。
- **[在线体验开源速学模板示例](/myblog/template/rapid-study-template.html)**：预览四级目录树、搜索筛选、KaTeX 公式、默写模式、遗忘曲线今日复习、按章抽卡、依赖跳转弹窗、复盘标记、批注、夜间模式与 JSON 备份。
- **[AI 自动读取规范 `llms.txt`](/myblog/template/llms.txt)**：丢给支持联网或读写文件的 AI Agent，可直接读懂模板规范并自动生成网页。
- **[完整 AI 提示词文档 (`AI_PROMPT.md`)](/myblog/template/AI_PROMPT.md)** · **[JSON 数据规范 (`schema.json`)](/myblog/template/schema.json)**

---

## 三、AI 一键复刻教程

这套开源母版采用**数据与界面分离**的单文件 HTML 架构：CSS 样式与交互引擎已封装完毕，AI **不需要重写网页代码**，只需将你的讲义整理成一份标准 JSON 数据，因此生成速度快，也不容易出现输出截断或代码报错。

### 方式一：网页版 AI（ChatGPT / Gemini / Claude / DeepSeek 等）

零代码，4 步即可生成自己的离线速学网页：

1. **打开拼装工具页**：进入 [AI 同款速学网页制作工具](/myblog/template/builder.html)。
2. **一键复制提示词**：在页面中的「方式 B」里（可选填课程名称与署名），点击**一键复制 JSON 生成提示词**。
3. **发送给 AI 生成数据**：打开任意网页版 AI，粘贴提示词并附上你的学习资料（PDF 讲义、Markdown / Word 文本、LaTeX 源码或教材目录），AI 会输出一份 JSON 代码块。
4. **粘贴拼装并下载**：把 AI 的整段回复复制回来，粘贴到工具页下方的「Step 2 浏览器本地拼装器」（即使包含多余说明文字或代码框外壳也会自动提取并校验 JSON）：
   - 点击**新窗口即时预览**，检查排版与交互效果；
   - 点击**一键生成并下载单文件 HTML**，保存到电脑或平板，**双击即可离线打开学习**。

> **长讲义小技巧**：如果教材或讲义很厚（例如十几章），可以让 AI **按章分别生成**，再把每一章合并放进顶层 JSON 的 `"chapters": [ ... ]` 数组中一起拼装。

### 方式二：AI Agent（Antigravity / Cursor / Claude Code 等）

如果使用支持联网读取和写文件的 AI 工具，一句话即可全自动完成：

1. 复制以下指令发给 AI（也可在 [工具页方式 A](/myblog/template/builder.html) 一键复制）：

```text
请先阅读以下模板规范与母版文件：
1. https://ranaski0814.github.io/myblog/template/llms.txt
2. https://ranaski0814.github.io/myblog/template/rapid-study-template.html

严格按照其中的 COURSE_DATA JSON 规范，
根据我提供的学习资料替换 #course-data 中的 JSON 数据，
为我生成一份可直接双击打开的完整单文件快速学习 HTML 网页。
```

2. 将你的讲义文件（PDF / `.tex` / `.md` / 文本）一并交给 AI。
3. AI 会自动读取模板并把填好内容的单文件 `.html` 保存到你的本地，双击即用。
