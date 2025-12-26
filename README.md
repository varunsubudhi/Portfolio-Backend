# Webflow AI Chat Integration (Starter Plan Compatible)

A secure AI chat integration for Webflow Starter plan using Vercel as a free backend.

## 🎯 What This Does

- ✅ Works on **Webflow Starter (free plan)**
- ✅ Securely stores OpenAI API key (never exposed to frontend)
- ✅ AI assistant that answers questions about Varun
- ✅ Typing animation for responses
- ✅ Error handling and loading states
- ✅ Optional fallback buttons

## 🚀 Quick Setup

### Step 1: Deploy to Vercel

1. **Sign up for Vercel** (free): https://vercel.com
   - Sign in with GitHub

2. **Install Vercel CLI** (optional, for local testing):
   ```bash
   npm install -g vercel
   ```

3. **Deploy your project**:
   ```bash
   # In this directory
   vercel
   ```
   
   Or **drag & drop** this folder to Vercel dashboard

4. **Add Environment Variable**:
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `OPENAI_API_KEY` = `sk-your-actual-key-here`
   - Get your key from: https://platform.openai.com/api-keys

### Step 2: Update Webflow Code

1. **Copy your Vercel URL** (e.g., `https://your-project.vercel.app`)

2. **In Webflow**:
   - Go to Project Settings → Custom Code → Footer Code
   - Open `webflow-ai-integration.js` from this repo
   - Replace `YOUR_VERCEL_URL` with your actual Vercel URL
   - Paste the entire script into Footer Code

### Step 3: Add HTML Elements in Webflow

Create these elements in your Webflow page:

**Required Elements:**
- Input field with ID: `ai-input`
- Button with ID: `ai-submit`
- Text/Div element with ID: `ai-response` (where answers appear)

**Optional Fallback Buttons:**
- Button with ID: `ai-btn-me` → "Tell me about Varun"
- Button with ID: `ai-btn-projects` → "What projects has Varun worked on?"
- Button with ID: `ai-btn-skills` → "What are Varun's skills?"

### Step 4: Test It!

1. Publish your Webflow site
2. Type a question in the input field
3. Click submit or press Enter
4. Watch the AI response appear with typing animation!

## 📁 File Structure

```
.
├── api/
│   └── ask.js              # Vercel API route (backend)
├── webflow-ai-integration.js # Frontend script for Webflow
├── package.json            # Dependencies
├── vercel.json            # Vercel configuration
├── .env.example          # Environment variable template
└── README.md             # This file
```

## 🔧 Customization

### Change AI Personality

Edit `api/ask.js` → `systemPrompt` variable:

```javascript
const systemPrompt = `Your custom instructions here...`;
```

### Adjust Typing Speed

Edit `webflow-ai-integration.js` → `config.typingSpeed`:

```javascript
const config = {
  typingSpeed: 30, // Lower = faster typing
};
```

### Change Model

Edit `api/ask.js` → `model` parameter:

```javascript
model: "gpt-4o-mini", // or "gpt-4", "gpt-3.5-turbo", etc.
```

## 🛡️ Security Notes

- ✅ API key is **never exposed** to frontend
- ✅ All requests go through Vercel backend
- ✅ CORS is configured for Webflow
- ✅ Input validation and error handling included

## 🐛 Troubleshooting

**"Required elements not found"**
- Make sure your HTML elements have the correct IDs: `ai-input`, `ai-submit`, `ai-response`

**"Failed to get AI response"**
- Check that `OPENAI_API_KEY` is set in Vercel environment variables
- Verify your Vercel URL is correct in the frontend script
- Check Vercel function logs for errors

**CORS errors**
- Make sure `vercel.json` is deployed with your project
- Verify the API URL in your frontend script matches your Vercel deployment

## 💰 Costs

- **Vercel**: Free (Hobby plan)
- **OpenAI**: Pay-as-you-go (~$0.15 per 1M tokens for gpt-4o-mini)
- **Webflow**: Free (Starter plan)

For a portfolio site, expect **<$1/month** in OpenAI costs.

## 📝 License

MIT

---

**Need help?** Check Vercel logs or OpenAI dashboard for detailed error messages.

