# Shitanshu Chaurasiya — Engineering Portfolio

Live deployment: **[https://shitanshu-portfolio.vercel.app](https://shitanshu-portfolio.vercel.app)**

Personal engineering portfolio for **Shitanshu Chaurasiya** (`@24f2006167`), BS in Data Science & Applications at IIT Madras — showcasing NLP models, hybrid RRF search engines, 3D WebGL systems, and full-stack applications.

## Stack

- **Framework**: Next.js 16.5 (App Router, Turbopack, Cache Components)
- **UI & Motion**: React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons
- **3D WebGL**: React Three Fiber, Three.js (`THREE.Timer`, `IntersectionObserver` off-screen pause)
- **Metadata & Icons**: `next/og` dynamic Open Graph card (`/opengraph-image`) and custom `SC` monogram icons (`/icon`, `/apple-icon`)

## Routes

| Route | Type | Purpose |
| --- | --- | --- |
| `/` | Static | 5-stage interactive workbench (Overview, Systems, Lab, Journey, Contact) |
| `/projects/[id]` | SSG | Pre-rendered case studies for all 8 engineering systems |
| `/lab` | Static | Interactive DeBERTa-v3, Hybrid RRF, OceanGuard pipeline & terminal console |
| `/architecture` | Static | Live runtime telemetry, module topology, and architectural decisions |
| `/api/profile` | Static JSON | Structured profile, projects, timeline, and stack payload |
| `/api/contact` | Dynamic | Contact inquiry POST handler |

## Local Development

```bash
npm install
npm run dev
```

Verify types, lint, and production build:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

## Links

- Portfolio: [https://shitanshu-portfolio.vercel.app](https://shitanshu-portfolio.vercel.app)
- GitHub: [https://github.com/24f2006167](https://github.com/24f2006167)
- LinkedIn: [https://www.linkedin.com/in/shitanshu-chaurasiya-417009339/](https://www.linkedin.com/in/shitanshu-chaurasiya-417009339/)
- HuggingFace: [https://huggingface.co/Shitanshu06](https://huggingface.co/Shitanshu06)
