# Quick Deployment Reference

## 🌐 Your Domains
- **Frontend**: https://year.thibault-nguyen.dev
- **Backend API**: https://api.year.thibault-nguyen.dev

---

## ✅ Vercel Setup (Frontend)

### Environment Variable
```
VITE_API_URL=https://api.year.thibault-nguyen.dev/api
```

### Build Settings
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Custom Domain
- Add domain: `year.thibault-nguyen.dev`
- DNS: `CNAME year → cname.vercel-dns.com`

---

## ✅ Railway Setup (Backend)

### Environment Variables
```
JWT_SECRET=<generate-secure-random-string>
NODE_ENV=production
PORT=3001
```

Generate JWT_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Build Settings
- Root Directory: `backend`
- Start Command: `node server.js`
- Build Command: `npm install`

### Custom Domain
- Add domain: `api.year.thibault-nguyen.dev`
- DNS: `CNAME api.year → <your-project>.railway.app`

---

## 📋 Deployment Checklist

### 1. Prepare Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/year-in-pixel.git
git push -u origin main
```

### 2. Deploy Backend (Railway)
- [ ] Create new project from GitHub
- [ ] Set root directory to `backend`
- [ ] Add environment variables (JWT_SECRET, NODE_ENV)
- [ ] Add custom domain `api.year.thibault-nguyen.dev`
- [ ] Note the Railway domain for DNS

### 3. Deploy Frontend (Vercel)
- [ ] Import GitHub repository
- [ ] Set root directory to `frontend`
- [ ] Add environment variable VITE_API_URL
- [ ] Add custom domain `year.thibault-nguyen.dev`

### 4. Configure DNS (at your registrar)
- [ ] Add CNAME: `year` → `cname.vercel-dns.com`
- [ ] Add CNAME: `api.year` → `<railway-domain>.railway.app`
- [ ] Wait for DNS propagation (5-30 minutes)

### 5. Test Deployment
- [ ] Visit https://year.thibault-nguyen.dev
- [ ] Register a test account
- [ ] Login successfully
- [ ] Mark a plank day as complete
- [ ] Logout and login again to verify persistence

---

## 🔧 Troubleshooting

### CORS Errors
- Verify `VITE_API_URL` is set correctly in Vercel
- Check backend CORS configuration includes your domain
- Ensure using https:// (not http://)

### API Connection Failed
- Verify backend is deployed and running on Railway
- Check Railway logs for errors
- Confirm DNS for api.year.thibault-nguyen.dev is correct

### Build Errors on Vercel
- Check root directory is set to `frontend`
- Verify all dependencies in package.json
- Check build logs for specific errors

### Database Issues (SQLite on Railway)
⚠️ SQLite doesn't persist on Railway deployments
- Data will reset when Railway redeploys
- Consider upgrading to PostgreSQL for production

Want PostgreSQL setup? Let me know!
