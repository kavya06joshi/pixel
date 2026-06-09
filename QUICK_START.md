# 🚀 QUICK START - Deploy in 5 Minutes

## Step 1: Update Node.js (2 minutes)
https://nodejs.org/ → Download LTS → Install → Restart terminal

Verify: `node --version` (should be 20.19+ or 22.x)

## Step 2: Build the Project (2 minutes)
```bash
cd "d:\pixel play\lovable version 1\playpixels-main"
npm install --legacy-peer-deps
npm run build
```

## Step 3: Test Locally (1 minute)
```bash
npm run preview
```
Open Chrome → http://localhost:4173

## ✅ What to Check in Chrome

1. **All pages load**
   - Click through all nav links
   - Check mobile responsive (F12 → Device toolbar)

2. **No errors** (F12 → Console tab)
   - Should be empty or only show warnings

3. **Images load**
   - F12 → Network tab
   - All images should have status 200

4. **Dark mode works**
   - Click sun/moon icon in top right

5. **Lighthouse score** (F12 → Lighthouse)
   - Should be 90+ across the board

## 🌐 Deploy to Vercel (Recommended)

**Easiest option - takes 2 minutes:**

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repo
5. Click "Deploy"
6. Done! Your site is live

**Alternative platforms:**
- Netlify: https://netlify.com
- Cloudflare Pages: https://pages.cloudflare.com

## 📞 Customer Ready?

Your site has everything optimized for Chrome:
- ✅ Responsive design
- ✅ Fast load times
- ✅ SEO ready
- ✅ Error handling
- ✅ Dark mode
- ✅ Touch-friendly

You're ready to share the URL with your first customer!

---

## 🆘 Troubleshooting

**Q: Build still fails?**
A: Make sure `node --version` shows 20.19 or higher

**Q: Site looks broken on mobile?**
A: It uses responsive design - should work. F12 → Device toolbar to test

**Q: What if something breaks after deploy?**
A: You can rollback instantly on Vercel/Netlify. No worries!

**Q: How to use your domain name?**
A: In Vercel/Netlify, add custom domain in project settings

---

Good luck! 🎉
