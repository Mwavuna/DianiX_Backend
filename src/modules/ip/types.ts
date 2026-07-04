import { ipAddressesTable } from "../../schema/ip";
import { createIpSchema, updateIpSchema } from "./validation";
import type { z } from "zod";

export type IpStatus = 'ASSIGNED' | 'UNASSIGNED';

export type IpAddressRecord =
    typeof ipAddressesTable.$inferSelect;


export type CreateIpAddressInput =
    z.infer<typeof createIpSchema>;

export type UpdateIpAddressInput =
    z.infer<typeof updateIpSchema>;
