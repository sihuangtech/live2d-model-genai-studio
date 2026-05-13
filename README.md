<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# Live2D Model GenAI Studio

AI-powered tool for generating Live2D VTuber model assets using Google Gemini

> **Repo:** [github.com/sihuangtech/live2d-model-genai-studio](https://github.com/sihuangtech/live2d-model-genai-studio)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Gemini](https://img.shields.io/badge/Gemini-API-4285F4?logo=google)](https://ai.google.dev/)

English | [中文](./README.zh-CN.md)

</div>

## What It Does

Generate production-ready Live2D Cubism model assets from character descriptions using Google Gemini AI:

1. **Full-body character sheet** — reference artwork based on your character design
2. **Texture atlas** — composite image with separated model parts
3. **Face expression sheet** — multiple facial expressions for animation
4. **Auto-segmentation** — Gemini Vision detects and extracts individual parts (eyes, mouth, hair, etc.) as transparent PNGs
5. **ZIP export** — all assets packaged with an import guide, ready for Live2D Cubism

## Quick Start

**Prerequisites:** Node.js

```bash
# 1. Install dependencies
npm install

# 2. Set your Gemini API key
echo "NEXT_PUBLIC_API_KEY=your_key_here" > .env.local

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Or view the live app: [AI Studio](https://ai.studio/apps/drive/1rnHmXEH-qKeoaR4QUK2aw-HgASSbcKU8)

## Usage

1. Select character attributes: art style, gender, hair color, eye color, clothing
2. Click **Generate** — three assets are created sequentially
3. The texture atlas is automatically analyzed and segmented into individual parts
4. Download the ZIP package containing all assets

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| AI | Google Gemini (`gemini-3-pro-image-preview` for generation, `gemini-2.5-flash` for segmentation) |
| Packaging | JSZip |

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout, Font Awesome CDN, global CSS
│   ├── page.tsx                # Entry point, renders <App />
│   └── globals.css             # Tailwind config, custom theme colors
├── App.tsx                     # Main component, state orchestration
├── types.ts                    # TypeScript types and enums
├── components/
│   ├── Hero.tsx                # Hero banner
│   ├── InputForm.tsx           # Character configuration form
│   └── ResultsGallery.tsx      # Asset display and download
└── services/
    ├── promptEngineering.ts    # AI prompt construction
    ├── geminiService.ts        # Gemini image generation
    ├── segmentationService.ts  # Vision-based part detection & extraction
    └── exportService.ts        # ZIP packaging
```

## API Key

The app requires a Google Gemini API key. Get one at [Google AI Studio](https://aistudio.google.com/apikey).

- **Local dev:** Set `NEXT_PUBLIC_API_KEY` in `.env.local`
- **Runtime fallback:** If no key is set at build time, the app shows a manual input field

## License

MIT
