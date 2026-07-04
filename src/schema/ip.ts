import { pgEnum, pgTable, uuid, varchar, text, timestamp, pgSchema } from 'drizzle-orm/pg-core';

export const ipStatusEnum = pgEnum('ip_status', ['ASSIGNED', 'UNASSIGNED']);

export const ipAddressesTable = pgTable('ip_addresses', {
  id: uuid('id').primaryKey().defaultRandom(),
  ipAddress: varchar('ip_address', { length: 45 }).notNull().unique(),
  status: ipStatusEnum('status').notNull().default('UNASSIGNED'),
  ownerName: varchar('owner_name', { length: 255 }),
  synNumber: varchar('syn_number', { length: 255 }),
  notes: text('notes'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export type InsertIpAddress = typeof ipAddressesTable.$inferInsert;
export type SelectIpAddress = typeof ipAddressesTable.$inferSelect;
