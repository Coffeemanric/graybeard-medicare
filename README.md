# Lead Generation System - Deployment Guide

## Quick Deploy (Render.com)

### 1. Push to GitHub
```bash
cd /root/.openclaw/workspace/lead-gen-system
git init
git add .
git commit -m "Initial commit"
# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/lead-gen-system.git
git push -u origin main
```

### 2. Deploy Server on Render
1. Go to [render.com](https://render.com) → Create Web Service
2. Connect your GitHub repo
3. Settings:
   - Build Command: `npm install`
   - Start Command: `npx tsx src/index.ts`
   - Environment: Node

### 3. Deploy Client on Vercel/Netlify
1. Push client folder separately or use monorepo
2. Connect to Vercel
3. Set environment:
   - Vite dev command: `npm run dev`
   - Output directory: `dist`

## Alternative: VPS Deployment

### DigitalOcean/Render (Docker)
```bash
# Clone on server
git clone https://github.com/YOUR_USERNAME/lead-gen-system.git
cd lead-gen-system

# Run with docker-compose
docker-compose up -d
```

## Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| DATABASE_URL | SQLite file | leadgen.db |

## Telegram Bot Setup
1. Message @BotFather on Telegram
2. Create new bot → get token
3. Add to OpenClaw config:
```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "botToken": "YOUR_BOT_TOKEN",
      "dmPolicy": "open"
    }
  }
}
```

## Cron Jobs (Pre-configured)
- `weekly-opportunity-meeting` - Tuesdays 6:30 PM CT
- `weekly-training-session` - Thursdays 6:30 PM CT

## Local Development
```bash
# Server
cd server && npm install && npx tsx src/index.ts

# Client
cd client && npm install && npm run dev
```