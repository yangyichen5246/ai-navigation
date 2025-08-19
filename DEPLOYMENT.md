# 🚀 AI 导航项目部署指南

## 技术栈

- **前端**: Next.js 15 + TypeScript + Tailwind CSS
- **后端**: Supabase (PostgreSQL + Auth + Storage)
- **部署**: Vercel (前端) + Supabase (后端)

## 📋 部署步骤

### 1. 设置 Supabase 项目

#### 1.1 创建 Supabase 项目

1. 访问 [supabase.com](https://supabase.com) 并点击 "Start your project"
2. 使用 GitHub 账号登录
3. 点击 "New Project"
4. 选择你的组织（如果没有，会创建一个新的）
5. 填写项目信息：
   - **Name**: 输入项目名称，如 `ai-navigation`
   - **Database Password**: 设置一个强密码（请记住这个密码）
   - **Region**: 选择离你最近的区域（推荐 `East Asia (Tokyo)` 或 `Southeast Asia (Singapore)`）
6. 点击 "Create new project"
7. 等待项目创建完成（通常需要 2-5 分钟）

#### 1.2 获取项目配置信息

项目创建完成后，在项目仪表板中：

1. 点击左侧菜单的 **Settings** → **API**
2. 在 **Project API keys** 部分，你会看到：
   - **Project URL**: 类似 `https://abcdefghijklmnop.supabase.co`
   - **anon public**: 以 `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` 开头的长字符串
   - **service_role secret**: 以 `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` 开头的长字符串

**⚠️ 重要**: 
- `anon public` 是公开的，可以安全地放在前端代码中
- `service_role secret` 是私密的，只能放在后端环境变量中，不要暴露给前端

### 2. 配置环境变量

#### 2.1 创建环境变量文件

在项目根目录创建 `.env.local` 文件：

```bash
# 复制环境变量模板
cp env.example .env.local
```

#### 2.2 填写 Supabase 配置

编辑 `.env.local` 文件，填入你的配置：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 可选：Supabase Service Role Key（用于管理功能）
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 应用配置
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_APP_NAME=AI 导航
```

**配置说明**:
- `NEXT_PUBLIC_SUPABASE_URL`: 从 Supabase 项目设置 → API → Project URL 复制
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: 从 Supabase 项目设置 → API → anon public 复制
- `SUPABASE_SERVICE_ROLE_KEY`: 从 Supabase 项目设置 → API → service_role secret 复制（可选）
- `NEXT_PUBLIC_APP_URL`: 你的 Vercel 部署域名，部署后再填写
- `NEXT_PUBLIC_APP_NAME`: 应用名称，可以自定义

### 3. 初始化数据库

#### 3.1 方法一：使用 Supabase 控制台（推荐）

1. 在 Supabase 项目仪表板中，点击左侧菜单的 **SQL Editor**
2. 点击 **New query**
3. 复制 `supabase-schema.sql` 文件的内容，粘贴到编辑器中
4. 点击 **Run** 执行建表脚本
5. 再次点击 **New query**，复制 `supabase-init-data.sql` 文件的内容
6. 点击 **Run** 执行初始数据脚本

#### 3.2 方法二：使用命令行

```bash
# 安装依赖
npm install

# 运行数据初始化脚本
npm run init-data
```

**注意**: 命令行方法需要先配置好环境变量

### 4. 部署到 Vercel

#### 4.1 准备代码

1. 确保所有代码已提交到 Git：
```bash
git add .
git commit -m "feat: 重构为 Supabase 架构"
git push origin main
```

#### 4.2 创建 Vercel 项目

1. 访问 [vercel.com](https://vercel.com) 并使用 GitHub 账号登录
2. 点击 **New Project**
3. 选择你的 GitHub 仓库
4. 配置项目设置：
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (默认)
   - **Build Command**: `next build` (默认)
   - **Output Directory**: `.next` (默认)
   - **Install Command**: `npm install` (默认)

#### 4.3 配置环境变量

在 Vercel 项目设置中：

1. 点击 **Settings** → **Environment Variables**
2. 添加以下环境变量：

| 名称 | 值 | 环境 |
|------|-----|------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://abcdefghijklmnop.supabase.co` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | Production, Preview, Development |
| `NEXT_PUBLIC_APP_URL` | `https://your-project.vercel.app` | Production, Preview, Development |
| `NEXT_PUBLIC_APP_NAME` | `AI 导航` | Production, Preview, Development |

3. 点击 **Save** 保存

#### 4.4 部署项目

1. 点击 **Deploy** 开始部署
2. 等待部署完成（通常需要 2-5 分钟）
3. 部署成功后，你会得到一个 Vercel 域名，如 `https://your-project.vercel.app`

#### 4.5 更新环境变量

部署完成后，更新 `NEXT_PUBLIC_APP_URL` 为你的实际 Vercel 域名：

1. 在 Vercel 项目设置 → Environment Variables 中
2. 编辑 `NEXT_PUBLIC_APP_URL`，填入你的 Vercel 域名
3. 重新部署项目

### 5. 配置自定义域名（可选）

1. 在 Vercel 项目设置 → Domains 中
2. 点击 **Add Domain**
3. 输入你的域名，如 `ai-nav.yourdomain.com`
4. 按照提示配置 DNS 记录
5. 等待 DNS 生效（通常需要几分钟到几小时）

## 🔧 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 📊 数据库结构

### 表结构

- **categories**: AI 工具分类
- **websites**: AI 工具网站
- **settings**: 应用设置

### 关系

- `websites.category_id` → `categories.id` (多对一)

## 🔐 安全配置

- Row Level Security (RLS) 已启用
- 公共读取权限，认证用户写入权限
- 网站提交需要审核

## 📱 功能特性

- ✅ AI 工具分类展示
- ✅ 工具搜索和筛选
- ✅ 响应式设计
- ✅ 主题切换
- ✅ 工具提交系统
- ✅ 管理后台 (需要认证)

## 🚨 常见问题

### 1. 环境变量配置错误

**症状**: 页面显示 "Supabase client not configured"
**解决**: 检查 `.env.local` 文件中的 Supabase URL 和 Key 是否正确

### 2. 数据库连接失败

**症状**: 页面显示 "Error connecting to database"
**解决**: 
- 检查 Supabase 项目是否正常运行
- 确认环境变量中的 URL 和 Key 正确
- 检查网络连接

### 3. 构建失败

**症状**: Vercel 部署时构建失败
**解决**:
- 检查 `package.json` 中的依赖版本
- 确认所有环境变量都已配置
- 查看构建日志中的具体错误信息

### 4. 权限问题

**症状**: 无法创建或修改数据
**解决**:
- 检查 Supabase 的 RLS 策略
- 确认用户认证状态
- 验证 Service Role Key 配置

## 📞 支持

如有问题，请检查：

1. **环境变量配置**: 确保所有必需的变量都已正确设置
2. **Supabase 项目状态**: 在 Supabase 控制台检查项目是否正常运行
3. **Vercel 部署日志**: 查看构建和部署过程中的错误信息
4. **浏览器控制台**: 检查前端 JavaScript 错误
5. **网络请求**: 使用浏览器开发者工具检查 API 请求状态

## 🔗 有用链接

- [Supabase 文档](https://supabase.com/docs)
- [Vercel 文档](https://vercel.com/docs)
- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs) 