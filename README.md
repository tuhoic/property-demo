# 智慧物业 AI 数字化管理中心 - 部署与开发文档

这是一个基于 AI 驱动的智慧物业管理演示系统，集成了实时服务监控、员工轨迹模拟以及基于 Gemini AI 的智能决策引擎。

## 🚀 快速开始

### 环境要求

- Node.js 18.x 或更高版本
- npm 或 yarn

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd property-demo
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置 AI 密钥 (可选)**
   - 打开 `src/constants/mockData.ts`
   - 在 `API_CONFIG.apiKey` 中填入你的 Google Gemini API Key。
   - *注：如果不填 Key，系统将自动进入“演示模式”，使用内置的高质量 Mock 数据模拟 AI 响应。*

4. **启动开发服务器**
   ```bash
   npm run dev
   ```
   访问 `http://localhost:5173` 即可预览。

## 📦 部署指南

### 静态构建

执行以下命令生成生产环境构建：
```bash
npm run build
```
构建产物将存放在 `dist` 目录下。

### 托管建议

由于本项目是纯前端应用（Vite + React），您可以将其轻松部署到以下平台：

- **Vercel / Netlify**: 关联 Git 仓库后即可一键自动化部署。
- **GitHub Pages**: 使用 `gh-pages` 插件或 GitHub Actions 部署 `dist` 目录。
- **Nginx**: 将 `dist` 文件夹内容上传至服务器，并配置 Nginx 指向该目录。

**Nginx 示例配置：**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    location / {
        root /path/to/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

## 🛠️ 技术栈

- **框架**: React 19 + Vite
- **语言**: TypeScript
- **样式**: Tailwind CSS (移动优先，暗色模式适配)
- **动画**: Framer Motion
- **图表**: Recharts
- **图标**: Lucide React
- **AI 引擎**: Google Gemini 2.5 (Flash/Pro)

## 💡 核心功能说明

1. **服务健康看板**: 实时展示物业服务的整体健康分值与情感分布。
2. **数字孪生轨迹**: 模拟并可视化一线员工（管家、技师、安保）的实时作业轨迹。
3. **AI 语义监听**: 自动捕获员工与业主的沟通内容，识别服务风险与亮点。
4. **智能决策终端**:
   - **话术复盘**: AI 自动诊断不当话术并提供标准 SOP。
   - **任务拆解**: 一键将业主诉求转化为专业维修工单。
   - **合规审计**: 基于《民法典》自动分析潜在法律风险。
   - **应急公告**: 自动生成专业且温情的社区告示。

---

© 2025 智慧物业数字化实验室
