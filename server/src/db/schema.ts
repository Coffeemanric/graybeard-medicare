import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// Leads table - Medicare specific
export const leads = sqliteTable('leads', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  dob: text('dob'), // Date of birth
  zipCode: text('zip_code'), // ZIP code for state-specific plans
  medicareClaimNumber: text('medicare_claim_number'),
  currentInsurance: text('current_insurance'),
  enrollmentStatus: text('enrollment_status').default('not_enrolled'), // not_enrolled, turning_65, already_enrolled, medicare_advantage, supplement
  healthNeeds: text('health_needs'),
  referredBy: text('referred_by'), // lead_id of referrer
  referralCode: text('referral_code').unique(),
  status: text('status').default('new'), // new, contacted, interested, qualified, quote_sent, enrolled, lost
  source: text('source'), // organic, facebook, referral
  notes: text('notes'), // Internal notes
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

// Email queue for automated sequences
export const emailQueue = sqliteTable('email_queue', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  leadId: integer('lead_id').references(() => leads.id),
  type: text('type').notNull(), // welcome, medicare_intro, followup_1, followup_3, followup_7, event_reminder, enrollment_deadline
  scheduledFor: text('scheduled_for').notNull(),
  sentAt: text('sent_at'),
  status: text('status').default('pending'), // pending, sent, failed
});

// Call log for tracking outreach
export const callLog = sqliteTable('call_log', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  leadId: integer('lead_id').references(() => leads.id),
  type: text('type').notNull(), // initial, followup, qualification, quote
  outcome: text('outcome'), // no_answer, left_voicemail, interested, not_interested, callback_requested
  notes: text('notes'),
  calledAt: text('called_at').default(sql`CURRENT_TIMESTAMP'),
});

// Share clicks tracking
export const shareClicks = sqliteTable('share_clicks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  leadId: integer('lead_id').references(() => leads.id),
  clickedAt: text('clicked_at').default(sql`CURRENT_TIMESTAMP`),
});