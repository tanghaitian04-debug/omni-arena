# 万象擂台 · 百科大乱斗 (Omni Arena)

新国潮街机格斗 × 赛博霓虹水墨风格的纯前端百科抢答 PK 网页游戏。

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
