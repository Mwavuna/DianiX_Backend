export type IpStatus = 'ASSIGNED' | 'UNASSIGNED';

export interface IpAddressRecord {
  id: string;
  ipAddress: string;
  status: IpStatus;
  ownerName: string | null;
  synNumber: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateIpAddressInput {
  ipAddress: string;
  status?: IpStatus;
  ownerName?: string | null;
  synNumber?: string | null;
  notes?: string | null;
}

export interface UpdateIpAddressInput {
  status?: IpStatus;
  ownerName?: string | null;
  synNumber?: string | null;
  notes?: string | null;
}
