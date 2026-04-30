# Implementation Plan - Memory Groups Digital Hub

This document outlines the architecture and execution steps for building the Memory Groups Digital Hub prototype.

## 1. Project Architecture (Simulated Monorepo)

Due to environment constraints, we will simulate the monorepo structure within the `src` directory to maintain modularity:
- `src/apps/b2c`: Storefront for Gold, Perfume, and Textiles.
- `src/apps/b2b`: IoT Monitoring and IT Service Dashboard.
- `src/components/ui`: Shared "Liquid Glass" component library.
- `src/lib/api`: Shared API clients (Firebase, Gemini).
- `src/types`: Shared TypeScript definitions.

## 2. Tech Stack
- **Frontend**: React 19 + Vite (Next.js-like routing handled via conditional rendering or simple router).
- **Styling**: Tailwind CSS v4 (Liquid Glass implementation).
- **Animations**: Framer Motion (`motion/react`).
- **Backend**: Supabase (PostgreSQL) for real-time Gold prices, IoT metrics, and Auth.
- **AI**: Google Gemini 3 Flash (`@google/genai`).

## 3. Design Paradigm: Liquid Glass (iOS 26)
- **High Background Blur**: `backdrop-blur-2xl`.
- **Transparency**: Semi-transparent Onyx Black and Champagne Gold.
- **Depth**: Layered Z-axis with subtle shadows and border highlights.
- **Typography**: Modern Didot (Serif) for titles, Helvetica Now (Sans) for body.

## 4. Feature Milestones

### Phase 1: Foundation
- [ ] Initialize Firebase and establish connection.
- [ ] Set up global theme (Tailwind v4 config).
- [ ] Create `implementation_plan.md`.

### Phase 2: Core UI & Landing Page
- [ ] Build the "Ecosystem Hero" landing page.
- [ ] Implement the Liquid Glass Navigation.
- [ ] Create 4 content pillars (IT/IoT, Gold, Perfume, Textile).

### Phase 3: Pillars & Functional Modules
- [ ] **Gold**: Real-time price widget (simulated with random walk or Firebase).
- [ ] **IoT**: Real-time monitoring metrics dashboard.
- [ ] **Scent Quiz**: AI-powered personality test using Gemini.
- [ ] **Textile**: Macro-visual catalog.

### Phase 4: Portals (B2B/B2G)
- [ ] ROI Dashboard for B2B.
- [ ] Compliance Library for B2G.

## 5. Deployment & Final Polish
- [ ] Vibe Check: All transitions using Framer Motion.
- [ ] Footer: "Worth Remembering, TRETAN".

---
*Prepared by Antigravity Senior Full-Stack Engineer*
