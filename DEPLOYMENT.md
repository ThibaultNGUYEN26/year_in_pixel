# Deployment Guide

## 🚀 Deploying to Vercel (Frontend)

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from the root directory:
```bash
vercel --prod
```

4. Set custom domain:
   - Go to your project settings on vercel.com
   - Add domain: `year.thibault-nguyen.dev`

### Option 2: Using GitHub + Vercel Dashboard

1. Push code to GitHub repository

2. Go to [vercel.com](https://vercel.com) and import your repository

3. Configure build settings:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. Add Environment Variable:
   - `VITE_API_URL` = `https://api.year.thibault-nguyen.dev/api`

5. Add custom domain: `year.thibault-nguyen.dev`

---

## 🚂 Deploying to Railway (Backend)

### Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app) and login

2. Click "New Project" → "Deploy from GitHub repo"

3. Select your repository

4. Configure:
   - **Root Directory**: `backend`
   - **Start Command**: `node server.js`

### Step 2: Set Environment Variables

Add these in Railway dashboard:
- `JWT_SECRET` = `your-super-secure-random-string-here`
- `NODE_ENV` = `production`
- `PORT` = `3001` (Railway auto-assigns, but you can set this)

### Step 3: Configure Custom Domain

1. Go to your Railway project settings
2. Add custom domain: `api.year.thibault-nguyen.dev`
3. Railway will provide CNAME records
4. Add the CNAME to your DNS provider:
   - Type: `CNAME`
   - Name: `api.year`
   - Value: `<your-railway-domain>.railway.app`

---

## 🔧 DNS Configuration

On your DNS provider (where thibault-nguyen.dev is registered):

### For Vercel (Frontend):
```
Type: CNAME
Name: year
Value: cname.vercel-dns.com
```

### For Railway (Backend):
```
Type: CNAME
Name: api.year
Value: <your-railway-domain>.railway.app
```

---

## ⚠️ Important: Database Consideration

Railway doesn't persist SQLite files between deployments. You have two options:

### Option 1: Keep SQLite (Simple, but data resets on redeploy)
✅ Already configured
❌ Data lost on each deployment

### Option 2: Use PostgreSQL (Recommended for production)
1. Add PostgreSQL database in Railway dashboard
2. Railway auto-provides `DATABASE_URL`
3. Update backend code to use PostgreSQL instead of SQLite

Need help switching to PostgreSQL? Let me know!

---

## 📝 Quick Deployment Checklist

- [ ] Push code to GitHub
- [ ] Deploy backend to Railway
- [ ] Set Railway environment variables
- [ ] Configure Railway custom domain
- [ ] Deploy frontend to Vercel  
- [ ] Set Vercel environment variable (VITE_API_URL)
- [ ] Configure Vercel custom domain
- [ ] Update DNS records
- [ ] Test the deployed application

---

## 🧪 Testing After Deployment

1. Visit `https://year.thibault-nguyen.dev`
2. Register a new account
3. Login and test plank tracking
4. Check that data persists after logout/login
