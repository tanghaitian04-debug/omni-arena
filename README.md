# 末日防线 · 百科尸潮 (Last Shelter: Quiz Defense)

暗黑末日废土 × 战术军事 HUD 的纯前端答题塔防游戏：答对百科题目倾泻 10 发弹药打丧尸，
答错丧尸推进一格。含军火商场（8 把武器 + 强化）、避难所建设（城墙 4 级 / 机枪塔 / 地雷 /
电网）、家具增益、投掷物、空投事件、每 5 波 BOSS、1500 道内置题库（可开关品类 / 导入 JSON）、
localStorage 存档、Web Audio 程序化音效与 Canvas 打击感演出（顿帧 / 震屏 / 弹壳 / 粒子）。

- 线上游玩：https://tanghaitian04-debug.github.io/omni-arena/
- 架构：React + TypeScript + Vite + Tailwind 外壳（`src/App.tsx` 全屏 iframe），
  游戏本体为 `public/standalone.html` 单文件；主视觉素材 `public/assets/battlefield-bg.jpg`。
- 构建：`npm install && npm run build`，GitHub Actions 自动部署到 GitHub Pages。

## 万象擂台 · 百科格斗 PK

[打开格斗版](https://tanghaitian04-debug.github.io/omni-arena/fight/)

格斗版提供三关单人挑战和本地双人抢答。每题限时 12 秒，先答对的一方出招，连续三次命中自动释放必杀。玩家 1 使用 A / S / D / F，玩家 2 使用 J / K / L / ;，也可直接点击或触屏答题。

通过游戏里的「题库」按钮添加四选一题目，自定义题保存于当前浏览器。仓库维护者可在 `public/fight/questions.js` 编辑内置题。格斗版使用静态 HTML、CSS、JavaScript 和 Web Audio，由同一 GitHub Pages 工作流发布。
