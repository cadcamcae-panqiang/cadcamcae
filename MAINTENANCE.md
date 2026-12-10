# 网站维护说明

- 本地维护目录：`d:\Opencode项目目录\cadcamcae`
- 线上仓库：<https://github.com/cadcamcae-panqiang/cadcamcae>
- 线上域名：<https://www.cadcamcae.cn/>
- 视觉与内容设计合同：[DESIGN.md](./DESIGN.md)（所有后续改版与新增页面均须遵循）

## 技术架构（Precision Industrial Dark）

- 纯现代静态 HTML5 + CSS3（[css/design-system.css](./css/design-system.css)）+ 轻量原生 JavaScript（[js/main.js](./js/main.js)）
- 零第三方阻塞依赖（已彻底移除 Bootstrap 3、FontAwesome 图标字体、jQuery 及 Google Fonts）
- 全站统一采用深空暗色 + 电弧蓝/切削金高亮视觉体系，原生支持桌面、平板与移动端自适应及 `prefers-reduced-motion` 无障碍规范

## 页面结构清单

- `index.html`：首页（Hero + 6 大 Bento 方案 + 企业/院校交互切换 + FAQ + 转化引导）
- `about.html`：关于我们（里程碑时间轴、三大交付优势与支持赛事墙）
- `blog.html`、`single-post.html`、`single-post-2.html`：技术文章专栏与详情页
- `contact.html`：联系我们（直线电话、一键复制邮箱、地图导航与规范邮件生成表单）
- `single-project - 1.html`：Autodesk PowerMILL 多轴与机器人方案
- `single-project - 2.html`：工业机器人增减材混合制造（4 步流程 + 4 大场景）
- `single-project - 3.html`：Autodesk 制造业全流程软件矩阵（含银白铭牌 Logo 底板）
- `single-project - 4.html`：KDFT 专业与竞赛刀具（核心产品参数对比表）
- `single-project - 5.html`：自研 Xconey DNC-MES 系统（传统 vs 参数化对比表）
- `single-project - video.html`：PowerMILL 安装视频教程（深色剧场式 HTML5 播放器）
- `PowerMILLRollingDemo/Home.html`：工业软件培训课程与教学资源中心

## 日常同步与发布

```powershell
# 拉取最新代码
git pull --ff-only

# 查看改动
git status --short --branch

# 提交并推送到 GitHub Pages
git add -A
git commit -m "Update website content"
git push origin main
```
