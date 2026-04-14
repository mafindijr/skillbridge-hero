# SkillBridge Hero Component

This repository contains my **Stage Two task submission for the Knownly Internship**.

The task focuses on building a reusable Hero component for a Next.js (App Router) project using TypeScript and Tailwind CSS.

## Project Overview

**Product context:** SkillBridge is a platform that helps Africans turn their skills into income by connecting them to jobs and learning opportunities.

## What Was Built

- A reusable `Hero` component at `src/components/Hero.tsx`
- Usage example in `app/page.tsx`
- Responsive layout:
  - Stacked on mobile
  - Two-column layout on larger screens
- Tailwind-only styling (no external UI libraries)

## Hero Component API

The component accepts:

- `title: string`
- `subtitle: string`
- `primaryCTA: string`
- `secondaryCTA?: string`
- `imageUrl?: string`

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Run Locally

```bash
npm install
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

## Notes

- This submission intentionally focuses on the Hero module only.
- No navbar, footer, or extra landing page sections were added.
