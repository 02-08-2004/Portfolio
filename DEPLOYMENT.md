# Deployment Guide — Makka Sowjanya Portfolio

This portfolio is a static **React + Vite + Tailwind CSS + Framer Motion** application. Both **Vercel** and **Netlify** work out of the box with zero path changes.

## 1. Pre-Deployment Verification

```powershell
npm install
npm run build
npm run preview
```

## 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import `02-08-2004/Portfolio`.
3. Confirm the build settings (auto-detected for Vite):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

## 3. Deploy on Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and click **Add new site → Import an existing project → GitHub**.
2. Select `02-08-2004/Portfolio` (`netlify.toml` is already configured with `npm run build` and publish directory `dist`).
3. Click **Deploy site**.

## 4. Updating Your Live Site

```powershell
npm run build
git add .
git commit -m "Update portfolio"
git push
```
