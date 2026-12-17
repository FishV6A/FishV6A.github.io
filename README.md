# FishV6A 的个人主页

基于 **Jekyll** 的纯静态个人主页，托管于 GitHub Pages：<https://fishv6a.github.io>

包含：首页（个人简介 + 精选项目 + 最新文章）、博客（列表 / 标签 / 详情）、项目展示、简历时间线，以及深色 / 浅色主题切换。

## 目录结构

```text
.
├── _config.yml            # 站点配置（标题、网址、permalink、插件）
├── _data/
│   ├── profile.yml        # 个人信息、头像、社交链接、页脚
│   ├── projects.yml       # 项目列表
│   ├── resume.yml         # 教育、经历、奖项、技能
│   └── navigation.yml     # 顶部导航
├── _includes/             # header / footer / post-list / project-card
├── _layouts/              # default / post / page
├── _posts/                # 博客文章（Markdown）
├── blog/index.html        # 博客列表（按年分组）
├── blog/tags.html         # 标签页
├── projects/index.html    # 项目页
├── resume/index.html      # 简历页（时间线）
├── index.html             # 首页
├── 404.html
├── assets/css/main.css    # 样式（顶部变量控制配色与深浅主题）
├── assets/js/main.js      # 主题切换、移动端菜单、代码复制
└── assets/images/         # 头像、favicon
```

## 本地预览（可选）

需要 Ruby 环境：

```bash
bundle install
bundle exec jekyll serve
# 打开 http://127.0.0.1:4000/
```

没有 Ruby 也不影响：直接推送到 GitHub，由 Pages 自动构建。

## 日常更新

| 想改什么 | 改哪里 |
| --- | --- |
| 个人信息 / 社交链接 / 头像 | `_data/profile.yml` |
| 项目 | `_data/projects.yml` |
| 简历（教育 / 经历 / 奖项 / 技能） | `_data/resume.yml` |
| 导航 | `_data/navigation.yml` |
| 新文章 | 在 `_posts/` 新建 `YYYY-MM-DD-标题.md` |
| 配色 / 主题变量 | `assets/css/main.css` 顶部 `:root` |

## 发布流程

1. 在 GitHub 的 `FishV6A` 账号下新建公开仓库 `FishV6A.github.io`（不要勾选 README / .gitignore / License）。
2. 在本目录执行：

   ```bash
   git init -b main
   git remote add origin https://github.com/FishV6A/FishV6A.github.io.git
   git add .
   git commit -m "Initial site"
   git push -u origin main
   ```

3. 仓库 `Settings → Pages`：`Source` 选 **Deploy from a branch**，分支 `main`，目录 `/ (root)`，保存。
4. 等待 1–2 分钟，访问 <https://fishv6a.github.io/>。

> 首次发布前请把 `_data/profile.yml`、`_data/resume.yml` 里的示例邮箱、经历等替换成真实内容；`_config.yml` 的 `author.email` 同理。
