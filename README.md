# Graybeard Insurance - Medicare Lead Generation System

White-labeled lead capture system for Medicare leads.

## Quick Deploy (Render.com)

### 1. Push to GitHub
```bash
cd /home/openclaw/.openclaw/workspace/graybeard-medicare
git init
git add .
git commit -m "Initial commit - Graybeard Medicare"
# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/graybeard-medicare.git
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

## Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| DATABASE_URL | SQLite file | graybeard.db |

## Lead Fields (Medicare-Specific)
- Name, Email, Phone
- Date of Birth (for eligibility)
- ZIP Code (state-specific plans)
- Medicare Claim Number
- Current Insurance Status
- Enrollment Status (turning 65, already enrolled, etc.)
- Health Needs (free text)

## Pipeline Stages
| Stage | Description |
|-------|-------------|
| NEW | Lead captured |
| CONTACTED | Initial outreach done |
| INTERESTED | Wants to discuss options |
| QUALIFIED | Confirmed eligibility |
| QUOTE_SENT | Options presented |
| ENROLLED | Successfully enrolled |
| LOST | Not interested |

## Automated Sequences
- **Welcome** - Immediate confirmation
- **Medicare Intro** - Day 1 - Educational content
- **Follow-up 3** - Day 3 - Address objections
- **Follow-up 7** - Day 7 - Final call to action

## Telegram Notifications
1. Message @BotFather on Telegram
2. Create new bot → get token
3. Add to OpenClaw config for lead alerts

## Cron Jobs
- `daily-lead-review` - Daily at 9 AM
- `weekly-enrollment-webinar` - Thursdays 2 PM

## Local Development
```bash
# Server
cd server && npm install && npx tsx src/index.ts

# Client
cd client && npm install && npm run dev
```