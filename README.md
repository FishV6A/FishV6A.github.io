# FishV6A 的个人主页

基于 **Jekyll** 的纯静态个人主页，托管于 GitHub Pages：<https://fishv6a.github.io>

包含：首页（个人信息 + 个人简介 + 联系方式）、项目展示、简历时间线、深色 / 浅色主题切换，以及中英文切换（默认英文）。

## 目录结构

```text
.
├── _config.yml            # 站点配置（标题、网址、插件）
├── _data/
│   ├── profile.yml        # 个人信息、头像、社交链接
│   ├── projects.yml       # 项目列表
│   ├── resume.yml         # 教育、经历、奖项、技能
│   ├── navigation.yml     # 顶部导航
│   └── i18n.yml           # 界面文案（en / zh）
├── _includes/             # header / footer / project-card
├── _layouts/              # default / page
├── projects/index.html    # 项目页
├── resume/index.html      # 简历页（时间线）
├── index.html             # 首页
├── 404.html
├── assets/css/main.css    # 样式（顶部变量控制配色与深浅主题）
├── assets/js/main.js      # 主题切换、语言切换、移动端菜单、复制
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
| 界面文案（英文 / 中文） | `_data/i18n.yml` |
| 配色 / 主题变量 | `assets/css/main.css` 顶部 `:root` |

> 数据文件默认显示英文内容；带 `_zh` 后缀的字段（如 `name_zh`、`summary_zh`）用于中文显示，切换语言时自动替换。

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

> 首次发布前请把 `_data/profile.yml`、`_data/resume.yml` 里的示例微信、Gmail、经历等替换成真实内容；`_config.yml` 的 `author.email` 同理。
