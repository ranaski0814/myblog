# Rana 的 Hugo 博客源码包

这是整理后的 Hugo 源码包，目标是直接提交到 GitHub 后由 GitHub Actions 构建 GitHub Pages。

## 本次整理

- 删除了本地 Git 历史目录 `.git/`，压缩包更干净；更新线上仓库时请在你原来的 Git 仓库里提交这些文件。
- 删除了 Hugo 生成物与缓存：`public/`、`resources/`、`.hugo_build.lock`。
- 删除了旧主题 `themes/PaperMod/`，因为当前站点配置使用的是 `theme = 'reimu'`。
- 删除了 `.gitmodules`，并把 `themes/reimu/` 整理为普通主题文件夹，避免 GitHub Actions 再次执行子模块拉取时报错。
- 删除了重复旧说明文件，只保留这一个 `README.md` 和 `CLEANUP_REPORT.md`。
- 删除了重复配置 `config.toml`，保留 `hugo.toml` 作为站点主配置。
- 删除了重复文章 `content/posts/my-first-post.md`，保留 Reimu 结构下的 `content/post/my-first-post/index.md`。
- 删除了旧 PaperMod 兼容残留：`assets/`、`layouts/partials/extend_head.html`、`layouts/partials/math.html`、`layouts/partials/extend_footer.html`。
- 保留了站点内容、必要图片、自定义 CSS/JS、GitHub Actions 工作流，以及可离线构建所需的 Reimu 主题静态资源。

## 本地预览

需要 Hugo Extended，版本建议不低于 `0.158.0`。

```bash
cd myblog
hugo server -D --baseURL http://localhost:1313/myblog/
```

浏览器打开：

```text
http://localhost:1313/myblog/
```

## 推送到 GitHub

建议把本包内容覆盖到你原来的本地仓库，但不要删除原仓库的 `.git/` 目录。覆盖后执行：

```bash
git add -A
git commit -m "fix Hugo theme and remove stale submodules"
git push origin main
```

如果你的本地仓库仍然残留旧子模块记录，请先执行 README 末尾的“清理旧子模块记录”命令。

## GitHub Pages 设置

进入 GitHub 仓库页面：

```text
Settings → Pages → Build and deployment → Source
```

选择：

```text
GitHub Actions
```

不要选择 `Deploy from a branch`。当前工作流会自动构建 Hugo，并把生成的 `public/` 上传到 Pages。

## 清理旧子模块记录

如果你在原仓库中直接覆盖本包，旧的子模块记录可能仍在 Git 索引里。可以在仓库根目录执行：

```bash
git submodule deinit -f themes/PaperMod themes/reimu 2>/dev/null || true
git rm -f themes/PaperMod 2>/dev/null || true
git rm -f themes/reimu 2>/dev/null || true
rm -rf .git/modules/themes/PaperMod .git/modules/themes/reimu themes/PaperMod themes/reimu .gitmodules
```

然后再把本包里的 `themes/reimu/` 复制回来，执行：

```bash
git add -A
git commit -m "fix Hugo theme and remove stale submodules"
git push origin main
```

Windows PowerShell 可以把上面的 `rm -rf` 换成：

```powershell
Remove-Item -Recurse -Force .git/modules/themes/PaperMod, .git/modules/themes/reimu, themes/PaperMod, themes/reimu -ErrorAction SilentlyContinue
Remove-Item -Force .gitmodules -ErrorAction SilentlyContinue
```
