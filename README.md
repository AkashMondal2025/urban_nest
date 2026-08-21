# UrbanNest Lifestyle Store

Little Things. Beautiful Living.

Project: Production-quality React + Vite site for a local lifestyle store. Includes N8N integrations for queries and chatbot, product browsing, search & filters, cart UI, and responsive design.

Environment variables (see `.env.example`):

- `VITE_N8N_QUERY_WEBHOOK_URL` — webhook for query form
- `VITE_N8N_CHATBOT_WEBHOOK_URL` — webhook for chatbot

Local development:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Render deployment:

1. Create a static site on Render, connect to repo.
2. Set `Build Command` to `npm run build` and `Publish` directory to `dist`.
3. Add environment variables from `.env.example` in Render settings.

Notes:

- The N8N webhook URLs must be provided in environment variables. When missing, the UI surfaces clear error messages.
- This project uses Tailwind CSS and Framer Motion for subtle animations.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
