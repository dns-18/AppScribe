# Contributing to AppScribe

Thanks for your interest in AppScribe, a React + Vite blog and publishing app with an Appwrite backend. This guide covers local setup, the checks to run before opening a pull request, and how to report bugs.

## Local setup

```bash
git clone https://github.com/dns-18/AppScribe.git
cd AppScribe
npm install
cp .env.example .env
npm run dev
```

Fill in the Appwrite values in `.env` (`VITE_APPWRITE_URL`, `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID`, `VITE_APPWRITE_COLLECTION_ID`, `VITE_APPWRITE_BUCKET_ID`) using your own Appwrite project.

> Never commit a real `.env` file or any API keys, tokens, or passwords. The TinyMCE editor is self-hosted, so no TinyMCE cloud API key is needed.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the app for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |

## Before opening a pull request

1. Run `npm run lint` and `npm run build` and make sure both pass.
2. Keep each pull request to one coherent change.
3. Name branches by type, for example `feat/post-search`, `fix/login-redirect`, or `docs/readme-routes`.
4. Match the existing code style: functional components, Tailwind utility classes, and the shared components in `src/components/ui`.
5. For UI changes, include a screenshot of the result in the pull request.
6. Write the pull request description in your own words: what changed, why, and how you verified it.

## Reporting a bug

Please include:

- What you expected to happen
- What actually happened
- Steps to reproduce, including the route (for example `/all-posts`) and your browser
- A screenshot if the problem is visual

Never paste passwords, tokens, or the contents of your `.env` file into an issue or pull request.
