# 网站维护说明

- 本地维护目录：`d:\Opencode项目目录\cadcamcae`
- 线上仓库：<https://github.com/cadcamcae-panqiang/cadcamcae>
- 线上域名：<https://www.cadcamcae.cn/>

## 页面结构清单

- `index.html`：首页与 6 大主题入口
- `about.html`：关于我们（公司简介、职业技能大赛经历、三大业务板块）
- `blog.html`：技术文章列表
- `single-post.html`：文章 1（多轴编程技术）
- `single-post-2.html`：文章 2（职业技能大赛典型零件编程工艺分析）
- `contact.html`：联系我们（邮件客户端生成 + 一键复制内容/邮箱 + 电话/地图直达）
- `single-project - 1.html`：Autodesk PowerMILL 专题
- `single-project - 2.html`：工业机器人增减材混合制造专题
- `single-project - 3.html`：Autodesk 制造业软件集专题
- `single-project - 4.html`：KDFT 专业数控刀具专题
- `single-project - 5.html`：自研 Xconey DNC-MES 系统专题
- `single-project - video.html`：PowerMILL 安装视频教程（本地 HTML5 播放器 + 腾讯视频备用链接）
- `PowerMILLRollingDemo/Home.html`：培训课程与教学资源导航页

## 日常同步与发布

```powershell
# 拉取最新代码
git pull --ff-only

# 查看改动
git status --short --branch

# 提交并推送到 GitHub Pages
git add .
git commit -m "Update website content"
git push
```

## 维护规范

- 禁止将客户表单提交记录、服务端脚本（ASP/PHP）、`.psd` 源文件、`.DS_Store`、`Thumbs.db` 及大型压缩包提交到发布目录。
- 禁止引用国内易超时阻塞的外部资源（如 `fonts.googleapis.com`、`via.placeholder.com`）。
- 如需后续升级真正免客户端的在线留言表单，可接入静态表单服务（如 Formspree / Web3Forms）或独立后端接口。
