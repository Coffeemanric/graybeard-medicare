import { Router } from 'express';
import { nanoid } from 'nanoid';
import { db } from '../db/index.js';
import { leads, emailQueue } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';

const router = Router();

// Generate unique referral code
const generateRefCode = () => nanoid(8);

// Create new lead - Medicare specific
router.post('/', async (req, res) => {
  try {
    const { 
      name, email, phone, 
      dob, zipCode, medicareClaimNumber,
      currentInsurance, enrollmentStatus, healthNeeds,
      source, referredBy 
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email required' });
    }

    const referralCode = generateRefCode();

    // Insert lead
    const result = await db.insert(leads).values({
      name,
      email,
      phone,
      dob,
      zipCode,
      medicareClaimNumber,
      currentInsurance,
      enrollmentStatus: enrollmentStatus || 'not_enrolled',
      healthNeeds,
      source: source || 'organic',
      referredBy: referredBy || null,
      referralCode,
      status: 'new',
    }).returning();

    const lead = result[0];

    // Queue welcome email (immediate) - Medicare themed
    const now = new Date();
    await db.insert(emailQueue).values({
      leadId: lead.id,
      type: 'welcome',
      scheduledFor: now.toISOString(),
      status: 'pending',
    });

    // Queue Medicare-specific follow-up emails
    const day1 = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const day3 = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
    const day7 = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    await db.insert(emailQueue).values([
      { leadId: lead.id, type: 'medicare_intro', scheduledFor: day1.toISOString(), status: 'pending' },
      { leadId: lead.id, type: 'followup_3', scheduledFor: day3.toISOString(), status: 'pending' },
      { leadId: lead.id, type: 'followup_7', scheduledFor: day7.toISOString(), status: 'pending' },
    ]);

    res.json({ success: true, lead, referralCode });
  } catch (err: any) {
    console.error('Error creating lead:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get all leads (admin)
router.get('/', async (req, res) => {
  try {
    const allLeads = await db.select().from(leads).orderBy(desc(leads.createdAt));
    res.json(allLeads);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get lead by referral code
router.get('/ref/:code', async (req, res) => {
  try {
    const [lead] = await db.select().from(leads).where(eq(leads.referralCode, req.params.code));
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(lead);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update lead status
router.patch('/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;
    const [updated] = await db.update(leads)
      .set({ status, notes, updatedAt: new Date().toISOString() })
      .where(eq(leads.id, parseInt(req.params.id)))
      .returning();
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get lead by ID
router.get('/:id', async (req, res) => {
  try {
    const [lead] = await db.select().from(leads).where(eq(leads.id, parseInt(req.params.id)));
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(lead);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;