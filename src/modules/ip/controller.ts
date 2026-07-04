import type { Request, Response, NextFunction } from 'express';
import { createIpSchema, updateIpSchema, searchQuerySchema } from './validation.js';
import { IpService } from './service.js';

export class IpController {
  constructor(private readonly service: IpService) {}

  getAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = await this.service.getAllIps();
      res.status(200).json({ success: true, message: 'IPs retrieved successfully', data });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const data = await this.service.getIpById(id);
      res.status(200).json({ success: true, message: 'IP retrieved successfully', data });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = createIpSchema.parse(req.body);
      const data = await this.service.createIp(parsed);
      res.status(201).json({ success: true, message: 'IP created successfully', data });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = updateIpSchema.parse(req.body);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const data = await this.service.updateIp(id, parsed);
      res.status(200).json({ success: true, message: 'IP updated successfully', data });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const data = await this.service.deleteIp(id);
      res.status(200).json({ success: true, message: 'IP deleted successfully', data });
    } catch (error) {
      next(error);
    }
  };

  getAssigned = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = await this.service.getByStatus('ASSIGNED');
      res.status(200).json({ success: true, message: 'Assigned IPs retrieved successfully', data });
    } catch (error) {
      next(error);
    }
  };

  getUnassigned = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = await this.service.getByStatus('UNASSIGNED');
      res.status(200).json({ success: true, message: 'Unassigned IPs retrieved successfully', data });
    } catch (error) {
      next(error);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = searchQuerySchema.parse(req.query);
      const data = await this.service.searchIps(parsed.q);
      res.status(200).json({ success: true, message: 'Search completed successfully', data });
    } catch (error) {
      next(error);
    }
  };
}
