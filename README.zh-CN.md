<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# Live2D Model GenAI Studio

AI 驱动的 Live2D VTuber 模型素材生成工具，基于 Google Gemini

> **仓库地址：** [github.com/sihuangtech/live2d-model-genai-studio](https://github.com/sihuangtech/live2d-model-genai-studio)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Gemini](https://img.shields.io/badge/Gemini-API-4285F4?logo=google)](https://ai.google.dev/)

[English](./README.md) | 中文

</div>

## 功能介绍

通过 Google Gemini AI，从角色描述生成可直接导入 Live2D Cubism 的模型素材：

1. **全身角色图** — 基于角色设定的参考立绘
2. **纹理图集** — 包含分离部件的合成图
3. **表情图** — 用于动画的多组面部表情
4. **自动分割** — Gemini Vision 自动识别并提取各部件（眼睛、嘴巴、头发等）为透明 PNG
5. **ZIP 导出** — 所有素材打包下载，附带导入指南，可直接用于 Live2D Cubism

## 快速开始

**前置条件：** Node.js

```bash
# 1. 安装依赖
npm install

# 2. 设置 Gemini API Key
echo "NEXT_PUBLIC_API_KEY=你的密钥" > .env.local

# 3. 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

在线体验：[AI Studio](https://ai.studio/apps/drive/1rnHmXEH-qKeoaR4QUK2aw-HgASSbcKU8)

## 使用方法

1. 选择角色属性：画风、性别、发色、瞳色、服装
2. 点击 **生成** — 依次生成三张素材图
3. 纹理图集会自动被分析并分割为独立部件
4. 下载 ZIP 包，包含所有素材文件

## 命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Next.js 开发服务器（端口 3000） |
| `npm run build` | 生产环境构建 |
| `npm run start` | 启动生产服务器 |

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 16 (App Router) |
| 前端 | React 19, TypeScript |
| 样式 | Tailwind CSS 4 |
| AI | Google Gemini（`gemini-3-pro-image-preview` 生成图像，`gemini-2.5-flash` 视觉分割） |
| 打包 | JSZip |

## 项目结构

```
├── app/
│   ├── layout.tsx              # 根布局，加载 Font Awesome CDN，全局 CSS
│   ├── page.tsx                # 入口，渲染 <App />
│   └── globals.css             # Tailwind 配置，自定义主题色
├── App.tsx                     # 主组件，状态管理
├── types.ts                    # TypeScript 类型和枚举
├── components/
│   ├── Hero.tsx                # 首页横幅
│   ├── InputForm.tsx           # 角色配置表单
│   └── ResultsGallery.tsx      # 素材展示与下载
└── services/
    ├── promptEngineering.ts    # AI 提示词构建
    ├── geminiService.ts        # Gemini 图像生成
    ├── segmentationService.ts  # 基于视觉的部件检测与提取
    └── exportService.ts        # ZIP 打包
```

## API Key

应用需要 Google Gemini API Key。在 [Google AI Studio](https://aistudio.google.com/apikey) 获取。

- **本地开发：** 在 `.env.local` 中设置 `NEXT_PUBLIC_API_KEY`
- **运行时备选：** 如果构建时未注入密钥，应用会显示手动输入框

## 许可证

MIT
