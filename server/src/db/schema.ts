import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// Leads table
export const leads = sqliteTable('leads', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  referredBy: text('referred_by'), // lead_id of referrer
  referralCode: text('referral_code').unique(),
  status: text('status').default('new'), // new, contacted, interested, registered, enrolled
  source: text('source'), // organic, facebook, referral
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

// Email queue for automated sequences
export const emailQueue = sqliteTable('email_queue', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  leadId: integer('lead_id').references(() => leads.id),
  type: text('type').notNull(), // welcome, followup_1, followup_3, followup_7, event_reminder
  scheduledFor: text('scheduled_for').notNull(),
  sentAt: text('sent_at'),
  status: text('status').default('pending'), // pending, sent, failed
});

// Share clicks tracking
export const shareClicks = sqliteTable('share_clicks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  leadId: integer('lead_id').references(() => leads.id),
  clickedAt: text('clicked_at').default(sql`CURRENT_TIMESTAMP`),
});