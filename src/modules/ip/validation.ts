import { z } from 'zod';

const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export const createIpSchema = z.object({
  ipAddress: z.string().trim().regex(ipv4Regex, 'Invalid IPv4 address'),
  status: z.enum(['ASSIGNED', 'UNASSIGNED']).optional().default('UNASSIGNED'),
  ownerName: z.string().trim().max(255).optional().nullable(),
  synNumber: z.string().trim().max(255).optional().nullable(),
  notes: z.string().trim().optional().nullable(),
});

export const updateIpSchema = z.object({
  status: z.enum(['ASSIGNED', 'UNASSIGNED']).optional(),
  ownerName: z.string().trim().max(255).optional().nullable(),
  synNumber: z.string().trim().max(255).optional().nullable(),
  notes: z.string().trim().optional().nullable(),
});

export const searchQuerySchema = z.object({
  q: z.string().trim().min(1).max(100),
});
