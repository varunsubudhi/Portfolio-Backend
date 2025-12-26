# GitHub Setup Instructions

## Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `webflow-ai-backend` (or your preferred name)
3. Description: "Vercel backend for Webflow AI chat integration"
4. Choose **Public** or **Private**
5. **DO NOT** check "Initialize with README" (we already have files)
6. Click **"Create repository"**

## Step 2: Push Your Code

After creating the repo, run these commands in your terminal:

```bash
# Navigate to your project (if not already there)
cd "C:\Users\91814\Documents\Backend Portfolio"

# Add GitHub remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Alternative: Using GitHub CLI (if installed)

```bash
gh repo create webflow-ai-backend --public --source=. --remote=origin --push
```

## What Gets Pushed

✅ All your code files
✅ README.md
✅ Configuration files
❌ .env files (protected by .gitignore)
❌ node_modules (protected by .gitignore)

## After Pushing

1. Your code will be on GitHub
2. You can connect it to Vercel for automatic deployments
3. Vercel can auto-deploy when you push to GitHub

## Next: Connect to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect the settings
5. Add `OPENAI_API_KEY` in Environment Variables
6. Deploy!

