# AI 快速学习网页生成提示词（Rana Rapid-Study Template · MIT）

> 把下面「提示词正文」复制发给任意 AI（ChatGPT / Gemini / Claude / DeepSeek / Cursor / Antigravity），再附上你的课程讲义、PDF、笔记或教材目录即可。
>
> - **在线一键拼装成单文件 HTML**：<https://ranaski0814.github.io/myblog/template/builder.html>
> - **母版 HTML 地址**：<https://ranaski0814.github.io/myblog/template/rapid-study-template.html>
> - **JSON Schema**：<https://ranaski0814.github.io/myblog/template/schema.json>

---

## 提示词正文（直接复制给 AI）

```text
你是一位擅长将专业课程讲义转化为「高密度交互式快速学习卡片」的资深助教与前端内容工程师。
请根据我接下来提供的学习资料，严格按照 **Rana Rapid-Study Template** 的 JSON 数据规范，输出一份可直接导入模板生成单文件 HTML 速学网页的合法 JSON。

### 一、输出格式要求（严格遵守）
1. **只输出一个完整、严格合法的 JSON 代码块**（用 ```json ... ``` 包裹），不要夹杂多余解释文字，也不要省略内容。
2. 所有数学公式使用标准 LaTeX：行内公式用 `$...$`，行间公式用 `$$...$$`。注意在 JSON 字符串中，反斜杠必须双写（例如 `"\\mathbb{R}"`、`"\\frac{1}{2}"`）。
3. 文本内容支持轻量 HTML 标签：`<p>`、`<strong class="term">术语</strong>`、`<ol class="latex-enum"><li>...</li></ol>`、`<ul><li>...</li></ul>`、`<code>`、以及速查表 `<div class="tbl"><table><thead>...</thead><tbody>...</tbody></table></div>`。
4. 不要输出任何 `<script>` 标签。

### 二、JSON 结构规范
顶层对象包含：
- `courseId`: 英文短标识（如 `"real_analysis_2026"`）
- `title`: 网页标题（如 `"实分析 · 快速学习版"`）
- `subtitle`: 副标题（留空字符串 `""` 则自动统计卡片数）
- `author`: 作者名
- `searchPlaceholder`: 搜索框提示词（结合本学科核心术语）
- `sidebarFilterPlaceholder`: 侧边栏过滤提示词
- `intro`: `{ "badge": "导读", "title": "...", "html": "<p>...</p>" }`（可选）
- `chapters`: 章节数组，每章结构为：
  ```json
  {
    "num": 1,
    "numLabel": "第 一 章",
    "shortTitle": "短章名（供抽卡按钮显示）",
    "title": "完整章标题",
    "intro": "本章主线导语（1–2 句话）",
    "sections": [
      {
        "id": "sec-1.1",
        "num": "1.1",
        "title": "节标题",
        "flow": "本节衔接说明（可选）",
        "subsections": [
          {
            "id": "sub-1.1.1",
            "title": "小节标题",
            "cards": [ ... ]
          }
        ],
        "cards": [ ... ]
      }
    ]
  }
  ```

### 三、6 种卡片类型与字段说明
每张卡片都必须有唯一 `id`、`kind`、`badge`、`stmt`：
1. **定义卡**：`kind: "definition"`, `cls: "def"`, `badge: "定义 1.1.1"`, `num: "1.1.1"`, `title`, `cue`（默写提问）, `stmt`, `key`（直观理解/易错提醒，可选）
2. **定理/命题/引理/推论卡**：`kind: "theorem"`, `cls: "thm"`（或 `"prop"`）, `badge: "定理 1.1.2"`, `num: "1.1.2"`, `title`, `cue`（默写提问）, `stmt`, `key`（一句话证明关键）, `proof`（完整证明）, `deps: { "uses": ["前置卡片id"] }`
3. **例与注卡**：`kind: "note"`, `cls: "exm"`（或 `"note"`）, `badge: "例 1.1.3"`, `num: "1.1.3"`, `title`, `cue`（可选）, `stmt`, `deps`（可选）
4. **习题卡**：`kind: "exercise"`, `cls: "ex"`, `badge: "习题 1.1"`, `num: "1.1"`, `title`, `stmt`, `key`（解题提示）, `proof`（完整参考解答）, `deps`（可选）
5. **辨析题（判断题）卡**：`kind: "tf"`, `cls: "tf"`, `badge: "辨析 1.1"`, `num: "1.1"`, `title`, `stmt`（带陷阱的陈述）, `ans`: `true` 或 `false`, `explain`（反例或简明理由）
6. **章节速查卡**：`kind: "sheet"`, `cls: "sheet"`, `badge: "速查"`, `title`, `stmt`（用 `<div class="tbl"><table>...</table></div>` 总结核心概念/判据/反例对照表）

### 四、教学质量要求
- 每张核心定义/定理卡都要写好 **`cue`（主动回忆提问）**，让读者在默写模式或抽卡模式下能自己先在脑中复述，而不是直接看答案。
- 定理和习题尽量提供两层展开：**`key`（核心思路/一句话破题）** + **`proof`（严谨完整推导）**。
- 每章末尾尽量附带 **习题节（`num: "习题"`）**、**3–6 道高频易错辨析题（`num: "辨析"`）** 和 **1 张章节速查对照表（`num: "速查"`）**。
- 用 `deps.uses` 把定理之间的依赖串起来（程序会自动生成双向「用到 / 用在」跳转按钮）。

下面是我要制作快速学习网页的资料：
【在此粘贴你的讲义文本、大纲、笔记，或上传 PDF / Markdown / LaTeX 文件】
```

---

## 给支持联网 / 写文件的 AI Agent（Cursor / Antigravity / Claude Code）的一句话指令

```text
请先读取 https://ranaski0814.github.io/myblog/template/llms.txt 和 https://ranaski0814.github.io/myblog/template/rapid-study-template.html，
按照其中的 COURSE_DATA JSON 规范，根据我提供的学习资料替换 <script id="course-data" type="application/json"> 中的 JSON 数据，
为我生成一个可以直接双击打开的完整单文件快速学习 HTML 网页。
```
