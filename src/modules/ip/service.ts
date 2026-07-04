import { AppError } from '../../utils/appError.js';
import { IpRepository } from './repository.js';
import type { CreateIpAddressInput, UpdateIpAddressInput, IpStatus } from './types.js';

export class IpService {
  constructor(private readonly repository: IpRepository) {}

  async getAllIps() {
    return this.repository.findAll();
  }

  async getIpById(id: string) {
    const ip = await this.repository.findById(id);
    if (!ip) {
      throw new AppError('IP not found', 404);
    }
    return ip;
  }

  async createIp(input: CreateIpAddressInput) {
    const existing = await this.repository.findByIpAddress(input.ipAddress);
    if (existing) {
      throw new AppError('IP address already exists', 409);
    }

    return this.repository.create(input);
  }

  async updateIp(id: string, input: UpdateIpAddressInput) {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new AppError('IP not found', 404);
    }

    const updated = await this.repository.update(id, input);
    if (!updated) {
      throw new AppError('Unable to update IP', 500);
    }
    return updated;
  }

  async deleteIp(id: string) {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new AppError('IP not found', 404);
    }

    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new AppError('Unable to delete IP', 500);
    }
    return { id };
  }

  async getByStatus(status: IpStatus) {
    return this.repository.findByStatus(status);
  }

  async searchIps(query: string) {
    return this.repository.search(query);
  }
}
