# 🚀 AI 导航

一个现代化的 AI 工具导航网站，帮助用户发现和分享最好的 AI 工具和资源。

## ✨ 特性

- 🎯 **智能分类**: 按功能分类 AI 工具
- 🔍 **强大搜索**: 支持关键词和标签搜索
- 📱 **响应式设计**: 完美适配各种设备
- 🌓 **主题切换**: 支持明暗主题
- 🚀 **快速部署**: 基于 Vercel + Supabase
- 🔐 **安全可靠**: 内置用户认证和权限管理

## 🛠️ 技术栈

- **前端**: Next.js 15 + TypeScript + Tailwind CSS
- **后端**: Supabase (PostgreSQL + Auth + Storage)
- **部署**: Vercel (前端) + Supabase (后端)
- **UI 组件**: Radix UI + Framer Motion
- **状态管理**: Jotai + SWR
- **表单处理**: React Hook Form + Zod

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/your-username/ai-navigation.git
cd ai-navigation
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `env.example` 为 `.env.local` 并填写配置：

```bash
cp env.example .env.local
```

编辑 `.env.local` 文件，填入你的 Supabase 配置：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 设置数据库

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在 SQL Editor 中运行 `supabase-schema.sql`
3. 运行 `supabase-init-data.sql` 初始化数据

### 5. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📦 部署

### Vercel 部署

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 配置环境变量
4. 部署完成

详细部署说明请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🏗️ 项目结构

```
src/
├── app/                 # Next.js App Router
├── components/          # React 组件
├── lib/                 # 工具函数和配置
│   ├── services/        # 数据服务层
│   └── utils/           # 工具函数
├── hooks/               # 自定义 Hooks
└── types/               # TypeScript 类型定义
```

## 🔧 开发命令

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 代码检查
npm run init-data    # 初始化示例数据
```

## 📊 数据库设计

- **categories**: AI 工具分类
- **websites**: AI 工具网站信息
- **settings**: 应用配置和设置

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 联系

如有问题，请提交 Issue 或联系维护者。
