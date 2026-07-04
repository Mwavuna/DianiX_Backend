import { eq, ilike, or, sql } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { ipAddressesTable } from '../../schema/ip.js';
import type { CreateIpAddressInput, UpdateIpAddressInput, IpStatus } from './types.js';

export class IpRepository {
  async findAll(): Promise<typeof ipAddressesTable.$inferSelect[]> {
    return db.select().from(ipAddressesTable).orderBy(ipAddressesTable.createdAt); 
  }

  async findById(id: string): Promise<typeof ipAddressesTable.$inferSelect | undefined> {
    const rows = await db.select().from(ipAddressesTable).where(eq(ipAddressesTable.id, id)).limit(1);
    return rows[0];
  }

  async findByIpAddress(ipAddress: string): Promise<typeof ipAddressesTable.$inferSelect | undefined> {
    const rows = await db.select().from(ipAddressesTable).where(eq(ipAddressesTable.ipAddress, ipAddress)).limit(1);
    return rows[0];
  }

  async findByStatus(status: IpStatus): Promise<typeof ipAddressesTable.$inferSelect[]> {
    return db.select().from(ipAddressesTable).where(eq(ipAddressesTable.status, status)).orderBy(ipAddressesTable.createdAt);
  }

  async search(query: string): Promise<typeof ipAddressesTable.$inferSelect[]> {
    return db
      .select()
      .from(ipAddressesTable)
      .where(
        or(
          ilike(ipAddressesTable.ipAddress, `%${query}%`),
          ilike(ipAddressesTable.ownerName, `%${query}%`),
          ilike(ipAddressesTable.synNumber, `%${query}%`),
        ),
      )
      .orderBy(ipAddressesTable.createdAt);
  }

  async create(input: CreateIpAddressInput): Promise<typeof ipAddressesTable.$inferSelect> {
    const [row] = await db.insert(ipAddressesTable).values({
      ipAddress: input.ipAddress,
      status: input.status ?? 'UNASSIGNED',
      ownerName: input.ownerName ?? null,
      synNumber: input.synNumber ?? null,
      notes: input.notes ?? null,
    }).returning();
    return row;
  }

  async update(id: string, input: UpdateIpAddressInput): Promise<typeof ipAddressesTable.$inferSelect | undefined> {
    const [row] = await db.update(ipAddressesTable).set({
      ...input,
      updatedAt: new Date(),
    }).where(eq(ipAddressesTable.id, id)).returning();
    return row;
  }

  async delete(id: string): Promise<boolean> {
    const result = await db.delete(ipAddressesTable).where(eq(ipAddressesTable.id, id)).returning({ id: ipAddressesTable.id });
    return result.length > 0;
  }
}
