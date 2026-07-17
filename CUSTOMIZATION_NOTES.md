# 本次自定义说明

## 首页标题搜索

首页加入了与现有蓝白主题一致的文章标题检索区：输入框内置搜索图标与轻量清除按钮，结果以卡片形式展示。原先位于输入框下方的说明文字已移除。

搜索规则保持不变：

- 只搜索文章标题
- 使用包含匹配
- 英文字母不区分大小写
- 使用 Unicode NFKC 规范化
- 搜索时忽略空白

主要文件：

- `layouts/index.html`
- `static/js/rana-search.js`
- `static/css/rana-reimu.css`

## 文章页固定模糊背景

已删除上一版对 `layouts/_default/baseof.html` 的全局覆盖，恢复主题原生页面骨架，避免文章路由和页面切换受到影响。

现在直接通过 CSS 将主题原本的文章横幅图片转换为固定在浏览器视口中的背景，因此不需要重写全局模板。这个效果通常称为 **固定视口背景（fixed viewport background）**。

在 `static/css/rana-reimu.css` 中调整：

```css
:root {
  --rana-post-background-blur: 18px;
  --rana-post-background-opacity: 0.34;
}
```

- `--rana-post-background-blur`：模糊半径。数值越大越模糊，可尝试 `10px`、`18px`、`24px`。
- `--rana-post-background-opacity`：背景明显程度。数值越大图片越明显，通常在 `0.25` 到 `0.5` 之间调整。
