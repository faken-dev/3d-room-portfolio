# Huynh Cong Tuong - 3D Backend Developer Portfolio

Interactive 3D portfolio for my backend developer profile. The site presents my Java/Spring Boot focus, projects, education, technical stack, contact links, and CV inside a clickable 3D room experience.

## Overview

This portfolio is built as a personal profile for backend development roles. It uses a 3D room as the main interface: objects in the room open panels for about, projects, education, stack, and contact.

## Tech Stack

- React 19
- TypeScript
- TanStack Start / TanStack Router
- React Three Fiber
- Three.js
- Drei
- Tailwind CSS
- Framer Motion
- ESLint
- Prettier

## Features

- Fullscreen interactive 3D room
- Clickable portfolio sections
- Backend-focused content from my CV
- Project cards for Ecommerce Backend, AWS Cost Optimization Automation, and this 3D portfolio
- Java, Spring Boot, database, and AWS skill highlights
- Vietnam-time wall clock with live hands and click-to-show time
- CV PDF available from the hero and contact panel
- Formatted and linted codebase

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Scripts

```bash
npm run dev       # Start local development server
npm run build     # Create production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
npm run format    # Run Prettier
```

## Project Structure

```text
src/
  components/
    Room3D.tsx        # 3D room scene and clickable objects
    ui/               # Reusable UI primitives
  routes/
    __root.tsx        # Root HTML shell and metadata
    index.tsx         # Portfolio content and panels
  router.tsx
  start.ts
  server.ts
  styles.css
public/
  HuynhCongTuong-JavaDeveloper-cv.pdf
```

## Contact

- Email: `tuonghutnh@gmail.com`
- Phone: `079 767 6936`
- LinkedIn: `https://linkedin.com/in/tuong-huynh-aba1a8275`
- GitHub project: `https://github.com/faken-dev/ecommerce-backend`

## Commit Checklist

Before committing:

```bash
npm run format
npm run lint
npm run build
git status --short
git diff --cached --stat
```
