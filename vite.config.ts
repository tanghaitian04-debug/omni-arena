import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 设置 base: './' 确保部署到 GitHub Pages 子路径时所有静态资源零 404
export default defineConfig({
  base: './',
  plugins: [react()],
});
