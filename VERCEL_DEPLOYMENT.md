# Deploying to Vercel

## Option 1: Deploy from GitHub

1. Push this project to a GitHub repository.
2. Go to Vercel and choose **Add New Project**.
3. Import the GitHub repository.
4. Use these settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Click **Deploy**.

## Option 2: Deploy with Vercel CLI

Install the Vercel CLI:

```bash
npm install -g vercel
```

From the project folder, run:

```bash
vercel
```

For production deployment:

```bash
vercel --prod
```

## After deployment

Update these files with the live site URL:

- `index.html` Open Graph URL fields, if you add a custom domain
- `public/sitemap.xml`
- `public/robots.txt`

Also add your live portfolio URL to LinkedIn, GitHub profile README, and resume header if appropriate.
