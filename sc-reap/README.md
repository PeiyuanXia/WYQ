# SC-REAP 供应链风险评估仪表盘

使用 Next.js + Tailwind CSS + Lucide React + Recharts + Prisma 构建。

本项目已升级为“前后端一体化”架构：
- 前端：仪表盘、表单、图表、建议输出
- 后端：`/api` 风险评估接口
- 数据层：Prisma（可接 PostgreSQL），同时保留本地 Mock 回退

## 本地运行
1. 安装 Node.js（建议 LTS）。
2. 在项目根目录执行：
   - `npm install`
   - `copy .env.example .env`（PowerShell 可用 `Copy-Item .env.example .env`）
   - `npm run dev`
3. 打开浏览器访问 `http://localhost:3000`

> 没有数据库也能运行：系统会自动回退到本地 Mock 数据。

## 启用数据库（推荐）
1. 准备 PostgreSQL（本地或 Supabase/Neon）
2. 修改 `.env` 的 `DATABASE_URL`
3. 执行：
   - `npm run prisma:generate`
   - `npm run prisma:migrate -- --name init`
   - `npm run prisma:seed`
4. 重新 `npm run dev`

## 一键部署到 Vercel
1. 将项目上传到 GitHub 仓库。
2. 打开 Vercel，点击 **New Project**。
3. 选择你的仓库，配置环境变量 `DATABASE_URL`（可选）。
4. 点击 **Deploy**。

## API 列表
- `GET /api/ports`：港口列表
- `GET /api/transport-modes`：运输方式
- `POST /api/risk/evaluate`：执行评估并写入历史
- `GET /api/risk/history?limit=6`：最近评估历史

## 重要文件结构
- `prisma/schema.prisma`：数据库模型
- `prisma/seed.cjs`：初始数据脚本
- `src/app/api/`：后端 API 路由
- `src/server/data-access.js`：数据访问层（DB + Mock 回退）
- `src/data/data.js`：默认 Mock 数据配置
- `src/lib/risk.js`：风险评估算法
- `src/lib/api.js`：前端 API 客户端
- `src/components/`：页面组件
- `src/app/page.js`：仪表盘入口（已接后端）
