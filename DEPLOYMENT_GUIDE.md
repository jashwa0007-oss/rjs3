# BharatTrade - Deployment Guide

## 🚀 Quick Start Deployment

### Development Mode
```bash
npm run dev
# Access at http://localhost:5173
```

### Production Build
```bash
npm run build
npm run preview
# Builds optimized dist/ folder
```

---

## ☁️ Platform-Specific Deployment

### 1. **Vercel** (Recommended - Zero Config)

#### Method A: Git Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Deploy (automatic)

#### Method B: CLI
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts
```

**Environment Variables:**
```bash
vercel env add API_URL
vercel env add PUBLIC_KEY
vercel deploy --prod
```

---

### 2. **Netlify**

#### Method A: Git Integration
1. Connect GitHub repository
2. Set Build Command: `npm run build`
3. Set Publish Directory: `dist`
4. Deploy

#### Method B: CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

**netlify.toml Configuration:**
```toml
[build]
command = "npm run build"
publish = "dist"

[build.environment]
NODE_VERSION = "18"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

---

### 3. **AWS Amplify**

```bash
npm install -g @aws-amplify/cli
amplify configure

# Create amplify app
amplify init

# Deploy
amplify publish

# Or use Git integration in AWS Amplify console
```

---

### 4. **Docker Deployment**

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### .dockerignore
```
node_modules
.git
.gitignore
README.md
dist
.env
.DS_Store
```

#### Build & Run
```bash
docker build -t bharattrade:latest .
docker run -p 3000:3000 bharattrade:latest
```

#### Docker Compose
```yaml
version: '3.8'
services:
  bharattrade:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - REACT_APP_API_URL=https://api.bharattrade.com
```

---

### 5. **GitHub Pages**

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/bharattrade/', // your repo name
})
```

2. Add deployment script to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Install and deploy:
```bash
npm install -D gh-pages
npm run deploy
```

---

### 6. **DigitalOcean App Platform**

1. Create `app.yaml`:
```yaml
name: bharattrade
services:
- name: bharattrade
  github:
    repo: your-username/rjs3
    branch: main
  build_command: npm install && npm run build
  source_dir: dist
  http_port: 80
```

2. Deploy via DigitalOcean Console or CLI

---

### 7. **Self-Hosted (VPS/Linux Server)**

#### Setup on Ubuntu 22.04

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone and setup
git clone <your-repo>
cd bharattrade
npm install
npm run build

# Start with PM2
pm2 start "npm run preview" --name "bharattrade"
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt install -y nginx
```

**Nginx Configuration** (`/etc/nginx/sites-available/bharattrade`):
```nginx
server {
    listen 80;
    server_name bharattrade.com www.bharattrade.com;

    location / {
        proxy_pass http://localhost:5173;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and test:
```bash
sudo nginx -t
sudo systemctl enable nginx
sudo systemctl restart nginx
```

---

### 8. **CloudFlare Pages**

1. Connect Git repository
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Deploy (automatic)

---

## 🔐 Environment Variables Configuration

### Create `.env.local`
```env
VITE_API_URL=https://api.bharattrade.com
VITE_PUBLIC_KEY=your_public_key
VITE_APP_VERSION=1.0.0
```

### Access in Code
```typescript
const apiUrl = import.meta.env.VITE_API_URL
const publicKey = import.meta.env.VITE_PUBLIC_KEY
```

---

## 📊 Pre-Deployment Checklist

### Performance
- [ ] Run `npm run build` successfully
- [ ] Bundle size < 300KB (gzip)
- [ ] Lighthouse score > 90
- [ ] Page load time < 2s

### Functionality
- [ ] Test all pages work
- [ ] Test on mobile devices
- [ ] Test navigation
- [ ] Test responsive design

### Security
- [ ] No console errors/warnings
- [ ] No sensitive data in code
- [ ] HTTPS enabled
- [ ] CSP headers configured
- [ ] CORS properly setup

### SEO (if needed)
- [ ] Meta tags configured
- [ ] Open Graph tags added
- [ ] Sitemap.xml created
- [ ] robots.txt configured

---

## 🔄 Continuous Integration/Deployment (CI/CD)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy
        run: |
          npm install -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - build
  - deploy

build:
  stage: build
  image: node:18
  script:
    - npm install
    - npm run build
  artifacts:
    paths:
      - dist/

deploy:
  stage: deploy
  image: alpine:latest
  script:
    - apk add --no-cache curl
    - curl -X POST $DEPLOY_WEBHOOK
  only:
    - main
```

---

## 🆘 Troubleshooting Deployment

### Issue: Blank Page
**Solution:** Check browser console, ensure all routes are correct, verify build output

### Issue: Assets Not Loading
**Solution:** Check base path in vite.config.ts, verify asset URLs

### Issue: API Not Responding
**Solution:** Check CORS headers, verify API URL in environment variables

### Issue: Performance Issues
**Solution:** 
- Enable compression (gzip/brotli)
- Use CDN for static assets
- Implement code splitting
- Cache busting for updates

---

## 📈 Monitoring & Analytics

### Setup Sentry (Error Tracking)
```bash
npm install @sentry/react @sentry/tracing
```

```typescript
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
  tracesSampleRate: 1.0,
})
```

### Setup Google Analytics
```typescript
import { useEffect } from 'react'

useEffect(() => {
  window.gtag?.('config', 'GA_MEASUREMENT_ID', {
    page_path: window.location.pathname
  })
}, [])
```

---

## 💰 Cost Comparison

| Platform | Free Tier | Paid Tier | Best For |
|----------|-----------|-----------|----------|
| **Vercel** | 100GB/mo | $20/mo | Production |
| **Netlify** | 100GB/mo | $19/mo | Full-stack |
| **GitHub Pages** | Unlimited | Free | Open source |
| **Cloudflare Pages** | Unlimited | Free | Performance |
| **DigitalOcean** | - | $5/mo+ | Control |

---

## 🔄 Post-Deployment

1. **Verify Deployment**
   - [ ] Check website loads
   - [ ] Test all features
   - [ ] Check metrics/analytics

2. **Set Up Monitoring**
   - [ ] Error tracking (Sentry)
   - [ ] Performance monitoring (New Relic)
   - [ ] Analytics (Google Analytics)

3. **Setup Backups**
   - [ ] Database backups (if applicable)
   - [ ] Code backups
   - [ ] Configuration backups

4. **Documentation**
   - [ ] Update README with live URL
   - [ ] Document deployment process
   - [ ] Create runbooks for operations

---

## 🎯 Production Best Practices

- ✅ Use production-grade database
- ✅ Implement rate limiting
- ✅ Setup CDN for assets
- ✅ Configure firewall rules
- ✅ Enable HTTPS/SSL
- ✅ Implement logging
- ✅ Setup alerts and monitoring
- ✅ Regular security audits
- ✅ Automated backups
- ✅ Disaster recovery plan

---

## 🍃 MongoDB & Backend Deployment

### 1. MongoDB Atlas (Database)
- Ensure you have a cluster running on MongoDB Atlas.
- Get your connection string (see `MONGODB_SETUP.md` in artifacts).

### 2. Backend Deployment (e.g., Render / Fly.io / Heroku)
1. **Prepare `server/package.json`**:
   - Ensure you have a `"start": "node index.js"` script.
2. **Set Environment Variables**:
   - `MONGODB_URI`: Your Atlas connection string.
   - `PORT`: Usually provided by the platform (default 5000).
3. **Deployment**:
   - Connect your repo, set the root directory to `server` (or use a mono-repo config).

### 3. Frontend Environment Variable
- In your frontend deployment platform (Vercel/Netlify), set `VITE_API_URL` to your deployed backend URL (e.g., `https://bharattrade-api.onrender.com/api`).

---

**Ready to deploy?** Choose your platform and follow the instructions above! 🚀
