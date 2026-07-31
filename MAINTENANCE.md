# 网站维护说明

本地维护目录：`D:\Python\cadcamcae`

线上仓库：<https://github.com/cadcamcae-panqiang/cadcamcae>

线上域名：<https://www.cadcamcae.cn/>

## 日常同步

从 GitHub 同步最新版本：

```powershell
git pull --ff-only
```

查看本地是否有未提交修改：

```powershell
git status --short --branch
```

提交并推送维护改动：

```powershell
git add .
git commit -m "Update website maintenance fixes"
git push
```

## 已知状态

- 网站是静态 HTML/CSS/JS 项目，GitHub Pages 不能执行 ASP、PHP、Node、Python 等服务器脚本。
- `CNAME` 指向 `www.cadcamcae.cn`，当前自定义域名可访问。
- 联系表单使用 `mailto:qiang.pan@cadcamcae.cn` 打开用户邮件客户端。
- 不要把客户提交记录、服务器脚本、PSD 源文件、`Thumbs.db` 等不需要公开的文件放进网站发布目录。

## 待继续整理

- `PowerMILLRollingDemo` 目录中仍有一些旧链接指向不存在的课程页面或本机 `C:\` 路径，需要补齐资料后再整理。
- 部分页面内容仍有模板遗留文字和旧外链，后续应逐页校对。
- 如果需要真正在线收集表单，应接入静态表单服务或单独部署后端接口。
