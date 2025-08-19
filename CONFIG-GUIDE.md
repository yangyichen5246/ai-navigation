# 🔑 配置获取详细指南

## 📍 Supabase 配置获取步骤

### 步骤 1: 创建 Supabase 项目

1. **访问 Supabase**
   - 打开 [supabase.com](https://supabase.com)
   - 点击右上角 "Start your project"

2. **登录账号**
   - 使用 GitHub 账号登录
   - 如果没有账号，先注册一个

3. **创建新项目**
   - 点击 "New Project"
   - 选择你的组织（如果没有会自动创建）

4. **填写项目信息**
   ```
   Name: ai-navigation
   Database Password: [设置一个强密码，请记住！]
   Region: East Asia (Tokyo) [推荐]
   ```

5. **等待创建完成**
   - 通常需要 2-5 分钟
   - 看到 "Project is ready" 表示创建成功

### 步骤 2: 获取项目配置

1. **进入项目设置**
   - 在项目仪表板左侧菜单
   - 点击 **Settings** → **API**

2. **找到 Project API keys**
   - 你会看到三个重要的配置项：

   ```
   Project URL: https://abcdefghijklmnop.supabase.co
   anon public: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   service_role secret: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

3. **复制这些值**
   - 点击每个值旁边的复制按钮
   - 或者手动选中复制

## 📝 环境变量配置

### 创建 .env.local 文件

```bash
# 在项目根目录执行
cp env.example .env.local
```

### 填写配置信息

编辑 `.env.local` 文件，填入以下内容：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 可选：用于管理功能
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 应用配置（部署后再填写）
NEXT_PUBLIC_APP_URL=https://your-project.vercel.app
NEXT_PUBLIC_APP_NAME=AI 导航
```

## 🗄️ 数据库初始化

### 方法 1: Supabase 控制台（推荐）

1. **进入 SQL Editor**
   - 左侧菜单 → **SQL Editor**

2. **执行建表脚本**
   - 点击 "New query"
   - 复制 `supabase-schema.sql` 内容
   - 粘贴到编辑器中
   - 点击 "Run"

3. **执行初始数据脚本**
   - 再次点击 "New query"
   - 复制 `supabase-init-data.sql` 内容
   - 粘贴到编辑器中
   - 点击 "Run"

### 方法 2: 命令行

```bash
# 确保环境变量已配置
npm run init-data
```

## 🚀 Vercel 部署配置

### 步骤 1: 创建 Vercel 项目

1. **访问 Vercel**
   - 打开 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

3. **配置项目设置**
   ```
   Framework Preset: Next.js
   Root Directory: ./
   Build Command: next build
   Output Directory: .next
   Install Command: npm install
   ```

### 步骤 2: 配置环境变量

1. **进入项目设置**
   - 项目创建后，点击 **Settings**

2. **添加环境变量**
   - 点击 **Environment Variables**
   - 添加以下变量：

   | 变量名 | 值 | 环境 |
   |--------|-----|------|
   | `NEXT_PUBLIC_SUPABASE_URL` | 你的 Supabase URL | Production, Preview, Development |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 你的 anon key | Production, Preview, Development |
   | `SUPABASE_SERVICE_ROLE_KEY` | 你的 service role key | Production, Preview, Development |
   | `NEXT_PUBLIC_APP_NAME` | `AI 导航` | Production, Preview, Development |

3. **保存配置**
   - 点击 "Save" 保存所有变量

### 步骤 3: 部署项目

1. **开始部署**
   - 点击 "Deploy" 按钮
   - 等待部署完成（2-5 分钟）

2. **获取部署域名**
   - 部署成功后，你会得到一个域名
   - 类似：`https://your-project.vercel.app`

3. **更新 APP_URL**
   - 回到 Vercel 项目设置
   - 添加环境变量：`NEXT_PUBLIC_APP_URL`
   - 值设为你的 Vercel 域名
   - 重新部署项目

## 🔍 验证配置

### 检查 Supabase 连接

1. **访问你的 Vercel 域名**
2. **打开浏览器开发者工具**
3. **查看 Console 标签页**
4. **应该看到 "Supabase client initialized" 消息**

### 检查数据库

1. **在 Supabase 控制台**
2. **点击左侧 Table Editor**
3. **应该看到 categories 和 websites 表**
4. **表中应该有初始数据**

## 🚨 常见问题解决

### 问题 1: "Supabase client not configured"

**原因**: 环境变量配置错误
**解决**: 检查 `.env.local` 文件中的 Supabase URL 和 Key

### 问题 2: 构建失败

**原因**: 依赖或环境变量问题
**解决**: 
- 检查 `package.json` 依赖版本
- 确认 Vercel 中所有环境变量都已配置

### 问题 3: 数据库连接失败

**原因**: Supabase 配置错误
**解决**:
- 确认 Supabase 项目正常运行
- 检查环境变量中的 URL 和 Key 是否正确

## 📱 移动端配置

### 本地开发

```bash
# 启动开发服务器
npm run dev

# 在手机浏览器访问
# http://你的电脑IP:3000
```

### 生产部署

- Vercel 自动提供 HTTPS
- 支持 PWA 功能
- 响应式设计适配各种设备

## 🔐 安全注意事项

1. **不要提交 .env.local 文件**
   - 确保 `.gitignore` 包含 `.env.local`
   - 环境变量只存在于本地和部署平台

2. **保护 Service Role Key**
   - 这个 Key 有完全访问权限
   - 只在后端环境变量中使用
   - 不要暴露给前端代码

3. **定期更新密码**
   - 定期更换 Supabase 数据库密码
   - 定期轮换 API Keys

## 📞 获取帮助

如果遇到问题：

1. **检查 Supabase 状态**: [status.supabase.com](https://status.supabase.com)
2. **查看 Vercel 状态**: [vercel-status.com](https://vercel-status.com)
3. **查阅文档**: 
   - [Supabase 文档](https://supabase.com/docs)
   - [Vercel 文档](https://vercel.com/docs)
4. **社区支持**: 
   - [Supabase Discord](https://discord.supabase.com)
   - [Vercel Discord](https://discord.gg/vercel) 