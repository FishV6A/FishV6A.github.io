---
layout: post
title: "你好，世界：这个站点是怎么搭起来的"
date: 2026-12-17 10:00:00 +0800
tags: [Jekyll, GitHub Pages, 站点搭建]
description: "介绍这个主页的技术方案、目录结构与日常维护方式，也作为第一篇文章示例。"
---

这是 FishV6A 的第一篇文章，用来演示博客的写作方式，同时记录站点本身的设计。

## 技术栈

- **Jekyll**：GitHub Pages 原生支持的静态站点生成器，推送源码即可自动构建。
- **Liquid**：Jekyll 的模板语言，用来把数据文件渲染成 HTML。
- **GitHub Pages**：免费托管，自动签发 HTTPS 证书。
- **纯手写 CSS + 少量原生 JS**：不依赖任何第三方 CDN，深浅主题一键切换，国内访问也不受影响。

## 目录结构

```text
.
├── _config.yml            # 站点配置
├── _data/                 # 结构化数据（个人资料、项目、简历、导航）
├── _includes/             # 可复用模板片段
├── _layouts/              # 页面骨架
├── _posts/                # 博客文章（Markdown）
├── assets/                # CSS / JS / 图片
├── blog/                  # 博客列表与标签页
├── projects/              # 项目页
└── resume/                # 简历页
```

## 怎么更新内容

| 想改什么 | 改哪里 |
| --- | --- |
| 个人信息、社交链接、头像 | `_data/profile.yml` |
| 项目卡片 | `_data/projects.yml` |
| 教育、经历、奖项、技能 | `_data/resume.yml` |
| 顶部导航 | `_data/navigation.yml` |
| 新增一篇文章 | 在 `_posts/` 下新建 `YYYY-MM-DD-名字.md` |
| 配色、间距、字体 | `assets/css/main.css` 顶部的变量 |

## 写文章

文章是带 front matter 的 Markdown 文件，文件名形如 `2026-12-17-hello-world.md`：

```markdown
---
layout: post
title: "文章标题"
date: 2026-12-17 10:00:00 +0800
tags: [标签一, 标签二]
description: "一句话摘要，会显示在列表和搜索结果里。"
---

正文内容……
```

保存并推送到 GitHub 后，GitHub Pages 会自动重新构建，通常一两分钟即可上线。

> 这就是全部流程：写 Markdown、提交、推送。
