# Naksha Navigators

Landing page built with React, Vite, TypeScript and Tailwind CSS.

```sh
npm install
npm run dev
```

- Text, contact details and services: `src/content.ts`
- Colours and fonts: `src/index.css`

## Forms

Set `VITE_API_URL` in `.env.local` (for example `https://example.com/api`) and the forms
post JSON to `/quotes` and `/contacts` under it. Without it, they open the visitor's email app
with the details filled in.
