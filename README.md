# 万象擂台 · 百科大乱斗 (Omni Arena)

新国潮街机格斗 × 赛博霓虹水墨风格的纯前端百科抢答 PK 网页游戏。

## V1.1 升级说明
- 内置题库扩充至 **300 题**（五大品类各 60 题：简单 150 / 中级 100 / 高级 50），全部带知识点解析。
- 选角界面新增 **题目难度选项：简单 / 中级 / 高级**（默认简单），对局只抽对应等级的题目，选择会记住。
- 题库为官方内置题库，**玩家不可修改**：已移除题库管理入口、新增/删除题目与 JSON 导入导出功能，旧版本地自定义题库会被自动忽略。

## 本地开发与构建
```bash
npm install
npm run dev
npm run build
```

## 一键部署到 GitHub Pages
1. 在 GitHub 上新建公开仓库 `omni-arena`。
2. 在本项目根目录执行：
```bash
git init
git add .
git commit -m "feat: initial Omni Arena release"
git branch -M main
git remote add origin https://github.com/<你的用户名>/omni-arena.git
git push -u origin main
```
3. 打开仓库的 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 等待 `.github/workflows/deploy.yml` 自动运行通过，即可访问 `https://<你的用户名>.github.io/omni-arena/` 直接游玩！

## 操作快捷键
- **P1 左侧选手**：键盘 `A / S / D / F` 或直接点击/触控选项
- **P2 右侧选手（双人同屏模式）**：键盘 `J / K / L / ;` 或直接点击/触控右侧选项
