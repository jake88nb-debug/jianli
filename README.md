# Resume Forge 简历工坊

Resume Forge 是一个现代化、本地优先的在线简历编辑器。它基于 **Vite + React + TypeScript** 构建，支持多简历管理、实时 A4 预览、9 套模板、头像上传、完成度评分、JSON 备份恢复、HTML 导出和浏览器打印/PDF。

> 数据默认保存在浏览器本地 `localStorage`，不需要后端，不上传用户简历内容。

## 在线特性

- 多简历管理：创建、复制、删除、搜索、最近编辑时间
- 实时编辑预览：左侧结构化编辑，右侧 A4 简历纸张实时渲染
- 9 套模板：Aurora、Executive、Minimal、Folio、Timeline、Sidebar、Mono、Gradient、Compact
- 图片头像：支持 JPG / PNG / WebP 上传、预览、隐藏、移除
- 主题排版：主题色、字号、密度、头像显示、基本信息对齐
- 模块系统：教育、工作、项目、技能、奖项、自定义等模块可隐藏/排序
- 简历评分：联系方式、核心经历、量化描述、技能关键词、内容丰满度检查
- 导入导出：JSON 备份恢复、静态 HTML 导出、浏览器打印/PDF
- 纯前端部署：GitHub Pages、Vercel、Netlify、Nginx 静态站点均可部署

## 技术栈

- Vite
- React
- TypeScript
- Lucide React
- Vitest
- ESLint
- pnpm

## 环境要求

建议使用：

- Node.js >= 20
- pnpm >= 9

检查版本：

```bash
node -v
pnpm -v
```

如果没有 pnpm：

```bash
npm install -g pnpm
```

## 本地运行

```bash
git clone https://github.com/<your-name>/<your-repo>.git
cd <your-repo>
pnpm install
pnpm dev
```

启动后打开：

```text
http://localhost:3000/
```

如果需要指定端口：

```bash
pnpm dev --host 0.0.0.0 --port 3000
```

## 构建生产版本

```bash
pnpm build
```

构建产物会生成到：

```text
dist/
```

本地预览生产构建：

```bash
pnpm preview
```

默认打开：

```text
http://localhost:4173/
```

## 测试与质量检查

```bash
pnpm test
pnpm lint
pnpm build
```

## 部署方法

### 方法一：部署到 GitHub Pages

#### 1. 修改 Vite base 配置

如果你的仓库地址是：

```text
https://github.com/<your-name>/<repo-name>
```

并且使用 GitHub Pages 的项目页地址：

```text
https://<your-name>.github.io/<repo-name>/
```

需要在 `vite.config.ts` 中添加：

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/<repo-name>/',
  plugins: [react()],
});
```

如果部署到自定义域名或根路径，可以使用：

```ts
export default defineConfig({
  base: '/',
  plugins: [react()],
});
```

#### 2. 添加 GitHub Actions

新建文件：

```text
.github/workflows/deploy.yml
```

内容：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build
        run: pnpm build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### 3. 开启 Pages

进入 GitHub 仓库：

```text
Settings -> Pages -> Build and deployment -> Source -> GitHub Actions
```

然后推送代码：

```bash
git add .
git commit -m "feat: deploy resume forge"
git push
```

GitHub Actions 执行完成后，页面会出现在：

```text
https://<your-name>.github.io/<repo-name>/
```

### 方法二：部署到 Vercel

1. 登录 <https://vercel.com>
2. 点击 `Add New Project`
3. 选择你的 GitHub 仓库
4. Framework Preset 选择 `Vite`
5. Build Command：

```bash
pnpm build
```

6. Output Directory：

```text
dist
```

7. 点击 Deploy

Vercel 会自动安装依赖并发布。

### 方法三：部署到 Netlify

1. 登录 <https://netlify.com>
2. 点击 `Add new site -> Import an existing project`
3. 选择 GitHub 仓库
4. Build command：

```bash
pnpm build
```

5. Publish directory：

```text
dist
```

6. 点击 Deploy

### 方法四：部署到任意静态服务器 / Nginx

先构建：

```bash
pnpm build
```

把 `dist/` 目录上传到服务器静态目录即可。

Nginx 示例：

```nginx
server {
  listen 80;
  server_name example.com;

  root /var/www/resume-forge/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

## 数据存储说明

Resume Forge 默认不需要后端数据库：

- 简历数据保存在浏览器 `localStorage`
- 上传头像会转成 Base64 存入本地简历数据
- 导出 JSON 可用于备份和迁移
- 清空浏览器数据会导致本地简历丢失，请定期导出 JSON 备份

## 项目结构

```text
src/
├── App.tsx                  # 应用状态、导入导出、编辑器编排
├── components/              # Dashboard / EditorPanel / ResumePreview / ScorePanel
├── data/                    # 默认简历、模板、调色板
├── lib/                     # 存储、下载、评分、日期、ID
├── styles/global.css        # 全局 UI、模板、打印样式
└── types/resume.ts          # 简历数据模型
```

## 常用命令

```bash
pnpm dev       # 开发环境
pnpm build     # 生产构建
pnpm preview   # 预览生产构建
pnpm test      # 单元测试
pnpm lint      # ESLint 检查
```

## License

MIT
