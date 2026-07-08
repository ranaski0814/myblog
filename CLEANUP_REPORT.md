# 清理报告

## 已删除/排除的主要内容

1. `.git/`：本地 Git 历史与内部对象，压缩包分发不需要。
2. `.gitmodules`：已取消子模块方式，避免 GitHub Actions 拉取子模块时失败。
3. `themes/PaperMod/`：旧主题，当前 `hugo.toml` 使用 `theme = 'reimu'`，PaperMod 不再需要。
4. `public/`：Hugo 构建输出，GitHub Actions 会重新生成。
5. `resources/`、`.hugo_build.lock`：Hugo 缓存/锁文件，不应提交。
6. 多个旧说明文件：`README_FIX.txt`、`README_REIMU_SETUP.md` 等，已合并为新的 `README.md`。
7. `config.toml`：与 `hugo.toml` 重复，保留 `hugo.toml`。
8. `content/posts/my-first-post.md`：与 `content/post/my-first-post/index.md` 重复，保留 Reimu 推荐结构。
9. `assets/` 与 `layouts/`：其中是旧 PaperMod 兼容残留，当前 Reimu 配置未引用。
10. `themes/reimu/` 内的开发/文档杂项：`.git`、`.husky`、`README*`、`CHANGELOG.md`、`package.json`、`go.mod`、`_example/`、主题截图等。
11. 未引用的重复头像文件：`static/avatar/avatar.webp`、`static/images/rana-avatar.webp`；保留实际配置使用的 `static/avatar/rana-avatar.webp`。

## 已保留的主要内容

- `hugo.toml`
- `config/_default/params.yml`
- `.github/workflows/hugo.yaml`
- `content/`
- `data/`
- `static/`
- `themes/reimu/` 的构建必需文件：`assets/`、`layouts/`、`static/`、`i18n/`、`config/`、`data/`、`theme.toml`、`config.toml`、`LICENSE`

## 针对本次 GitHub Actions 报错的修复

原错误：

```text
No url found for submodule path 'themes/PaperMod' in .gitmodules
```

原因是 Git 索引中仍把 `themes/PaperMod` 当作子模块，但 `.gitmodules` 里已经没有它的 URL。整理后的包移除了 PaperMod，并将 Reimu 作为普通文件夹随源码提交；同时工作流不再启用 `submodules: recursive`，因此不会再在 checkout 阶段尝试拉取旧子模块。
