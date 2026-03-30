import { Router } from 'express';
import { db } from '../db/index.js';
import { leads, shareClicks } from '../db/schema.js';
import { eq, sql, desc } from 'drizzle-orm';

const router = Router();

// Get referral stats / leaderboard
router.get('/stats', async (req, res) => {
  try {
    // Get all leads with their referral counts
    const allLeads = await db.select().from(leads);
    
    // For each lead, count how many people they referred
    const stats = await Promise.all(
      allLeads.map(async (lead) => {
        const referredLeads = await db.select().from(leads)
          .where(eq(leads.referredBy, lead.referralCode));
        
        return {
          ...lead,
          referralCount: referredLeads.length,
          referredLeads,
        };
      })
    );

    // Sort by referral count descending
    const leaderboard = stats
      .filter(s => s.referralCount > 0)
      .sort((a, b) => b.referralCount - a.referralCount);

    res.json({ leaderboard, totalReferrals: stats.reduce((sum, s) => sum + s.referralCount, 0) });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track a share click
router.post('/count', async (req, res) => {
  try {
    const { referralCode } = req.body;
    
    const [lead] = await db.select().from(leads)
      .where(eq(leads.referralCode, referralCode));
    
    if (!lead) {
      return res.status(404).json({ error: 'Referral code not found' });
    }

    await db.insert(shareClicks).values({
      leadId: lead.id,
    });

    res.json({ success: true, clickCount: lead.referralCode });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;