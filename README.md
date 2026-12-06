# 末日防线 · 百科尸潮 (Last Shelter: Quiz Defense)

暗黑末日废土 × 战术军事 HUD 的纯前端答题塔防游戏：答对百科题目倾泻 10 发弹药打丧尸，
答错丧尸推进一格。含军火商场（8 把武器 + 强化）、避难所建设（城墙 4 级 / 机枪塔 / 地雷 /
电网）、家具增益、投掷物、空投事件、每 5 波 BOSS、1500 道内置题库（可开关品类 / 导入 JSON）、
localStorage 存档、Web Audio 程序化音效与 Canvas 打击感演出（顿帧 / 震屏 / 弹壳 / 粒子）。

- 线上游玩：https://tanghaitian04-debug.github.io/omni-arena/
- 架构：React + TypeScript + Vite + Tailwind 外壳（`src/App.tsx` 全屏 iframe），
  游戏本体为 `public/standalone.html` 单文件；主视觉素材 `public/assets/battlefield-bg.jpg`。
- 构建：`npm install && npm run build`，GitHub Actions 自动部署到 GitHub Pages。
