#!/bin/bash

echo "🚀 Year in Pixel - Deployment Helper"
echo "===================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

echo ""
echo "📝 Creating initial commit..."
git add .
git commit -m "Initial commit - Year in Pixel plank tracker" 2>/dev/null || echo "ℹ️  Nothing to commit or already committed"

echo ""
echo "🔗 Next steps:"
echo ""
echo "1. Create a GitHub repository:"
echo "   - Go to https://github.com/new"
echo "   - Name: year-in-pixel"
echo "   - Keep it public or private"
echo ""
echo "2. Push your code:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/year-in-pixel.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Deploy Backend to Railway:"
echo "   - Go to https://railway.app/new"
echo "   - Deploy from GitHub repo"
echo "   - Root: backend/"
echo "   - Set environment variables:"
echo "     • JWT_SECRET=your-secure-secret"
echo "     • NODE_ENV=production"
echo "   - Add custom domain: api.year.thibault-nguyen.dev"
echo ""
echo "4. Deploy Frontend to Vercel:"
echo "   - Go to https://vercel.com/new"
echo "   - Import your GitHub repo"
echo "   - Root: frontend/"
echo "   - Set environment variable:"
echo "     • VITE_API_URL=https://api.year.thibault-nguyen.dev/api"
echo "   - Add custom domain: year.thibault-nguyen.dev"
echo ""
echo "5. Configure DNS:"
echo "   On your DNS provider (thibault-nguyen.dev):"
echo "   • CNAME: year → cname.vercel-dns.com"
echo "   • CNAME: api.year → <railway-domain>.railway.app"
echo ""
echo "📖 Full guide available in DEPLOYMENT.md"
