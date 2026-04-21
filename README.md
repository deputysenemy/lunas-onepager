# Lunas Onepager Generator

A simple web app that generates company sales onepagers for the Lunas sales team. No API key needed for users — the key lives securely on the server.

## Deploy to Vercel (free, 5 minutes)

### Step 1 — Upload to GitHub
1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **New repository** → name it `lunas-onepager` → click **Create repository**
3. Upload these files by dragging them into the GitHub interface:
   - `api/generate.js`
   - `public/index.html`
   - `vercel.json`

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **Add New Project** → select your `lunas-onepager` repository → click **Deploy**

### Step 3 — Add your API key
1. In Vercel, go to your project → **Settings** → **Environment Variables**
2. Add a new variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your Anthropic API key (get one at console.anthropic.com)
3. Click **Save** then go to **Deployments** and click **Redeploy**

### Done!
Vercel gives you a free public URL like `https://lunas-onepager.vercel.app` — share it with anyone.

## Cost
Each onepager generation costs roughly $0.02–0.05 in API credits. A free Anthropic account comes with $5 of credits to start.

## Files
```
lunas-app/
├── api/
│   └── generate.js      ← serverless function (holds API key securely)
├── public/
│   └── index.html       ← the frontend anyone sees
└── vercel.json          ← routing config
```
