# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Live2D Model GenAI Studio — a web app that uses Google Gemini AI to generate, auto-segment, and export 2D VTuber model assets for Live2D Cubism. Users configure character attributes, and the app generates a full-body sheet, texture atlas, and face expression sheet. The texture atlas is analyzed by Gemini Vision to extract individual parts (eyes, mouth, hair, etc.) as transparent PNGs packaged in a ZIP.

## Commands

- `npm run dev` — Next.js dev server (default port 3000)
- `npm run build` — Production build
- `npm run start` — Start production server
- No test, lint, or format scripts are configured.

Requires `NEXT_PUBLIC_API_KEY` in `.env.local` for client-side Gemini API access.

## Architecture

Next.js App Router (v16) with React 19. All components are client-side (`"use client"`). State managed with `useState`/`useEffect` hooks only — no external state library. Styling via Tailwind CSS v4 with `@tailwindcss/postcss`.

### Data flow

`InputForm` → `App.handleGeneration()` → `geminiService.generateModelAssets(onProgress)` → iterates 3 jobs (FULL_BODY, TEXTURE_ATLAS, FACE_DETAILS):

  1. `promptEngineering.constructLive2DPrompt()` builds the prompt
  2. Gemini image generation API produces the image
  3. For TEXTURE_ATLAS only: `segmentationService.detectPartsCoordinates()` (Gemini Vision + JSON schema) gets bounding boxes, then `extractAndCleanParts()` crops and alpha-masks via Canvas API
  4. `onProgress` callback updates `App` state incrementally
  5. `ResultsGallery` renders assets; download triggers `exportService.createModelPackage()` (ZIP with `/references`, `/parts/texture_atlas_parts/`, `IMPORT_GUIDE.txt`)

### Key files

- **`app/layout.tsx`** — Root layout, loads Font Awesome CDN, global CSS
- **`app/page.tsx`** — Entry point, renders `<App />`
- **`app/globals.css`** — Tailwind imports + custom theme colors + scrollbar styles
- **`App.tsx`** — Central orchestrator, holds all app state
- **`types.ts`** — All TypeScript types/enums (`ArtStyle`, `ModelPart`, `GeneratedAsset`, `GenerationRequest`)
- **`services/geminiService.ts`** — Gemini API calls for image generation
- **`services/promptEngineering.ts`** — Prompt construction for each asset type
- **`services/segmentationService.ts`** — Gemini Vision bounding box detection + Canvas-based part extraction
- **`services/exportService.ts`** — ZIP packaging

### Gemini models

- `gemini-3-pro-image-preview` — Image generation
- `gemini-2.5-flash` — Vision/segmentation (bounding box detection)

### Path alias

`@/*` maps to project root in `tsconfig.json`.
